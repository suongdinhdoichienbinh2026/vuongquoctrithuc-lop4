import {
  ExamMeta,
  LessonMeta,
  Question,
  SavedSession,
  SubjectId,
  SubjectMeta,
  TopicMeta,
} from '../../types/curriculum';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { isLichSuKnttB15B17ExamOnlyQuestion } from '../../data/questionBank/lichSuDiaLiKnttB15B17Helpers';
import {
  isSelfEarnedPerfectSession,
  sanitizeRewardEventId,
} from '../gamification/gamificationEngine';
import { LocalGamificationState } from '../gamification/gamificationTypes';
import {
  AdventureMapNode,
  EvaluatedQuest,
  KingdomAdventureMapData,
  PlayerQuestClaimRecord,
  QuestActionTarget,
  QuestDefinitionRecord,
} from './questTypes';
import {
  getVietnamDateKey,
  getVietnamWeekRange,
  isIsoInVietnamDate,
  isIsoInVietnamWeek,
} from './vietnamTime';

export interface QuestCurriculumSlice {
  subjects: SubjectMeta[];
  exams: ExamMeta[];
  topics: TopicMeta[];
  lessons: LessonMeta[];
  questions: Question[];
}

export function getQuestPeriodKey(
  def: QuestDefinitionRecord,
  now: Date = new Date(),
): string {
  if (def.type === 'daily') {
    return getVietnamDateKey(now);
  }
  if (def.type === 'weekly') {
    return getVietnamWeekRange(now).weekKey;
  }
  return 'lifetime';
}

export function buildQuestClaimEventId(missionId: string, periodKey: string): string {
  return sanitizeRewardEventId(`quest_claim_${missionId}_${periodKey}`);
}

export function isQuestWithinTimeWindow(
  def: QuestDefinitionRecord,
  now: Date = new Date(),
): { within: boolean; windowLabel?: string } {
  const nowMs = now.getTime();
  const startMs = def.startAtIso ? Date.parse(def.startAtIso) : NaN;
  const endMs = def.endAtIso ? Date.parse(def.endAtIso) : NaN;

  if (!Number.isNaN(startMs) && nowMs < startMs) {
    return {
      within: false,
      windowLabel: `Mở từ ${getVietnamDateKey(new Date(startMs))}`,
    };
  }
  if (!Number.isNaN(endMs) && nowMs > endMs) {
    return {
      within: false,
      windowLabel: `Đã kết thúc (${getVietnamDateKey(new Date(endMs))})`,
    };
  }

  if (def.type === 'weekly') {
    return { within: true, windowLabel: getVietnamWeekRange(now).rangeLabel };
  }
  if (def.type === 'daily') {
    const dk = getVietnamDateKey(now);
    const [, m, d] = dk.split('-');
    return { within: true, windowLabel: `Hôm nay (${d}/${m} · Giờ VN)` };
  }
  if (!Number.isNaN(endMs)) {
    const [, m, d] = getVietnamDateKey(new Date(endMs)).split('-');
    return { within: true, windowLabel: `Đến hết ngày ${d}/${m}` };
  }
  return { within: true };
}

/**
 * Guarantees every "Thực hiện nhiệm vụ" button routes to a real existing screen or session.
 */
