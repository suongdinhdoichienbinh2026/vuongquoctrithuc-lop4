import { SubjectId } from '../../types/curriculum';

export type RewardRuleKey =
  | 'first_time_correct'
  | 'self_fix_wrong'
  | 'lesson_complete'
  | 'topic_complete'
  | 'exam_complete'
  | 'perfect_self_score'
  | 'boss_battle_complete'
  | 'daily_mission_complete'
  | 'weekly_mission_complete';

export type XpTransactionType =
  | RewardRuleKey
  | 'quest_reward'
  | 'mini_game_complete'
  | 'simulation_explore'
  | 'achievement_unlock'
  | 'level_up_bonus'
  | 'admin_adjustment';

export type RewardEventStatus =
  | 'granted'
  | 'blocked_duplicate'
  | 'blocked_cap'
  | 'blocked_preview'
  | 'blocked_disabled'
  | 'blocked_unverified';

export type AchievementGroup =
  | 'knowledge'
  | 'study'
  | 'progress'
  | 'exploration';

export type AchievementConditionType =
  | 'subject_completed_count'
  | 'total_completed_sessions'
  | 'unique_exams_completed'
  | 'perfect_self_sessions'
  | 'unique_topics_completed'
  | 'retried_wrong_count'
  | 'mastered_wrong_count'
  | 'active_study_days'
  | 'unique_subjects_studied'
  | 'math_lab_interactions'
  | 'simulation_interactions'
  | 'explored_kingdoms';

export type BadgeTier = 'gold' | 'sky' | 'emerald' | 'violet';

export type OutfitVariant = 'default' | 'royal' | 'explorer_gold';
export type AccessorySlot = 'none' | 'star_crown' | 'halo_crystal' | 'sci_fi_visor';
export type PetSlot = 'none' | 'mini_spark' | 'mini_owl';

export type CosmeticSlot = 'outfit' | 'accessory' | 'pet';

export interface CosmeticItemDef {
  id: string;
  slot: CosmeticSlot;
  value: OutfitVariant | AccessorySlot | PetSlot;
  title: string;
  description: string;
  starCost: number;
  /** Optional level that automatically unlocks this cosmetic for free upon reaching it */
  unlockLevel?: number;
  accentHex: string;
}

export interface RewardSettingsRecord {
  id: string;
  enabled: boolean;
  xpRewards: Record<RewardRuleKey, number>;
  enabledRules: Record<RewardRuleKey, boolean>;
  starRewards: {
    examComplete: number;
    perfectSelfScore: number;
    dailyMission: number;
    weeklyMission: number;
    levelUp: number;
    achievementUnlock: number;
  };
  /** Maximum times the exact same repeatable target can earn completion XP in 1 calendar day */
  maxRepeatRewardsPerDay: number;
  /** Maximum total XP earned per calendar day (anti-farming guard) */
  dailyXpCap: number;
  status: 'published' | 'draft';
  updatedAtIso?: string;
}

export interface LevelDefinitionRecord {
  id: string;
  level: number;
  title: string;
  minXp: number;
  badgeTier: BadgeTier;
  congratsMessage: string;
  unlockCosmeticId?: string;
  status: 'published' | 'draft';
  updatedAtIso?: string;
}

export interface AchievementDefinitionRecord {
  id: string;
  code: string;
  title: string;
  description: string;
  group: AchievementGroup;
  tier: BadgeTier;
  conditionType: AchievementConditionType;
  conditionSubjectId?: SubjectId;
  targetValue: number;
  xpReward: number;
  starReward: number;
  isActive: boolean;
  order: number;
  status: 'published' | 'draft';
  updatedAtIso?: string;
}

export interface PlayerAchievementRecord {
  id: string;
  userId: string;
  achievementId: string;
  code: string;
  title: string;
  group: AchievementGroup;
  unlockedAtIso: string;
  rewardEventId: string;
}

export interface XpTransactionRecord {
  id: string;
  eventId: string;
  userId: string;
  type: XpTransactionType;
  xpDelta: number;
  starDelta: number;
  reason: string;
  sourceId?: string;
  subjectId?: string;
  adminNote?: string;
  actorEmail?: string;
  createdAtIso: string;
}

export interface RewardEventRecord {
  id: string;
  eventId: string;
  userId: string;
  type: XpTransactionType;
  status: RewardEventStatus;
  xpDelta: number;
  starDelta: number;
  duplicateAttempts: number;
  createdAtIso: string;
  lastAttemptAtIso: string;
}

export interface PlayerProfileRecord {
  id: string;
  userId: string;
  displayName: string;
  equippedOutfit: OutfitVariant;
  equippedAccessory: AccessorySlot;
  equippedPet: PetSlot;
  unlockedCosmeticIds: string[];
  totalXp: number;
  totalStarsEarned: number;
  starsSpent: number;
  currentLevel: number;
  highestCelebratedLevel: number;
  unlockedAchievementCount: number;
  mathLabInteractions: number;
  simulationInteractions: number;
  exploredKingdomIds: string[];
  activeStudyDates: string[];
  retriedWrongCount: number;
  updatedAtIso: string;
}

export interface LocalGamificationState {
  version: number;
  profile: PlayerProfileRecord;
  transactions: XpTransactionRecord[];
  rewardEvents: Record<string, RewardEventRecord>;
  playerAchievements: Record<string, PlayerAchievementRecord>;
  /** Tamper detection seal computed over ledger + cosmetics */
  integritySeal: string;
}

export interface LevelProgressSummary {
  currentLevelDef: LevelDefinitionRecord;
  nextLevelDef: LevelDefinitionRecord | null;
  totalXp: number;
  xpIntoCurrentLevel: number;
  xpNeededForNextLevel: number;
  xpRemainingToNext: number;
  progressPercent: number;
  isMaxLevel: boolean;
}

export interface MissionProgressItem {
  id: string;
  period: 'daily' | 'weekly';
  periodKey: string;
  title: string;
  description: string;
  currentValue: number;
  targetValue: number;
  progressPercent: number;
  xpReward: number;
  starReward: number;
  completed: boolean;
  claimed: boolean;
}

export interface LevelUpCelebrationPayload {
  fromLevel: number;
  toLevel: number;
  levelDef: LevelDefinitionRecord;
  bonusStars: number;
  unlockedCosmetic: CosmeticItemDef | null;
}

export interface AchievementUnlockToastPayload {
  achievement: AchievementDefinitionRecord;
  unlockedAtIso: string;
}

export interface RewardGrantOutcome {
  granted: boolean;
  status: RewardEventStatus;
  eventId: string;
  xpAwarded: number;
  starsAwarded: number;
  leveledUp: LevelUpCelebrationPayload | null;
  nextState: LocalGamificationState;
}
