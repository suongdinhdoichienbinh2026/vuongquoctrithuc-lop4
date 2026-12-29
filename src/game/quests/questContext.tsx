import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useAuth } from '../../firebase/authContext';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { SavedSession } from '../../types/curriculum';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { audioManager } from '../audioManager';
import { COSMETIC_CATALOG } from '../gamification/gamificationDefaults';
import { useGamification } from '../gamification/gamificationContext';
import { DEFAULT_QUEST_DEFINITIONS } from './questDefaults';
import {
  buildPersonalizedQuests,
  evaluateSingleQuest,
  QuestCurriculumSlice,
} from './questEngine';
import {
  deleteQuestDefinitionInCloud,
  saveQuestDefinitionToCloud,
  subscribeAdminQuestDefinitions,
  subscribeMyQuestClaims,
  subscribePublishedQuestDefinitions,
  syncPlayerQuestClaimToCloud,
} from './questFirebaseService';
import {
  EvaluatedQuest,
  PlayerQuestClaimRecord,
  QuestClaimCelebrationPayload,
  QuestDefinitionRecord,
  StudyRhythmSummary,
} from './questTypes';
import { buildPositiveStudyCalendar, isoToVietnamDateKey } from './vietnamTime';

const LOCAL_QUEST_CLAIMS_KEY = 'vqtt_quest_claims_v1';

function getScopedQuestClaimsKey(uid?: string | null): string {
  const clean = typeof uid === 'string' ? uid.trim() : '';
  return clean ? `${LOCAL_QUEST_CLAIMS_KEY}_${clean}` : LOCAL_QUEST_CLAIMS_KEY;
}