export function resolveSafeQuestAction(
  def: QuestDefinitionRecord,
  curriculum: QuestCurriculumSlice,
  wrongBank: WrongQuestionBankMap,
): QuestActionTarget {
  const subjectFilter = def.subjectId !== 'all' ? def.subjectId : undefined;
  const firstActiveSubject =
    (subjectFilter
      ? curriculum.subjects.find((s) => s.id === subjectFilter)
      : curriculum.subjects.find((s) =>
          curriculum.questions.some((q) => q.subjectId === s.id),
        )) ?? curriculum.subjects[0];

  // 1. Wrong answer quests -> Thung lũng Rèn luyện if mistakes exist, otherwise practice catalog
  if (
    def.type === 'wrong_answer' ||
    def.conditionType === 'wrong_fixed_today' ||
    def.conditionType === 'wrong_fixed_total'
  ) {
    const pendingWrong = Object.values(wrongBank).filter(
      (r) => r.status === 'needs_review' && (!subjectFilter || r.subjectId === subjectFilter),
    );
    if (pendingWrong.length > 0) {
      return {
        kind: 'open_valley',
        label: 'Vào Thung lũng Rèn luyện',
        subjectId: subjectFilter,
      };
    }
    return {
      kind: 'open_valley',
      label: 'Mở Thung lũng Rèn luyện',
      subjectId: subjectFilter,
    };
  }

  // 2. Achievement quests -> Hồ sơ Thành tích
  if (def.type === 'achievement' || def.conditionType === 'achievements_unlocked') {
    return {
      kind: 'open_progress',
      label: 'Xem danh sách Huy hiệu',
    };
  }

  // 3. Simulation / Math Lab quests -> launch real Math/Science visual questions directly!
  if (def.type === 'simulation' || def.conditionType === 'simulation_explored') {
    const mathOrSciQs = curriculum.questions.filter(
      (q) =>
        (q.subjectId === 'toan' || q.subjectId === 'khoa_hoc') &&
        (Boolean(q.angleDiagram || q.imageUrl) || q.subjectId === 'toan'),
    );
    const chosen = mathOrSciQs.slice(0, 6);
    if (chosen.length > 0) {
      return {
        kind: 'start_practice',
        label: 'Mở Math Lab & Mô phỏng',
        subjectId: chosen[0].subjectId,
        practiceMode: 'lesson',
        targetId: chosen[0].lessonId || 'math_lab_quest',
        targetTitle: 'Khám phá Math Lab & Mô phỏng trực quan',
        questionIds: chosen.map((q) => q.id),
      };
    }
    return {
      kind: 'open_catalog',
      label: 'Mở Vương quốc Toán học',
      subjectId: 'toan',
    };
  }

  // 4. Specific Lesson
  if (def.conditionType === 'specific_lesson_completed' && def.targetId) {
    const lesson = curriculum.lessons.find((l) => l.id === def.targetId);
    if (lesson) {
      const qs = curriculum.questions.filter(
        (q) => q.lessonId === lesson.id && !isLichSuKnttB15B17ExamOnlyQuestion(q),
      );
      if (qs.length > 0) {
        return {
          kind: 'start_practice',
          label: 'Vào bài học ngay',
          subjectId: lesson.subjectId,
          practiceMode: 'lesson',
          targetId: lesson.id,
          targetTitle: lesson.title,
          questionIds: qs.map((q) => q.id),
        };
      }
    }
  }

  // 5. Specific Topic
  if (def.conditionType === 'specific_topic_completed' && def.targetId) {
    const topic = curriculum.topics.find((t) => t.id === def.targetId);
    if (topic) {
      const qs = curriculum.questions.filter(
        (q) => q.topicId === topic.id && !isLichSuKnttB15B17ExamOnlyQuestion(q),
      );
      if (qs.length > 0) {
        return {
          kind: 'start_practice',
          label: 'Luyện chuyên đề ngay',
          subjectId: topic.subjectId,
          practiceMode: 'topic',
          targetId: topic.id,
          targetTitle: topic.title,
          questionIds: qs.map((q) => q.id),
        };
      }
    }
  }

  // 6. Specific Exam
  if (def.conditionType === 'specific_exam_completed' && def.targetId) {
    const exam = curriculum.exams.find((e) => e.id === def.targetId);
    if (exam) {
      const qs = curriculum.questions.filter((q) => q.examIds.includes(exam.id));
      if (qs.length > 0) {
        return {
          kind: 'start_practice',
          label: 'Làm bộ đề ngay',
          subjectId: exam.subjectId,
          practiceMode: 'exam',
          targetId: exam.id,
          targetTitle: exam.title,
          questionIds: qs.map((q) => q.id),
        };
      }
    }
  }

  // 7. Generic Lesson / Exam / Subject fallback -> Catalog at real subject & mode
  return {
    kind: 'open_catalog',
    label:
      def.conditionType === 'weekly_unique_exams'
        ? 'Chọn bộ đề luyện tập'
        : def.conditionType === 'lesson_completed_today'
          ? 'Chọn bài học hôm nay'
          : firstActiveSubject && subjectFilter
            ? `Mở môn ${firstActiveSubject.name}`
            : 'Mở mục lục học tập',
    subjectId: firstActiveSubject?.id ?? 'toan',
    practiceMode:
      def.targetMode ??
      (def.conditionType === 'weekly_unique_exams'
        ? 'exam'
        : def.conditionType === 'lesson_completed_today'
          ? 'lesson'
          : 'exam'),
  };
}

