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
import { Question, QuestionGradeResult, SavedSession, SubjectId } from '../../types/curriculum';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { audioManager } from '../audioManager';
import {
  DEFAULT_ACHIEVEMENT_DEFINITIONS,
  DEFAULT_LEVEL_DEFINITIONS,
  DEFAULT_REWARD_SETTINGS,
} from './gamificationDefaults';
import {
  buildMissionsProgress,
  computeLevelProgress,
  computeRealLearnerMetrics,
  equipCosmeticItem,
  evaluateAchievementsAndMissions,
  getAvailableStars,
  grantRewardTransaction,
  isSelfEarnedPerfectSession,
  loadLocalGamificationState,
  RealLearnerMetrics,
  reconcileGamificationState,
  sanitizeRewardEventId,
  saveLocalGamificationState,
  sortLevelDefinitions,
  unlockCosmeticWithStars,
} from './gamificationEngine';
import {
  fetchCloudPlayerProfile,
  fetchMyCloudXpTransactions,
  saveAchievementDefinitionToCloud,
  saveLevelDefinitionToCloud,
  saveRewardSettingsToCloud,
  subscribePublishedAchievementDefinitions,
  subscribePublishedLevelDefinitions,
  subscribePublishedRewardSettings,
  syncGamificationTransactionToCloud,
  syncPlayerAchievementToCloud,
  syncPlayerProfileToCloud,
  writeAuditedAdminAdjustmentToCloud,
} from './gamificationFirebaseService';
import {
  AccessorySlot,
  AchievementDefinitionRecord,
  AchievementUnlockToastPayload,
  LevelDefinitionRecord,
  LevelProgressSummary,
  LevelUpCelebrationPayload,
  LocalGamificationState,
  MissionProgressItem,
  OutfitVariant,
  PetSlot,
  RewardSettingsRecord,
  XpTransactionRecord,
} from './gamificationTypes';

export interface SessionRewardReceipt {
  sessionId: string;
  xpEarned: number;
  starsEarned: number;
  breakdown: string[];
  selfEarnedPerfect: boolean;
}

interface GamificationContextValue {
  state: LocalGamificationState;
  rewardSettings: RewardSettingsRecord;
  levelDefinitions: LevelDefinitionRecord[];
  achievementDefinitions: AchievementDefinitionRecord[];
  levelProgress: LevelProgressSummary;
  availableStars: number;
  storageMode: 'guest_local' | 'cloud_sync';
  lastSessionReceipt: SessionRewardReceipt | null;
  pendingLevelUp: LevelUpCelebrationPayload | null;
  pendingAchievementToast: AchievementUnlockToastPayload | null;
  dismissLevelUp: () => void;
  dismissAchievementToast: () => void;
  ensureCloudRulesLoaded: () => void;
  updateNickname: (nickname: string) => void;
  recordKingdomExplored: (subjectId: SubjectId) => void;
  recordMathLabInteraction: (questionId: string) => void;
  recordSimulationInteraction: (questionId: string) => void;
  awardQuestionChecked: (params: {
    question: Question;
    grade: QuestionGradeResult;
    wasPreviouslyWrong: boolean;
    isAdminPreview?: boolean;
  }) => { xpAwarded: number; starsAwarded: number };
  awardSessionCompleted: (params: {
    completedSession: SavedSession;
    allSessions: SavedSession[];
    wrongBank: WrongQuestionBankMap;
    newlyMasteredWrongCount: number;
    isAdminPreview?: boolean;
  }) => SessionRewardReceipt;
  claimQuestReward: (params: {
    eventId: string;
    missionId: string;
    title: string;
    xpAmount: number;
    starAmount: number;
    subjectId?: string;
    cosmeticRewardId?: string;
    allSessions: SavedSession[];
    wrongBank: WrongQuestionBankMap;
    isAdminPreview?: boolean;
  }) => { granted: boolean; xpAwarded: number; starsAwarded: number; cosmeticUnlockedTitle?: string };
  awardMiniGameCompleted: (params: {
    eventId: string;
    runId: string;
    title: string;
    xpAmount: number;
    starAmount: number;
    subjectId?: string;
    allSessions: SavedSession[];
    wrongBank: WrongQuestionBankMap;
    isAdminPreview?: boolean;
  }) => { granted: boolean; xpAwarded: number; starsAwarded: number; blockedReason?: string };
  awardSimulationExplored: (params: {
    simulationId: string;
    title: string;
    xpAmount: number;
    starAmount: number;
    subjectId?: SubjectId;
    allSessions: SavedSession[];
    wrongBank: WrongQuestionBankMap;
    isAdminPreview?: boolean;
  }) => {
    granted: boolean;
    alreadyClaimed: boolean;
    xpAwarded: number;
    starsAwarded: number;
    blockedReason?: string;
  };
  hasExploredSimulation: (simulationId: string) => boolean;
  awardLearningResourceCompleted: (params: {
    resourceId: string;
    category: 'heyzine_lesson' | 'heyzine_comic' | 'video_lesson' | 'crossword';
    title: string;
    xpAmount: number;
    starAmount: number;
    subjectId: SubjectId;
    allSessions: SavedSession[];
    wrongBank: WrongQuestionBankMap;
    isAdminPreview?: boolean;
  }) => {
    granted: boolean;
    alreadyClaimed: boolean;
    xpAwarded: number;
    starsAwarded: number;
    blockedReason?: string;
  };
  hasCompletedLearningResource: (resourceId: string) => boolean;
  reevaluateProgress: (
    allSessions: SavedSession[],
    wrongBank: WrongQuestionBankMap,
    isAdminPreview?: boolean,
  ) => void;
  computeMetrics: (
    sessions: SavedSession[],
    wrongBank: WrongQuestionBankMap,
  ) => RealLearnerMetrics;
  getMissions: (
    sessions: SavedSession[],
    wrongBank: WrongQuestionBankMap,
  ) => { daily: MissionProgressItem; weekly: MissionProgressItem };
  unlockCosmetic: (cosmeticId: string) => { ok: boolean; error?: string };
  equipCosmetic: (
    slot: 'outfit' | 'accessory' | 'pet',
    value: OutfitVariant | AccessorySlot | PetSlot,
  ) => boolean;
  // Admin actions (Owner only)
  adminSaveRewardSettings: (next: RewardSettingsRecord) => Promise<void>;
  adminSaveLevelDefinition: (next: LevelDefinitionRecord) => Promise<void>;
  adminSaveAchievementDefinition: (next: AchievementDefinitionRecord) => Promise<void>;
  adminApplyManualAdjustment: (params: {
    xpDelta: number;
    starDelta: number;
    reason: string;
  }) => Promise<void>;
}