function loadLocalClaims(uid?: string | null): Record<string, PlayerQuestClaimRecord> {
  try {
    const raw = localStorage.getItem(getScopedQuestClaimsKey(uid));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveLocalClaims(
  claims: Record<string, PlayerQuestClaimRecord>,
  uid?: string | null,
): void {
  try {
    localStorage.setItem(getScopedQuestClaimsKey(uid), JSON.stringify(claims));
  } catch {
    // Ignore storage quota issues
  }
}

interface QuestContextValue {
  /** Merged published + default quests visible to students */
  questDefinitions: QuestDefinitionRecord[];
  /** Owner-visible full list including drafts and archived quests */
  adminQuestDefinitions: QuestDefinitionRecord[];
  /** Current student's claimed quest map keyed by rewardEventId */
  claims: Record<string, PlayerQuestClaimRecord>;
  pendingCelebration: QuestClaimCelebrationPayload | null;
  dismissCelebration: () => void;
  ensureQuestsCloudLoaded: (mode?: 'student' | 'admin') => void;
  evaluateQuests: (
    sessions: SavedSession[],
    wrongBank: WrongQuestionBankMap,
  ) => {
    allQuests: EvaluatedQuest[];
    personalizedQuests: EvaluatedQuest[];
    claimableCount: number;
  };
  getStudyRhythm: (sessions: SavedSession[]) => StudyRhythmSummary;
  claimQuest: (params: {
    quest: EvaluatedQuest;
    sessions: SavedSession[];
    wrongBank: WrongQuestionBankMap;
    isAdminPreview?: boolean;
  }) => { claimed: boolean; reason?: string };
  // Owner-only Quest Manager operations
  adminSaveQuest: (quest: QuestDefinitionRecord) => Promise<void>;
  adminDeleteQuest: (missionId: string, title: string) => Promise<void>;
}

const QuestContext = createContext<QuestContextValue | null>(null);

export const QuestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isOwner, canAccessApp, isRegisteredMember } = useAuth();
  const { subjects, exams, topics, lessons, questions } = useSharedCurriculum();
  const { state: gState, claimQuestReward } = useGamification();

  const [cloudPublishedQuests, setCloudPublishedQuests] = useState<
    QuestDefinitionRecord[]
  >([]);
  const [cloudAdminQuests, setCloudAdminQuests] = useState<QuestDefinitionRecord[]>([]);
  const activeUid = user?.uid ?? null;
  const [localClaims, setLocalClaims] = useState<Record<string, PlayerQuestClaimRecord>>(
    () => loadLocalClaims(activeUid),
  );
  const [cloudClaims, setCloudClaims] = useState<Record<string, PlayerQuestClaimRecord>>(
    {},
  );
  const [pendingCelebration, setPendingCelebration] =
    useState<QuestClaimCelebrationPayload | null>(null);

  // In-flight single-click lock prevents rapid double-click race conditions
  const claimingIdsRef = useRef<Set<string>>(new Set());

  // Reload isolated per-account local quest claims whenever the signed-in user changes
  useEffect(() => {
    setLocalClaims(loadLocalClaims(activeUid));
    setPendingCelebration(null);
    claimingIdsRef.current.clear();
  }, [activeUid]);

  // Lazy on-demand Cloud hydration: bundled DEFAULT_QUEST_DEFINITIONS + localClaims serve
  // Home/Catalog/Practice with 0 Firestore reads until user opens Quest Center or Admin Quests!
  const [studentQuestsRequested, setStudentQuestsRequested] = useState(false);
  const [adminQuestsRequested, setAdminQuestsRequested] = useState(false);
  const ensureQuestsCloudLoaded = useCallback((mode: 'student' | 'admin' = 'student') => {
    setStudentQuestsRequested(true);
    if (mode === 'admin') {
      setAdminQuestsRequested(true);
    }
  }, []);

  // 1. Published quest definitions (lazy: only when Quest Center opens)
  useEffect(() => {
    if (!canAccessApp || !studentQuestsRequested) return;
    if (user && user.emailVerified && isOwner && adminQuestsRequested) return;
    return subscribePublishedQuestDefinitions(setCloudPublishedQuests);
  }, [adminQuestsRequested, canAccessApp, isOwner, studentQuestsRequested, user]);

  // 2. Owner-only admin quest definitions (lazy: only when Admin Quest Manager opens)
  useEffect(() => {
    if (!user || !user.emailVerified || !isOwner || !adminQuestsRequested) {
      if (!isOwner) setCloudAdminQuests([]);
      return;
    }
    return subscribeAdminQuestDefinitions((allQuests) => {
      setCloudAdminQuests(allQuests);
      setCloudPublishedQuests(allQuests.filter((q) => q.status === 'published'));
    });
  }, [adminQuestsRequested, isOwner, user]);

  // 3. Student's own quest claims from Firestore (lazy: only when Quest Center opens)
  useEffect(() => {
    if (!isRegisteredMember || !user || !user.emailVerified || !studentQuestsRequested) {
      if (!user) setCloudClaims({});
      return;
    }
    return subscribeMyQuestClaims(user.uid, setCloudClaims);
  }, [isRegisteredMember, studentQuestsRequested, user]);

  const claims = useMemo<Record<string, PlayerQuestClaimRecord>>(
    () => ({ ...localClaims, ...cloudClaims }),
    [cloudClaims, localClaims],
  );

  const upgradeLegacyQuestCopy = (q: QuestDefinitionRecord): QuestDefinitionRecord => {
    const title =
      q.title === 'Sự kiện: Tuần lễ Chinh Phục Điểm 10 Học kỳ I'
        ? 'Sự kiện: Tuần lễ Chinh Phục Điểm 10'
        : q.title;
    const badgeLabel =
      q.badgeLabel === 'Ngôi sao Học kỳ I' ? 'Ngôi sao Điểm 10' : q.badgeLabel;
    const description =
      q.description ===
      'Mở khóa ít nhất 3 huy hiệu thành tích thật sự từ quá trình học tập của con.'
        ? 'Mở khóa ít nhất 3 huy hiệu thành tích thật sự từ quá trình học tập của em.'
        : q.description;
    if (title === q.title && badgeLabel === q.badgeLabel && description === q.description) {
      return q;
    }
    return { ...q, title, badgeLabel, description };
  };

  // Merge cloud definitions cleanly over defaults (Owner overrides replace matching missionId)
  const questDefinitions = useMemo<QuestDefinitionRecord[]>(() => {
    const map = new Map<string, QuestDefinitionRecord>();
    for (const def of DEFAULT_QUEST_DEFINITIONS) {
      map.set(def.missionId, def);
    }
    for (const c of cloudPublishedQuests) {
      map.set(c.missionId, upgradeLegacyQuestCopy(c));
    }
    return Array.from(map.values())
      .filter((q) => q.status === 'published' && q.enabled)
      .sort((a, b) => a.order - b.order);
  }, [cloudPublishedQuests]);

  const adminQuestDefinitions = useMemo<QuestDefinitionRecord[]>(() => {
    const map = new Map<string, QuestDefinitionRecord>();
    for (const def of DEFAULT_QUEST_DEFINITIONS) {
      map.set(def.missionId, def);
    }
    for (const c of cloudAdminQuests) {
      map.set(c.missionId, upgradeLegacyQuestCopy(c));
    }
    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }, [cloudAdminQuests]);

  const curriculumSlice = useMemo<QuestCurriculumSlice>(
    () => ({ subjects, exams, topics, lessons, questions }),
    [exams, lessons, questions, subjects, topics],
  );

  const evaluateQuests = useCallback(
    (sessions: SavedSession[], wrongBank: WrongQuestionBankMap) => {
      const now = new Date();
      const allQuests = questDefinitions.map((definition) =>
        evaluateSingleQuest({
          definition,
          sessions,
          wrongBank,
          gamificationState: gState,
          claims,
          curriculum: curriculumSlice,
          now,
        }),
      );

      const personalizedQuests = buildPersonalizedQuests({
        sessions,
        wrongBank,
        gamificationState: gState,
        claims,
        curriculum: curriculumSlice,
        now,
      });

      const seenEventIds = new Set<string>();
      let claimableCount = 0;
      for (const q of [...allQuests, ...personalizedQuests]) {
        if (q.canClaimNow && !seenEventIds.has(q.claimEventId)) {
          seenEventIds.add(q.claimEventId);
          claimableCount++;
        }
      }

      return { allQuests, personalizedQuests, claimableCount };
    },
    [claims, curriculumSlice, gState, questDefinitions],
  );

  const getStudyRhythm = useCallback(
    (sessions: SavedSession[]): StudyRhythmSummary => {
      const dateKeys: string[] = [...(gState.profile.activeStudyDates ?? [])];
      for (const s of sessions) {
        if (Object.keys(s.answers ?? {}).length > 0 || s.status === 'completed') {
          const dk = isoToVietnamDateKey(s.updatedAtIso);
          if (dk) dateKeys.push(dk);
        }
      }
      return buildPositiveStudyCalendar(dateKeys, new Date());
    },
    [gState.profile.activeStudyDates],
  );

  const claimQuest = useCallback(
    (params: {
      quest: EvaluatedQuest;
      sessions: SavedSession[];
      wrongBank: WrongQuestionBankMap;
      isAdminPreview?: boolean;
    }): { claimed: boolean; reason?: string } => {
      const { quest, sessions, wrongBank, isAdminPreview } = params;
      if (isAdminPreview) {
        return { claimed: false, reason: 'Chế độ Xem trước không nhận thưởng nhiệm vụ.' };
      }

      // Re-verify real progress at claim time (never trust stale UI button click)
      const verified = evaluateSingleQuest({
        definition: quest.definition,
        sessions,
        wrongBank,
        gamificationState: gState,
        claims,
        curriculum: curriculumSlice,
        now: new Date(),
      });

      if (!verified.isCompleted) {
        return { claimed: false, reason: 'Nhiệm vụ chưa đủ điều kiện hoàn thành.' };
      }
      if (!verified.isWithinWindow) {
        return { claimed: false, reason: 'Nhiệm vụ ngoài thời gian áp dụng.' };
      }
      if (
        verified.isClaimed ||
        claims[verified.claimEventId] ||
        claimingIdsRef.current.has(verified.claimEventId)
      ) {
        return { claimed: false, reason: 'Phần thưởng nhiệm vụ này đã được nhận rồi.' };
      }

      claimingIdsRef.current.add(verified.claimEventId);

      try {
        const res = claimQuestReward({
          eventId: verified.claimEventId,
          missionId: verified.definition.missionId,
          title: verified.definition.title,
          xpAmount: verified.definition.xpReward,
          starAmount: verified.definition.starReward,
          subjectId: verified.definition.subjectId,
          cosmeticRewardId: verified.definition.cosmeticRewardId,
          allSessions: sessions,
          wrongBank,
          isAdminPreview,
        });

        if (!res.granted) {
          return { claimed: false, reason: 'Phần thưởng đã được ghi nhận trước đó.' };
        }

        const nowIso = new Date().toISOString();
        const newClaim: PlayerQuestClaimRecord = {
          id: verified.claimEventId,
          userId: user?.uid ?? gState.profile.userId,
          missionId: verified.definition.missionId,
          periodKey: verified.periodKey,
          rewardEventId: verified.claimEventId,
          xpAwarded: res.xpAwarded,
          starsAwarded: res.starsAwarded,
          claimedAtIso: nowIso,
        };

        setLocalClaims((prev) => {
          const updated = { ...prev, [verified.claimEventId]: newClaim };
          saveLocalClaims(updated, user?.uid ?? null);
          return updated;
        });

        if (isRegisteredMember && user && user.emailVerified) {
          void syncPlayerQuestClaimToCloud(newClaim);
        }

        audioManager.play('mission_complete', true);
        const cosmeticDef = verified.definition.cosmeticRewardId
          ? COSMETIC_CATALOG.find((c) => c.id === verified.definition.cosmeticRewardId)
          : undefined;

        setPendingCelebration({
          missionId: verified.definition.missionId,
          title: verified.definition.title,
          xpAwarded: res.xpAwarded,
          starsAwarded: res.starsAwarded,
          badgeLabel: verified.definition.badgeLabel,
          cosmeticTitle: cosmeticDef?.title,
        });

        return { claimed: true };
      } finally {
        claimingIdsRef.current.delete(verified.claimEventId);
      }
    },
    [claimQuestReward, claims, curriculumSlice, gState, user],
  );

  const adminSaveQuest = useCallback(
    async (quest: QuestDefinitionRecord) => {
      if (!isOwner) return;
      setCloudAdminQuests((prev) => {
        const filtered = prev.filter((q) => q.missionId !== quest.missionId);
        return [...filtered, quest];
      });
      setCloudPublishedQuests((prev) => {
        const filtered = prev.filter((q) => q.missionId !== quest.missionId);
        return quest.status === 'published' ? [...filtered, quest] : filtered;
      });
      await saveQuestDefinitionToCloud(quest);
    },
    [isOwner],
  );

  const adminDeleteQuest = useCallback(
    async (missionId: string, title: string) => {
      if (!isOwner) return;
      setCloudAdminQuests((prev) => prev.filter((q) => q.missionId !== missionId));
      setCloudPublishedQuests((prev) => prev.filter((q) => q.missionId !== missionId));
      await deleteQuestDefinitionInCloud(missionId, title);
    },
    [isOwner],
  );

  const value = useMemo<QuestContextValue>(
    () => ({
      questDefinitions,
      adminQuestDefinitions,
      claims,
      pendingCelebration,
      dismissCelebration: () => setPendingCelebration(null),
      ensureQuestsCloudLoaded,
      evaluateQuests,
      getStudyRhythm,
      claimQuest,
      adminSaveQuest,
      adminDeleteQuest,
    }),
    [
      adminDeleteQuest,
      adminQuestDefinitions,
      adminSaveQuest,
      claimQuest,
      claims,
      ensureQuestsCloudLoaded,
      evaluateQuests,
      getStudyRhythm,
      pendingCelebration,
      questDefinitions,
    ],
  );

  return <QuestContext.Provider value={value}>{children}</QuestContext.Provider>;
};

export function useQuests(): QuestContextValue {
  const ctx = useContext(QuestContext);
  if (!ctx) {
    throw new Error('useQuests must be used inside QuestProvider');
  }
  return ctx;
}
