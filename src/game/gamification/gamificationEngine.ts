import { SavedSession } from '../../types/curriculum';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import {
  COSMETIC_CATALOG,
  DEFAULT_ACHIEVEMENT_DEFINITIONS,
  DEFAULT_LEVEL_DEFINITIONS,
  DEFAULT_REWARD_SETTINGS,
} from './gamificationDefaults';
import {
  AccessorySlot,
  AchievementDefinitionRecord,
  CosmeticItemDef,
  LevelDefinitionRecord,
  LevelProgressSummary,
  LevelUpCelebrationPayload,
  LocalGamificationState,
  MissionProgressItem,
  OutfitVariant,
  PetSlot,
  PlayerAchievementRecord,
  RewardEventRecord,
  RewardGrantOutcome,
  RewardRuleKey,
  RewardSettingsRecord,
  XpTransactionRecord,
  XpTransactionType,
} from './gamificationTypes';

export const GAMIFICATION_STORAGE_KEY = 'warrior_grade4_gamification_v1';
const INTEGRITY_SALT = 'WQTT_L4_XP_LEDGER_SEAL_2026';

/** Sanitizes any string into a Firestore-safe ID matching ^[a-zA-Z0-9_-]{1,128}$ */
export function sanitizeRewardEventId(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');
  return (cleaned || 'evt_unknown').slice(0, 120);
}

/** Local calendar date key YYYY-MM-DD */
export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** ISO-like week key YYYY-Www */
export function getLocalWeekKey(date: Date = new Date()): string {
  const temp = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayNum = (temp.getDay() + 6) % 7;
  temp.setDate(temp.getDate() - dayNum + 3);
  const firstThursday = new Date(temp.getFullYear(), 0, 4);
  const week =
    1 +
    Math.round(
      ((temp.getTime() - firstThursday.getTime()) / 86400000 -
        3 +
        ((firstThursday.getDay() + 6) % 7)) /
        7,
    );
  return `${temp.getFullYear()}-W${String(week).padStart(2, '0')}`;
}

