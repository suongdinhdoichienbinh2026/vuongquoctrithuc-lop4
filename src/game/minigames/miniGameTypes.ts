import {
  QuestionGradeResult,
  QuestionType,
  SubjectId,
  UserAnswer,
} from '../../types/curriculum';

export type LiveMiniGameTemplateId =
  | 'racing_knowledge'
  | 'golden_bell'
  | 'junior_millionaire'
  | 'carrot_rabbit';

export type PlannedMiniGameTemplateId =
  | 'galaxy_rescue'
  | 'treasure_hunt'
  | 'knowledge_climb'
  | 'magic_bubbles'
  | 'memory_flip'
  | 'bridge_builder'
  | 'robot_assembly'
  | 'escape_room';

export type MiniGameTemplateId =
  | LiveMiniGameTemplateId
  | PlannedMiniGameTemplateId;

export type MiniGameSourceScope = 'subject' | 'exam' | 'topic' | 'lesson';

export type MiniGameDifficultyFilter = 'all' | 'co_ban' | 'van_dung' | 'nang_cao';

export type MiniGameTimerMode = 'off' | 'relaxed' | 'challenge';

export type MiniGameBotSpeed = 'slow' | 'normal' | 'fast';

export interface MiniGameWinCondition {
  minAccuracyPercent: number;
  label: string;
}

export interface MiniGameRewardConfig {
  completionXp: number;
  victoryBonusXp: number;
  completionStars: number;
  victoryBonusStars: number;
  badgeLabel?: string;
}

export interface MiniGameTemplateDef {
  gameTemplateId: MiniGameTemplateId;
  orderNumber: number;
  name: string;
  tagline: string;
  howToPlay: string;
  implementationStatus: 'live' | 'planned';
  visualTheme: {
    accentColor: string;
    gradientClass: string;
    badgeBgClass: string;
    scoreUnitLabel: string;
    emblemKind: 'car' | 'bell' | 'crown' | 'carrot' | 'planned';
    imageUrl?: string;
  };
  supportedQuestionTypes: QuestionType[];
  defaultQuestionCount: number;
  minQuestionCount: number;
  maxQuestionCount: number;
  /** Default seconds per question when timer is enabled; 0 means timer off by default */
  defaultSecondsPerQuestion: number;
  supportsTimerToggle: boolean;
  winCondition: MiniGameWinCondition;
  rewardConfig: MiniGameRewardConfig;
  feedbackMechanism: string;
  soundTheme: string;
  published: boolean;
}

export interface LiveMiniGameTemplateDef extends MiniGameTemplateDef {
  gameTemplateId: LiveMiniGameTemplateId;
  implementationStatus: 'live';
}

/**
 * Reusable Owner-managed Mini Game Configuration stored in Firestore (/miniGameConfigs/{configId}).
 * Binds any live template to any Subject / Exam / Topic / Lesson without editing code.
 */
export interface MiniGameConfigRecord {
  configId: string;
  gameTemplateId: LiveMiniGameTemplateId;
  title: string;
  description: string;
  subjectId: SubjectId;
  sourceScope: MiniGameSourceScope;
  /** examId, topicId, or lessonId when sourceScope !== 'subject' */
  targetId?: string;
  difficulty: MiniGameDifficultyFilter;
  questionCount: number;
  timerMode: MiniGameTimerMode;
  secondsPerQuestion: number;
  winAccuracyPercent: number;
  /** Game 01 AI robot speed (explicitly labeled as computer rival) */
  botSpeed?: MiniGameBotSpeed;
  /** Game 03 strict mode disables lifelines to uphold exam answer protection */
  strictNoLifelines?: boolean;
  xpReward: number;
  victoryBonusXp: number;
  starReward: number;
  victoryBonusStars: number;
  badgeLabel?: string;
  enabled: boolean;
  status: 'published' | 'draft' | 'archived';
  order: number;
  updatedAtIso?: string;
}

export interface MiniGameLaunchSetup {
  gameTemplateId: LiveMiniGameTemplateId;
  configId?: string;
  title: string;
  subjectId: SubjectId;
  sourceScope: MiniGameSourceScope;
  targetId?: string;
  targetTitle: string;
  difficulty: MiniGameDifficultyFilter;
  questionCount: number;
  timerMode: MiniGameTimerMode;
  secondsPerQuestion: number;
  winAccuracyPercent: number;
  botSpeed: MiniGameBotSpeed;
  strictNoLifelines: boolean;
  xpReward: number;
  victoryBonusXp: number;
  starReward: number;
  victoryBonusStars: number;
  badgeLabel?: string;
  isAdminPreview?: boolean;
}

export interface MiniGameLifelinesState {
  usedFiftyFifty: boolean;
  usedWarriorHint: boolean;
  usedRobotPoll: boolean;
  /** Per-question eliminated option IDs locked once 50:50 is triggered */
  eliminatedOptionIdsByQuestion: Record<string, string[]>;
  /** Per-question hint unlocked via lifeline */
  hintShownByQuestion: Record<string, boolean>;
  /** Per-question robot poll bars */
  robotPollByQuestion: Record<string, Record<string, number>>;
}

/**
 * Persisted active run snapshot.
 * Guarantees locked questionIds and optionOrderMap never change across page reload or resume!
 */
export interface MiniGameRunSnapshot {
  runId: string;
  setup: MiniGameLaunchSetup;
  /** Locked question order for this run */
  questionIds: string[];
  /** Locked option order map for multiple_choice questions */
  optionOrderMap: Record<string, string[]>;
  /** Whether short countdown was auto-disabled due to long reading passage */
  timerAutoRelaxedReason?: string;
  currentIndex: number;
  answers: Record<string, UserAnswer>;
  grades: Record<string, QuestionGradeResult>;
  /** Game-specific score (km, carrots, game-show points) — strictly separate from academic score */
  gameScore: number;
  streak: number;
  bestStreak: number;
  /** Game 01 AI robot distance progress (0..100) */
  botProgressPercent: number;
  /** Game 03 lifeline usage state */
  lifelines: MiniGameLifelinesState;
  status: 'in_progress' | 'completed';
  elapsedSeconds: number;
  startedAtIso: string;
  updatedAtIso: string;
  completedAtIso?: string;
}

export interface MiniGameResultSummary {
  runId: string;
  gameTemplateId: LiveMiniGameTemplateId;
  title: string;
  subjectId: SubjectId;
  targetTitle: string;
  /** Separate game score & unit */
  gameScore: number;
  gameScoreUnit: string;
  /** Knowledge evaluation (separate from game score) */
  correctCount: number;
  wrongCount: number;
  totalCount: number;
  knowledgeAccuracyPercent: number;
  achievedVictory: boolean;
  victoryConditionLabel: string;
  bestStreak: number;
  elapsedSeconds: number;
  wrongQuestionIds: string[];
  xpAwarded: number;
  starsAwarded: number;
  badgeLabel?: string;
  rewardAlreadyClaimed?: boolean;
  isAdminPreview?: boolean;
  completedAtIso: string;
}

/** Cloud Firestore append-only run log (/miniGameRuns/{runId}) */
export interface MiniGameRunRecord {
  id: string;
  runId: string;
  userId: string;
  gameTemplateId: LiveMiniGameTemplateId;
  configId?: string;
  subjectId: SubjectId;
  title: string;
  gameScore: number;
  correctCount: number;
  wrongCount: number;
  totalCount: number;
  knowledgeAccuracyPercent: number;
  achievedVictory: boolean;
  xpAwarded: number;
  starsAwarded: number;
  elapsedSeconds: number;
  completedAtIso: string;
}
