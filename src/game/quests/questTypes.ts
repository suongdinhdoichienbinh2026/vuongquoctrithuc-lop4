import { PracticeMode, SubjectId } from '../../types/curriculum';

export type QuestType =
  | 'daily'
  | 'weekly'
  | 'subject'
  | 'lesson'
  | 'topic'
  | 'wrong_answer'
  | 'simulation'
  | 'achievement'
  | 'special_event';

export type QuestConditionType =
  | 'questions_answered_today'
  | 'lesson_completed_today'
  | 'wrong_fixed_today'
  | 'simulation_explored'
  | 'activity_completed_today'
  | 'weekly_unique_exams'
  | 'weekly_total_sessions'
  | 'subject_sessions_completed'
  | 'specific_lesson_completed'
  | 'specific_topic_completed'
  | 'specific_exam_completed'
  | 'wrong_fixed_total'
  | 'achievements_unlocked'
  | 'perfect_sessions';

export type QuestActionKind =
  | 'start_practice'
  | 'open_catalog'
  | 'open_valley'
  | 'open_progress';

export interface QuestActionTarget {
  kind: QuestActionKind;
  label: string;
  subjectId?: SubjectId;
  practiceMode?: PracticeMode;
  targetId?: string;
  targetTitle?: string;
  questionIds?: string[];
}

export interface QuestDefinitionRecord {
  /** Unique mission identifier */
  missionId: string;
  title: string;
  description: string;
  type: QuestType;
  /** 'all' for cross-subject quests or a real SubjectId */
  subjectId: SubjectId | 'all';
  /** Optional real lessonId, topicId, or examId */
  targetMode?: PracticeMode;
  targetId?: string;
  conditionType: QuestConditionType;
  targetValue: number;
  startAtIso: string;
  endAtIso?: string;
  xpReward: number;
  starReward: number;
  badgeLabel?: string;
  cosmeticRewardId?: string;
  enabled: boolean;
  status: 'published' | 'draft' | 'archived';
  order: number;
  isSystemDefault?: boolean;
  updatedAtIso?: string;
}

export interface PlayerQuestClaimRecord {
  id: string;
  userId: string;
  missionId: string;
  periodKey: string;
  rewardEventId: string;
  xpAwarded: number;
  starsAwarded: number;
  claimedAtIso: string;
}

export interface EvaluatedQuest {
  definition: QuestDefinitionRecord;
  periodKey: string;
  claimEventId: string;
  currentValue: number;
  targetValue: number;
  progressPercent: number;
  progressText: string;
  /** Optional clarification (e.g., unique exams vs total attempts this week) */
  secondaryNote?: string;
  isCompleted: boolean;
  isClaimed: boolean;
  claimedAtIso?: string;
  canClaimNow: boolean;
  isWithinWindow: boolean;
  windowLabel?: string;
  isPersonalized?: boolean;
  personalizedReason?: string;
  action: QuestActionTarget;
}

export interface StudyCalendarDay {
  dateKey: string;
  dayOfWeekLabel: string;
  dayNumber: number;
  monthNumber: number;
  studied: boolean;
  isToday: boolean;
}

export interface StudyRhythmSummary {
  todayDateKey: string;
  weekKey: string;
  weekRangeLabel: string;
  studiedToday: boolean;
  activeDaysThisWeek: number;
  totalStudyDays: number;
  currentGentleStreak: number;
  longestGentleStreak: number;
  calendarDays: StudyCalendarDay[];
  encouragementMessage: string;
  restReminderMessage: string;
}

export interface AdventureMapNode {
  id: string;
  nodeType: 'lesson' | 'topic' | 'exam';
  topicId: string;
  topicTitle: string;
  title: string;
  subtitle: string;
  orderIndex: number;
  questionCount: number;
  totalPoints: number;
  estimatedMinutes: number;
  completedCount: number;
  bestAccuracyPercent: number;
  /** 0..3 stars earned based on real best accuracy */
  starsEarned: 0 | 1 | 2 | 3;
  progressPercent: number;
  status: 'completed' | 'in_progress' | 'available';
  /** Visual gate glow state — NEVER blocks student access */
  portalLit: boolean;
  relatedQuestCount: number;
  hasDraft: boolean;
  questionIds: string[];
}

export interface KingdomAdventureMapData {
  subjectId: SubjectId;
  nodes: AdventureMapNode[];
  completedNodesCount: number;
  totalNodesCount: number;
  totalStarsEarned: number;
  maxStarsPossible: number;
  mapProgressPercent: number;
}

export interface QuestClaimCelebrationPayload {
  missionId: string;
  title: string;
  xpAwarded: number;
  starsAwarded: number;
  badgeLabel?: string;
  cosmeticTitle?: string;
}