const GamificationContext = createContext<GamificationContextValue | null>(null);

export const GamificationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, isOwner, canAccessApp, isRegisteredMember } = useAuth();
  const [cloudSettings, setCloudSettings] = useState<RewardSettingsRecord | null>(null);
  const [cloudLevels, setCloudLevels] = useState<LevelDefinitionRecord[]>([]);
  const [cloudAchievements, setCloudAchievements] = useState<AchievementDefinitionRecord[]>(
    [],
  );

  // Merge cloud definitions seamlessly with built-in defaults
  const rewardSettings = useMemo<RewardSettingsRecord>(() => {
    if (!cloudSettings) return DEFAULT_REWARD_SETTINGS;
    return {
      ...DEFAULT_REWARD_SETTINGS,
      ...cloudSettings,
      xpRewards: {
        ...DEFAULT_REWARD_SETTINGS.xpRewards,
        ...(cloudSettings.xpRewards ?? {}),
      },
      enabledRules: {
        ...DEFAULT_REWARD_SETTINGS.enabledRules,
        ...(cloudSettings.enabledRules ?? {}),
      },
      starRewards: {
        ...DEFAULT_REWARD_SETTINGS.starRewards,
        ...(cloudSettings.starRewards ?? {}),
      },
    };
  }, [cloudSettings]);

  const levelDefinitions = useMemo<LevelDefinitionRecord[]>(() => {
    const map = new Map<string, LevelDefinitionRecord>();
    for (const def of DEFAULT_LEVEL_DEFINITIONS) map.set(def.id, def);
    for (const c of cloudLevels) map.set(c.id, c);
    return sortLevelDefinitions(Array.from(map.values()));
  }, [cloudLevels]);

  const achievementDefinitions = useMemo<AchievementDefinitionRecord[]>(() => {
    const map = new Map<string, AchievementDefinitionRecord>();
    for (const def of DEFAULT_ACHIEVEMENT_DEFINITIONS) map.set(def.id, def);
    for (const c of cloudAchievements) map.set(c.id, c);
    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }, [cloudAchievements]);

  const activeUid = user?.uid ?? null;
  const activeUidRef = useRef<string | null>(activeUid);
  activeUidRef.current = activeUid;

  const [state, setState] = useState<LocalGamificationState>(() =>
    loadLocalGamificationState(DEFAULT_LEVEL_DEFINITIONS, activeUid),
  );
  const stateRef = useRef<LocalGamificationState>(state);
  stateRef.current = state;

  const [pendingLevelUp, setPendingLevelUp] =
    useState<LevelUpCelebrationPayload | null>(null);
  const [achievementQueue, setAchievementQueue] = useState<
    AchievementUnlockToastPayload[]
  >([]);
  const [lastSessionReceipt, setLastSessionReceipt] =
    useState<SessionRewardReceipt | null>(null);

  // Deduplicate rapid interaction clicks per session in-memory
  const trackedMathLabIdsRef = useRef<Set<string>>(new Set());
  const trackedSimulationIdsRef = useRef<Set<string>>(new Set());
  const hydratedProfileUidRef = useRef<string | null>(null);
  const profileSyncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const storageMode: 'guest_local' | 'cloud_sync' =
    isRegisteredMember && user && user.emailVerified ? 'cloud_sync' : 'guest_local';

  // Reload isolated per-account gamification state whenever the signed-in user changes
  useEffect(() => {
    if (profileSyncTimerRef.current !== null) {
      clearTimeout(profileSyncTimerRef.current);
      profileSyncTimerRef.current = null;
    }
    const loaded = loadLocalGamificationState(levelDefinitions, activeUid);
    stateRef.current = loaded;
    setState(loaded);
    setPendingLevelUp(null);
    setAchievementQueue([]);
    setLastSessionReceipt(null);
    trackedMathLabIdsRef.current.clear();
    trackedSimulationIdsRef.current.clear();
    if (!activeUid) {
      hydratedProfileUidRef.current = null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeUid]);

  useEffect(() => {
    const flushPendingProfileSync = () => {
      if (profileSyncTimerRef.current !== null) {
        clearTimeout(profileSyncTimerRef.current);
        profileSyncTimerRef.current = null;
        if (isRegisteredMember && user && user.emailVerified) {
          void syncPlayerProfileToCloud(stateRef.current.profile);
        }
      }
    };
    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        flushPendingProfileSync();
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
      if (profileSyncTimerRef.current !== null) {
        clearTimeout(profileSyncTimerRef.current);
        profileSyncTimerRef.current = null;
      }
    };
  }, [isRegisteredMember, user]);

  // One-time-per-login Cloud playerProfile + milestone xpTransactions hydration AND Local->Cloud backfill
  // so Device 2 restores Cloud progress AND any unsynced local XP/simulations/study days upload to Cloud automatically.
  useEffect(() => {
    if (!isRegisteredMember || !user || !user.emailVerified) return;
    if (hydratedProfileUidRef.current === user.uid) return;
    hydratedProfileUidRef.current = user.uid;

    let cancelled = false;
    // Quota optimization: on a returning device that ALREADY has local XP/transactions,
    // skip the multi-doc `xpTransactions` collection query on boot (0 reads!) and only read
    // the single compact `playerProfiles/{uid}` doc (cached 24h in IndexedDB).
    const hasLocalProgress =
      stateRef.current.profile.totalXp > 0 || stateRef.current.transactions.length > 0;
    void Promise.all([
      fetchCloudPlayerProfile(user.uid),
      hasLocalProgress ? Promise.resolve([] as XpTransactionRecord[]) : fetchMyCloudXpTransactions(user.uid),
    ]).then(([cloudProf, cloudTxs]) => {
      if (cancelled) return;

      let profileToBackfill: LocalGamificationState['profile'] | null = null;
      const todayKey = new Date().toISOString().slice(0, 10);

      setState((prev) => {
        const localProf = prev.profile;
        const baseMergedDates = Array.from(
          new Set([
            ...localProf.activeStudyDates,
            ...(cloudProf?.activeStudyDates ?? []),
            todayKey,
          ]),
        )
          .sort()
          .slice(-90);

        const nextProfile = cloudProf
          ? (() => {
              const cloudHasHigherXp = (cloudProf.totalXp ?? 0) > localProf.totalXp;
              const mergedUnlockedCosmetics = Array.from(
                new Set([
                  ...localProf.unlockedCosmeticIds,
                  ...(cloudProf.unlockedCosmeticIds ?? []),
                ]),
              );
              const mergedKingdoms = Array.from(
                new Set([
                  ...localProf.exploredKingdomIds,
                  ...(cloudProf.exploredKingdomIds ?? []),
                ]),
              );

              return {
                ...localProf,
                userId: user.uid,
                displayName:
                  cloudHasHigherXp && cloudProf.displayName
                    ? cloudProf.displayName
                    : localProf.displayName || user.displayName || 'Chiến binh Tri thức',
                equippedOutfit:
                  cloudHasHigherXp && cloudProf.equippedOutfit
                    ? cloudProf.equippedOutfit
                    : localProf.equippedOutfit,
                equippedAccessory:
                  cloudHasHigherXp && cloudProf.equippedAccessory !== undefined
                    ? cloudProf.equippedAccessory
                    : localProf.equippedAccessory,
                equippedPet:
                  cloudHasHigherXp && cloudProf.equippedPet !== undefined
                    ? cloudProf.equippedPet
                    : localProf.equippedPet,
                unlockedCosmeticIds: mergedUnlockedCosmetics,
                totalXp: Math.max(localProf.totalXp, cloudProf.totalXp ?? 0),
                totalStarsEarned: Math.max(
                  localProf.totalStarsEarned,
                  cloudProf.totalStarsEarned ?? 0,
                ),
                starsSpent: Math.max(localProf.starsSpent, cloudProf.starsSpent ?? 0),
                highestCelebratedLevel: Math.max(
                  localProf.highestCelebratedLevel,
                  cloudProf.highestCelebratedLevel ?? 1,
                ),
                mathLabInteractions: Math.max(
                  localProf.mathLabInteractions,
                  cloudProf.mathLabInteractions ?? 0,
                ),
                simulationInteractions: Math.max(
                  localProf.simulationInteractions,
                  cloudProf.simulationInteractions ?? 0,
                ),
                exploredKingdomIds: mergedKingdoms,
                activeStudyDates: baseMergedDates,
                retriedWrongCount: Math.max(
                  localProf.retriedWrongCount,
                  cloudProf.retriedWrongCount ?? 0,
                ),
              };
            })()
          : {
              ...localProf,
              userId: user.uid,
              displayName:
                localProf.displayName?.trim() ||
                user.displayName?.trim() ||
                'Chiến binh Tri thức',
              activeStudyDates: baseMergedDates,
            };

        // Merge cloud milestone transactions & rewardEvents without re-adding XP
        const mergedTxByEvent = new Map(
          prev.transactions.map((tx) => [sanitizeRewardEventId(tx.eventId), tx]),
        );
        const mergedRewardEvents = { ...prev.rewardEvents };

        for (const tx of cloudTxs) {
          const safeEventId = sanitizeRewardEventId(tx.eventId);
          if (!mergedTxByEvent.has(safeEventId)) {
            mergedTxByEvent.set(safeEventId, tx);
          }
          if (!mergedRewardEvents[safeEventId]) {
            mergedRewardEvents[safeEventId] = {
              id: tx.id,
              eventId: safeEventId,
              userId: user.uid,
              type: tx.type,
              status: 'granted',
              xpDelta: tx.xpDelta,
              starDelta: tx.starDelta,
              duplicateAttempts: 0,
              createdAtIso: tx.createdAtIso,
              lastAttemptAtIso: tx.createdAtIso,
            };
          }
        }

        const mergedTransactions = Array.from(mergedTxByEvent.values())
          .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso))
          .slice(0, 250);

        const nextState: LocalGamificationState = {
          ...prev,
          profile: nextProfile,
          transactions: mergedTransactions,
          rewardEvents: mergedRewardEvents,
        };
        const reconciled = reconcileGamificationState(nextState, levelDefinitions).state;
        stateRef.current = reconciled;
        saveLocalGamificationState(reconciled, user.uid);

        // Push to Cloud ONLY when student has no Cloud playerProfile yet OR real local progress is ahead of Cloud
        // (do not waste a Firestore write solely from passively adding todayKey on Home screen load)
        const localAheadOfCloud =
          !cloudProf ||
          reconciled.profile.totalXp > (cloudProf.totalXp ?? 0) ||
          reconciled.profile.totalStarsEarned > (cloudProf.totalStarsEarned ?? 0) ||
          reconciled.profile.simulationInteractions > (cloudProf.simulationInteractions ?? 0) ||
          reconciled.profile.mathLabInteractions > (cloudProf.mathLabInteractions ?? 0) ||
          reconciled.profile.exploredKingdomIds.length >
            (cloudProf.exploredKingdomIds?.length ?? 0);

        if (localAheadOfCloud) {
          profileToBackfill = reconciled.profile;
        }

        return reconciled;
      });

      if (profileToBackfill && !cancelled) {
        void syncPlayerProfileToCloud(profileToBackfill);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isRegisteredMember, levelDefinitions, user]);

  // Lazy on-demand loader for Owner-managed Gamification rules in Firestore.
  // Default rewardSettings / levels / achievements are bundled locally (0 Firestore reads on boot!).
  const [cloudRulesRequested, setCloudRulesRequested] = useState(false);
  const ensureCloudRulesLoaded = useCallback(() => {
    setCloudRulesRequested(true);
  }, []);

  useEffect(() => {
    if (!canAccessApp || !cloudRulesRequested) return;
    const unsubSettings = subscribePublishedRewardSettings(setCloudSettings);
    const unsubLevels = subscribePublishedLevelDefinitions(setCloudLevels);
    const unsubAch = subscribePublishedAchievementDefinitions(setCloudAchievements);
    return () => {
      unsubSettings();
      unsubLevels();
      unsubAch();
    };
  }, [canAccessApp, cloudRulesRequested]);

  // Re-reconcile whenever cloud levels change
  useEffect(() => {
    setState((prev) => {
      const { state: reconciled } = reconcileGamificationState(prev, levelDefinitions);
      saveLocalGamificationState(reconciled, activeUidRef.current);
      return reconciled;
    });
  }, [levelDefinitions]);

  const commitState = useCallback(
    (
      next: LocalGamificationState,
      newTxIds?: string[],
      newAchIds?: string[],
    ) => {
      const prevProfile = stateRef.current.profile;
      stateRef.current = next;
      setState(next);
      saveLocalGamificationState(next, activeUidRef.current);

      // Sync milestone transactions & profile to Firestore (registered members only)
      if (isRegisteredMember && user && user.emailVerified) {
        let shouldSyncImmediately = false;
        if (newTxIds && newTxIds.length > 0) {
          for (const eid of newTxIds) {
            const tx = next.transactions.find((t) => t.eventId === eid);
            const evt = next.rewardEvents[eid];
            if (
              tx &&
              evt &&
              tx.type !== 'first_time_correct' &&
              tx.type !== 'self_fix_wrong'
            ) {
              shouldSyncImmediately = true;
              void syncGamificationTransactionToCloud(tx, evt);
            }
          }
        }
        if (newAchIds && newAchIds.length > 0) {
          shouldSyncImmediately = true;
          for (const aid of newAchIds) {
            const pa = next.playerAchievements[aid];
            if (pa) void syncPlayerAchievementToCloud(pa);
          }
        }
        if (shouldSyncImmediately) {
          if (profileSyncTimerRef.current !== null) {
            clearTimeout(profileSyncTimerRef.current);
            profileSyncTimerRef.current = null;
          }
          void syncPlayerProfileToCloud(next.profile);
        } else {
          // Debounced sync for non-milestone progress (individual question XP, simulations, Math Lab, study days)
          const profileChanged =
            next.profile.totalXp !== prevProfile.totalXp ||
            next.profile.totalStarsEarned !== prevProfile.totalStarsEarned ||
            next.profile.starsSpent !== prevProfile.starsSpent ||
            next.profile.simulationInteractions !== prevProfile.simulationInteractions ||
            next.profile.mathLabInteractions !== prevProfile.mathLabInteractions ||
            next.profile.exploredKingdomIds.length !== prevProfile.exploredKingdomIds.length ||
            next.profile.activeStudyDates.length !== prevProfile.activeStudyDates.length ||
            next.profile.displayName !== prevProfile.displayName ||
            next.profile.equippedOutfit !== prevProfile.equippedOutfit ||
            next.profile.equippedAccessory !== prevProfile.equippedAccessory ||
            next.profile.equippedPet !== prevProfile.equippedPet;

          if (profileChanged) {
            if (profileSyncTimerRef.current !== null) {
              clearTimeout(profileSyncTimerRef.current);
            }
            // Batch rapid per-question XP/interaction updates into 1 Cloud write every 2 minutes
            // (flushed immediately on milestone/session completion or tab hide).
            profileSyncTimerRef.current = setTimeout(() => {
              profileSyncTimerRef.current = null;
              void syncPlayerProfileToCloud(stateRef.current.profile);
            }, 120000);
          }
        }
      }
    },
    [isRegisteredMember, user],
  );

  const enqueueAchievementToasts = useCallback(
    (unlocked: AchievementDefinitionRecord[]) => {
      if (unlocked.length === 0) return;
      audioManager.play('achievement');
      const nowIso = new Date().toISOString();
      setAchievementQueue((prev) => [
        ...prev,
        ...unlocked.map((a) => ({ achievement: a, unlockedAtIso: nowIso })),
      ]);
    },
    [],
  );

  const updateNickname = useCallback(
    (nickname: string) => {
      const cleaned = nickname.trim().slice(0, 40) || 'Chiến binh Tri thức';
      const next: LocalGamificationState = {
        ...stateRef.current,
        profile: {
          ...stateRef.current.profile,
          displayName: cleaned,
          updatedAtIso: new Date().toISOString(),
        },
      };
      commitState(next);
    },
    [commitState],
  );

  const recordKingdomExplored = useCallback(
    (subjectId: SubjectId) => {
      const cur = stateRef.current;
      if (cur.profile.exploredKingdomIds.includes(subjectId)) return;
      const next: LocalGamificationState = {
        ...cur,
        profile: {
          ...cur.profile,
          exploredKingdomIds: [...cur.profile.exploredKingdomIds, subjectId],
          updatedAtIso: new Date().toISOString(),
        },
      };
      commitState(next);
    },
    [commitState],
  );

  const recordMathLabInteraction = useCallback(
    (questionId: string) => {
      if (trackedMathLabIdsRef.current.has(questionId)) return;
      trackedMathLabIdsRef.current.add(questionId);
      const cur = stateRef.current;
      const next: LocalGamificationState = {
        ...cur,
        profile: {
          ...cur.profile,
          mathLabInteractions: cur.profile.mathLabInteractions + 1,
          updatedAtIso: new Date().toISOString(),
        },
      };
      commitState(next);
    },
    [commitState],
  );

  const recordSimulationInteraction = useCallback(
    (questionId: string) => {
      if (trackedSimulationIdsRef.current.has(questionId)) return;
      trackedSimulationIdsRef.current.add(questionId);
      const cur = stateRef.current;
      const next: LocalGamificationState = {
        ...cur,
        profile: {
          ...cur.profile,
          simulationInteractions: cur.profile.simulationInteractions + 1,
          updatedAtIso: new Date().toISOString(),
        },
      };
      commitState(next);
    },
    [commitState],
  );

  const awardQuestionChecked = useCallback(
    (params: {
      question: Question;
      grade: QuestionGradeResult;
      wasPreviouslyWrong: boolean;
      isAdminPreview?: boolean;
    }): { xpAwarded: number; starsAwarded: number } => {
      if (params.grade.status !== 'correct') {
        return { xpAwarded: 0, starsAwarded: 0 };
      }

      let working = stateRef.current;
      const grantedTxIds: string[] = [];
      let totalXpAwarded = 0;
      let totalStarsAwarded = 0;
      let latestLevelUp: LevelUpCelebrationPayload | null = null;

      // 1. First-time correct answer reward (strictly once per questionId!)
      const firstEventId = sanitizeRewardEventId(`q_first_${params.question.id}`);
      const firstOutcome = grantRewardTransaction(
        working,
        {
          eventId: firstEventId,
          type: 'first_time_correct',
          xpAmount: rewardSettings.xpRewards.first_time_correct,
          reason: `Trả lời đúng lần đầu câu hỏi (${params.question.id})`,
          sourceId: params.question.id,
          subjectId: params.question.subjectId,
          isAdminPreview: params.isAdminPreview,
        },
        rewardSettings,
        levelDefinitions,
      );
      working = firstOutcome.nextState;
      if (firstOutcome.granted) {
        grantedTxIds.push(firstOutcome.eventId);
        totalXpAwarded += firstOutcome.xpAwarded;
        totalStarsAwarded += firstOutcome.starsAwarded;
        if (firstOutcome.leveledUp) latestLevelUp = firstOutcome.leveledUp;
      }

      // 2. Self-fixing a previously wrong question (+5 XP once per wrong question fix)
      if (params.wasPreviouslyWrong) {
        const fixEventId = sanitizeRewardEventId(`q_fix_${params.question.id}`);
        const fixOutcome = grantRewardTransaction(
          working,
          {
            eventId: fixEventId,
            type: 'self_fix_wrong',
            xpAmount: rewardSettings.xpRewards.self_fix_wrong,
            reason: `Tự sửa thành công câu sai (${params.question.id})`,
            sourceId: params.question.id,
            subjectId: params.question.subjectId,
            isAdminPreview: params.isAdminPreview,
          },
          rewardSettings,
          levelDefinitions,
        );
        working = fixOutcome.nextState;
        if (fixOutcome.granted) {
          grantedTxIds.push(fixOutcome.eventId);
          totalXpAwarded += fixOutcome.xpAwarded;
          totalStarsAwarded += fixOutcome.starsAwarded;
          working = {
            ...working,
            profile: {
              ...working.profile,
              retriedWrongCount: working.profile.retriedWrongCount + 1,
            },
          };
          if (fixOutcome.leveledUp) latestLevelUp = fixOutcome.leveledUp;
        }
      }

      commitState(working, grantedTxIds);
      if (latestLevelUp) {
        setPendingLevelUp(latestLevelUp);
      }
      return { xpAwarded: totalXpAwarded, starsAwarded: totalStarsAwarded };
    },
    [commitState, levelDefinitions, rewardSettings],
  );

  const awardSessionCompleted = useCallback(
    (params: {
      completedSession: SavedSession;
      allSessions: SavedSession[];
      wrongBank: WrongQuestionBankMap;
      newlyMasteredWrongCount: number;
      isAdminPreview?: boolean;
    }): SessionRewardReceipt => {
      const { completedSession, allSessions, wrongBank, newlyMasteredWrongCount, isAdminPreview } =
        params;

      let working = stateRef.current;
      const grantedTxIds: string[] = [];
      const breakdown: string[] = [];
      let xpEarned = 0;
      let starsEarned = 0;
      let latestLevelUp: LevelUpCelebrationPayload | null = null;

      // Update retriedWrongCount from newly mastered wrong items in this session
      if (!isAdminPreview && newlyMasteredWrongCount > 0) {
        working = {
          ...working,
          profile: {
            ...working.profile,
            retriedWrongCount:
              working.profile.retriedWrongCount + newlyMasteredWrongCount,
          },
        };
      }

      const isOfficialScoreConfirmed =
        completedSession.status === 'completed' && completedSession.maxScore > 0;

      // 1. Completion XP by mode (lesson / topic / exam)
      const modeRule =
        completedSession.mode === 'lesson'
          ? 'lesson_complete'
          : completedSession.mode === 'topic'
            ? 'topic_complete'
            : 'exam_complete';

      const completionStars =
        completedSession.mode === 'exam' ? rewardSettings.starRewards.examComplete : 0;

      const compOutcome = grantRewardTransaction(
        working,
        {
          eventId: sanitizeRewardEventId(`sess_done_${completedSession.sessionId}`),
          type: modeRule,
          xpAmount: rewardSettings.xpRewards[modeRule],
          starAmount: completionStars,
          reason: `Hoàn thành: ${completedSession.targetTitle}`,
          sourceId: completedSession.targetId,
          repeatBucketKey: `${modeRule}_${completedSession.targetId}`,
          subjectId: completedSession.subjectId,
          isAdminPreview,
          requiresOfficialScore: true,
          isOfficialScoreConfirmed,
        },
        rewardSettings,
        levelDefinitions,
      );
      working = compOutcome.nextState;
      if (compOutcome.granted) {
        grantedTxIds.push(compOutcome.eventId);
        xpEarned += compOutcome.xpAwarded;
        starsEarned += compOutcome.starsAwarded;
        breakdown.push(
          `Hoàn thành ${
            completedSession.mode === 'lesson'
              ? 'bài học'
              : completedSession.mode === 'topic'
                ? 'chuyên đề'
                : 'bộ đề'
          }: +${compOutcome.xpAwarded} XP${compOutcome.starsAwarded > 0 ? ` · +${compOutcome.starsAwarded} Sao` : ''}`,
        );
        if (compOutcome.leveledUp) latestLevelUp = compOutcome.leveledUp;
      }

      // 2. Self-earned Perfect Score 100% (no step-3 hint unlocked, confirmed score)
      const selfEarnedPerfect = isSelfEarnedPerfectSession(completedSession);
      if (selfEarnedPerfect) {
        const perfectOutcome = grantRewardTransaction(
          working,
          {
            eventId: sanitizeRewardEventId(`perfect_self_${completedSession.sessionId}`),
            type: 'perfect_self_score',
            xpAmount: rewardSettings.xpRewards.perfect_self_score,
            starAmount: rewardSettings.starRewards.perfectSelfScore,
            reason: `Đạt điểm tuyệt đối tự làm: ${completedSession.targetTitle}`,
            sourceId: completedSession.targetId,
            repeatBucketKey: `perfect_${completedSession.targetId}`,
            subjectId: completedSession.subjectId,
            isAdminPreview,
            requiresOfficialScore: true,
            isOfficialScoreConfirmed,
          },
          rewardSettings,
          levelDefinitions,
        );
        working = perfectOutcome.nextState;
        if (perfectOutcome.granted) {
          grantedTxIds.push(perfectOutcome.eventId);
          xpEarned += perfectOutcome.xpAwarded;
          starsEarned += perfectOutcome.starsAwarded;
          breakdown.push(
            `Đạt điểm tuyệt đối tự làm: +${perfectOutcome.xpAwarded} XP · +${perfectOutcome.starsAwarded} Sao`,
          );
          if (perfectOutcome.leveledUp) latestLevelUp = perfectOutcome.leveledUp;
        }
      }

      // 3. Evaluate all 18 achievements & daily/weekly missions
      const prevTxCount = working.transactions.length;
      const evalRes = evaluateAchievementsAndMissions({
        state: working,
        sessions: allSessions,
        wrongBank,
        settings: rewardSettings,
        levels: levelDefinitions,
        achievements: achievementDefinitions,
        isAdminPreview,
      });
      working = evalRes.nextState;
      const extraTxs = working.transactions.slice(
        0,
        Math.max(0, working.transactions.length - prevTxCount),
      );
      for (const tx of extraTxs) {
        grantedTxIds.push(tx.eventId);
        xpEarned += tx.xpDelta;
        starsEarned += tx.starDelta;
        breakdown.push(
          `${tx.reason}: +${tx.xpDelta} XP${tx.starDelta > 0 ? ` · +${tx.starDelta} Sao` : ''}`,
        );
      }
      if (evalRes.leveledUp) latestLevelUp = evalRes.leveledUp;

      const newAchIds = evalRes.newlyUnlockedAchievements.map((a) => a.id);
      commitState(working, grantedTxIds, newAchIds);

      if (evalRes.newlyUnlockedAchievements.length > 0) {
        enqueueAchievementToasts(evalRes.newlyUnlockedAchievements);
      }
      if (latestLevelUp) {
        setPendingLevelUp(latestLevelUp);
      }

      const receipt: SessionRewardReceipt = {
        sessionId: completedSession.sessionId,
        xpEarned,
        starsEarned,
        breakdown,
        selfEarnedPerfect,
      };
      setLastSessionReceipt(receipt);
      return receipt;
    },
    [
      achievementDefinitions,
      commitState,
      enqueueAchievementToasts,
      levelDefinitions,
      rewardSettings,
    ],
  );

  const reevaluateProgress = useCallback(
    (
      allSessions: SavedSession[],
      wrongBank: WrongQuestionBankMap,
      isAdminPreview = false,
    ) => {
      const prev = stateRef.current;
      const evalRes = evaluateAchievementsAndMissions({
        state: prev,
        sessions: allSessions,
        wrongBank,
        settings: rewardSettings,
        levels: levelDefinitions,
        achievements: achievementDefinitions,
        isAdminPreview,
      });
      if (evalRes.nextState !== prev) {
        commitState(
          evalRes.nextState,
          undefined,
          evalRes.newlyUnlockedAchievements.map((a) => a.id),
        );
        if (evalRes.newlyUnlockedAchievements.length > 0) {
          enqueueAchievementToasts(evalRes.newlyUnlockedAchievements);
        }
        if (evalRes.leveledUp) {
          setPendingLevelUp(evalRes.leveledUp);
        }
      }
    },
    [
      achievementDefinitions,
      commitState,
      enqueueAchievementToasts,
      levelDefinitions,
      rewardSettings,
    ],
  );

  const claimQuestReward = useCallback(
    (params: {
      eventId: string;
      missionId: string;
      title: string;
      xpAmount: number;
      starAmount: number;
      subjectId?: string;
      cosmeticRewardId?: string;
      allSessions: SavedSession[];
      wrongBank: WrongQuestionBankMap;
      isAdminPreview?: boolean;
    }) => {
      const outcome = grantRewardTransaction(
        stateRef.current,
        {
          eventId: sanitizeRewardEventId(params.eventId),
          type: 'quest_reward',
          xpAmount: params.xpAmount,
          starAmount: params.starAmount,
          reason: `Hoàn thành nhiệm vụ: ${params.title}`,
          sourceId: params.missionId,
          subjectId: params.subjectId && params.subjectId !== 'all' ? params.subjectId : undefined,
          isAdminPreview: params.isAdminPreview,
        },
        rewardSettings,
        levelDefinitions,
      );

      if (!outcome.granted) {
        return { granted: false, xpAwarded: 0, starsAwarded: 0 };
      }

      let working = outcome.nextState;
      let cosmeticUnlockedTitle: string | undefined;

      // Unlock optional cosmetic item tied to this quest if not already owned
      if (
        params.cosmeticRewardId &&
        !working.profile.unlockedCosmeticIds.includes(params.cosmeticRewardId)
      ) {
        working = {
          ...working,
          profile: {
            ...working.profile,
            unlockedCosmeticIds: [
              ...working.profile.unlockedCosmeticIds,
              params.cosmeticRewardId,
            ],
          },
        };
        working = reconcileGamificationState(working, levelDefinitions).state;
        cosmeticUnlockedTitle = params.cosmeticRewardId;
      }

      // Sync with Achievement Engine after quest reward
      const evalRes = evaluateAchievementsAndMissions({
        state: working,
        sessions: params.allSessions,
        wrongBank: params.wrongBank,
        settings: rewardSettings,
        levels: levelDefinitions,
        achievements: achievementDefinitions,
        isAdminPreview: params.isAdminPreview,
      });
      working = evalRes.nextState;

      commitState(
        working,
        [outcome.eventId],
        evalRes.newlyUnlockedAchievements.map((a) => a.id),
      );

      if (evalRes.newlyUnlockedAchievements.length > 0) {
        enqueueAchievementToasts(evalRes.newlyUnlockedAchievements);
      }
      if (outcome.leveledUp) {
        setPendingLevelUp(outcome.leveledUp);
      } else if (evalRes.leveledUp) {
        setPendingLevelUp(evalRes.leveledUp);
      }

      return {
        granted: true,
        xpAwarded: outcome.xpAwarded,
        starsAwarded: outcome.starsAwarded,
        cosmeticUnlockedTitle,
      };
    },
    [
      achievementDefinitions,
      commitState,
      enqueueAchievementToasts,
      levelDefinitions,
      rewardSettings,
    ],
  );

  const awardMiniGameCompleted = useCallback(
    (params: {
      eventId: string;
      runId: string;
      title: string;
      xpAmount: number;
      starAmount: number;
      subjectId?: string;
      allSessions: SavedSession[];
      wrongBank: WrongQuestionBankMap;
      isAdminPreview?: boolean;
    }) => {
      const outcome = grantRewardTransaction(
        stateRef.current,
        {
          eventId: sanitizeRewardEventId(params.eventId),
          type: 'mini_game_complete',
          xpAmount: Math.max(0, Math.min(300, Math.round(params.xpAmount))),
          starAmount: Math.max(0, Math.min(20, Math.round(params.starAmount))),
          reason: `Hoàn thành Mini Game: ${params.title}`,
          sourceId: params.runId,
          subjectId: params.subjectId,
          isAdminPreview: params.isAdminPreview,
        },
        rewardSettings,
        levelDefinitions,
      );

      if (!outcome.granted) {
        return {
          granted: false,
          xpAwarded: 0,
          starsAwarded: 0,
          blockedReason: outcome.status,
        };
      }

      let working = outcome.nextState;
      const evalRes = evaluateAchievementsAndMissions({
        state: working,
        sessions: params.allSessions,
        wrongBank: params.wrongBank,
        settings: rewardSettings,
        levels: levelDefinitions,
        achievements: achievementDefinitions,
        isAdminPreview: params.isAdminPreview,
      });
      working = evalRes.nextState;

      commitState(
        working,
        [outcome.eventId],
        evalRes.newlyUnlockedAchievements.map((a) => a.id),
      );

      if (evalRes.newlyUnlockedAchievements.length > 0) {
        enqueueAchievementToasts(evalRes.newlyUnlockedAchievements);
      }
      if (outcome.leveledUp) {
        setPendingLevelUp(outcome.leveledUp);
      } else if (evalRes.leveledUp) {
        setPendingLevelUp(evalRes.leveledUp);
      }

      return {
        granted: true,
        xpAwarded: outcome.xpAwarded,
        starsAwarded: outcome.starsAwarded,
      };
    },
    [
      achievementDefinitions,
      commitState,
      enqueueAchievementToasts,
      levelDefinitions,
      rewardSettings,
    ],
  );

  const hasExploredSimulation = useCallback(
    (simulationId: string): boolean => {
      const eventId = sanitizeRewardEventId(`sim_explore_${simulationId}`);
      if (state.rewardEvents[eventId]?.status === 'granted') return true;
      return state.transactions.some((tx) => tx.eventId === eventId);
    },
    [state.rewardEvents, state.transactions],
  );

  const awardSimulationExplored = useCallback(
    (params: {
      simulationId: string;
      title: string;
      xpAmount: number;
      starAmount: number;
      subjectId?: SubjectId;
      allSessions: SavedSession[];
      wrongBank: WrongQuestionBankMap;
      isAdminPreview?: boolean;
    }) => {
      const eventId = sanitizeRewardEventId(`sim_explore_${params.simulationId}`);
      const outcome = grantRewardTransaction(
        stateRef.current,
        {
          eventId,
          type: 'simulation_explore',
          xpAmount: Math.max(0, Math.min(100, Math.round(params.xpAmount))),
          starAmount: Math.max(0, Math.min(10, Math.round(params.starAmount))),
          reason: `Khám phá mô phỏng: ${params.title}`,
          sourceId: params.simulationId,
          subjectId: params.subjectId ?? 'toan',
          isAdminPreview: params.isAdminPreview,
        },
        rewardSettings,
        levelDefinitions,
      );

      if (!outcome.granted) {
        return {
          granted: false,
          alreadyClaimed: outcome.status === 'blocked_duplicate',
          xpAwarded: 0,
          starsAwarded: 0,
          blockedReason: outcome.status,
        };
      }

      let working: LocalGamificationState = {
        ...outcome.nextState,
        profile: {
          ...outcome.nextState.profile,
          simulationInteractions: outcome.nextState.profile.simulationInteractions + 1,
          updatedAtIso: new Date().toISOString(),
        },
      };

      const evalRes = evaluateAchievementsAndMissions({
        state: working,
        sessions: params.allSessions,
        wrongBank: params.wrongBank,
        settings: rewardSettings,
        levels: levelDefinitions,
        achievements: achievementDefinitions,
        isAdminPreview: params.isAdminPreview,
      });
      working = evalRes.nextState;

      commitState(
        working,
        [outcome.eventId],
        evalRes.newlyUnlockedAchievements.map((a) => a.id),
      );

      if (evalRes.newlyUnlockedAchievements.length > 0) {
        enqueueAchievementToasts(evalRes.newlyUnlockedAchievements);
      }
      if (outcome.leveledUp) {
        setPendingLevelUp(outcome.leveledUp);
      } else if (evalRes.leveledUp) {
        setPendingLevelUp(evalRes.leveledUp);
      }

      return {
        granted: true,
        alreadyClaimed: false,
        xpAwarded: outcome.xpAwarded,
        starsAwarded: outcome.starsAwarded,
      };
    },
    [
      achievementDefinitions,
      commitState,
      enqueueAchievementToasts,
      levelDefinitions,
      rewardSettings,
    ],
  );

  const hasCompletedLearningResource = useCallback(
    (resourceId: string): boolean => {
      const eventId = sanitizeRewardEventId(`lr_done_${resourceId}`);
      if (state.rewardEvents[eventId]?.status === 'granted') return true;
      return state.transactions.some((tx) => tx.eventId === eventId);
    },
    [state.rewardEvents, state.transactions],
  );

  const awardLearningResourceCompleted = useCallback(
    (params: {
      resourceId: string;
      category: 'heyzine_lesson' | 'heyzine_comic' | 'video_lesson' | 'crossword';
      title: string;
      xpAmount: number;
      starAmount: number;
      subjectId: SubjectId;
      allSessions: SavedSession[];
      wrongBank: WrongQuestionBankMap;
      isAdminPreview?: boolean;
    }) => {
      const eventId = sanitizeRewardEventId(`lr_done_${params.resourceId}`);
      const isCrossword = params.category === 'crossword';
      const reasonPrefix = isCrossword
        ? 'Hoàn thành Game Ô chữ'
        : params.category === 'video_lesson'
          ? 'Xem video bài giảng'
          : params.category === 'heyzine_comic'
            ? 'Đọc truyện tranh kiến thức'
            : 'Xem bài học lý thuyết';

      const outcome = grantRewardTransaction(
        stateRef.current,
        {
          eventId,
          type: isCrossword ? 'mini_game_complete' : 'simulation_explore',
          xpAmount: Math.max(0, Math.min(100, Math.round(params.xpAmount))),
          starAmount: Math.max(0, Math.min(10, Math.round(params.starAmount))),
          reason: `${reasonPrefix}: ${params.title}`,
          sourceId: params.resourceId,
          subjectId: params.subjectId,
          isAdminPreview: params.isAdminPreview,
        },
        rewardSettings,
        levelDefinitions,
      );

      if (!outcome.granted) {
        return {
          granted: false,
          alreadyClaimed: outcome.status === 'blocked_duplicate',
          xpAwarded: 0,
          starsAwarded: 0,
          blockedReason: outcome.status,
        };
      }

      let working = outcome.nextState;
      const evalRes = evaluateAchievementsAndMissions({
        state: working,
        sessions: params.allSessions,
        wrongBank: params.wrongBank,
        settings: rewardSettings,
        levels: levelDefinitions,
        achievements: achievementDefinitions,
        isAdminPreview: params.isAdminPreview,
      });
      working = evalRes.nextState;

      commitState(
        working,
        [outcome.eventId],
        evalRes.newlyUnlockedAchievements.map((a) => a.id),
      );

      if (evalRes.newlyUnlockedAchievements.length > 0) {
        enqueueAchievementToasts(evalRes.newlyUnlockedAchievements);
      }
      if (outcome.leveledUp) {
        setPendingLevelUp(outcome.leveledUp);
      } else if (evalRes.leveledUp) {
        setPendingLevelUp(evalRes.leveledUp);
      }

      return {
        granted: true,
        alreadyClaimed: false,
        xpAwarded: outcome.xpAwarded,
        starsAwarded: outcome.starsAwarded,
      };
    },
    [
      achievementDefinitions,
      commitState,
      enqueueAchievementToasts,
      levelDefinitions,
      rewardSettings,
    ],
  );

  const unlockCosmetic = useCallback(
    (cosmeticId: string) => {
      const res = unlockCosmeticWithStars(
        stateRef.current,
        cosmeticId,
        levelDefinitions,
      );
      if (res.ok) {
        audioManager.play('star', true);
        commitState(res.nextState);
      }
      return { ok: res.ok, error: res.error };
    },
    [commitState, levelDefinitions],
  );

  const equipCosmetic = useCallback(
    (
      slot: 'outfit' | 'accessory' | 'pet',
      value: OutfitVariant | AccessorySlot | PetSlot,
    ) => {
      const res = equipCosmeticItem(stateRef.current, slot, value, levelDefinitions);
      if (res.ok) {
        audioManager.play('click');
        commitState(res.nextState);
      }
      return res.ok;
    },
    [commitState, levelDefinitions],
  );

  // Admin management handlers (Owner only)
  const adminSaveRewardSettings = useCallback(
    async (next: RewardSettingsRecord) => {
      if (!isOwner) return;
      setCloudSettings(next);
      await saveRewardSettingsToCloud(next);
    },
    [isOwner],
  );

  const adminSaveLevelDefinition = useCallback(
    async (next: LevelDefinitionRecord) => {
      if (!isOwner) return;
      setCloudLevels((prev) => {
        const filtered = prev.filter((l) => l.id !== next.id);
        return [...filtered, next];
      });
      await saveLevelDefinitionToCloud(next);
    },
    [isOwner],
  );

  const adminSaveAchievementDefinition = useCallback(
    async (next: AchievementDefinitionRecord) => {
      if (!isOwner) return;
      setCloudAchievements((prev) => {
        const filtered = prev.filter((a) => a.id !== next.id);
        return [...filtered, next];
      });
      await saveAchievementDefinitionToCloud(next);
    },
    [isOwner],
  );

  const adminApplyManualAdjustment = useCallback(
    async (params: { xpDelta: number; starDelta: number; reason: string }) => {
      if (!isOwner || !user) return;
      const eventId = sanitizeRewardEventId(`admin_adj_${Date.now()}`);
      const outcome = grantRewardTransaction(
        stateRef.current,
        {
          eventId,
          type: 'admin_adjustment',
          xpAmount: params.xpDelta,
          starAmount: params.starDelta,
          reason: `Điều chỉnh thủ công: ${params.reason}`,
          adminNote: params.reason,
          actorEmail: user.email ?? 'owner',
        },
        rewardSettings,
        levelDefinitions,
      );
      commitState(outcome.nextState);
      await writeAuditedAdminAdjustmentToCloud({
        targetUserId: user.uid,
        eventId,
        xpDelta: params.xpDelta,
        starDelta: params.starDelta,
        reason: params.reason,
      });
    },
    [commitState, isOwner, levelDefinitions, rewardSettings, user],
  );

  const levelProgress = useMemo(
    () => computeLevelProgress(state.profile.totalXp, levelDefinitions),
    [levelDefinitions, state.profile.totalXp],
  );

  const availableStars = useMemo(() => getAvailableStars(state), [state]);

  const computeMetrics = useCallback(
    (sessions: SavedSession[], wrongBank: WrongQuestionBankMap) =>
      computeRealLearnerMetrics(stateRef.current, sessions, wrongBank),
    [],
  );

  const getMissions = useCallback(
    (sessions: SavedSession[], wrongBank: WrongQuestionBankMap) => {
      const metrics = computeRealLearnerMetrics(stateRef.current, sessions, wrongBank);
      return buildMissionsProgress(stateRef.current, metrics, rewardSettings);
    },
    [rewardSettings],
  );

  const value = useMemo<GamificationContextValue>(
    () => ({
      state,
      rewardSettings,
      levelDefinitions,
      achievementDefinitions,
      levelProgress,
      availableStars,
      storageMode,
      lastSessionReceipt,
      pendingLevelUp,
      pendingAchievementToast: achievementQueue[0] ?? null,
      dismissLevelUp: () => setPendingLevelUp(null),
      dismissAchievementToast: () => setAchievementQueue((prev) => prev.slice(1)),
      ensureCloudRulesLoaded,
      updateNickname,
      recordKingdomExplored,
      recordMathLabInteraction,
      recordSimulationInteraction,
      awardQuestionChecked,
      awardSessionCompleted,
      claimQuestReward,
      awardMiniGameCompleted,
      awardSimulationExplored,
      hasExploredSimulation,
      awardLearningResourceCompleted,
      hasCompletedLearningResource,
      reevaluateProgress,
      computeMetrics,
      getMissions,
      unlockCosmetic,
      equipCosmetic,
      adminSaveRewardSettings,
      adminSaveLevelDefinition,
      adminSaveAchievementDefinition,
      adminApplyManualAdjustment,
    }),
    [
      achievementDefinitions,
      achievementQueue,
      adminApplyManualAdjustment,
      adminSaveAchievementDefinition,
      adminSaveLevelDefinition,
      adminSaveRewardSettings,
      availableStars,
      awardLearningResourceCompleted,
      awardMiniGameCompleted,
      awardQuestionChecked,
      awardSessionCompleted,
      awardSimulationExplored,
      claimQuestReward,
      computeMetrics,
      ensureCloudRulesLoaded,
      equipCosmetic,
      getMissions,
      hasCompletedLearningResource,
      hasExploredSimulation,
      lastSessionReceipt,
      levelDefinitions,
      levelProgress,
      pendingLevelUp,
      recordKingdomExplored,
      recordMathLabInteraction,
      recordSimulationInteraction,
      reevaluateProgress,
      rewardSettings,
      state,
      storageMode,
      unlockCosmetic,
      updateNickname,
    ],
  );

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
};

export function useGamification(): GamificationContextValue {
  const ctx = useContext(GamificationContext);
  if (!ctx) {
    throw new Error('useGamification must be used inside GamificationProvider');
  }
  return ctx;
}
