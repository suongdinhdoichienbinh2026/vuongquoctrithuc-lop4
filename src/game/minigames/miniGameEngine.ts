import {
  Question,
  QuestionGradeResult,
  SubjectId,
  UserAnswer,
} from '../../types/curriculum';
import {
  gradeQuestion,
  isFreeFormConvenientCalc,
  shuffleIds,
} from '../../utils/gradingEngine';
import { sanitizeRewardEventId } from '../gamification/gamificationEngine';
import { isLichSuKnttB15B17ExamOnlyQuestion } from '../../data/questionBank/lichSuDiaLiKnttB15B17Helpers';
import { getMiniGameTemplateById } from './miniGameRegistry';
import {
  LiveMiniGameTemplateId,
  MiniGameDifficultyFilter,
  MiniGameLaunchSetup,
  MiniGameLifelinesState,
  MiniGameResultSummary,
  MiniGameRunRecord,
  MiniGameRunSnapshot,
  MiniGameSourceScope,
} from './miniGameTypes';

export const ACTIVE_MINIGAME_RUN_KEY = 'vqtt_minigame_active_run_v1';
export const LOCAL_MINIGAME_RUNS_KEY = 'vqtt_minigame_runs_history_v1';

/**
 * Threshold above which a reading passage is considered "long" and must NOT
 * have a stressful short countdown enforced (Section 16 rule).
 */
export const LONG_PASSAGE_CHAR_THRESHOLD = 220;

export interface CompatibleQuestionPoolResult {
  questions: Question[];
  hasLongPassage: boolean;
  excludedEssayCount: number;
}

/**
 * Queries strictly from the real approved/published curriculum question bank.
 * - Never invents a separate game question bank
 * - Never includes `essay` or multi-step `word_problem` in fast mini games
 * - Filters cleanly by template's supportedQuestionTypes + subject + scope + difficulty
 */
export function filterCompatibleQuestions(params: {
  allQuestions: Question[];
  templateId: LiveMiniGameTemplateId;
  subjectId: SubjectId;
  sourceScope: MiniGameSourceScope;
  targetId?: string;
  difficulty: MiniGameDifficultyFilter;
}): CompatibleQuestionPoolResult {
  const { allQuestions, templateId, subjectId, sourceScope, targetId, difficulty } = params;
  const tpl = getMiniGameTemplateById(templateId);
  if (!tpl) {
    return { questions: [], hasLongPassage: false, excludedEssayCount: 0 };
  }

  const supported = new Set(tpl.supportedQuestionTypes);

  // Step 1: Scope filter (subject + optional exam / topic / lesson)
  const scoped = allQuestions.filter((q) => {
    if (q.subjectId !== subjectId) return false;
    if (sourceScope === 'exam' && targetId) {
      return q.examIds.includes(targetId);
    }
    if (sourceScope === 'topic' && targetId) {
      return q.topicId === targetId && !isLichSuKnttB15B17ExamOnlyQuestion(q);
    }
    if (sourceScope === 'lesson' && targetId) {
      return q.lessonId === targetId && !isLichSuKnttB15B17ExamOnlyQuestion(q);
    }
    return true;
  });

  // Step 2: Count excluded essays / word problems so we can be transparent to teacher/student
  let excludedEssayCount = 0;
  const typeCompatible: Question[] = [];
  for (const q of scoped) {
    if (
      q.type === 'essay' ||
      q.type === 'word_problem' ||
      (q.type === 'convenient_calc' && isFreeFormConvenientCalc(q))
    ) {
      excludedEssayCount++;
      continue;
    }
    if (supported.has(q.type)) {
      typeCompatible.push(q);
    }
  }

  // Step 3: Optional difficulty filter (gracefully falls back to full compatible pool if empty)
  let finalPool = typeCompatible;
  if (difficulty !== 'all') {
    const byDiff = typeCompatible.filter((q) => q.difficulty === difficulty);
    if (byDiff.length > 0) {
      finalPool = byDiff;
    }
  }

  // Deduplicate by question.id (guarantees zero duplicates inside a single run)
  const seen = new Set<string>();
  const uniquePool: Question[] = [];
  for (const q of finalPool) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      uniquePool.push(q);
    }
  }

  const hasLongPassage = uniquePool.some(
    (q) => (q.contextPassage?.trim().length ?? 0) >= LONG_PASSAGE_CHAR_THRESHOLD,
  );

  return {
    questions: uniquePool,
    hasLongPassage,
    excludedEssayCount,
  };
}