/** Deterministic lightweight tamper-detection digest (FNV-1a 32-bit hex) */
export function computeLedgerIntegritySeal(
  transactions: XpTransactionRecord[],
  unlockedCosmeticIds: string[],
): string {
  const txDigest = transactions
    .map((t) => `${t.eventId}:${t.type}:${t.xpDelta}:${t.starDelta}`)
    .sort()
    .join('|');
  const cosDigest = [...unlockedCosmeticIds].sort().join(',');
  const payload = `${INTEGRITY_SALT}::${txDigest}::${cosDigest}`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function sortLevelDefinitions(
  levels: LevelDefinitionRecord[],
): LevelDefinitionRecord[] {
  return [...levels].sort((a, b) => a.minXp - b.minXp || a.level - b.level);
}

export function computeLevelProgress(
  totalXp: number,
  levels: LevelDefinitionRecord[] = DEFAULT_LEVEL_DEFINITIONS,
): LevelProgressSummary {
  const sorted = sortLevelDefinitions(
    levels.length > 0 ? levels : DEFAULT_LEVEL_DEFINITIONS,
  );
  const safeXp = Math.max(0, Math.floor(totalXp));
  let currentIdx = 0;
  for (let i = 0; i < sorted.length; i++) {
    if (safeXp >= sorted[i].minXp) {
      currentIdx = i;
    }
  }
  const currentLevelDef = sorted[currentIdx];
  const nextLevelDef = sorted[currentIdx + 1] ?? null;

  if (!nextLevelDef) {
    return {
      currentLevelDef,
      nextLevelDef: null,
      totalXp: safeXp,
      xpIntoCurrentLevel: safeXp - currentLevelDef.minXp,
      xpNeededForNextLevel: 0,
      xpRemainingToNext: 0,
      progressPercent: 100,
      isMaxLevel: true,
    };
  }

  const span = Math.max(1, nextLevelDef.minXp - currentLevelDef.minXp);
  const into = Math.max(0, safeXp - currentLevelDef.minXp);
  const remaining = Math.max(0, nextLevelDef.minXp - safeXp);
  const progressPercent = Math.min(100, Math.max(0, Math.round((into / span) * 100)));

  return {
    currentLevelDef,
    nextLevelDef,
    totalXp: safeXp,
    xpIntoCurrentLevel: into,
    xpNeededForNextLevel: span,
    xpRemainingToNext: remaining,
    progressPercent,
    isMaxLevel: false,
  };
}

export function createInitialGamificationState(
  userId = 'guest_local',
  displayName = 'Chiến binh Tri thức',
): LocalGamificationState {
  const nowIso = new Date().toISOString();
  const unlockedCosmeticIds = ['cosmetic_outfit_default'];
  return {
    version: 1,
    profile: {
      id: userId,
      userId,
      displayName,
      equippedOutfit: 'default',
      equippedAccessory: 'none',
      equippedPet: 'none',
      unlockedCosmeticIds,
      totalXp: 0,
      totalStarsEarned: 0,
      starsSpent: 0,
      currentLevel: 1,
      highestCelebratedLevel: 1,
      unlockedAchievementCount: 0,
      mathLabInteractions: 0,
      simulationInteractions: 0,
      exploredKingdomIds: [],
      activeStudyDates: [],
      retriedWrongCount: 0,
      updatedAtIso: nowIso,
    },
    transactions: [],
    rewardEvents: {},
    playerAchievements: {},
    integritySeal: computeLedgerIntegritySeal([], unlockedCosmeticIds),
  };
}

/**
 * Anti-cheat ledger reconciliation:
 * Recomputes totalXp, totalStarsEarned, starsSpent, and currentLevel strictly from
 * deduplicated xpTransactions and valid Cosmetic catalog costs.
 * Any manual localStorage tampering on raw `profile.totalXp` or `starsSpent` is neutralized!
 */
export function reconcileGamificationState(
  state: LocalGamificationState,
  levels: LevelDefinitionRecord[] = DEFAULT_LEVEL_DEFINITIONS,
): { state: LocalGamificationState; tamperDetected: boolean } {
  const seenEventIds = new Set<string>();
  const cleanTransactions: XpTransactionRecord[] = [];
  for (const tx of state.transactions ?? []) {
    if (!tx || typeof tx.eventId !== 'string') continue;
    const safeId = sanitizeRewardEventId(tx.eventId);
    if (seenEventIds.has(safeId)) continue;
    seenEventIds.add(safeId);
    // Reject absurd unverified client-forged deltas except admin_adjustment
    const isAdminAdj = tx.type === 'admin_adjustment';
    const safeXp = isAdminAdj
      ? Math.max(-5000, Math.min(5000, Math.round(Number(tx.xpDelta) || 0)))
      : Math.max(0, Math.min(500, Math.round(Number(tx.xpDelta) || 0)));
    const safeStars = isAdminAdj
      ? Math.max(-500, Math.min(500, Math.round(Number(tx.starDelta) || 0)))
      : Math.max(0, Math.min(50, Math.round(Number(tx.starDelta) || 0)));
    cleanTransactions.push({
      ...tx,
      id: safeId,
      eventId: safeId,
      xpDelta: safeXp,
      starDelta: safeStars,
    });
  }

  const recomputedXp = Math.max(
    0,
    cleanTransactions.reduce((sum, tx) => sum + tx.xpDelta, 0),
  );
  const recomputedStarsEarned = Math.max(
    0,
    cleanTransactions.reduce((sum, tx) => sum + tx.starDelta, 0),
  );

  const levelSummary = computeLevelProgress(recomputedXp, levels);
  const currentLevel = levelSummary.currentLevelDef.level;

  // Validate unlocked cosmetics: default + level-earned cosmetics + purchased cosmetics covered by stars
  const validCosmeticMap = new Map(COSMETIC_CATALOG.map((c) => [c.id, c]));
  const unlockedSet = new Set<string>(['cosmetic_outfit_default']);

  for (const item of COSMETIC_CATALOG) {
    if (item.unlockLevel && currentLevel >= item.unlockLevel) {
      unlockedSet.add(item.id);
    }
  }

  let verifiedStarsSpent = 0;
  for (const cid of state.profile.unlockedCosmeticIds ?? []) {
    if (unlockedSet.has(cid)) continue;
    const def = validCosmeticMap.get(cid);
    if (!def) continue;
    if (recomputedStarsEarned - verifiedStarsSpent >= def.starCost) {
      unlockedSet.add(cid);
      verifiedStarsSpent += def.starCost;
    }
  }

  const unlockedCosmeticIds = Array.from(unlockedSet);

  // Ensure equipped gear is actually unlocked
  const unlockedValues = new Set(
    unlockedCosmeticIds
      .map((id) => validCosmeticMap.get(id)?.value)
      .filter((v): v is NonNullable<typeof v> => Boolean(v)),
  );
  const safeOutfit: OutfitVariant =
    state.profile.equippedOutfit === 'default' ||
    unlockedValues.has(state.profile.equippedOutfit)
      ? state.profile.equippedOutfit
      : 'default';
  const safeAccessory: AccessorySlot =
    state.profile.equippedAccessory === 'none' ||
    unlockedValues.has(state.profile.equippedAccessory)
      ? state.profile.equippedAccessory
      : 'none';
  const safePet: PetSlot =
    state.profile.equippedPet === 'none' ||
    unlockedValues.has(state.profile.equippedPet)
      ? state.profile.equippedPet
      : 'none';

  const expectedSeal = computeLedgerIntegritySeal(
    cleanTransactions,
    unlockedCosmeticIds,
  );
  const tamperDetected =
    state.profile.totalXp !== recomputedXp ||
    state.profile.totalStarsEarned !== recomputedStarsEarned ||
    state.profile.starsSpent !== verifiedStarsSpent ||
    (Boolean(state.integritySeal) && state.integritySeal !== expectedSeal);

  const nextState: LocalGamificationState = {
    ...state,
    transactions: cleanTransactions,
    profile: {
      ...state.profile,
      equippedOutfit: safeOutfit,
      equippedAccessory: safeAccessory,
      equippedPet: safePet,
      unlockedCosmeticIds,
      totalXp: recomputedXp,
      totalStarsEarned: recomputedStarsEarned,
      starsSpent: verifiedStarsSpent,
      currentLevel,
      highestCelebratedLevel: Math.min(
        currentLevel,
        Math.max(1, state.profile.highestCelebratedLevel || 1),
      ),
      unlockedAchievementCount: Object.keys(state.playerAchievements ?? {}).length,
    },
    integritySeal: expectedSeal,
  };

  return { state: nextState, tamperDetected };
}

export function getAvailableStars(state: LocalGamificationState): number {
  return Math.max(0, state.profile.totalStarsEarned - state.profile.starsSpent);
}

export interface GrantRewardInput {
  eventId: string;
  type: XpTransactionType;
  xpAmount: number;
  starAmount?: number;
  reason: string;
  sourceId?: string;
  subjectId?: string;
  /** Optional repeatable activity bucket key (enforces maxRepeatRewardsPerDay) */
  repeatBucketKey?: string;
  /** Set true for admin preview sessions -> ALWAYS blocked */
  isAdminPreview?: boolean;
  /** Set true if this reward depends on confirmed official score */
  requiresOfficialScore?: boolean;
  isOfficialScoreConfirmed?: boolean;
  /** Admin manual override metadata */
  adminNote?: string;
  actorEmail?: string;
  nowIso?: string;
}

export function grantRewardTransaction(
  rawState: LocalGamificationState,
  input: GrantRewardInput,
  settings: RewardSettingsRecord = DEFAULT_REWARD_SETTINGS,
  levels: LevelDefinitionRecord[] = DEFAULT_LEVEL_DEFINITIONS,
): RewardGrantOutcome {
  const { state } = reconcileGamificationState(rawState, levels);
  const nowIso = input.nowIso ?? new Date().toISOString();
  const safeEventId = sanitizeRewardEventId(input.eventId);
  const isAdminAdjustment = input.type === 'admin_adjustment';

  const recordBlockedEvent = (
    status: RewardEventRecord['status'],
  ): RewardGrantOutcome => {
    const existing = state.rewardEvents[safeEventId];
    const nextEvent: RewardEventRecord = existing
      ? {
          ...existing,
          duplicateAttempts:
            existing.duplicateAttempts + (status === 'blocked_duplicate' ? 1 : 0),
          lastAttemptAtIso: nowIso,
        }
      : {
          id: safeEventId,
          eventId: safeEventId,
          userId: state.profile.userId,
          type: input.type,
          status,
          xpDelta: 0,
          starDelta: 0,
          duplicateAttempts: status === 'blocked_duplicate' ? 1 : 0,
          createdAtIso: nowIso,
          lastAttemptAtIso: nowIso,
        };

    return {
      granted: false,
      status,
      eventId: safeEventId,
      xpAwarded: 0,
      starsAwarded: 0,
      leveledUp: null,
      nextState: {
        ...state,
        rewardEvents: {
          ...state.rewardEvents,
          [safeEventId]: nextEvent,
        },
      },
    };
  };

  // 1. Block Admin Preview strictly
  if (input.isAdminPreview) {
    return recordBlockedEvent('blocked_preview');
  }

  // 2. Global / per-rule toggle check (bypassed only for explicit admin_adjustment)
  if (!isAdminAdjustment) {
    if (!settings.enabled) {
      return recordBlockedEvent('blocked_disabled');
    }
    if (
      input.type in settings.enabledRules &&
      !settings.enabledRules[input.type as RewardRuleKey]
    ) {
      return recordBlockedEvent('blocked_disabled');
    }
  }

  // 3. Official score verification check
  if (input.requiresOfficialScore && !input.isOfficialScoreConfirmed) {
    return recordBlockedEvent('blocked_unverified');
  }

  // 4. Strict Event ID deduplication (prevents reload / double-click / infinite farming)
  const existingEvent = state.rewardEvents[safeEventId];
  const alreadyInLedger = state.transactions.some((tx) => tx.eventId === safeEventId);
  if (existingEvent?.status === 'granted' || alreadyInLedger) {
    return recordBlockedEvent('blocked_duplicate');
  }

  // 5. Daily repeat cap & daily XP cap check (for non-admin transactions)
  const todayKey = getLocalDateKey(new Date(nowIso));
  if (!isAdminAdjustment) {
    const todayTx = state.transactions.filter(
      (tx) =>
        tx.type !== 'admin_adjustment' &&
        getLocalDateKey(new Date(tx.createdAtIso)) === todayKey,
    );
    const todayXpTotal = todayTx.reduce((s, t) => s + Math.max(0, t.xpDelta), 0);
    if (input.xpAmount > 0 && todayXpTotal >= settings.dailyXpCap) {
      return recordBlockedEvent('blocked_cap');
    }

    if (input.repeatBucketKey && settings.maxRepeatRewardsPerDay > 0) {
      const sameBucketTodayCount = todayTx.filter(
        (tx) => tx.type === input.type && tx.sourceId === input.repeatBucketKey,
      ).length;
      if (sameBucketTodayCount >= settings.maxRepeatRewardsPerDay) {
        return recordBlockedEvent('blocked_cap');
      }
    }
  }

  const prevLevel = state.profile.currentLevel;
  const xpAwarded = Math.round(input.xpAmount);
  const starsAwarded = Math.round(input.starAmount ?? 0);

  const txRecord: XpTransactionRecord = {
    id: safeEventId,
    eventId: safeEventId,
    userId: state.profile.userId,
    type: input.type,
    xpDelta: xpAwarded,
    starDelta: starsAwarded,
    reason: input.reason.slice(0, 220),
    sourceId: input.repeatBucketKey ?? input.sourceId,
    subjectId: input.subjectId,
    adminNote: input.adminNote,
    actorEmail: input.actorEmail,
    createdAtIso: nowIso,
  };

  const eventRecord: RewardEventRecord = {
    id: safeEventId,
    eventId: safeEventId,
    userId: state.profile.userId,
    type: input.type,
    status: 'granted',
    xpDelta: xpAwarded,
    starDelta: starsAwarded,
    duplicateAttempts: existingEvent?.duplicateAttempts ?? 0,
    createdAtIso: nowIso,
    lastAttemptAtIso: nowIso,
  };

  const nextTransactions = [txRecord, ...state.transactions];
  const nextRewardEvents: Record<string, RewardEventRecord> = {
    ...state.rewardEvents,
    [safeEventId]: eventRecord,
  };

  // Track active study date when learner completes real study activity
  const activeDatesSet = new Set(state.profile.activeStudyDates);
  if (!isAdminAdjustment) {
    activeDatesSet.add(todayKey);
  }

  let workingState: LocalGamificationState = {
    ...state,
    transactions: nextTransactions,
    rewardEvents: nextRewardEvents,
    profile: {
      ...state.profile,
      activeStudyDates: Array.from(activeDatesSet).sort(),
      updatedAtIso: nowIso,
    },
  };

  // Reconcile to derive new level from ledger
  workingState = reconcileGamificationState(workingState, levels).state;
  const newLevel = workingState.profile.currentLevel;

  let leveledUp: LevelUpCelebrationPayload | null = null;
  if (newLevel > prevLevel && newLevel > workingState.profile.highestCelebratedLevel) {
    const levelDef =
      sortLevelDefinitions(levels).find((l) => l.level === newLevel) ??
      DEFAULT_LEVEL_DEFINITIONS[newLevel - 1] ??
      DEFAULT_LEVEL_DEFINITIONS[0];

    const bonusStars = settings.starRewards.levelUp;
    const lvlEventId = sanitizeRewardEventId(`level_up_L${newLevel}`);

    if (!workingState.rewardEvents[lvlEventId] && bonusStars > 0) {
      const lvlTx: XpTransactionRecord = {
        id: lvlEventId,
        eventId: lvlEventId,
        userId: workingState.profile.userId,
        type: 'level_up_bonus',
        xpDelta: 0,
        starDelta: bonusStars,
        reason: `Thưởng sao thăng cấp Cấp ${newLevel} – ${levelDef.title}`,
        createdAtIso: nowIso,
      };
      workingState = {
        ...workingState,
        transactions: [lvlTx, ...workingState.transactions],
        rewardEvents: {
          ...workingState.rewardEvents,
          [lvlEventId]: {
            id: lvlEventId,
            eventId: lvlEventId,
            userId: workingState.profile.userId,
            type: 'level_up_bonus',
            status: 'granted',
            xpDelta: 0,
            starDelta: bonusStars,
            duplicateAttempts: 0,
            createdAtIso: nowIso,
            lastAttemptAtIso: nowIso,
          },
        },
      };
    }

    const unlockedCosmetic: CosmeticItemDef | null = levelDef.unlockCosmeticId
      ? COSMETIC_CATALOG.find((c) => c.id === levelDef.unlockCosmeticId) ?? null
      : null;

    workingState = {
      ...workingState,
      profile: {
        ...workingState.profile,
        highestCelebratedLevel: newLevel,
      },
    };
    workingState = reconcileGamificationState(workingState, levels).state;

    leveledUp = {
      fromLevel: prevLevel,
      toLevel: newLevel,
      levelDef,
      bonusStars,
      unlockedCosmetic,
    };
  }

  return {
    granted: true,
    status: 'granted',
    eventId: safeEventId,
    xpAwarded,
    starsAwarded,
    leveledUp,
    nextState: workingState,
  };
}

/**
 * Computes real learner metrics from actual sessions, wrong bank, and interaction counters.
 */
export interface RealLearnerMetrics {
  completedSessionsCount: number;
  subjectCompletedCounts: Record<string, number>;
  uniqueExamsCompleted: number;
  uniqueTopicsCompleted: number;
  perfectSelfSessionsCount: number;
  uniqueSubjectsStudied: number;
  masteredWrongCount: number;
  retriedWrongCount: number;
  activeStudyDaysCount: number;
  mathLabInteractions: number;
  simulationInteractions: number;
  exploredKingdomsCount: number;
  todayCompletedCount: number;
  weekCompletedCount: number;
}

export function isSelfEarnedPerfectSession(session: SavedSession): boolean {
  if (session.status !== 'completed') return false;
  if (session.maxScore <= 0 || session.accuracyPercent !== 100) return false;
  const usedStep3 = Object.values(session.hintLevels ?? {}).some((lvl) => lvl >= 3);
  return !usedStep3;
}

export function computeRealLearnerMetrics(
  state: LocalGamificationState,
  sessions: SavedSession[],
  wrongBank: WrongQuestionBankMap,
  now: Date = new Date(),
): RealLearnerMetrics {
  const completed = sessions.filter((s) => s.status === 'completed');
  const subjectCompletedCounts: Record<string, number> = {};
  const uniqueExams = new Set<string>();
  const uniqueTopics = new Set<string>();
  const uniqueSubjects = new Set<string>();
  const studyDates = new Set<string>(state.profile.activeStudyDates);

  let perfectSelfSessionsCount = 0;
  let todayCompletedCount = 0;
  let weekCompletedCount = 0;

  const todayKey = getLocalDateKey(now);
  const weekKey = getLocalWeekKey(now);

  for (const s of completed) {
    subjectCompletedCounts[s.subjectId] =
      (subjectCompletedCounts[s.subjectId] ?? 0) + 1;
    uniqueSubjects.add(s.subjectId);

    if (s.mode === 'exam') uniqueExams.add(s.targetId);
    if (s.mode === 'topic') uniqueTopics.add(s.targetId);
    if (isSelfEarnedPerfectSession(s)) perfectSelfSessionsCount += 1;

    const sDate = new Date(s.updatedAtIso);
    if (!Number.isNaN(sDate.getTime())) {
      const dk = getLocalDateKey(sDate);
      studyDates.add(dk);
      if (dk === todayKey) todayCompletedCount += 1;
      if (getLocalWeekKey(sDate) === weekKey) weekCompletedCount += 1;
    }
  }

  let masteredWrongCount = 0;
  for (const rec of Object.values(wrongBank)) {
    if (rec.status === 'mastered') masteredWrongCount += 1;
  }

  const exploredSet = new Set<string>([
    ...state.profile.exploredKingdomIds,
    ...Array.from(uniqueSubjects),
  ]);

  return {
    completedSessionsCount: completed.length,
    subjectCompletedCounts,
    uniqueExamsCompleted: uniqueExams.size,
    uniqueTopicsCompleted: uniqueTopics.size,
    perfectSelfSessionsCount,
    uniqueSubjectsStudied: uniqueSubjects.size,
    masteredWrongCount,
    retriedWrongCount: Math.max(state.profile.retriedWrongCount, masteredWrongCount),
    activeStudyDaysCount: studyDates.size,
    mathLabInteractions: state.profile.mathLabInteractions,
    simulationInteractions: state.profile.simulationInteractions,
    exploredKingdomsCount: exploredSet.size,
    todayCompletedCount,
    weekCompletedCount,
  };
}

export function getAchievementProgressValue(
  achievement: AchievementDefinitionRecord,
  metrics: RealLearnerMetrics,
): number {
  switch (achievement.conditionType) {
    case 'subject_completed_count':
      return achievement.conditionSubjectId
        ? metrics.subjectCompletedCounts[achievement.conditionSubjectId] ?? 0
        : 0;
    case 'total_completed_sessions':
      return metrics.completedSessionsCount;
    case 'unique_exams_completed':
      return metrics.uniqueExamsCompleted;
    case 'perfect_self_sessions':
      return metrics.perfectSelfSessionsCount;
    case 'unique_topics_completed':
      return metrics.uniqueTopicsCompleted;
    case 'retried_wrong_count':
      return metrics.retriedWrongCount;
    case 'mastered_wrong_count':
      return metrics.masteredWrongCount;
    case 'active_study_days':
      return metrics.activeStudyDaysCount;
    case 'unique_subjects_studied':
      return metrics.uniqueSubjectsStudied;
    case 'math_lab_interactions':
      return metrics.mathLabInteractions;
    case 'simulation_interactions':
      return metrics.simulationInteractions;
    case 'explored_kingdoms':
      return metrics.exploredKingdomsCount;
    default:
      return 0;
  }
}

export function buildMissionsProgress(
  state: LocalGamificationState,
  metrics: RealLearnerMetrics,
  settings: RewardSettingsRecord = DEFAULT_REWARD_SETTINGS,
  now: Date = new Date(),
): { daily: MissionProgressItem; weekly: MissionProgressItem } {
  const todayKey = getLocalDateKey(now);
  const weekKey = getLocalWeekKey(now);
  const dailyEventId = sanitizeRewardEventId(`daily_mission_${todayKey}`);
  const weeklyEventId = sanitizeRewardEventId(`weekly_mission_${weekKey}`);

  const dailyTarget = 1;
  const weeklyTarget = 5;

  const dailyCurrent = Math.min(dailyTarget, metrics.todayCompletedCount);
  const weeklyCurrent = Math.min(weeklyTarget, metrics.weekCompletedCount);

  return {
    daily: {
      id: dailyEventId,
      period: 'daily',
      periodKey: todayKey,
      title: 'Hoàn thành 1 bài luyện tập',
      description: 'Hoàn thành ít nhất 1 bài học, chuyên đề hoặc bộ đề trong ngày hôm nay.',
      currentValue: metrics.todayCompletedCount,
      targetValue: dailyTarget,
      progressPercent: Math.min(100, Math.round((dailyCurrent / dailyTarget) * 100)),
      xpReward: settings.xpRewards.daily_mission_complete,
      starReward: settings.starRewards.dailyMission,
      completed: metrics.todayCompletedCount >= dailyTarget,
      claimed: state.rewardEvents[dailyEventId]?.status === 'granted',
    },
    weekly: {
      id: weeklyEventId,
      period: 'weekly',
      periodKey: weekKey,
      title: 'Nhiệm vụ tuần này: Chinh phục 5 lượt luyện tập',
      description: 'Duy trì nhịp học đều đặn và hoàn thành 5 bài bất kỳ trong tuần.',
      currentValue: metrics.weekCompletedCount,
      targetValue: weeklyTarget,
      progressPercent: Math.min(100, Math.round((weeklyCurrent / weeklyTarget) * 100)),
      xpReward: settings.xpRewards.weekly_mission_complete,
      starReward: settings.starRewards.weeklyMission,
      completed: metrics.weekCompletedCount >= weeklyTarget,
      claimed: state.rewardEvents[weeklyEventId]?.status === 'granted',
    },
  };
}

/**
 * Evaluates all active achievements + daily/weekly missions against real progress.
 * NEVER auto-awards any achievement whose real condition is unmet.
 */
export function evaluateAchievementsAndMissions(params: {
  state: LocalGamificationState;
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  settings?: RewardSettingsRecord;
  levels?: LevelDefinitionRecord[];
  achievements?: AchievementDefinitionRecord[];
  isAdminPreview?: boolean;
  now?: Date;
}): {
  nextState: LocalGamificationState;
  newlyUnlockedAchievements: AchievementDefinitionRecord[];
  leveledUp: LevelUpCelebrationPayload | null;
} {
  const {
    sessions,
    wrongBank,
    settings = DEFAULT_REWARD_SETTINGS,
    levels = DEFAULT_LEVEL_DEFINITIONS,
    achievements = DEFAULT_ACHIEVEMENT_DEFINITIONS,
    isAdminPreview = false,
    now = new Date(),
  } = params;

  let workingState = reconcileGamificationState(params.state, levels).state;
  if (isAdminPreview) {
    return {
      nextState: workingState,
      newlyUnlockedAchievements: [],
      leveledUp: null,
    };
  }

  const nowIso = now.toISOString();
  const metrics = computeRealLearnerMetrics(workingState, sessions, wrongBank, now);
  const newlyUnlockedAchievements: AchievementDefinitionRecord[] = [];
  let latestLevelUp: LevelUpCelebrationPayload | null = null;

  // 1. Evaluate Daily & Weekly Missions
  const missions = buildMissionsProgress(workingState, metrics, settings, now);
  if (missions.daily.completed && !missions.daily.claimed) {
    const res = grantRewardTransaction(
      workingState,
      {
        eventId: missions.daily.id,
        type: 'daily_mission_complete',
        xpAmount: settings.xpRewards.daily_mission_complete,
        starAmount: settings.starRewards.dailyMission,
        reason: `Hoàn thành nhiệm vụ ngày (${missions.daily.periodKey})`,
        nowIso,
      },
      settings,
      levels,
    );
    workingState = res.nextState;
    if (res.leveledUp) latestLevelUp = res.leveledUp;
  }

  if (missions.weekly.completed && !missions.weekly.claimed) {
    const res = grantRewardTransaction(
      workingState,
      {
        eventId: missions.weekly.id,
        type: 'weekly_mission_complete',
        xpAmount: settings.xpRewards.weekly_mission_complete,
        starAmount: settings.starRewards.weeklyMission,
        reason: `Hoàn thành nhiệm vụ tuần (${missions.weekly.periodKey})`,
        nowIso,
      },
      settings,
      levels,
    );
    workingState = res.nextState;
    if (res.leveledUp) latestLevelUp = res.leveledUp;
  }

  // 2. Evaluate all active achievements
  for (const ach of achievements) {
    if (!ach.isActive || ach.status !== 'published') continue;
    if (workingState.playerAchievements[ach.id]) continue;

    const currentVal = getAchievementProgressValue(ach, metrics);
    if (currentVal >= ach.targetValue) {
      const eventId = sanitizeRewardEventId(`ach_${ach.id}`);
      const res = grantRewardTransaction(
        workingState,
        {
          eventId,
          type: 'achievement_unlock',
          xpAmount: ach.xpReward,
          starAmount: ach.starReward,
          reason: `Mở khóa huy hiệu: ${ach.title}`,
          sourceId: ach.id,
          subjectId: ach.conditionSubjectId,
          nowIso,
        },
        settings,
        levels,
      );
      workingState = res.nextState;
      if (res.leveledUp) latestLevelUp = res.leveledUp;

      const paRecord: PlayerAchievementRecord = {
        id: sanitizeRewardEventId(`${workingState.profile.userId}_${ach.id}`),
        userId: workingState.profile.userId,
        achievementId: ach.id,
        code: ach.code,
        title: ach.title,
        group: ach.group,
        unlockedAtIso: nowIso,
        rewardEventId: eventId,
      };
      workingState = {
        ...workingState,
        playerAchievements: {
          ...workingState.playerAchievements,
          [ach.id]: paRecord,
        },
      };
      workingState = reconcileGamificationState(workingState, levels).state;
      newlyUnlockedAchievements.push(ach);
    }
  }

  return {
    nextState: workingState,
    newlyUnlockedAchievements,
    leveledUp: latestLevelUp,
  };
}

/**
 * Deterministic Star Shop purchase (NO money, NO gacha, NO negative stars)
 */
export function unlockCosmeticWithStars(
  rawState: LocalGamificationState,
  cosmeticId: string,
  levels: LevelDefinitionRecord[] = DEFAULT_LEVEL_DEFINITIONS,
): { ok: boolean; error?: string; nextState: LocalGamificationState } {
  const { state } = reconcileGamificationState(rawState, levels);
  const item = COSMETIC_CATALOG.find((c) => c.id === cosmeticId);
  if (!item) {
    return { ok: false, error: 'Không tìm thấy vật phẩm trang trí này.', nextState: state };
  }
  if (state.profile.unlockedCosmeticIds.includes(cosmeticId)) {
    return { ok: false, error: 'Con đã sở hữu vật phẩm này rồi.', nextState: state };
  }
  const availableStars = getAvailableStars(state);
  if (availableStars < item.starCost) {
    return {
      ok: false,
      error: `Cần thêm ${item.starCost - availableStars} sao thưởng để mở khóa.`,
      nextState: state,
    };
  }

  const nextUnlocked = [...state.profile.unlockedCosmeticIds, cosmeticId];
  const updated: LocalGamificationState = {
    ...state,
    profile: {
      ...state.profile,
      unlockedCosmeticIds: nextUnlocked,
      starsSpent: state.profile.starsSpent + item.starCost,
      updatedAtIso: new Date().toISOString(),
    },
    integritySeal: computeLedgerIntegritySeal(state.transactions, nextUnlocked),
  };

  return {
    ok: true,
    nextState: reconcileGamificationState(updated, levels).state,
  };
}

export function equipCosmeticItem(
  rawState: LocalGamificationState,
  slot: 'outfit' | 'accessory' | 'pet',
  value: OutfitVariant | AccessorySlot | PetSlot,
  levels: LevelDefinitionRecord[] = DEFAULT_LEVEL_DEFINITIONS,
): { ok: boolean; nextState: LocalGamificationState } {
  const { state } = reconcileGamificationState(rawState, levels);
  if (value !== 'none' && value !== 'default') {
    const def = COSMETIC_CATALOG.find((c) => c.slot === slot && c.value === value);
    if (!def || !state.profile.unlockedCosmeticIds.includes(def.id)) {
      return { ok: false, nextState: state };
    }
  }

  const nextProfile = {
    ...state.profile,
    equippedOutfit: slot === 'outfit' ? (value as OutfitVariant) : state.profile.equippedOutfit,
    equippedAccessory:
      slot === 'accessory' ? (value as AccessorySlot) : state.profile.equippedAccessory,
    equippedPet: slot === 'pet' ? (value as PetSlot) : state.profile.equippedPet,
    updatedAtIso: new Date().toISOString(),
  };

  return {
    ok: true,
    nextState: {
      ...state,
      profile: nextProfile,
    },
  };
}

function getScopedGamificationKey(uid?: string | null): string {
  const clean = typeof uid === 'string' ? uid.trim() : '';
  return clean ? `${GAMIFICATION_STORAGE_KEY}_${clean}` : GAMIFICATION_STORAGE_KEY;
}

export function loadLocalGamificationState(
  levels: LevelDefinitionRecord[] = DEFAULT_LEVEL_DEFINITIONS,
  uid?: string | null,
): LocalGamificationState {
  if (typeof window === 'undefined') {
    return createInitialGamificationState();
  }
  try {
    const raw = window.localStorage.getItem(getScopedGamificationKey(uid));
    if (!raw) return createInitialGamificationState();
    const parsed = JSON.parse(raw) as LocalGamificationState;
    if (!parsed || !parsed.profile) return createInitialGamificationState();
    return reconcileGamificationState(parsed, levels).state;
  } catch {
    return createInitialGamificationState();
  }
}

export function saveLocalGamificationState(
  state: LocalGamificationState,
  uid?: string | null,
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getScopedGamificationKey(uid), JSON.stringify(state));
  } catch {
    // Ignore storage quota issues safely
  }
}