/**
 * Computes real progress for a single QuestDefinition from actual sessions,
 * wrong-question bank, and gamification state (using Asia/Ho_Chi_Minh timezone).
 */
export function evaluateSingleQuest(params: {
  definition: QuestDefinitionRecord;
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  gamificationState: LocalGamificationState;
  claims: Record<string, PlayerQuestClaimRecord>;
  curriculum: QuestCurriculumSlice;
  now?: Date;
  isPersonalized?: boolean;
  personalizedReason?: string;
}): EvaluatedQuest {
  const {
    definition: def,
    sessions,
    wrongBank,
    gamificationState,
    claims,
    curriculum,
    isPersonalized,
    personalizedReason,
  } = params;
  const now = params.now ?? new Date();
  const vnToday = getVietnamDateKey(now);
  const vnWeek = getVietnamWeekRange(now);
  const periodKey = getQuestPeriodKey(def, now);
  const claimEventId = buildQuestClaimEventId(def.missionId, periodKey);
  const { within: isWithinWindow, windowLabel } = isQuestWithinTimeWindow(def, now);

  const completedSessions = sessions.filter((s) => s.status === 'completed');
  const subjectMatches = (sid: SubjectId) =>
    def.subjectId === 'all' || def.subjectId === sid;

  let currentValue = 0;
  let secondaryNote: string | undefined;

  switch (def.conditionType) {
    case 'questions_answered_today': {
      // Count distinct answered questions across sessions touched today in VN timezone
      const todayAnsweredIds = new Set<string>();
      for (const s of sessions) {
        if (!subjectMatches(s.subjectId)) continue;
        if (isIsoInVietnamDate(s.updatedAtIso, vnToday)) {
          for (const qId of Object.keys(s.answers ?? {})) {
            todayAnsweredIds.add(qId);
          }
        }
      }
      currentValue = todayAnsweredIds.size;
      break;
    }

    case 'lesson_completed_today': {
      currentValue = completedSessions.filter(
        (s) =>
          s.mode === 'lesson' &&
          subjectMatches(s.subjectId) &&
          isIsoInVietnamDate(s.updatedAtIso, vnToday),
      ).length;
      break;
    }

    case 'wrong_fixed_today': {
      currentValue = Object.values(wrongBank).filter(
        (r) =>
          r.status === 'mastered' &&
          subjectMatches(r.subjectId) &&
          Boolean(r.lastMasteredAtIso && isIsoInVietnamDate(r.lastMasteredAtIso, vnToday)),
      ).length;
      break;
    }

    case 'simulation_explored': {
      currentValue =
        (gamificationState.profile.mathLabInteractions ?? 0) +
        (gamificationState.profile.simulationInteractions ?? 0);
      break;
    }

    case 'activity_completed_today': {
      currentValue = completedSessions.filter(
        (s) => subjectMatches(s.subjectId) && isIsoInVietnamDate(s.updatedAtIso, vnToday),
      ).length;
      break;
    }

    case 'weekly_unique_exams': {
      // STRICT distinction: unique exam targetIds vs total exam attempts in Mon–Sun Asia/Ho_Chi_Minh
      const weeklyExams = completedSessions.filter(
        (s) =>
          s.mode === 'exam' &&
          subjectMatches(s.subjectId) &&
          isIsoInVietnamWeek(s.updatedAtIso, vnWeek),
      );
      const uniqueExamIds = new Set(weeklyExams.map((s) => s.targetId));
      currentValue = uniqueExamIds.size;
      secondaryNote = `Bộ đề khác nhau tuần này: ${uniqueExamIds.size}/${def.targetValue} · Tổng lượt luyện đề tuần này: ${weeklyExams.length} lượt`;
      break;
    }

    case 'weekly_total_sessions': {
      const weeklyAll = completedSessions.filter(
        (s) => subjectMatches(s.subjectId) && isIsoInVietnamWeek(s.updatedAtIso, vnWeek),
      );
      const uniqueTargets = new Set(weeklyAll.map((s) => `${s.mode}_${s.targetId}`)).size;
      currentValue = weeklyAll.length;
      secondaryNote = `Tổng lượt học tuần này: ${weeklyAll.length} lượt (trên ${uniqueTargets} nội dung khác nhau)`;
      break;
    }

    case 'subject_sessions_completed': {
      currentValue = completedSessions.filter((s) => subjectMatches(s.subjectId)).length;
      break;
    }

    case 'specific_lesson_completed': {
      currentValue = completedSessions.filter(
        (s) => s.mode === 'lesson' && (!def.targetId || s.targetId === def.targetId),
      ).length;
      break;
    }

    case 'specific_topic_completed': {
      currentValue = completedSessions.filter(
        (s) => s.mode === 'topic' && (!def.targetId || s.targetId === def.targetId),
      ).length;
      break;
    }

    case 'specific_exam_completed': {
      currentValue = completedSessions.filter(
        (s) => s.mode === 'exam' && (!def.targetId || s.targetId === def.targetId),
      ).length;
      break;
    }

    case 'wrong_fixed_total': {
      currentValue = Object.values(wrongBank).filter(
        (r) => r.status === 'mastered' && subjectMatches(r.subjectId),
      ).length;
      break;
    }

    case 'achievements_unlocked': {
      currentValue = Object.keys(gamificationState.playerAchievements ?? {}).length;
      break;
    }

    case 'perfect_sessions': {
      currentValue = completedSessions.filter(
        (s) => subjectMatches(s.subjectId) && isSelfEarnedPerfectSession(s),
      ).length;
      break;
    }
  }

  const targetValue = Math.max(1, Math.round(def.targetValue));
  const clampedCurrent = Math.min(currentValue, targetValue);
  const progressPercent = Math.min(100, Math.round((clampedCurrent / targetValue) * 100));
  const isCompleted = currentValue >= targetValue;

  const existingClaim =
    claims[claimEventId] ??
    (gamificationState.rewardEvents[claimEventId]?.status === 'granted'
      ? {
          id: claimEventId,
          userId: gamificationState.profile.userId,
          missionId: def.missionId,
          periodKey,
          rewardEventId: claimEventId,
          xpAwarded: gamificationState.rewardEvents[claimEventId].xpDelta,
          starsAwarded: gamificationState.rewardEvents[claimEventId].starDelta,
          claimedAtIso: gamificationState.rewardEvents[claimEventId].createdAtIso,
        }
      : undefined);

  const isClaimed = Boolean(existingClaim);
  const canClaimNow = isCompleted && !isClaimed && isWithinWindow && def.enabled;
  const action = resolveSafeQuestAction(def, curriculum, wrongBank);

  return {
    definition: def,
    periodKey,
    claimEventId,
    currentValue,
    targetValue,
    progressPercent,
    progressText: `${Math.min(currentValue, targetValue)}/${targetValue}`,
    secondaryNote,
    isCompleted,
    isClaimed,
    claimedAtIso: existingClaim?.claimedAtIso,
    canClaimNow,
    isWithinWindow,
    windowLabel,
    isPersonalized,
    personalizedReason,
    action,
  };
}