export function createEmptyLifelines(): MiniGameLifelinesState {
  return {
    usedFiftyFifty: false,
    usedWarriorHint: false,
    usedRobotPoll: false,
    eliminatedOptionIdsByQuestion: {},
    hintShownByQuestion: {},
    robotPollByQuestion: {},
  };
}

/**
 * Creates a brand-new Mini Game Run Snapshot with safely shuffled, non-repeating
 * question order and locked optionOrderMap.
 */
export function createMiniGameRun(params: {
  setup: MiniGameLaunchSetup;
  compatibleQuestions: Question[];
}): MiniGameRunSnapshot {
  const { setup, compatibleQuestions } = params;
  const uniqueIds = Array.from(new Set(compatibleQuestions.map((q) => q.id)));
  const shuffledIds = shuffleIds(uniqueIds);
  const clampedCount = Math.max(
    1,
    Math.min(setup.questionCount, shuffledIds.length),
  );
  const selectedIds = shuffledIds.slice(0, clampedCount);

  const qMap = new Map<string, Question>();
  for (const q of compatibleQuestions) {
    qMap.set(q.id, q);
  }

  // Lock shuffled option/item order for interactive questions
  const optionOrderMap: Record<string, string[]> = {};
  let hasLongPassageInRun = false;
  let hasInteractiveTypingOrMatching = false;
  for (const qId of selectedIds) {
    const q = qMap.get(qId);
    if (!q) continue;
    if ((q.contextPassage?.trim().length ?? 0) >= LONG_PASSAGE_CHAR_THRESHOLD) {
      hasLongPassageInRun = true;
    }
    if (
      q.type === 'convenient_calc' ||
      q.type === 'sentence_order' ||
      q.type === 'matching_pairs'
    ) {
      hasInteractiveTypingOrMatching = true;
    }
    if (q.type === 'multiple_choice') {
      optionOrderMap[qId] = shuffleIds(q.options.map((o) => o.id), true);
    } else if (q.type === 'multi_part_choice') {
      optionOrderMap[qId] = shuffleIds(q.statements.map((s) => s.id), true);
    } else if (q.type === 'matching_pairs') {
      optionOrderMap[qId] = shuffleIds(q.pairs.map((p) => p.id), true);
    } else if (q.type === 'sentence_order') {
      optionOrderMap[qId] = shuffleIds(
        q.words.map((_, idx) => String(idx)),
        true,
      );
    }
  }

  // Enforce Section 16: never apply a stressful short countdown to long reading passages or typing/matching items
  const effectiveSetup: MiniGameLaunchSetup = { ...setup, questionCount: selectedIds.length };
  let timerAutoRelaxedReason: string | undefined;
  if (
    (hasLongPassageInRun || hasInteractiveTypingOrMatching) &&
    effectiveSetup.timerMode !== 'off' &&
    effectiveSetup.secondsPerQuestion > 0 &&
    effectiveSetup.secondsPerQuestion < 45
  ) {
    effectiveSetup.timerMode = 'off';
    effectiveSetup.secondsPerQuestion = 0;
    timerAutoRelaxedReason = hasLongPassageInRun
      ? 'Lượt chơi có bài đọc dài nên hệ thống tự tắt đếm ngược ngắn để con đọc kỹ và hiểu sâu.'
      : 'Lượt chơi có câu điền từ / sắp xếp câu / nối cặp nên hệ thống tự tắt đếm ngược ngắn để con làm cẩn thận.';
  }

  const nowIso = new Date().toISOString();
  const runId = sanitizeRewardEventId(
    `mg_${setup.gameTemplateId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
  );

  return {
    runId,
    setup: effectiveSetup,
    questionIds: selectedIds,
    optionOrderMap,
    timerAutoRelaxedReason,
    currentIndex: 0,
    answers: {},
    grades: {},
    gameScore: 0,
    streak: 0,
    bestStreak: 0,
    botProgressPercent: 0,
    lifelines: createEmptyLifelines(),
    status: 'in_progress',
    elapsedSeconds: 0,
    startedAtIso: nowIso,
    updatedAtIso: nowIso,
  };
}

/**
 * Grades a learner answer using the existing verified `gradeQuestion` Scoring Engine.
 * Never reveals answers beforehand and never alters source question rubric.
 */
export function gradeMiniGameAnswer(
  question: Question,
  answer: UserAnswer,
): QuestionGradeResult {
  return gradeQuestion(question, answer);
}

/**
 * Calculates game-specific points for a single answered question.
 * Game score is strictly separate from academic knowledge accuracy.
 */
export function computeGameScoreDelta(params: {
  templateId: LiveMiniGameTemplateId;
  isCorrect: boolean;
  nextStreak: number;
  questionIndex: number;
  totalQuestions: number;
}): number {
  const { templateId, isCorrect, nextStreak, questionIndex } = params;
  if (!isCorrect) return 0;

  switch (templateId) {
    case 'racing_knowledge': {
      // Base 100 speed points + Turbo streak bonus
      return 100 + (nextStreak >= 2 ? Math.min(100, (nextStreak - 1) * 25) : 0);
    }
    case 'golden_bell': {
      return 100 + Math.min(50, nextStreak * 10);
    }
    case 'junior_millionaire': {
      // Escalating non-monetary knowledge milestone points (never real money!)
      const ladder = [
        100, 200, 300, 500, 1000,
        1500, 2000, 3000, 4000, 5000,
        6500, 8000, 10000, 12500, 15000,
      ];
      return ladder[Math.min(questionIndex, ladder.length - 1)] ?? 1000;
    }
    case 'carrot_rabbit': {
      // 1 carrot per correct bed, +1 Golden Carrot bonus on 3+ streak
      return nextStreak >= 3 ? 2 : 1;
    }
  }
}

/**
 * Advances the AI Robot rival progress for Game 01 (Đua xe Tri thức).
 * Rival is strictly a configurable computer bot — never impersonates a real student.
 */
export function computeBotStepPercent(
  botSpeed: MiniGameLaunchSetup['botSpeed'],
  totalQuestions: number,
): number {
  const safeTotal = Math.max(1, totalQuestions);
  const baseStep = 100 / safeTotal;
  const multiplier = botSpeed === 'slow' ? 0.68 : botSpeed === 'fast' ? 0.96 : 0.82;
  return Math.round(baseStep * multiplier * 10) / 10;
}

/**
 * Safe 50:50 lifeline for Game 03: eliminates 2 WRONG option IDs while never leaking
 * the correct option before the student answers.
 */
export function computeFiftyFiftyEliminatedIds(
  question: Question,
  lockedOptionIds?: string[],
): string[] {
  if (question.type !== 'multiple_choice') return [];
  const optionIds = lockedOptionIds ?? question.options.map((o) => o.id);
  const wrongIds = optionIds.filter((id) => id !== question.correctOptionId);
  if (wrongIds.length <= 1) return [];
  const shuffledWrong = shuffleIds(wrongIds);
  const removeCount = Math.min(
    Math.max(2, Math.floor(optionIds.length / 2)),
    wrongIds.length - 1,
  );
  return shuffledWrong.slice(0, removeCount);
}

/**
 * Simulated Robot Assistant poll for Game 03 (clearly framed as an educational estimate,
 * not a guaranteed answer leak!).
 */
export function computeRobotAssistantPoll(
  question: Question,
  optionIds: string[],
  eliminatedIds: string[] = [],
): Record<string, number> {
  if (question.type !== 'multiple_choice') return {};
  const activeIds = optionIds.filter((id) => !eliminatedIds.includes(id));
  if (activeIds.length === 0) return {};

  // Friendly guidance weighting (~62-72% on correct option, rest distributed)
  const correctShare = activeIds.length === 2 ? 68 : 62;
  const remainder = 100 - correctShare;
  const wrongActive = activeIds.filter((id) => id !== question.correctOptionId);

  const poll: Record<string, number> = {};
  for (const id of optionIds) {
    poll[id] = 0;
  }

  if (activeIds.includes(question.correctOptionId)) {
    poll[question.correctOptionId] = correctShare;
  }

  let left = remainder;
  wrongActive.forEach((id, idx) => {
    if (idx === wrongActive.length - 1) {
      poll[id] = Math.max(0, left);
    } else {
      const share = Math.max(4, Math.floor(remainder / wrongActive.length));
      poll[id] = share;
      left -= share;
    }
  });

  return poll;
}

export function buildMiniGameRewardEventId(runId: string): string {
  return sanitizeRewardEventId(`minigame_reward_${runId}`);
}

/**
 * Builds the complete result summary separating Game Score from Academic Knowledge Result.
 */
export function computeMiniGameResult(params: {
  run: MiniGameRunSnapshot;
  xpAwarded: number;
  starsAwarded: number;
  rewardAlreadyClaimed?: boolean;
}): MiniGameResultSummary {
  const { run, xpAwarded, starsAwarded, rewardAlreadyClaimed } = params;
  const tpl = getMiniGameTemplateById(run.setup.gameTemplateId);
  const totalCount = run.questionIds.length;

  let correctCount = 0;
  const wrongQuestionIds: string[] = [];

  for (const qId of run.questionIds) {
    const grade = run.grades[qId];
    if (grade && grade.status === 'correct') {
      correctCount++;
    } else {
      wrongQuestionIds.push(qId);
    }
  }

  const wrongCount = totalCount - correctCount;
  const knowledgeAccuracyPercent =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const winThreshold = run.setup.winAccuracyPercent;
  const achievedVictory =
    totalCount > 0 && knowledgeAccuracyPercent >= winThreshold;

  return {
    runId: run.runId,
    gameTemplateId: run.setup.gameTemplateId,
    title: run.setup.title,
    subjectId: run.setup.subjectId,
    targetTitle: run.setup.targetTitle,
    gameScore: run.gameScore,
    gameScoreUnit: tpl?.visualTheme.scoreUnitLabel ?? 'điểm game',
    correctCount,
    wrongCount,
    totalCount,
    knowledgeAccuracyPercent,
    achievedVictory,
    victoryConditionLabel:
      tpl?.winCondition.label ?? `Đạt từ ${winThreshold}% câu trả lời đúng`,
    bestStreak: run.bestStreak,
    elapsedSeconds: run.elapsedSeconds,
    wrongQuestionIds,
    xpAwarded,
    starsAwarded,
    badgeLabel: achievedVictory ? run.setup.badgeLabel : undefined,
    rewardAlreadyClaimed,
    isAdminPreview: run.setup.isAdminPreview,
    completedAtIso: run.completedAtIso ?? new Date().toISOString(),
  };
}

function getScopedActiveMiniGameKey(uid?: string | null): string {
  const clean = typeof uid === 'string' ? uid.trim() : '';
  return clean ? `${ACTIVE_MINIGAME_RUN_KEY}_${clean}` : ACTIVE_MINIGAME_RUN_KEY;
}

function getScopedMiniGameRunsKey(uid?: string | null): string {
  const clean = typeof uid === 'string' ? uid.trim() : '';
  return clean ? `${LOCAL_MINIGAME_RUNS_KEY}_${clean}` : LOCAL_MINIGAME_RUNS_KEY;
}

export function loadActiveMiniGameRun(uid?: string | null): MiniGameRunSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getScopedActiveMiniGameKey(uid));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MiniGameRunSnapshot;
    if (
      parsed &&
      typeof parsed.runId === 'string' &&
      Array.isArray(parsed.questionIds) &&
      parsed.questionIds.length > 0 &&
      parsed.status === 'in_progress'
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveActiveMiniGameRun(
  run: MiniGameRunSnapshot | null,
  uid?: string | null,
): void {
  if (typeof window === 'undefined') return;
  try {
    if (!run || run.setup.isAdminPreview) {
      if (!run) window.localStorage.removeItem(getScopedActiveMiniGameKey(uid));
      return;
    }
    window.localStorage.setItem(getScopedActiveMiniGameKey(uid), JSON.stringify(run));
  } catch {
    // ignore storage quota failures
  }
}

export function loadLocalMiniGameRuns(uid?: string | null): MiniGameRunRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(getScopedMiniGameRunsKey(uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MiniGameRunRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalMiniGameRun(
  record: MiniGameRunRecord,
  uid?: string | null,
): MiniGameRunRecord[] {
  const existing = loadLocalMiniGameRuns(uid).filter((r) => r.runId !== record.runId);
  const next = [record, ...existing].slice(0, 60);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(getScopedMiniGameRunsKey(uid), JSON.stringify(next));
    } catch {
      // ignore storage quota failures
    }
  }
  return next;
}

export function mergeLocalMiniGameRuns(
  incomingRuns: MiniGameRunRecord[],
  uid?: string | null,
): MiniGameRunRecord[] {
  const existing = loadLocalMiniGameRuns(uid);
  const byRunId = new Map<string, MiniGameRunRecord>();
  for (const r of existing) {
    byRunId.set(r.runId, r);
  }
  for (const r of incomingRuns) {
    if (!byRunId.has(r.runId)) {
      byRunId.set(r.runId, r);
    }
  }
  const merged = Array.from(byRunId.values())
    .sort((a, b) => b.completedAtIso.localeCompare(a.completedAtIso))
    .slice(0, 60);

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(getScopedMiniGameRunsKey(uid), JSON.stringify(merged));
    } catch {
      // ignore storage quota failures
    }
  }
  return merged;
}