/**
 * Pure rule-based Personalized Quest Recommendations (no continuous AI calls,
 * zero negative labels like "yếu/kém"). Falls back gracefully to starter quests
 * when learner history is sparse.
 */
export function buildPersonalizedQuests(params: {
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  gamificationState: LocalGamificationState;
  claims: Record<string, PlayerQuestClaimRecord>;
  curriculum: QuestCurriculumSlice;
  now?: Date;
}): EvaluatedQuest[] {
  const { sessions, wrongBank, gamificationState, claims, curriculum, now = new Date() } = params;
  const completed = sessions.filter((s) => s.status === 'completed');
  const results: EvaluatedQuest[] = [];

  // Rule 1: Pending wrong questions -> Gentle review quest
  const pendingWrongs = Object.values(wrongBank).filter((r) => r.status === 'needs_review');
  if (pendingWrongs.length > 0) {
    const countTarget = Math.min(3, pendingWrongs.length);
    const topSubject = pendingWrongs[0].subjectId;
    const subjName =
      curriculum.subjects.find((s) => s.id === topSubject)?.name ?? 'các môn';
    const def: QuestDefinitionRecord = {
      missionId: `q_personal_wrong_${topSubject}`,
      title: `Ôn nhẹ ${countTarget} câu từng sai (${subjName})`,
      description: `Con đang có ${pendingWrongs.length} câu cần ôn lại. Sửa đúng ${countTarget} câu sẽ giúp kiến thức chắc hơn nhiều!`,
      type: 'wrong_answer',
      subjectId: topSubject,
      conditionType: 'wrong_fixed_today',
      targetValue: countTarget,
      startAtIso: '2025-09-01T00:00:00.000Z',
      xpReward: 30,
      starReward: 2,
      enabled: true,
      status: 'published',
      order: 1,
    };
    results.push(
      evaluateSingleQuest({
        definition: def,
        sessions,
        wrongBank,
        gamificationState,
        claims,
        curriculum,
        now,
        isPersonalized: true,
        personalizedReason: 'Gợi ý từ câu hỏi từng làm sai',
      }),
    );
  }

  // Rule 2: Recent session that can be strengthened gently (never calls student "weak"!)
  const recentSession = completed[0];
  if (recentSession && recentSession.accuracyPercent < 85) {
    const def: QuestDefinitionRecord = {
      missionId: `q_personal_review_${sanitizeRewardEventId(recentSession.targetId)}`,
      title: `Củng cố thêm: ${recentSession.targetTitle}`,
      description:
        'Ôn lại nhẹ nhàng nội dung vừa học để nâng điểm cao hơn và nhớ bài lâu hơn nhé.',
      type:
        recentSession.mode === 'lesson'
          ? 'lesson'
          : recentSession.mode === 'topic'
            ? 'topic'
            : 'subject',
      subjectId: recentSession.subjectId,
      targetMode: recentSession.mode,
      targetId: recentSession.targetId,
      conditionType:
        recentSession.mode === 'lesson'
          ? 'specific_lesson_completed'
          : recentSession.mode === 'topic'
            ? 'specific_topic_completed'
            : 'specific_exam_completed',
      targetValue: 1,
      startAtIso: '2025-09-01T00:00:00.000Z',
      xpReward: 35,
      starReward: 2,
      enabled: true,
      status: 'published',
      order: 2,
    };
    results.push(
      evaluateSingleQuest({
        definition: def,
        sessions,
        wrongBank,
        gamificationState,
        claims,
        curriculum,
        now,
        isPersonalized: true,
        personalizedReason: 'Gợi ý từ kết quả gần đây',
      }),
    );
  }

  // Rule 3: Unstudied Lesson (from subjects that have real questions)
  const studiedLessonIds = new Set(
    completed.filter((s) => s.mode === 'lesson').map((s) => s.targetId),
  );
  const nextLesson = curriculum.lessons.find(
    (l) =>
      !studiedLessonIds.has(l.id) &&
      curriculum.questions.some((q) => q.lessonId === l.id),
  );
  if (nextLesson) {
    const subjName =
      curriculum.subjects.find((s) => s.id === nextLesson.subjectId)?.name ?? 'Lớp 4';
    const def: QuestDefinitionRecord = {
      missionId: `q_personal_lesson_${sanitizeRewardEventId(nextLesson.id)}`,
      title: `Khám phá bài mới: ${nextLesson.title}`,
      description: `Một bài học thú vị thuộc môn ${subjName} đang chờ em khám phá lần đầu.`,
      type: 'lesson',
      subjectId: nextLesson.subjectId,
      targetMode: 'lesson',
      targetId: nextLesson.id,
      conditionType: 'specific_lesson_completed',
      targetValue: 1,
      startAtIso: '2025-09-01T00:00:00.000Z',
      xpReward: 35,
      starReward: 2,
      enabled: true,
      status: 'published',
      order: 3,
    };
    results.push(
      evaluateSingleQuest({
        definition: def,
        sessions,
        wrongBank,
        gamificationState,
        claims,
        curriculum,
        now,
        isPersonalized: true,
        personalizedReason: 'Bài học mới chưa khám phá',
      }),
    );
  }

  // Rule 4: Unpracticed Topic
  const studiedTopicIds = new Set(
    completed.filter((s) => s.mode === 'topic').map((s) => s.targetId),
  );
  const nextTopic = curriculum.topics.find(
    (t) =>
      !studiedTopicIds.has(t.id) &&
      curriculum.questions.some((q) => q.topicId === t.id),
  );
  if (nextTopic && results.length < 4) {
    const subjName =
      curriculum.subjects.find((s) => s.id === nextTopic.subjectId)?.name ?? 'Lớp 4';
    const def: QuestDefinitionRecord = {
      missionId: `q_personal_topic_${sanitizeRewardEventId(nextTopic.id)}`,
      title: `Thử sức chuyên đề: ${nextTopic.title}`,
      description: `Chuyên đề mới thuộc môn ${subjName} giúp em hệ thống hóa kiến thức trọn vẹn.`,
      type: 'topic',
      subjectId: nextTopic.subjectId,
      targetMode: 'topic',
      targetId: nextTopic.id,
      conditionType: 'specific_topic_completed',
      targetValue: 1,
      startAtIso: '2025-09-01T00:00:00.000Z',
      xpReward: 50,
      starReward: 2,
      enabled: true,
      status: 'published',
      order: 4,
    };
    results.push(
      evaluateSingleQuest({
        definition: def,
        sessions,
        wrongBank,
        gamificationState,
        claims,
        curriculum,
        now,
        isPersonalized: true,
        personalizedReason: 'Chuyên đề chưa luyện',
      }),
    );
  }

  // Rule 5: Least-practiced subject (only among subjects that actually have questions)
  const subjectsWithContent = curriculum.subjects.filter((s) =>
    curriculum.questions.some((q) => q.subjectId === s.id),
  );
  if (subjectsWithContent.length > 0 && results.length < 4) {
    const counts = new Map<SubjectId, number>();
    for (const s of subjectsWithContent) counts.set(s.id, 0);
    for (const sess of completed) {
      if (counts.has(sess.subjectId)) {
        counts.set(sess.subjectId, (counts.get(sess.subjectId) ?? 0) + 1);
      }
    }
    const leastSubject = [...subjectsWithContent].sort(
      (a, b) => (counts.get(a.id) ?? 0) - (counts.get(b.id) ?? 0),
    )[0];

    if (leastSubject) {
      const def: QuestDefinitionRecord = {
        missionId: `q_personal_balance_${leastSubject.id}`,
        title: `Ghé thăm ${leastSubject.islandName} (${leastSubject.name})`,
        description: `Hoàn thành 1 bài luyện môn ${leastSubject.name} để học đều các môn và cân bằng kiến thức.`,
        type: 'subject',
        subjectId: leastSubject.id,
        conditionType: 'activity_completed_today',
        targetValue: 1,
        startAtIso: '2025-09-01T00:00:00.000Z',
        xpReward: 30,
        starReward: 2,
        enabled: true,
        status: 'published',
        order: 5,
      };
      results.push(
        evaluateSingleQuest({
          definition: def,
          sessions,
          wrongBank,
          gamificationState,
          claims,
          curriculum,
          now,
          isPersonalized: true,
          personalizedReason:
            completed.length === 0
              ? 'Nhiệm vụ khởi đầu nhẹ nhàng'
              : 'Môn học ít được luyện gần đây',
        }),
      );
    }
  }

  return results.slice(0, 3);
}

/**
 * Builds the interactive Learning Adventure Map for a specific Kingdom strictly
 * from its real Topics, Lessons, and Exam Sets.
 * Portal animations light up as stages are conquered, but NO node is ever locked!
 */
export function buildKingdomAdventureMap(params: {
  subjectId: SubjectId;
  topics: TopicMeta[];
  lessons: LessonMeta[];
  exams: ExamMeta[];
  questions: Question[];
  sessions: SavedSession[];
  activeQuests: EvaluatedQuest[];
}): KingdomAdventureMapData {
  const { subjectId, topics, lessons, exams, questions, sessions, activeQuests } = params;
  const nodes: AdventureMapNode[] = [];

  const getStarRating = (bestPercent: number, completedCount: number): 0 | 1 | 2 | 3 => {
    if (completedCount === 0) return 0;
    if (bestPercent >= 95) return 3;
    if (bestPercent >= 75) return 2;
    return 1;
  };

  const countRelatedQuests = (
    nodeType: 'lesson' | 'topic' | 'exam',
    targetId: string,
    topicId: string,
  ): number => {
    return activeQuests.filter((q) => {
      if (q.isClaimed) return false;
      const d = q.definition;
      if (d.targetId && (d.targetId === targetId || d.targetId === topicId)) return true;
      if (d.subjectId === subjectId && d.type === 'subject') return true;
      if (nodeType === 'exam' && d.conditionType === 'weekly_unique_exams') return true;
      if (nodeType === 'lesson' && d.conditionType === 'lesson_completed_today') return true;
      return false;
    }).length;
  };

  let idx = 0;
  const sortedTopics = [...topics].sort((a, b) => a.order - b.order);

  for (const topic of sortedTopics) {
    const topicLessons = lessons
      .filter((l) => l.topicId === topic.id)
      .sort((a, b) => a.order - b.order);

    if (topicLessons.length > 0) {
      for (const lesson of topicLessons) {
        const qs = questions.filter(
          (q) => q.lessonId === lesson.id && !isLichSuKnttB15B17ExamOnlyQuestion(q),
        );
        const totalPoints = qs.reduce((sum, q) => sum + q.points, 0);
        const completed = sessions.filter(
          (s) => s.status === 'completed' && s.mode === 'lesson' && s.targetId === lesson.id,
        );
        const draft = sessions.find(
          (s) => s.status === 'in_progress' && s.mode === 'lesson' && s.targetId === lesson.id,
        );
        const bestAcc =
          completed.length > 0 ? Math.max(...completed.map((s) => s.accuracyPercent)) : 0;
        const stars = getStarRating(bestAcc, completed.length);
        const draftPct =
          draft && draft.questionIds.length > 0
            ? Math.round((Object.keys(draft.answers).length / draft.questionIds.length) * 100)
            : 0;
        const progressPercent = completed.length > 0 ? 100 : draftPct;
        const prevCompleted = idx === 0 || nodes[idx - 1]?.status === 'completed';

        nodes.push({
          id: lesson.id,
          nodeType: 'lesson',
          topicId: topic.id,
          topicTitle: topic.title,
          title: lesson.title,
          subtitle: lesson.summary,
          orderIndex: idx + 1,
          questionCount: qs.length,
          totalPoints,
          estimatedMinutes: lesson.estimatedMinutes,
          completedCount: completed.length,
          bestAccuracyPercent: bestAcc,
          starsEarned: stars,
          progressPercent,
          status: completed.length > 0 ? 'completed' : draft ? 'in_progress' : 'available',
          portalLit: completed.length > 0 || prevCompleted,
          relatedQuestCount: countRelatedQuests('lesson', lesson.id, topic.id),
          hasDraft: Boolean(draft),
          questionIds: qs.map((q) => q.id),
        });
        idx++;
      }
    } else {
      // Topic without child lessons becomes a direct Topic stage node
      const qs = questions.filter(
        (q) => q.topicId === topic.id && !isLichSuKnttB15B17ExamOnlyQuestion(q),
      );
      const totalPoints = qs.reduce((sum, q) => sum + q.points, 0);
      const completed = sessions.filter(
        (s) => s.status === 'completed' && s.mode === 'topic' && s.targetId === topic.id,
      );
      const draft = sessions.find(
        (s) => s.status === 'in_progress' && s.mode === 'topic' && s.targetId === topic.id,
      );
      const bestAcc =
        completed.length > 0 ? Math.max(...completed.map((s) => s.accuracyPercent)) : 0;
      const stars = getStarRating(bestAcc, completed.length);
      const prevCompleted = idx === 0 || nodes[idx - 1]?.status === 'completed';

      nodes.push({
        id: topic.id,
        nodeType: 'topic',
        topicId: topic.id,
        topicTitle: topic.title,
        title: topic.title,
        subtitle: topic.description,
        orderIndex: idx + 1,
        questionCount: qs.length,
        totalPoints,
        estimatedMinutes: Math.max(10, Math.round(qs.length * 1.5)),
        completedCount: completed.length,
        bestAccuracyPercent: bestAcc,
        starsEarned: stars,
        progressPercent: completed.length > 0 ? 100 : draft ? 50 : 0,
        status: completed.length > 0 ? 'completed' : draft ? 'in_progress' : 'available',
        portalLit: completed.length > 0 || prevCompleted,
        relatedQuestCount: countRelatedQuests('topic', topic.id, topic.id),
        hasDraft: Boolean(draft),
        questionIds: qs.map((q) => q.id),
      });
      idx++;
    }
  }

  // Append real Exam Sets as Summit Portal Milestones at the end of the Kingdom Adventure Path
  for (const exam of exams) {
    const qs = questions.filter((q) => q.examIds.includes(exam.id));
    const totalPoints = qs.reduce((sum, q) => sum + q.points, 0);
    const completed = sessions.filter(
      (s) => s.status === 'completed' && s.mode === 'exam' && s.targetId === exam.id,
    );
    const draft = sessions.find(
      (s) => s.status === 'in_progress' && s.mode === 'exam' && s.targetId === exam.id,
    );
    const bestAcc =
      completed.length > 0 ? Math.max(...completed.map((s) => s.accuracyPercent)) : 0;
    const stars = getStarRating(bestAcc, completed.length);
    const prevCompleted = idx === 0 || nodes[idx - 1]?.status === 'completed';

    nodes.push({
      id: exam.id,
      nodeType: 'exam',
      topicId: 'summit_exams',
      topicTitle: 'Cổng Thử thách Bộ đề',
      title: exam.title,
      subtitle: `${qs.length} câu hỏi tổng hợp · Thời lượng chuẩn ${exam.durationMinutes} phút`,
      orderIndex: idx + 1,
      questionCount: qs.length,
      totalPoints,
      estimatedMinutes: exam.durationMinutes,
      completedCount: completed.length,
      bestAccuracyPercent: bestAcc,
      starsEarned: stars,
      progressPercent: completed.length > 0 ? 100 : draft ? 50 : 0,
      status: completed.length > 0 ? 'completed' : draft ? 'in_progress' : 'available',
      portalLit: completed.length > 0 || prevCompleted,
      relatedQuestCount: countRelatedQuests('exam', exam.id, 'summit_exams'),
      hasDraft: Boolean(draft),
      questionIds: qs.map((q) => q.id),
    });
    idx++;
  }

  const completedNodesCount = nodes.filter((n) => n.status === 'completed').length;
  const totalStarsEarned = nodes.reduce((sum, n) => sum + n.starsEarned, 0);
  const maxStarsPossible = nodes.length * 3;
  const mapProgressPercent =
    nodes.length > 0 ? Math.round((completedNodesCount / nodes.length) * 100) : 0;

  return {
    subjectId,
    nodes,
    completedNodesCount,
    totalNodesCount: nodes.length,
    totalStarsEarned,
    maxStarsPossible,
    mapProgressPercent,
  };
}
