import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import { EXAMS, LESSONS, TOPICS } from '../src/data/curriculumMeta';
import {
  ALL_QUESTIONS,
  getQuestionsByExam,
  getQuestionsByLesson,
  getQuestionsByTopic,
  QUESTION_MAP,
} from '../src/data/questionBank';
import { SUBJECTS } from '../src/data/subjects';
import {
  ConvenientCalcQuestion,
  DragDropQuestion,
  EssayQuestion,
  HintSteps,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  SavedSession,
  SentenceOrderQuestion,
} from '../src/types/curriculum';
import { buildDailyStudyPlan } from '../src/utils/dailyStudyPlan';
import {
  getExamCardDisplayInfo,
  LSDL_HK2_LESSON_CATALOG,
  organizeExamsForCatalog,
  parseLsdlKnttLessonNumber,
} from '../src/utils/examCatalogOrganizer';
import {
  getGradeSummaryFeedback,
  gradeQuestion,
  shouldShowPointsForMode,
} from '../src/utils/gradingEngine';
import { buildLearningReportFromSessions } from '../src/utils/learningReportBuilder';
import {
  hasMathFraction,
  isMathSubject,
  normalizeMathOperators,
  tokenizeMathText,
} from '../src/utils/mathFormat';
import {
  computeSimulationFilterCounts,
  computeTopicSimulationProgress,
  filterSimulationsForWorkshop,
  loadBookmarkedSimulationIds,
  loadMathSimulationNotes,
  saveMathSimulationNote,
  SIMULATION_NOTE_MAX_LENGTH,
  toggleBookmarkedSimulationId,
} from '../src/utils/mathSimulationWorkshopHelper';
import {
  hasInlineLetterBlanks,
  normalizeInlineBlankExpression,
  parsePromptDisplay,
  shouldShowImageCaption,
} from '../src/utils/questionDisplay';
import {
  buildMobileBottomTabs,
  isMobileTabActive,
  shouldShowMobileBottomNav,
} from '../src/utils/mobileNavHelper';
import {
  computePersonalComparison,
  computeSummaryStarTier,
  computeWeakFormatHighlights,
  formatSummaryDuration,
} from '../src/utils/summaryInsightsHelper';
import {
  getDueSrsQuestionIds,
  isRecordDueForSrs,
  recordSingleCheckIntoWrongBank,
  SRS_INTERVAL_DAYS,
  WrongQuestionBankMap,
} from '../src/utils/wrongQuestionBank';
import {
  computeTopMistakePattern,
  computeValleyMilestone,
  computeValleySemesterCounts,
  getValleySprintChoices,
  groupValleySubjects,
  matchesValleySearch,
  normalizeVietnameseSearch,
} from '../src/utils/valleyInsightsHelper';
import { buildSemesterLookupMaps } from '../src/utils/semesterUtils';
import {
  buildTargetedRetryIds,
  detectHorizontalSwipe,
  loadPracticeTextScale,
  loadValleyPrefs,
  savePracticeTextScale,
  saveValleyPrefs,
  sortValleyLessonEntries,
  toggleEliminatedOption,
  uneliminateOption,
} from '../src/utils/practiceAssistHelper';

const SAMPLE_HINTS: HintSteps = {
  step1: 'Đọc kỹ yêu cầu đề bài và xác định dữ kiện chính.',
  step2: 'Áp dụng quy tắc hoặc công thức đã học ở lớp 4.',
  step3: 'Kiểm tra lại kết quả cuối cùng trước khi chốt đáp án.',
};

test('Grading Engine: evaluates multiple_choice, multi_part_choice, convenient_calc, sentence_order, matching_pairs, drag_drop, essay', () => {
  const mcQ: MultipleChoiceQuestion = {
    id: 'test_mc',
    subjectId: 'toan',
    topicId: 't1',
    lessonId: 'l1',
    examIds: [],
    type: 'multiple_choice',
    difficulty: 'co_ban',
    points: 2,
    prompt: '2 + 3 = ?',
    options: [
      { id: 'A', text: '4' },
      { id: 'B', text: '5' },
    ],
    correctOptionId: 'B',
    explanation: '2 cộng 3 bằng 5.',
    hints: SAMPLE_HINTS,
    rubricGuide: 'Chọn đáp án B.',
  };
  assert.equal(
    gradeQuestion(mcQ, { kind: 'multiple_choice', selectedOptionId: 'B' }).status,
    'correct',
  );
  assert.equal(
    gradeQuestion(mcQ, { kind: 'multiple_choice', selectedOptionId: 'A' }).status,
    'wrong',
  );

  const mpcQ: MultiPartChoiceQuestion = {
    id: 'test_mpc',
    subjectId: 'khoa_hoc',
    topicId: 't1',
    lessonId: 'l1',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai:',
    statements: [
      {
        id: 'p1',
        label: 'a)',
        text: 'Nước có thể tồn tại ở ba thể rắn, lỏng, khí.',
        isTrue: true,
        points: 1,
        explanation: 'Nước có 3 thể: rắn, lỏng, khí.',
      },
      {
        id: 'p2',
        label: 'b)',
        text: 'Không khí chỉ có duy nhất khí ni-tơ.',
        isTrue: false,
        points: 1,
        explanation: 'Không khí gồm nhiều khí như ni-tơ, ô-xi, các-bô-níc...',
      },
    ],
    hints: SAMPLE_HINTS,
    rubricGuide: 'Đúng cả 2 ý.',
  };
  assert.equal(
    gradeQuestion(mpcQ, {
      kind: 'multi_part_choice',
      selections: { p1: true, p2: false },
    }).status,
    'correct',
  );
  assert.equal(
    gradeQuestion(mpcQ, {
      kind: 'multi_part_choice',
      selections: { p1: true, p2: true },
    }).status,
    'partial',
  );

  const calcQ: ConvenientCalcQuestion = {
    id: 'test_calc',
    subjectId: 'toan',
    topicId: 't1',
    lessonId: 'l1',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    points: 2,
    prompt: 'Tính bằng cách thuận tiện nhất: 25 × 7 × 4',
    expression: '25 × 7 × 4',
    steps: [
      {
        id: 's1',
        label: 'Bước 1',
        placeholder: 'Nhóm số tròn trăm',
        displayAnswer: '(25 × 4) × 7',
        acceptedAnswers: ['(25 x 4) x 7', '(25 × 4) × 7', '25 × 4 × 7'],
        points: 1,
      },
      {
        id: 's2',
        label: 'Bước 2',
        placeholder: 'Kết quả cuối cùng',
        displayAnswer: '700',
        acceptedAnswers: ['100 × 7 = 700', '700'],
        points: 1,
      },
    ],
    hints: SAMPLE_HINTS,
    rubricGuide: 'Nhóm 25 × 4 = 100 rồi nhân 7 = 700.',
  };
  const calcRes = gradeQuestion(calcQ, {
    kind: 'convenient_calc',
    stepValues: { s1: '(25 × 4) × 7', s2: '700' },
    freeText: '(25 × 4) × 7 = 100 × 7 = 700',
  });
  assert.equal(calcRes.status, 'correct');

  const soQ: SentenceOrderQuestion = {
    id: 'test_so',
    subjectId: 'tieng_anh',
    topicId: 't1',
    lessonId: 'l1',
    examIds: [],
    type: 'sentence_order',
    difficulty: 'co_ban',
    points: 1,
    prompt: 'Reorder the words:',
    words: ['is', 'My', 'name', 'Nam', '.'],
    correctSentence: 'My name is Nam.',
    hints: SAMPLE_HINTS,
    rubricGuide: 'My name is Nam.',
  };
  assert.equal(
    gradeQuestion(soQ, {
      kind: 'sentence_order',
      selectedIndices: [1, 2, 0, 3, 4],
    }).status,
    'correct',
  );

  const mpQ: MatchingPairsQuestion = {
    id: 'test_mp',
    subjectId: 'tieng_anh',
    topicId: 't1',
    lessonId: 'l1',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    points: 2,
    prompt: 'Match pairs:',
    pairs: [
      { id: 'a', leftText: 'Cat', rightText: 'Con mèo' },
      { id: 'b', leftText: 'Dog', rightText: 'Con chó' },
    ],
    hints: SAMPLE_HINTS,
    rubricGuide: 'Cat - Con mèo, Dog - Con chó.',
  };
  assert.equal(
    gradeQuestion(mpQ, {
      kind: 'matching_pairs',
      matches: { a: 'a', b: 'b' },
    }).status,
    'correct',
  );

  const ddQ: DragDropQuestion = {
    id: 'test_dd',
    subjectId: 'tieng_viet',
    topicId: 't1',
    lessonId: 'l1',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    points: 2,
    prompt: 'Phân loại từ:',
    instruction: 'Kéo từ vào nhóm phù hợp.',
    items: [
      { id: 'i1', label: 'chăm chỉ' },
      { id: 'i2', label: 'lười biếng' },
    ],
    zones: [
      {
        id: 'z1',
        label: 'Đức tính tốt',
        acceptedItemIds: ['i1'],
        pointsPerItem: 2,
      },
    ],
    hints: SAMPLE_HINTS,
    rubricGuide: 'Đặt chăm chỉ vào ô Đức tính tốt.',
  };
  assert.equal(
    gradeQuestion(ddQ, {
      kind: 'drag_drop',
      placements: { i1: 'z1' },
    }).status,
    'correct',
  );

  const essayQ: EssayQuestion = {
    id: 'test_essay',
    subjectId: 'tieng_viet',
    topicId: 't1',
    lessonId: 'l1',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    points: 3,
    prompt: 'Viết đoạn văn tả cây bàng.',
    minWords: 15,
    placeholder: 'Viết đoạn văn của em...',
    criteria: [
      {
        id: 'c1',
        label: 'Giới thiệu cây',
        points: 1.5,
        keywords: ['cây bàng', 'sân trường'],
        minMatches: 1,
        sampleDetail: 'Cây bàng ở sân trường em rất cao lớn.',
      },
      {
        id: 'c2',
        label: 'Miêu tả tán lá',
        points: 1.5,
        keywords: ['tán lá', 'xanh mát'],
        minMatches: 1,
        sampleDetail: 'Tán lá xòe rộng xanh mát che bóng cho chúng em.',
      },
    ],
    modelAnswer: 'Cây bàng ở sân trường em rất cao lớn với tán lá xanh mát.',
    hints: SAMPLE_HINTS,
    rubricGuide: 'Đủ ý giới thiệu và tả tán lá.',
  };
  const essayRes = gradeQuestion(essayQ, {
    kind: 'essay',
    text: 'Cây bàng ở giữa sân trường em rất cao lớn, tán lá xanh mát tỏa bóng che nắng cho chúng em vui chơi mỗi giờ ra chơi.',
  });
  assert.equal(essayRes.status, 'correct');
});

test('SRS Spaced Repetition: progresses 0 -> 1 -> 2 -> 3 -> 4 days and resets on mistake', () => {
  assert.deepEqual([...SRS_INTERVAL_DAYS], [0, 1, 3, 7, 14]);
  const sampleQ = ALL_QUESTIONS[0];
  assert.ok(sampleQ, 'ALL_QUESTIONS must be non-empty');

  const wrongGrade = {
    questionId: sampleQ.id,
    earnedPoints: 0,
    maxPoints: sampleQ.points,
    status: 'wrong' as const,
    items: [],
    summaryFeedback: 'Sai',
  };
  const correctGrade = {
    questionId: sampleQ.id,
    earnedPoints: sampleQ.points,
    maxPoints: sampleQ.points,
    status: 'correct' as const,
    items: [],
    summaryFeedback: 'Đúng',
  };

  let bank: WrongQuestionBankMap = {};
  bank = recordSingleCheckIntoWrongBank(bank, 's1', 'Bài 1', sampleQ, wrongGrade);
  assert.equal(bank[sampleQ.id].status, 'needs_review');
  assert.equal(bank[sampleQ.id].srsLevel, 0);
  assert.equal(isRecordDueForSrs(bank[sampleQ.id], Date.now()), true);

  // Correct on review #1 -> level 1 (+1 day)
  bank = recordSingleCheckIntoWrongBank(bank, 's2', 'Ôn 1', sampleQ, correctGrade);
  assert.equal(bank[sampleQ.id].status, 'mastered');
  assert.equal(bank[sampleQ.id].srsLevel, 1);
  assert.equal(isRecordDueForSrs(bank[sampleQ.id], Date.now()), false);
  assert.equal(
    isRecordDueForSrs(bank[sampleQ.id], Date.now() + 2 * 24 * 60 * 60 * 1000),
    true,
  );

  // Advance levels 2 -> 3 -> 4 (long-term mastery)
  bank = recordSingleCheckIntoWrongBank(bank, 's3', 'Ôn 2', sampleQ, correctGrade);
  assert.equal(bank[sampleQ.id].srsLevel, 2);
  bank = recordSingleCheckIntoWrongBank(bank, 's4', 'Ôn 3', sampleQ, correctGrade);
  assert.equal(bank[sampleQ.id].srsLevel, 3);
  bank = recordSingleCheckIntoWrongBank(bank, 's5', 'Ôn 4', sampleQ, correctGrade);
  assert.equal(bank[sampleQ.id].srsLevel, 4);
  assert.equal(
    isRecordDueForSrs(bank[sampleQ.id], Date.now() + 30 * 24 * 60 * 60 * 1000),
    false,
  );

  // Mistake resets back to 0 and immediately due
  bank = recordSingleCheckIntoWrongBank(bank, 's6', 'Kiểm tra lại', sampleQ, wrongGrade);
  assert.equal(bank[sampleQ.id].status, 'needs_review');
  assert.equal(bank[sampleQ.id].srsLevel, 0);
  const dueIds = getDueSrsQuestionIds(bank, QUESTION_MAP);
  assert.ok(dueIds.includes(sampleQ.id));
});

test('Daily Smart Study Plan & Learning Report Builder produce valid plans and reports', () => {
  const sampleQ = ALL_QUESTIONS[0];
  const nowMs = Date.now();
  const wrongBank: WrongQuestionBankMap = {
    [sampleQ.id]: {
      questionId: sampleQ.id,
      subjectId: sampleQ.subjectId,
      topicId: sampleQ.topicId,
      lessonId: sampleQ.lessonId,
      wrongCount: 1,
      correctCount: 0,
      status: 'needs_review',
      srsLevel: 0,
      nextReviewAtIso: new Date(nowMs - 1000).toISOString(),
      firstWrongAtIso: new Date(nowMs - 3600_000).toISOString(),
      lastWrongAtIso: new Date(nowMs - 3600_000).toISOString(),
      lastSourceTitle: 'Luyện tập',
      lastEarnedPoints: 0,
      maxPoints: sampleQ.points,
      lastStatus: 'wrong',
    },
  };

  const mockSessions: SavedSession[] = [
    {
      sessionId: 'sess_1',
      mode: 'lesson',
      studyMode: 'practice',
      subjectId: 'toan',
      targetId: LESSONS[0].id,
      targetTitle: LESSONS[0].title,
      questionIds: [sampleQ.id],
      shuffleOptions: false,
      optionOrderMap: {},
      answers: {},
      checkedMap: {},
      hintLevels: {},
      currentIndex: 0,
      elapsedSeconds: 420,
      status: 'completed',
      score: 9,
      maxScore: 10,
      accuracyPercent: 90,
      wrongQuestionIds: [],
      createdAtIso: new Date(nowMs - 86_400_000).toISOString(),
      updatedAtIso: new Date(nowMs - 3600_000).toISOString(),
    },
  ];

  const plan = buildDailyStudyPlan({
    sessions: mockSessions,
    wrongBank,
    subjects: SUBJECTS,
    topics: TOPICS,
    lessons: LESSONS,
    exams: EXAMS,
    questionMap: QUESTION_MAP,
    nowMs,
  });
  assert.ok(plan.tasks.length >= 1 && plan.tasks.length <= 3);
  assert.equal(plan.tasks[0].kind, 'srs_review');
  assert.equal(plan.dueSrsCount, 1);

  // Verify HK1 & HK2 filtering on Daily Smart Study Plan
  const hk1Plan = buildDailyStudyPlan({
    sessions: [],
    wrongBank: {},
    subjects: SUBJECTS,
    topics: TOPICS,
    lessons: LESSONS,
    exams: EXAMS,
    questionMap: QUESTION_MAP,
    semester: 'hk1',
    nowMs,
  });
  assert.ok(hk1Plan.tasks.length > 0);
  for (const t of hk1Plan.tasks) {
    assert.equal(t.semester, 'hk1', `HK1 plan task ${t.id} must belong to hk1`);
  }

  const hk2Plan = buildDailyStudyPlan({
    sessions: [],
    wrongBank: {},
    subjects: SUBJECTS,
    topics: TOPICS,
    lessons: LESSONS,
    exams: EXAMS,
    questionMap: QUESTION_MAP,
    semester: 'hk2',
    nowMs,
  });
  assert.ok(hk2Plan.tasks.length > 0);
  for (const t of hk2Plan.tasks) {
    assert.equal(t.semester, 'hk2', `HK2 plan task ${t.id} must belong to hk2`);
  }

  // Verify dueSrsCount is NOT capped at 100
  const largeWrongBank: WrongQuestionBankMap = {};
  for (const q of ALL_QUESTIONS.slice(0, 125)) {
    largeWrongBank[q.id] = {
      questionId: q.id,
      subjectId: q.subjectId,
      topicId: q.topicId,
      lessonId: q.lessonId,
      wrongCount: 1,
      correctCount: 0,
      status: 'needs_review',
      srsLevel: 0,
      nextReviewAtIso: new Date(nowMs - 1000).toISOString(),
      firstWrongAtIso: new Date(nowMs - 3600_000).toISOString(),
      lastWrongAtIso: new Date(nowMs - 3600_000).toISOString(),
      lastSourceTitle: 'Luyện tập',
      lastEarnedPoints: 0,
      maxPoints: q.points,
      lastStatus: 'wrong',
    };
  }
  const largePlan = buildDailyStudyPlan({
    sessions: [],
    wrongBank: largeWrongBank,
    subjects: SUBJECTS,
    topics: TOPICS,
    lessons: LESSONS,
    exams: EXAMS,
    questionMap: QUESTION_MAP,
    nowMs,
  });
  assert.equal(largePlan.dueSrsCount, 125);
  assert.equal(largePlan.totalDueSrsCount, 125);

  const report = buildLearningReportFromSessions({
    studentName: 'Nguyễn Minh An',
    className: '4A',
    email: 'an@example.com',
    sessions: mockSessions,
    wrongBank,
    level: 3,
    totalXp: 450,
    studyDays: 5,
    nowMs,
  });
  assert.equal(report.totalCompletedAttempts, 1);
  assert.equal(report.overallAvgPercent, 90);
  assert.equal(report.weeklyMinutes, 7);
  assert.equal(report.srsDueCount, 1);
  assert.equal(report.subjectRows.length, SUBJECTS.length);
  assert.ok(report.teacherRemark.includes('Nguyễn Minh An'));
  assert.equal(report.parentActionTips.length, 3);
});

test('Question Display utilities parse headers, handle blanks, and prevent English caption leaks', () => {
  assert.equal(hasInlineLetterBlanks('F __ I R Y'), true);
  assert.equal(hasInlineLetterBlanks('SH _ _ P'), true);
  assert.equal(hasInlineLetterBlanks('Normal sentence'), false);
  assert.equal(normalizeInlineBlankExpression('SH _ _ P'), 'SH____P');

  const parsed = parsePromptDisplay('Unit 10 — Phonetics Ex 1 (2/10): Choose the odd one out.');
  assert.equal(parsed.sectionTag, 'Unit 10 · Phonetics Ex 1 (2/10)');
  assert.equal(parsed.cleanPrompt, 'Choose the odd one out.');

  const engVocabQ = {
    ...(ALL_QUESTIONS.find((q) => q.subjectId === 'tieng_anh') ?? ALL_QUESTIONS[0]),
    subjectId: 'tieng_anh' as const,
    imageUrl: '/assets/english/apple.png',
    imageCaption: 'Quả táo (Apple)',
  };
  assert.equal(shouldShowImageCaption(engVocabQ, false), false);
  assert.equal(shouldShowImageCaption(engVocabQ, true), true);
});

test('Curriculum & Asset Integrity across all 7 subjects (0 duplicates, 0 orphans, 0 missing images, HK1+HK2 synced)', () => {
  const seenIds = new Set<string>();
  const topicIds = new Set(TOPICS.map((t) => t.id));
  const lessonIds = new Set(LESSONS.map((l) => l.id));
  const examIds = new Set(EXAMS.map((e) => e.id));

  const missingAssets: string[] = [];
  const rootDir = process.cwd();

  const checkLocalAsset = (url?: string) => {
    if (!url || /^https?:\/\//i.test(url) || url.startsWith('data:')) return;
    const cleanUrl = url.split('?')[0].replace(/^\/+/, '');
    const candidateA = path.join(rootDir, cleanUrl);
    const candidateB = path.join(rootDir, 'public', cleanUrl);
    if (!fs.existsSync(candidateA) && !fs.existsSync(candidateB)) {
      missingAssets.push(url);
    }
  };

  for (const q of ALL_QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `Duplicate question ID found: ${q.id}`);
    seenIds.add(q.id);

    assert.ok(topicIds.has(q.topicId), `Orphan topicId "${q.topicId}" on question ${q.id}`);
    assert.ok(lessonIds.has(q.lessonId), `Orphan lessonId "${q.lessonId}" on question ${q.id}`);
    for (const exId of q.examIds ?? []) {
      assert.ok(examIds.has(exId), `Orphan examId "${exId}" on question ${q.id}`);
    }

    assert.ok(
      Boolean(q.hints?.step1?.trim() && q.hints?.step2?.trim() && q.hints?.step3?.trim()),
      `Question ${q.id} must have complete 3-step hints (step1, step2, step3)`,
    );
    assert.ok(
      typeof q.rubricGuide === 'string' && q.rubricGuide.trim().length > 0,
      `Question ${q.id} must have rubricGuide`,
    );

    checkLocalAsset(q.imageUrl);
    if (q.type === 'multiple_choice') {
      for (const opt of q.options) checkLocalAsset(opt.imageUrl);
    } else if (q.type === 'matching_pairs') {
      for (const p of q.pairs) {
        checkLocalAsset(p.leftImageUrl);
        checkLocalAsset(p.rightImageUrl);
      }
    }
  }

  assert.deepEqual(
    missingAssets,
    [],
    `Found missing local image assets: ${missingAssets.slice(0, 10).join(', ')}`,
  );

  // Verify core school subjects have HK1 and HK2 coverage, while Toán Violympic is organized by competition levels
  for (const sub of SUBJECTS) {
    const subLessons = LESSONS.filter((l) => l.subjectId === sub.id);
    const subTopics = TOPICS.filter((t) => t.subjectId === sub.id);
    const subExams = EXAMS.filter((e) => e.subjectId === sub.id);
    if (sub.id === 'toan_violympic') {
      const levels = new Set(subExams.map((e) => e.violympicLevel).filter(Boolean));
      assert.ok(
        levels.has('cap_truong') && levels.has('cap_phuong_xa'),
        `Subject ${sub.id} must be organized by Violympic levels (found: ${[...levels].join(', ')})`,
      );
      continue;
    }
    const semesters = new Set([
      ...subLessons.map((l) => l.semester).filter(Boolean),
      ...subTopics.map((t) => t.semester).filter(Boolean),
      ...subExams.map((e) => e.semester).filter(Boolean),
    ]);
    assert.ok(
      semesters.has('hk1') && semesters.has('hk2'),
      `Subject ${sub.id} must have both hk1 and hk2 semester coverage (found: ${[...semesters].join(', ')})`,
    );
  }
});

test('HK1 & HK2 synchronization across semesterUtils, Learning Reports, and Google Sheets payloads', async () => {
  const { resolveAttemptSemester, buildSemesterLookupMaps } = await import(
    '../src/utils/semesterUtils'
  );
  const { buildGradebookSheetPayloads } = await import('../src/firebase/googleSheetsService');

  const lookup = buildSemesterLookupMaps({ exams: EXAMS, topics: TOPICS, lessons: LESSONS });
  const hk1Lesson = LESSONS.find((l) => l.semester === 'hk1');
  const hk2Lesson = LESSONS.find((l) => l.semester === 'hk2');
  assert.ok(hk1Lesson && hk2Lesson, 'Baseline curriculum must have both HK1 and HK2 lessons');

  assert.equal(
    resolveAttemptSemester({ targetId: hk1Lesson.id, targetType: 'lesson', title: hk1Lesson.title }, lookup),
    'hk1',
  );
  assert.equal(
    resolveAttemptSemester({ targetId: hk2Lesson.id, targetType: 'lesson', title: hk2Lesson.title }, lookup),
    'hk2',
  );
  assert.equal(resolveAttemptSemester({ title: 'Unit 5 — Things we can do' }, lookup), 'hk1');
  assert.equal(resolveAttemptSemester({ title: 'Unit 14 — Daily routines' }, lookup), 'hk2');
  assert.equal(resolveAttemptSemester({ title: 'Ôn tập Tuần 10 Toán 4' }, lookup), 'hk1');
  assert.equal(resolveAttemptSemester({ title: 'Đề ôn tập Học kỳ 2 Toán' }, lookup), 'hk2');

  const nowMs = Date.now();
  const baseSession = {
    studyMode: 'practice' as const,
    questionIds: [ALL_QUESTIONS[0].id],
    shuffleOptions: false,
    optionOrderMap: {},
    answers: {},
    checkedMap: {},
    hintLevels: {},
    currentIndex: 0,
    elapsedSeconds: 300,
    status: 'completed' as const,
    score: 9,
    maxScore: 10,
    wrongQuestionIds: [],
    createdAtIso: new Date(nowMs - 3600_000).toISOString(),
    updatedAtIso: new Date(nowMs - 1800_000).toISOString(),
  };

  const mixedSessions: SavedSession[] = [
    {
      ...baseSession,
      sessionId: 's_hk1',
      mode: 'lesson',
      subjectId: hk1Lesson.subjectId,
      targetId: hk1Lesson.id,
      targetTitle: hk1Lesson.title,
      accuracyPercent: 95,
    },
    {
      ...baseSession,
      sessionId: 's_hk2',
      mode: 'lesson',
      subjectId: hk2Lesson.subjectId,
      targetId: hk2Lesson.id,
      targetTitle: hk2Lesson.title,
      accuracyPercent: 72,
    },
  ];

  const hk1Report = buildLearningReportFromSessions({
    studentName: 'Trần Gia Bảo',
    className: '4A',
    sessions: mixedSessions,
    wrongBank: {},
    level: 4,
    totalXp: 600,
    studyDays: 6,
    semester: 'hk1',
    semesterLookup: lookup,
    nowMs,
  });
  assert.equal(hk1Report.totalCompletedAttempts, 1);
  assert.equal(hk1Report.overallAvgPercent, 95);
  assert.equal(hk1Report.semester, 'hk1');
  assert.ok(hk1Report.periodLabel.includes('Học kì 1'));
  assert.ok(
    !hk1Report.teacherRemark.includes('Học kì 2'),
    'HK1 report teacherRemark must not hardcode Học kì 2',
  );

  const sheetsAll = buildGradebookSheetPayloads(
    [
      {
        uid: 'u1',
        studentName: 'Trần Gia Bảo',
        className: '4A',
        email: 'bao@example.com',
        statusLabel: 'Đang học',
        devicesText: '1/3 máy',
        snapshot: {
          uid: 'u1',
          fetchedAtIso: new Date(nowMs).toISOString(),
          fromCache: false,
          profile: null,
          subjectProgress: [],
          attempts: [
            {
              id: 'a1',
              userId: 'u1',
              subjectId: hk1Lesson.subjectId,
              targetType: 'lesson',
              targetId: hk1Lesson.id,
              title: hk1Lesson.title,
              studyMode: 'practice',
              status: 'completed',
              questionIds: [ALL_QUESTIONS[0].id],
              score: 9,
              maxScore: 10,
              accuracyPercent: 90,
              elapsedSeconds: 300,
              wrongQuestionIds: [],
              updatedAtIso: new Date(nowMs - 1000).toISOString(),
            },
            {
              id: 'a2',
              userId: 'u1',
              subjectId: hk2Lesson.subjectId,
              targetType: 'lesson',
              targetId: hk2Lesson.id,
              title: hk2Lesson.title,
              studyMode: 'practice',
              status: 'completed',
              questionIds: [ALL_QUESTIONS[0].id],
              score: 8,
              maxScore: 10,
              accuracyPercent: 80,
              elapsedSeconds: 300,
              wrongQuestionIds: [],
              updatedAtIso: new Date(nowMs - 1000).toISOString(),
            },
          ],
          answers: [],
          miniGameRuns: [],
        },
      },
    ],
    'Lớp 4A',
    { semester: 'all', semesterLookup: lookup },
  );
  // Header row (index 3) must include Bài HK1 and Bài HK2 columns
  assert.ok(sheetsAll.overviewValues[3].includes('Bài HK1'));
  assert.ok(sheetsAll.overviewValues[3].includes('Bài HK2'));
  const hk1ColIdx = sheetsAll.overviewValues[3].indexOf('Bài HK1');
  const hk2ColIdx = sheetsAll.overviewValues[3].indexOf('Bài HK2');
  assert.equal(sheetsAll.overviewValues[4][hk1ColIdx], 1);
  assert.equal(sheetsAll.overviewValues[4][hk2ColIdx], 1);
});

test('Admin Student Progress answer payload formatter handles native Firestore Maps cleanly', async () => {
  const { formatAnswerPayloadForDisplay, resolveAnswerQuestionType } = await import(
    '../src/firebase/studentProgressAdminService'
  );

  assert.equal(
    formatAnswerPayloadForDisplay({ kind: 'essay', text: 'Cây bàng sân trường em tỏa bóng mát.' }),
    'Cây bàng sân trường em tỏa bóng mát.',
  );
  assert.equal(
    resolveAnswerQuestionType({ kind: 'essay', text: 'abc' }),
    'essay',
  );

  const wpFormatted = formatAnswerPayloadForDisplay({
    kind: 'word_problem',
    steps: [{ statement: 'Số quyển vở của Lan là', expression: '12 + 8', result: '20' }],
    finalAnswerText: '20 quyển vở',
  });
  assert.ok(wpFormatted.includes('Bước 1: Số quyển vở của Lan là: 12 + 8 = 20'));
  assert.ok(wpFormatted.includes('Đáp số: 20 quyển vở'));

  const ccFormatted = formatAnswerPayloadForDisplay({
    kind: 'convenient_calc',
    steps: ['(25 × 4) × 7', '100 × 7'],
    finalValue: '700',
  });
  assert.ok(ccFormatted.includes('(25 × 4) × 7 = 100 × 7'));
  assert.ok(ccFormatted.includes('Kết quả: 700'));

  const { buildReportPdfFilename } = await import('../src/utils/learningReportPdf');
  const pdfFilename = buildReportPdfFilename({
    studentName: 'Nguyễn Đình Minh Phong',
    className: '4/3',
    email: 'phong@example.com',
    generatedAtIso: '2026-12-21T00:00:00.000Z',
    generatedDateVi: '21/12/2026',
    periodLabel: 'Cả năm',
    semester: 'all',
    semesterLabel: 'Cả năm (HK1 + HK2)',
    overallAvgPercent: 90,
    totalCompletedAttempts: 5,
    weeklyAttempts: 2,
    weeklyMinutes: 25,
    level: 3,
    totalXp: 500,
    studyDays: 4,
    srsDueCount: null,
    totalActiveWrongCount: 0,
    essayGradedCount: 0,
    essayPendingCount: 0,
    subjectRows: [],
    weakSpots: [],
    questionTypeWeaknesses: [],
    strongSubjects: [],
    focusSubjects: [],
    teacherRemark: '',
    parentActionTips: [],
  });
  assert.equal(pdfFilename, 'BaoCaoHocTap_Nguyen_Dinh_Minh_Phong_21-12-2026.pdf');
});

test('Multi-part Essay subparts (a/b/c/d): extraction, round-trip serialization, empty-box safety, and grading', async () => {
  const {
    extractEssaySubparts,
    parseEssaySubparts,
    serializeEssaySubparts,
    shouldUseMultiPartEssay,
  } = await import('../src/utils/essaySubparts');

  const q4 = QUESTION_MAP['toan_vbtnc2_b38_t1_b2'];
  assert.ok(q4 && q4.type === 'essay', 'toan_vbtnc2_b38_t1_b2 must exist as essay');
  assert.equal(shouldUseMultiPartEssay(q4), true);
  const subs4 = extractEssaySubparts(q4.prompt);
  assert.deepEqual(
    subs4.map((s) => s.key),
    ['a', 'b', 'c', 'd'],
  );

  // Empty / whitespace boxes must serialize to "" and yield 0 points
  const emptySerialized = serializeEssaySubparts(subs4, {
    a: '   ',
    b: '',
    c: '\n',
    d: '',
  });
  assert.equal(emptySerialized, '');
  assert.equal(gradeQuestion(q4, { kind: 'essay', text: emptySerialized }).earnedPoints, 0);

  // Multi-line student solutions inside each sub-part round-trip cleanly
  const studentMap = {
    a: '= 6 700 + 19 800\n= 26 500',
    b: '= 178 000 - 164 000 - 8\n= 13 992',
    c: '= 809 × (9 - 1)\n= 6 472',
    d: '= 32 000 + 95\n= 32 095',
  };
  const serialized = serializeEssaySubparts(subs4, studentMap);
  const reparsed = parseEssaySubparts(serialized, subs4);
  assert.deepEqual(reparsed, studentMap);
  assert.equal(gradeQuestion(q4, { kind: 'essay', text: serialized }).status, 'correct');

  // Legacy un-prefixed saved answer falls back cleanly into first sub-part
  const legacyParsed = parseEssaySubparts('Bài làm cũ chưa chia ý', subs4);
  assert.equal(legacyParsed.a, 'Bài làm cũ chưa chia ý');
  assert.equal(legacyParsed.b, '');

  // Single-part essay must NOT split
  const singleEssay = ALL_QUESTIONS.find(
    (q) => q.type === 'essay' && !/\ba\)\s/.test(q.prompt),
  );
  assert.ok(singleEssay);
  assert.equal(shouldUseMultiPartEssay(singleEssay), false);

  // Verify every multi-part essay in the question bank has valid subparts & zero-score on blank
  const multiPartEssays = ALL_QUESTIONS.filter((q) => shouldUseMultiPartEssay(q));
  assert.ok(
    multiPartEssays.length >= 50,
    `Expected at least 50 multi-part essays, found ${multiPartEssays.length}`,
  );
  for (const q of multiPartEssays) {
    const subs = extractEssaySubparts(q.prompt);
    assert.ok(subs.length >= 2, `${q.id} must extract >= 2 subparts`);
    assert.equal(subs[0].key, 'a', `${q.id} must start at subpart a)`);
    assert.equal(
      gradeQuestion(q, { kind: 'essay', text: '' }).earnedPoints,
      0,
      `${q.id} must score 0 when all boxes are blank`,
    );
  }
});

test('Tiếng Việt inline fill-in-the-blank: passage & sentence blanks, quick choices, and punctuation grading', async () => {
  const {
    getVietnameseInlineBlankSpec,
    shouldHideExternalContextPassage,
  } = await import('../src/utils/inlinePassageBlanks');

  // 1. Punctuation passage (tv_t29_t2_b3a)
  const punctQ = QUESTION_MAP['tv_t29_t2_b3a'];
  assert.ok(punctQ && punctQ.type === 'convenient_calc');
  const punctSpec = getVietnameseInlineBlankSpec(punctQ);
  assert.ok(punctSpec, 'tv_t29_t2_b3a must activate inline passage mode');
  assert.equal(punctSpec.mode, 'passage');
  assert.equal(punctSpec.isPunctuationMode, true);
  assert.equal(punctSpec.isCompactInput, true);
  assert.equal(punctSpec.suppressExternalPassage, true);
  assert.equal(shouldHideExternalContextPassage(punctQ), true);
  assert.deepEqual(
    punctSpec.quickChoices.map((c) => c.value),
    [':', '“', '”', '?'],
  );

  // Curly quotes + : + ? must grade full score
  const curlyGrade = gradeQuestion(punctQ, {
    kind: 'convenient_calc',
    stepValues: { dc1: ':', dc2: '“', dc3: '”', dc4: '?', dc5: '“', dc6: '”' },
    freeText: '',
  });
  assert.equal(curlyGrade.status, 'correct');
  assert.equal(curlyGrade.earnedPoints, punctQ.points);

  // Straight keyboard quotes `"` + : + ? must also grade full score
  const straightGrade = gradeQuestion(punctQ, {
    kind: 'convenient_calc',
    stepValues: { dc1: ':', dc2: '"', dc3: '"', dc4: '?', dc5: '"', dc6: '"' },
    freeText: '',
  });
  assert.equal(straightGrade.status, 'correct');

  // Wrong punctuation must score 0
  const wrongPunctGrade = gradeQuestion(punctQ, {
    kind: 'convenient_calc',
    stepValues: { dc1: '?', dc2: ':', dc3: '!', dc4: '.', dc5: ',', dc6: '' },
    freeText: '',
  });
  assert.equal(wrongPunctGrade.earnedPoints, 0);

  // 2. Initial consonant passage (tv_t27_t6_b1a)
  const consQ = QUESTION_MAP['tv_t27_t6_b1a'];
  assert.ok(consQ && consQ.type === 'convenient_calc');
  const consSpec = getVietnameseInlineBlankSpec(consQ);
  assert.ok(consSpec && consSpec.mode === 'passage');
  assert.equal(consSpec.isCompactInput, true);
  assert.deepEqual(
    consSpec.quickChoices.map((c) => c.value),
    ['l', 'n', 's', 'x'],
  );
  const consBlanks = consSpec.paragraphs
    .flatMap((p) => p.tokens)
    .filter((t) => t.type === 'blank');
  assert.equal(consBlanks.length, 7);
  assert.ok(consBlanks.every((b) => b.attachedToNextWord));

  // 3. Sentence-level inline blanks (tv_t21_t2_b1 & tv_t26_t2_b2a)
  const subjQ = QUESTION_MAP['tv_t21_t2_b1'];
  assert.ok(subjQ && subjQ.type === 'convenient_calc');
  const subjSpec = getVietnameseInlineBlankSpec(subjQ);
  assert.ok(subjSpec && subjSpec.mode === 'step_sentences');
  assert.equal(subjSpec.suppressExternalPassage, true);
  assert.equal(subjSpec.quickChoices.length, 4);

  const connQ = QUESTION_MAP['tv_t26_t2_b2a'];
  assert.ok(connQ && connQ.type === 'convenient_calc');
  const connSpec = getVietnameseInlineBlankSpec(connQ);
  assert.ok(connSpec && connSpec.mode === 'step_sentences');
  assert.deepEqual(
    connSpec.quickChoices.map((c) => c.value),
    ['Nhờ', 'Tại', 'Để'],
  );

  // 4. Exhaustive check across ALL Tiếng Việt convenient_calc questions
  const tvFillQuestions = ALL_QUESTIONS.filter(
    (q) => q.subjectId === 'tieng_viet' && q.type === 'convenient_calc',
  );
  let inlineCount = 0;
  for (const q of tvFillQuestions) {
    if (q.type !== 'convenient_calc') continue;
    const spec = getVietnameseInlineBlankSpec(q);
    if (spec) {
      inlineCount += 1;
      const blankCount =
        spec.mode === 'passage'
          ? spec.paragraphs.flatMap((p) => p.tokens).filter((t) => t.type === 'blank').length
          : spec.sentenceRows.flatMap((r) => r.tokens).filter((t) => t.type === 'blank').length;
      assert.equal(blankCount, q.steps.length, `${q.id} inline blanks must match steps.length`);
    }

    const correctValues: Record<string, string> = {};
    for (const st of q.steps) {
      correctValues[st.id] = st.acceptedAnswers[0] ?? st.displayAnswer;
    }
    assert.equal(
      gradeQuestion(q, { kind: 'convenient_calc', stepValues: correctValues, freeText: '' }).status,
      'correct',
      `${q.id} must grade correct with acceptedAnswers[0]`,
    );
    assert.equal(
      gradeQuestion(q, { kind: 'convenient_calc', stepValues: {}, freeText: '' }).earnedPoints,
      0,
      `${q.id} must score 0 when blank`,
    );
  }
  assert.ok(inlineCount >= 18, `Expected at least 18 inline Tiếng Việt fill questions, found ${inlineCount}`);

  // 5. Non-Tiếng Việt questions must not trigger Vietnamese inline parser
  const nonTv = ALL_QUESTIONS.find(
    (q) => q.subjectId !== 'tieng_viet' && q.type === 'convenient_calc',
  );
  assert.ok(nonTv);
  assert.equal(getVietnameseInlineBlankSpec(nonTv), null);
});

test('Tiếng Việt multi-part essay UX: redundant passage suppression, click-to-split grading & round-trip, and compact modes', async () => {
  const {
    getMultiPartEssayPresentation,
    getVietnameseSentenceSplitSpec,
    isRedundantEssayContextPassage,
    parseSentenceSplitState,
    parseSentenceSplitTextValues,
    serializeSentenceSplitState,
  } = await import('../src/utils/vietnameseEssayUX');
  const { shouldHideExternalContextPassage } = await import('../src/utils/inlinePassageBlanks');
  const { extractEssaySubparts } = await import('../src/utils/essaySubparts');

  // 1. Tiếng Việt essay passages must NEVER be hidden/deleted (always shown full-width above answers)
  for (const id of [
    'tv_t22_t2_b2',
    'tv_t20_t2_b3',
    'tv_t26_t2_b1b',
    'tv_t21_t4_b1',
    'tv_t22_t4_b1',
    'tv_t28_t4_b1',
    'tv_t23_t4_b2a',
    'tv_t24_t3_b3',
    'tv_t27_t2_b1',
  ]) {
    const q = QUESTION_MAP[id];
    assert.ok(q, `${id} must exist`);
    assert.equal(shouldHideExternalContextPassage(q), false, `${id} passage must remain visible`);
  }
  assert.equal(isRedundantEssayContextPassage(QUESTION_MAP['tv_t22_t2_b2']), true);
  assert.equal(isRedundantEssayContextPassage(QUESTION_MAP['tv_t24_t3_b3']), false);

  // Inline-blank interactive passages still hide external duplicate because the passage IS the interactive canvas
  for (const id of ['tv_t22_t6_b1', 'tv_t21_t2_b1']) {
    const q = QUESTION_MAP[id];
    assert.ok(q, `${id} must exist`);
    assert.equal(shouldHideExternalContextPassage(q), true, `${id} renders passage inline with interactive blanks`);
  }

  // 2. Exact sentence-splitting detection across ALL 20 Tiếng Việt CN/VN/TN/Câu đảo ngữ questions
  const expectedSplitIds = [
    'tv_t20_t2_b1a',
    'tv_t20_t2_b3',
    'tv_t20_t3_b1',
    'tv_t22_t2_b2',
    'tv_t23_t2_b2',
    'tv_t23_t4_b2a',
    'tv_t24_t3_b3',
    'tv_t27_t2_b1',
    'tv_t27_t2_b2',
    'tv_t27_t2_b3',
    'tv_t27_t3_b2',
    'tv_t27_t4_b2',
    'tv_t28_t4_b2a',
    'tv_t29_t4_b2a',
    'tv_t30_t4_b2a',
    'tv_t31_t4_b2a',
    'tv_t32_t4_b2a',
    'tv_t33_t4_b2a',
    'tv_t34_t4_b2a',
    'tv_t35_t4_b2c',
    'tv_cd_ltvc_p5_b2a',
    'tv_cd_ltvc_p5_b2b',
  ];
  const detectedSplitIds = ALL_QUESTIONS.filter((q) => Boolean(getVietnameseSentenceSplitSpec(q)))
    .map((q) => q.id)
    .sort();
  assert.deepEqual(detectedSplitIds, [...expectedSplitIds].sort());

  // Open-ended writing prompts must NOT trigger click-to-split
  for (const id of ['tv_t20_t3_b3', 'tv_t21_t4_b2', 'tv_t22_t3_b3', 'tv_t22_t4_b2a', 'tv_t28_t3_b3']) {
    const q = QUESTION_MAP[id];
    assert.ok(q, `${id} must exist`);
    assert.equal(getVietnameseSentenceSplitSpec(q), null, `${id} must stay open-ended textarea`);
  }

  // Every detected split question must serialize empty selections to "" and score 0
  for (const id of expectedSplitIds) {
    const q = QUESTION_MAP[id];
    assert.ok(q && q.type === 'essay');
    const spec = getVietnameseSentenceSplitSpec(q);
    assert.ok(spec);
    const blankSerialized = serializeSentenceSplitState(spec, {});
    assert.equal(blankSerialized, '', `${id} empty selection must serialize to empty string`);
    assert.equal(gradeQuestion(q, { kind: 'essay', text: blankSerialized }).earnedPoints, 0);
  }

  // Helper to locate token index by prefix text for deterministic click simulation
  const findTokenIdx = (tokens: string[], phrase: string) => {
    const targetWords = phrase.split(/\s+/);
    return targetWords.length - 1;
  };

  // 3a. "Tiếng mưa" (tv_t22_t2_b2)
  const tiengMuaQ = QUESTION_MAP['tv_t22_t2_b2'];
  assert.ok(tiengMuaQ && tiengMuaQ.type === 'essay');
  const tmSpec = getVietnameseSentenceSplitSpec(tiengMuaQ)!;
  assert.equal(tmSpec.focus, 'vi_ngu');
  assert.equal(tmSpec.sourceCitation, null);
  const tmSel = {
    a: [{ slashAfterIndex: findTokenIdx(tmSpec.subparts[0].units[0].tokens, 'Mưa mùa xuân'), tnEndIndex: null, isInverted: false }],
    b: [{ slashAfterIndex: findTokenIdx(tmSpec.subparts[1].units[0].tokens, 'Những hạt mưa bé nhỏ, mềm mại,'), tnEndIndex: null, isInverted: false }],
    c: [{ slashAfterIndex: findTokenIdx(tmSpec.subparts[2].units[0].tokens, 'Đất trời'), tnEndIndex: null, isInverted: false }],
    d: [{ slashAfterIndex: findTokenIdx(tmSpec.subparts[3].units[0].tokens, 'Mưa mùa xuân'), tnEndIndex: null, isInverted: false }],
  };
  const tmSerialized = serializeSentenceSplitState(tmSpec, tmSel);
  assert.deepEqual(parseSentenceSplitState(tmSpec, tmSerialized), tmSel);
  assert.equal(gradeQuestion(tiengMuaQ, { kind: 'essay', text: tmSerialized }).status, 'correct');

  // 3b. "Rừng hồi" (tv_t20_t2_b3) — 6 sentences
  const rungHoiQ = QUESTION_MAP['tv_t20_t2_b3'];
  assert.ok(rungHoiQ && rungHoiQ.type === 'essay');
  const rhSpec = getVietnameseSentenceSplitSpec(rungHoiQ)!;
  const rhPrefixes = ['Rừng hồi', 'Một mảnh lá gãy', 'Gió', 'Cây hồi', 'Cành hồi', 'Quả hồi'];
  const rhSel = Object.fromEntries(
    rhSpec.subparts.map((part, idx) => [
      part.key,
      [{ slashAfterIndex: findTokenIdx(part.units[0].tokens, rhPrefixes[idx]), tnEndIndex: null, isInverted: false }],
    ]),
  );
  const rhSerialized = serializeSentenceSplitState(rhSpec, rhSel);
  assert.deepEqual(parseSentenceSplitState(rhSpec, rhSerialized), rhSel);
  assert.equal(gradeQuestion(rungHoiQ, { kind: 'essay', text: rhSerialized }).status, 'correct');

  // 3c. Inverted sentence (tv_t20_t3_b1 — subpart e)
  const daoNguQ = QUESTION_MAP['tv_t20_t3_b1'];
  assert.ok(daoNguQ && daoNguQ.type === 'essay');
  const dnSpec = getVietnameseSentenceSplitSpec(daoNguQ)!;
  assert.equal(dnSpec.subparts[4].units[0].allowInvertedToggle, true);
  const dnSel = {
    a: [{ slashAfterIndex: findTokenIdx(dnSpec.subparts[0].units[0].tokens, 'Những người chủ vườn tốt bụng và hào phóng'), tnEndIndex: null, isInverted: false }],
    b: [{ slashAfterIndex: findTokenIdx(dnSpec.subparts[1].units[0].tokens, 'Vài chú trâu'), tnEndIndex: null, isInverted: false }],
    c: [{ slashAfterIndex: findTokenIdx(dnSpec.subparts[2].units[0].tokens, 'Mỗi quả cà chua chín'), tnEndIndex: null, isInverted: false }],
    d: [{ slashAfterIndex: findTokenIdx(dnSpec.subparts[3].units[0].tokens, 'Đàn cá hồi'), tnEndIndex: null, isInverted: false }],
    e: [{ slashAfterIndex: findTokenIdx(dnSpec.subparts[4].units[0].tokens, 'Trong vườn, lắc lư trên cành'), tnEndIndex: null, isInverted: true }],
  };
  const dnSerialized = serializeSentenceSplitState(dnSpec, dnSel);
  assert.deepEqual(parseSentenceSplitState(dnSpec, dnSerialized), dnSel);
  assert.equal(gradeQuestion(daoNguQ, { kind: 'essay', text: dnSerialized }).status, 'correct');

  // 3d. Sentence pairs with `|` (tv_t27_t2_b3)
  const pairQ = QUESTION_MAP['tv_t27_t2_b3'];
  assert.ok(pairQ && pairQ.type === 'essay');
  const pairSpec = getVietnameseSentenceSplitSpec(pairQ)!;
  assert.ok(pairSpec.subparts.every((p) => p.units.length === 2));
  const pairSel = {
    a: [
      { slashAfterIndex: 0, tnEndIndex: null, isInverted: false }, // Suối / chảy róc rách.
      { slashAfterIndex: 1, tnEndIndex: null, isInverted: false }, // Tiếng suối / chảy róc rách.
    ],
    b: [
      { slashAfterIndex: 2, tnEndIndex: null, isInverted: false }, // Tiếng cá quẫy / tũng tăng, xôn xao.
      { slashAfterIndex: 0, tnEndIndex: null, isInverted: false }, // Cá / quẫy tũng tăng, xôn xao.
    ],
    c: [
      { slashAfterIndex: 1, tnEndIndex: null, isInverted: false }, // Con gà / to ngon.
      { slashAfterIndex: 1, tnEndIndex: null, isInverted: false }, // Con gà / to, ngon.
    ],
    d: [
      { slashAfterIndex: 0, tnEndIndex: null, isInverted: false }, // Cờ / bay phấp phới...
      { slashAfterIndex: 0, tnEndIndex: null, isInverted: false }, // Cờ / bay đỏ...
    ],
  };
  const pairSerialized = serializeSentenceSplitState(pairSpec, pairSel);
  assert.deepEqual(parseSentenceSplitState(pairSpec, pairSerialized), pairSel);
  assert.equal(gradeQuestion(pairQ, { kind: 'essay', text: pairSerialized }).status, 'correct');

  // 3e. Trạng ngữ + CN / VN (tv_t27_t3_b2)
  const tnQ = QUESTION_MAP['tv_t27_t3_b2'];
  assert.ok(tnQ && tnQ.type === 'essay');
  const tnSpec = getVietnameseSentenceSplitSpec(tnQ)!;
  assert.equal(tnSpec.focus, 'tn_cn_vn');
  assert.equal(tnSpec.supportsTrangNgu, true);
  const tnSel = {
    a: [{ slashAfterIndex: findTokenIdx(tnSpec.subparts[0].units[0].tokens, 'Lần nào trở về với bà, Thanh'), tnEndIndex: findTokenIdx(tnSpec.subparts[0].units[0].tokens, 'Lần nào trở về với bà,'), isInverted: false }],
    b: [{ slashAfterIndex: findTokenIdx(tnSpec.subparts[1].units[0].tokens, 'Ngoài đường, tiếng mưa rơi'), tnEndIndex: findTokenIdx(tnSpec.subparts[1].units[0].tokens, 'Ngoài đường,'), isInverted: false }],
    c: [{ slashAfterIndex: findTokenIdx(tnSpec.subparts[2].units[0].tokens, 'Trong bóng nước láng trên cát như gương, những con chim bông biển trong suốt như thuỷ tinh'), tnEndIndex: findTokenIdx(tnSpec.subparts[2].units[0].tokens, 'Trong bóng nước láng trên cát như gương,'), isInverted: false }],
    d: [{ slashAfterIndex: findTokenIdx(tnSpec.subparts[3].units[0].tokens, 'Trên bờ hè, dưới những chòm xoan tây lấp loáng hoa đỏ, mẹ tôi'), tnEndIndex: findTokenIdx(tnSpec.subparts[3].units[0].tokens, 'Trên bờ hè, dưới những chòm xoan tây lấp loáng hoa đỏ,'), isInverted: false }],
    e: [{ slashAfterIndex: findTokenIdx(tnSpec.subparts[4].units[0].tokens, 'Thỉnh thoảng, từ chân trời phía xa, một vài đàn chim'), tnEndIndex: findTokenIdx(tnSpec.subparts[4].units[0].tokens, 'Thỉnh thoảng, từ chân trời phía xa,'), isInverted: false }],
  };
  const tnSerialized = serializeSentenceSplitState(tnSpec, tnSel);
  assert.deepEqual(parseSentenceSplitState(tnSpec, tnSerialized), tnSel);
  assert.equal(gradeQuestion(tnQ, { kind: 'essay', text: tnSerialized }).status, 'correct');

  // 3f. Passage-referenced numbered sentences + hybrid text subpart (tv_t24_t3_b3 — Ngô Quyền)
  const ngoQuyenQ = QUESTION_MAP['tv_t24_t3_b3'];
  assert.ok(ngoQuyenQ && ngoQuyenQ.type === 'essay');
  const nqSpec = getVietnameseSentenceSplitSpec(ngoQuyenQ)!;
  assert.equal(nqSpec.subparts.length, 4);
  assert.equal(nqSpec.subparts[0].kind, 'split');
  assert.equal(nqSpec.subparts[3].kind, 'text');
  const nqSel = {
    a: [{ slashAfterIndex: findTokenIdx(nqSpec.subparts[0].units[0].tokens, 'Năm 938, trên sông Bạch Đằng, Ngô Quyền'), tnEndIndex: findTokenIdx(nqSpec.subparts[0].units[0].tokens, 'Năm 938, trên sông Bạch Đằng,'), isInverted: false }],
    b: [{ slashAfterIndex: findTokenIdx(nqSpec.subparts[1].units[0].tokens, 'Sau chiến thắng oanh liệt đó, ông'), tnEndIndex: findTokenIdx(nqSpec.subparts[1].units[0].tokens, 'Sau chiến thắng oanh liệt đó,'), isInverted: false }],
    c: [{ slashAfterIndex: findTokenIdx(nqSpec.subparts[2].units[0].tokens, 'Ngày nay, đền thờ và lăng Ngô Quyền ở phường Sơn Tây (Hà Nội)'), tnEndIndex: findTokenIdx(nqSpec.subparts[2].units[0].tokens, 'Ngày nay,'), isInverted: false }],
  };
  const nqTexts = {
    d: 'TN thời gian: Năm 938, Sau chiến thắng oanh liệt đó, Ngày nay; TN nơi chốn: trên sông Bạch Đằng.',
  };
  const nqSerialized = serializeSentenceSplitState(nqSpec, nqSel, nqTexts);
  assert.deepEqual(parseSentenceSplitState(nqSpec, nqSerialized), nqSel);
  assert.deepEqual(parseSentenceSplitTextValues(nqSpec, nqSerialized), nqTexts);
  assert.equal(gradeQuestion(ngoQuyenQ, { kind: 'essay', text: nqSerialized }).status, 'correct');

  // 3g. Passage-referenced multi-sentence paragraphs (tv_t27_t2_b1 — Đô-đê & Ngô Tất Tố)
  const twoParaQ = QUESTION_MAP['tv_t27_t2_b1'];
  assert.ok(twoParaQ && twoParaQ.type === 'essay');
  const tpSpec = getVietnameseSentenceSplitSpec(twoParaQ)!;
  assert.equal(tpSpec.subparts.length, 2);
  assert.equal(tpSpec.subparts[0].units.length, 3);
  assert.equal(tpSpec.subparts[1].units.length, 4);
  const tpSel = {
    a: [
      { slashAfterIndex: findTokenIdx(tpSpec.subparts[0].units[0].tokens, 'Thế là chiều qua, đàn gia súc'), tnEndIndex: findTokenIdx(tpSpec.subparts[0].units[0].tokens, 'Thế là chiều qua,'), isInverted: false },
      { slashAfterIndex: findTokenIdx(tpSpec.subparts[0].units[1].tokens, 'Từ sáng sớm, cổng trang trại'), tnEndIndex: findTokenIdx(tpSpec.subparts[0].units[1].tokens, 'Từ sáng sớm,'), isInverted: false },
      { slashAfterIndex: findTokenIdx(tpSpec.subparts[0].units[2].tokens, 'Từ xa, chúng tôi'), tnEndIndex: findTokenIdx(tpSpec.subparts[0].units[2].tokens, 'Từ xa,'), isInverted: false },
    ],
    b: [
      { slashAfterIndex: findTokenIdx(tpSpec.subparts[1].units[0].tokens, 'Mặt trời cuối thu'), tnEndIndex: null, isInverted: false },
      { slashAfterIndex: findTokenIdx(tpSpec.subparts[1].units[1].tokens, 'Bầu trời'), tnEndIndex: null, isInverted: false },
      { slashAfterIndex: findTokenIdx(tpSpec.subparts[1].units[2].tokens, 'Tất cả thung lũng'), tnEndIndex: null, isInverted: false },
      { slashAfterIndex: findTokenIdx(tpSpec.subparts[1].units[3].tokens, 'Hương vị thôn quê'), tnEndIndex: null, isInverted: false },
    ],
  };
  const tpSerialized = serializeSentenceSplitState(tpSpec, tpSel);
  assert.deepEqual(parseSentenceSplitState(tpSpec, tpSerialized), tpSel);
  assert.equal(gradeQuestion(twoParaQ, { kind: 'essay', text: tpSerialized }).status, 'correct');

  // 3h. Single-sentence quoted split (tv_t29_t4_b2a)
  const singleQ = QUESTION_MAP['tv_t29_t4_b2a'];
  assert.ok(singleQ && singleQ.type === 'essay');
  const singleSpec = getVietnameseSentenceSplitSpec(singleQ)!;
  assert.equal(singleSpec.isSingleSentence, true);
  const singleSel = {
    single: [{
      slashAfterIndex: findTokenIdx(singleSpec.subparts[0].units[0].tokens, 'Đến giữa mùa hè, cây phượng'),
      tnEndIndex: findTokenIdx(singleSpec.subparts[0].units[0].tokens, 'Đến giữa mùa hè,'),
      isInverted: false,
    }],
  };
  const singleSerialized = serializeSentenceSplitState(singleSpec, singleSel);
  assert.deepEqual(parseSentenceSplitState(singleSpec, singleSerialized), singleSel);
  assert.equal(gradeQuestion(singleQ, { kind: 'essay', text: singleSerialized }).status, 'correct');

  // 3i. Hybrid reading-language essay with 1 split subpart (tv_t27_t4_b2 — Zorba)
  const zorbaQ = QUESTION_MAP['tv_t27_t4_b2'];
  assert.ok(zorbaQ && zorbaQ.type === 'essay');
  const zorbaSpec = getVietnameseSentenceSplitSpec(zorbaQ)!;
  assert.equal(zorbaSpec.subparts[0].kind, 'text');
  assert.equal(zorbaSpec.subparts[1].kind, 'split');
  assert.equal(zorbaSpec.subparts[2].kind, 'text');
  const zorbaSel = {
    b: [{
      slashAfterIndex: findTokenIdx(zorbaSpec.subparts[1].units[0].tokens, 'Trong suốt bốn tuần lễ, nó'),
      tnEndIndex: findTokenIdx(zorbaSpec.subparts[1].units[0].tokens, 'Trong suốt bốn tuần lễ,'),
      isInverted: false,
    }],
  };
  const zorbaTexts = {
    a: '4 động từ: hít, mở, leo, nhảy; 2 tính từ: béo mập, khoan khoái.',
    c: 'Để không cảm thấy buồn chán, Zorba thường leo lên mái nhà tụ tập cùng đám mèo hàng xóm.',
  };
  const zorbaSerialized = serializeSentenceSplitState(zorbaSpec, zorbaSel, zorbaTexts);
  assert.deepEqual(parseSentenceSplitState(zorbaSpec, zorbaSerialized), zorbaSel);
  assert.deepEqual(parseSentenceSplitTextValues(zorbaSpec, zorbaSerialized), zorbaTexts);
  assert.equal(gradeQuestion(zorbaQ, { kind: 'essay', text: zorbaSerialized }).status, 'correct');

  // 3j. Hybrid essay with explicit inverted sentence default (tv_t28_t4_b2a — Cây bàng thay lá)
  const bangQ = QUESTION_MAP['tv_t28_t4_b2a'];
  assert.ok(bangQ && bangQ.type === 'essay');
  const bangSpec = getVietnameseSentenceSplitSpec(bangQ)!;
  assert.equal(bangSpec.subparts[0].kind, 'text');
  assert.equal(bangSpec.subparts[1].kind, 'split');
  assert.equal(bangSpec.subparts[1].units[0].defaultInverted, true);
  const bangSel = {
    b: [{
      slashAfterIndex: findTokenIdx(bangSpec.subparts[1].units[0].tokens, 'Trong kí ức tôi, vẫn lấp lánh'),
      tnEndIndex: findTokenIdx(bangSpec.subparts[1].units[0].tokens, 'Trong kí ức tôi,'),
      isInverted: true,
    }],
  };
  const bangTexts = {
    a: 'So sánh: Cây bàng mùa thu hiện lên như một bức tranh ấm áp. Nhân hoá: mùa hè gõ cửa.',
  };
  const bangSerialized = serializeSentenceSplitState(bangSpec, bangSel, bangTexts);
  assert.deepEqual(parseSentenceSplitState(bangSpec, bangSerialized), bangSel);
  assert.deepEqual(parseSentenceSplitTextValues(bangSpec, bangSerialized), bangTexts);
  assert.equal(gradeQuestion(bangQ, { kind: 'essay', text: bangSerialized }).status, 'correct');

  // 4. MultiPartEssayPresentation modes for non-split essays
  const quoteQ = QUESTION_MAP['tv_t29_t2_b2'] as EssayQuestion;
  const quotePres = getMultiPartEssayPresentation(quoteQ, extractEssaySubparts(quoteQ.prompt));
  assert.equal(quotePres.mode, 'rewrite_short');
  assert.equal(quotePres.allowCopyStem, true);
  assert.equal(quotePres.showWordCount, false);
  assert.equal(quotePres.rows, 2);

  const commaQ = QUESTION_MAP['tv_t24_t2_b2b'] as EssayQuestion;
  const commaPres = getMultiPartEssayPresentation(commaQ, extractEssaySubparts(commaQ.prompt));
  assert.equal(commaPres.mode, 'rewrite_short');
  assert.equal(commaPres.allowCopyStem, true);

  const parenQ = QUESTION_MAP['tv_t30_t2_b2'] as EssayQuestion;
  const parenPres = getMultiPartEssayPresentation(parenQ, extractEssaySubparts(parenQ.prompt));
  assert.equal(parenPres.mode, 'rewrite_short');
  assert.equal(parenPres.allowCopyStem, true);

  const mixedPunctQ = QUESTION_MAP['tv_t34_t2_b2'] as EssayQuestion;
  const mixedPunctPres = getMultiPartEssayPresentation(
    mixedPunctQ,
    extractEssaySubparts(mixedPunctQ.prompt),
  );
  assert.equal(mixedPunctPres.mode, 'rewrite_short');
  assert.equal(mixedPunctPres.allowCopyStem, true);

  const outlineQ = QUESTION_MAP['tv_t22_t6_b2'] as EssayQuestion;
  const outlinePres = getMultiPartEssayPresentation(outlineQ, extractEssaySubparts(outlineQ.prompt));
  assert.equal(outlinePres.mode, 'outline');
  assert.equal(outlinePres.rows, 2);

  const rcBookQ = QUESTION_MAP['tv_t20_t4_b2'] as EssayQuestion;
  const rcBookPres = getMultiPartEssayPresentation(rcBookQ, extractEssaySubparts(rcBookQ.prompt));
  assert.equal(rcBookPres.mode, 'reading_comprehension');

  const mathQ = QUESTION_MAP['toan_vbtnc2_b38_t1_b2'] as EssayQuestion;
  const mathPres = getMultiPartEssayPresentation(mathQ, extractEssaySubparts(mathQ.prompt));
  assert.equal(mathPres.mode, 'math');
  assert.equal(mathPres.showWordCount, true);
});

test('Tiếng Việt passage-blank matching_pairs renders inline drag-and-click blanks and hides duplicate contextPassage', async () => {
  const {
    getVietnamesePassageMatchBlankSpec,
    shouldHideExternalContextPassage,
    splitLeadingChoiceLabel,
  } = await import('../src/utils/inlinePassageBlanks');

  // 1. Choice label splitting helper
  assert.deepEqual(splitLeadingChoiceLabel('(2) cần kiểm tra thật kĩ các bộ phận của nồi'), {
    badge: '(2)',
    body: 'cần kiểm tra thật kĩ các bộ phận của nồi',
  });
  assert.deepEqual(splitLeadingChoiceLabel('(A) Quốc Toản quyết tâm đợi gặp nhà vua.'), {
    badge: '(A)',
    body: 'Quốc Toản quyết tâm đợi gặp nhà vua.',
  });
  assert.deepEqual(splitLeadingChoiceLabel('không có nhãn đầu'), {
    badge: null,
    body: 'không có nhãn đầu',
  });

  // 2. Exact detection across ALL questions in the bank
  const expectedIds = [
    'tv_t22_t6_b1',
    'tv_t23_t5_b1',
    'tv_t25_t5_b2',
    'tv_t30_t5_b2',
    'tv_t31_t5_b2',
  ];
  const detectedIds = ALL_QUESTIONS.filter((q) => Boolean(getVietnamesePassageMatchBlankSpec(q)))
    .map((q) => q.id)
    .sort();
  assert.deepEqual(detectedIds, [...expectedIds].sort());

  // 3. Validate each detected passage-match question end-to-end
  for (const id of expectedIds) {
    const q = QUESTION_MAP[id];
    assert.ok(q && q.type === 'matching_pairs', `${id} must be matching_pairs`);
    const spec = getVietnamesePassageMatchBlankSpec(q);
    assert.ok(spec, `${id} must produce passage match spec`);
    assert.equal(
      shouldHideExternalContextPassage(q),
      true,
      `${id} must hide redundant static contextPassage`,
    );

    // Every pair must appear as an inline blank slot exactly once
    const blankPairIds = spec.paragraphs
      .flatMap((p) => p.tokens)
      .filter((t): t is Extract<typeof t, { type: 'slot' }> => t.type === 'slot')
      .map((t) => t.pairId);
    assert.equal(blankPairIds.length, q.pairs.length, `${id} blank count must equal pairs count`);
    assert.deepEqual(
      blankPairIds,
      q.pairs.map((p) => p.id),
      `${id} inline blanks must align 1-to-1 with question.pairs`,
    );

    // Embedded choice bank header must be stripped from passage prose
    const renderedProse = spec.paragraphs
      .flatMap((p) => p.tokens)
      .filter((t) => t.type === 'text')
      .map((t) => t.text)
      .join(' ');
    assert.ok(
      !/Các\s+(?:vị ngữ|câu văn)\s+cho sẵn/i.test(renderedProse),
      `${id} must strip static choice list from passage body`,
    );

    // Grading compatibility: matching each pairId to itself must grade as correct
    const perfectMatches: Record<string, string> = {};
    for (const pair of q.pairs) {
      perfectMatches[pair.id] = pair.id;
    }
    const grade = gradeQuestion(q, { kind: 'matching_pairs', matches: perfectMatches });
    assert.equal(grade.status, 'correct', `${id} perfect MatchingPairsAnswer must grade correct`);
    assert.equal(grade.earnedPoints, q.points);
  }

  // Specific layout flags: tv_t22_t6_b1 is phrase-level; sentence-completion passages are sentence-level
  assert.equal(getVietnamesePassageMatchBlankSpec(QUESTION_MAP['tv_t22_t6_b1'])?.isSentenceLevel, false);
  assert.equal(getVietnamesePassageMatchBlankSpec(QUESTION_MAP['tv_t23_t5_b1'])?.isSentenceLevel, true);
  assert.equal(getVietnamesePassageMatchBlankSpec(QUESTION_MAP['tv_t25_t5_b2'])?.isSentenceLevel, true);
  assert.equal(getVietnamesePassageMatchBlankSpec(QUESTION_MAP['tv_t30_t5_b2'])?.isSentenceLevel, true);
  assert.equal(getVietnamesePassageMatchBlankSpec(QUESTION_MAP['tv_t31_t5_b2'])?.isSentenceLevel, true);

  // 4. Regular matching_pairs (Tiếng Việt & other subjects) must NOT use passage-blank mode
  for (const regularId of ['tv_t20_t2_b2', 'tv_t22_t2_b1a', 'tv_t24_t3_b2a']) {
    const q = QUESTION_MAP[regularId];
    assert.ok(q && q.type === 'matching_pairs', `${regularId} must exist`);
    assert.equal(
      getVietnamesePassageMatchBlankSpec(q),
      null,
      `${regularId} must remain standard 2-column matching`,
    );
  }
});

test('Tiếng Việt Trạng ngữ click-to-underline works across sentence-split and pure Trạng ngữ questions', async () => {
  const {
    extractTrangNguFromSelectedTokens,
    findPhraseTokenIndices,
    getSelectedTnTokenIndices,
    getVietnameseSentenceSplitSpec,
    getVietnameseTrangNguSelectSpec,
    parseSentenceSplitState,
    serializeSentenceSplitState,
    toggleTnTokenIndex,
  } = await import('../src/utils/vietnameseEssayUX');

  // 1. Word-by-word Trạng ngữ clicking on tv_t24_t3_b3 (Ngô Quyền — sentence-split + TN)
  const ngoQuyenQ = QUESTION_MAP['tv_t24_t3_b3'] as EssayQuestion;
  const ngoSpec = getVietnameseSentenceSplitSpec(ngoQuyenQ);
  assert.ok(ngoSpec, 'tv_t24_t3_b3 must produce sentence-split spec');
  const unit1 = ngoSpec.subparts[0].units[0];
  assert.equal(ngoSpec.subparts[0].supportsTrangNgu, true);

  // Clicking words out of order for "Năm 938, trên sông Bạch Đằng," (tokens 0..5)
  let sel1: { slashAfterIndex: number | null; tnEndIndex: number | null; tnTokenIndices?: number[]; isInverted: boolean } = {
    slashAfterIndex: null,
    tnEndIndex: null,
    isInverted: false,
  };
  for (const idx of [2, 0, 5, 1, 4, 3]) {
    sel1 = toggleTnTokenIndex(unit1, sel1, idx);
  }
  // Even BEFORE placing '/', the selected TN tokens are preserved and round-trip cleanly
  assert.deepEqual(getSelectedTnTokenIndices(unit1, sel1), [0, 1, 2, 3, 4, 5]);
  assert.equal(sel1.tnEndIndex, 5);
  assert.equal(sel1.tnTokenIndices, undefined);

  const unsplitSerialized = serializeSentenceSplitState(ngoSpec, { a: [sel1] }, {});
  assert.ok(unsplitSerialized.includes('Năm 938, trên sông Bạch Đằng (TN)'), 'Unsplit TN must serialize visibly');
  assert.deepEqual(parseSentenceSplitState(ngoSpec, unsplitSerialized).a[0], sel1);

  // Clicking an already-selected word un-underlines it and switches to explicit tnTokenIndices
  const withoutWord2 = toggleTnTokenIndex(unit1, sel1, 2);
  assert.deepEqual(getSelectedTnTokenIndices(unit1, withoutWord2), [0, 1, 3, 4, 5]);
  assert.deepEqual(withoutWord2.tnTokenIndices, [0, 1, 3, 4, 5]);
  const scatteredSerialized = serializeSentenceSplitState(ngoSpec, { a: [withoutWord2] }, {});
  assert.deepEqual(parseSentenceSplitState(ngoSpec, scatteredSerialized).a[0], withoutWord2);

  // Re-clicking word 2 collapses cleanly back to compact prefix tnEndIndex = 5
  const restoredPrefix = toggleTnTokenIndex(unit1, withoutWord2, 2);
  assert.equal(restoredPrefix.tnEndIndex, 5);
  assert.equal(restoredPrefix.tnTokenIndices, undefined);

  // Mid-sentence / trailing TN word selection also round-trips cleanly
  let trailingSel = toggleTnTokenIndex(
    unit1,
    { slashAfterIndex: 7, tnEndIndex: null, isInverted: false },
    unit1.tokens.length - 2,
  );
  trailingSel = toggleTnTokenIndex(unit1, trailingSel, unit1.tokens.length - 1);
  assert.deepEqual(getSelectedTnTokenIndices(unit1, trailingSel), [
    unit1.tokens.length - 2,
    unit1.tokens.length - 1,
  ]);
  const trailingSerialized = serializeSentenceSplitState(ngoSpec, { a: [trailingSel] }, {});
  assert.deepEqual(parseSentenceSplitState(ngoSpec, trailingSerialized).a[0], trailingSel);

  // 2. All 12 supportsTrangNgu sentence-split questions exist and preserve word-by-word TN selection
  const tnSplitIds = ALL_QUESTIONS.filter((q) => {
    const sp = getVietnameseSentenceSplitSpec(q);
    return Boolean(sp?.subparts.some((p) => p.supportsTrangNgu));
  })
    .map((q) => q.id)
    .sort();
  assert.deepEqual(tnSplitIds, [
    'tv_cd_ltvc_p5_b2a',
    'tv_cd_ltvc_p5_b2b',
    'tv_t24_t3_b3',
    'tv_t27_t2_b1',
    'tv_t27_t3_b2',
    'tv_t27_t4_b2',
    'tv_t28_t4_b2a',
    'tv_t29_t4_b2a',
    'tv_t30_t4_b2a',
    'tv_t31_t4_b2a',
    'tv_t32_t4_b2a',
    'tv_t33_t4_b2a',
    'tv_t34_t4_b2a',
    'tv_t35_t4_b2c',
  ]);

  // 3. Pure Trạng ngữ finding questions (convenient_calc -> VietnameseTrangNguSelectWorkspace)
  const pureTnIds = ALL_QUESTIONS.filter((q) => Boolean(getVietnameseTrangNguSelectSpec(q)))
    .map((q) => q.id)
    .sort();
  assert.deepEqual(pureTnIds, [
    'tv_cd_ltvc_p6_b1a',
    'tv_cd_ltvc_p6_b1b',
    'tv_t24_t2_b1b',
    'tv_t35_t2_b2a',
  ]);

  for (const pureId of pureTnIds) {
    const tnQ = QUESTION_MAP[pureId] as ConvenientCalcQuestion;
    const tnSpec = getVietnameseTrangNguSelectSpec(tnQ);
    assert.ok(tnSpec, `${pureId} must produce VietnameseTrangNguSelectSpec`);
    assert.equal(tnSpec.steps.length, 5);

    // Clicking the ground-truth Trạng ngữ words in each sentence produces clean text that grades 100% correct
    const stepValues: Record<string, string> = {};
    for (const step of tnSpec.steps) {
      const indices = findPhraseTokenIndices(step.tokens, step.displayAnswer);
      assert.ok(indices.length > 0, `${pureId}:${step.stepId} must locate Trạng ngữ tokens in sentence`);
      const extracted = extractTrangNguFromSelectedTokens(step.tokens, indices);
      assert.ok(
        extracted.length > 0 && !/[,;.]$/.test(extracted),
        `${pureId}:${step.stepId} extracted TN must strip trailing comma`,
      );
      stepValues[step.stepId] = extracted;
    }

    const tnGrade = gradeQuestion(tnQ, { kind: 'convenient_calc', stepValues });
    assert.equal(tnGrade.status, 'correct', `Clicking Trạng ngữ words in ${pureId} must grade correct`);
    assert.equal(tnGrade.earnedPoints, tnQ.points);
  }
});

test('Tieng Viet Tuan 30-35: all 102 questions are self-contained with complete reading passages and no dangling cross-question references', async () => {
  const {
    getVietnameseInlineBlankSpec,
    getVietnamesePassageMatchBlankSpec,
    shouldHideExternalContextPassage,
  } = await import('../src/utils/inlinePassageBlanks');

  const tuan30To35 = ALL_QUESTIONS.filter(
    (q) => q.subjectId === 'tieng_viet' && /^tv_t3[0-5]_/.test(q.id),
  );
  assert.equal(tuan30To35.length, 102, 'Expected 102 questions across Tuần 30–35');

  // 1. Every question that must display an external reading passage / đề bài box has non-empty contextPassage and keeps it visible
  const requiredVisiblePassageIds = [
    'tv_t30_t4_b2b',
    'tv_t30_t6_b2',
    'tv_t31_t4_b2b',
    'tv_t31_t6_b2',
    'tv_t32_t3_b2',
    'tv_t32_t4_b2b',
    'tv_t32_t6_b2',
    'tv_t33_t3_b3a',
    'tv_t33_t4_b2b',
    'tv_t33_t6_b1',
    'tv_t33_t6_b2',
    'tv_t34_t2_b1b',
    'tv_t34_t4_b2b',
    'tv_t34_t6_b2',
    'tv_t35_t2_b2b',
    'tv_t35_t3_b2',
    'tv_t35_t4_b3a',
    'tv_t35_t5_b2',
    'tv_t35_t6_b1',
    'tv_t35_t6_b2',
  ];

  for (const id of requiredVisiblePassageIds) {
    const q = QUESTION_MAP[id];
    assert.ok(q, `Missing question ${id}`);
    assert.ok(q.contextPassage && q.contextPassage.trim().length > 40, `${id} must include full contextPassage`);
    assert.equal(
      shouldHideExternalContextPassage(q),
      false,
      `${id} contextPassage must stay visible above the interactive area`,
    );
  }

  // 2. Regression for screenshot bug: tv_t34_t2_b1b displays full "Qua biên giới Việt – Lào" passage with 4 dashes
  const t34b1b = QUESTION_MAP['tv_t34_t2_b1b'];
  assert.ok(t34b1b.contextPassage?.includes('Qua biên giới Việt – Lào'));
  assert.ok(t34b1b.contextPassage?.includes('– Cố đô Luông Pha Bang'));
  assert.ok(t34b1b.contextPassage?.includes('– Cánh đồng Chum'));
  assert.ok(t34b1b.contextPassage?.includes('– Hồ thuỷ điện Nậm Ngừm'));
  assert.ok(!/vừa điền/i.test(t34b1b.prompt));

  // 3. tv_t35_t2_b2b uses standard matching_pairs while showing the 5 full sentences above
  const t35b2b = QUESTION_MAP['tv_t35_t2_b2b'];
  assert.equal(getVietnamesePassageMatchBlankSpec(t35b2b), null);
  assert.equal(shouldHideExternalContextPassage(t35b2b), false);

  // 4. tv_t35_t4_b2b renders the full Ma-gien-lăng reading paragraph + 3 inline route blanks without spoiling the answer in prompt
  const t35b2bRoute = QUESTION_MAP['tv_t35_t4_b2b'] as ConvenientCalcQuestion;
  const routeSpec = getVietnameseInlineBlankSpec(t35b2bRoute);
  assert.ok(routeSpec, 'tv_t35_t4_b2b must activate inline passage blank spec');
  assert.equal(routeSpec.mode, 'passage');
  assert.equal(routeSpec.paragraphs.length, 2);
  assert.ok(
    routeSpec.paragraphs[0].tokens.some(
      (t) => t.type === 'text' && t.text.includes('Ma-gien-lăng dẫn đầu đoàn thám hiểm'),
    ),
  );
  const blankCount = routeSpec.paragraphs[1].tokens.filter((t) => t.type === 'blank').length;
  assert.equal(blankCount, 3);
  assert.ok(!/Châu Mỹ.*Châu Á.*Châu Âu/.test(t35b2bRoute.prompt), 'Prompt must not spoil the route blank order');
  assert.equal(
    gradeQuestion(t35b2bRoute, {
      kind: 'convenient_calc',
      stepValues: { m1: 'Châu Mỹ', m2: 'Châu Á', m3: 'Châu Âu' },
    }).status,
    'correct',
  );

  // 5. Across all 102 questions, none may contain dangling cross-question references or reference "ở khung trên" without a visible passage
  for (const q of tuan30To35) {
    assert.ok(
      !/vừa điền|ở Bài \d|ở Thứ (?:Hai|Ba|Tư|Năm|Sáu)/i.test(q.prompt),
      `${q.id} must not reference a previous question in prompt: ${q.prompt}`,
    );
    if (/khung trên|đoạn văn trên|bài đọc trên|bài văn trên|đoạn trích trên/i.test(q.prompt)) {
      const hasInlinePassage = Boolean(getVietnameseInlineBlankSpec(q)) || Boolean(getVietnamesePassageMatchBlankSpec(q));
      const hasVisibleExternal = Boolean(q.contextPassage?.trim()) && !shouldHideExternalContextPassage(q);
      assert.ok(
        hasVisibleExternal || hasInlinePassage,
        `${q.id} references an upper passage in prompt but has no visible passage`,
      );
    }
  }
});

test('Tiếng Việt 3 chuyên đề mới (Chinh phục ngôn từ, Đọc hiểu và cảm nhận, Luyện từ và câu) & xoá chuyên đề 4, 5, 6 chưa hoàn thiện', async () => {
  const {
    getVietnameseInlineBlankSpec,
    shouldHideExternalContextPassage,
  } = await import('../src/utils/inlinePassageBlanks');
  const {
    getVietnameseSentenceSplitSpec,
    getVietnameseTrangNguSelectSpec,
  } = await import('../src/utils/vietnameseEssayUX');

  // 1. Unfinished topics 4, 5, 6 and stub lessons b6..b12 are completely removed
  for (const removedTopicId of ['tv_hk2_cd4', 'tv_hk2_cd5', 'tv_hk2_cd6']) {
    assert.equal(
      TOPICS.some((t) => t.id === removedTopicId),
      false,
      `${removedTopicId} must be removed from TOPICS`,
    );
  }
  for (let i = 6; i <= 12; i += 1) {
    const removedLessonId = `tv_hk2_b${i}`;
    assert.equal(
      LESSONS.some((l) => l.id === removedLessonId),
      false,
      `${removedLessonId} must be removed from LESSONS`,
    );
  }

  // 2. Three new specialist topics exist in Tiếng Việt HK2 with exact titles and lesson counts
  const cdTopics = [
    { id: 'tv_hk2_cd_ngon_tu', title: 'Chuyên đề: Chinh phục ngôn từ', expectedLessons: 8 },
    { id: 'tv_hk2_cd_doc_hieu', title: 'Chuyên đề: Đọc hiểu và cảm nhận', expectedLessons: 8 },
    { id: 'tv_hk2_cd_ltvc', title: 'Chuyên đề: Luyện từ và câu', expectedLessons: 10 },
  ];
  for (const spec of cdTopics) {
    const topic = TOPICS.find((t) => t.id === spec.id);
    assert.ok(topic, `Missing topic ${spec.id}`);
    assert.equal(topic.subjectId, 'tieng_viet');
    assert.equal(topic.semester, 'hk2');
    assert.equal(topic.topicCategory, 'skill');
    assert.equal(topic.title, spec.title);
    const topicLessons = LESSONS.filter((l) => l.topicId === spec.id);
    assert.equal(topicLessons.length, spec.expectedLessons, `${spec.id} lesson count mismatch`);
    for (const lesson of topicLessons) {
      const lessonQs = ALL_QUESTIONS.filter((q) => q.lessonId === lesson.id);
      assert.ok(lessonQs.length > 0, `Lesson ${lesson.id} must have questions`);
    }
  }

  // 2b. Specialist topics appear at the top of Tiếng Việt HK2 ahead of Tuần 19
  const tvHk2TopicsOrdered = TOPICS.filter(
    (t) => t.subjectId === 'tieng_viet' && t.semester === 'hk2',
  ).sort((a, b) => a.order - b.order);
  assert.deepEqual(
    tvHk2TopicsOrdered.slice(0, 5).map((t) => t.id),
    [
      'tv_hk2_cd_ngon_tu',
      'tv_hk2_cd_doc_hieu',
      'tv_hk2_cd_ltvc',
      'tv_hk2_cd_tntv_xa',
      'tv_hk2_tuan19',
    ],
    '4 specialist/competition topics must appear at the top of Tiếng Việt HK2 before Tuần 19',
  );

  // 3. Inline passage fill-in activates on Mode A word-bank and punctuation passages
  const inlinePassageIds = [
    'tv_cd_nt_p1_b3',
    'tv_cd_nt_p2_b3',
    'tv_cd_nt_p3_b3',
    'tv_cd_nt_p4_b3',
    'tv_cd_nt_p5_b3',
    'tv_cd_nt_p6_b3',
    'tv_cd_nt_p7_b3',
    'tv_cd_nt_p8_b3',
    'tv_cd_ltvc_p8_b3',
    'tv_cd_ltvc_p9_b2',
    'tv_cd_ltvc_p10_b2',
  ];
  for (const id of inlinePassageIds) {
    const q = QUESTION_MAP[id];
    assert.ok(q && q.type === 'convenient_calc', `${id} must exist as convenient_calc`);
    const spec = getVietnameseInlineBlankSpec(q);
    assert.ok(spec, `${id} must activate inline blank spec`);
    assert.equal(spec.mode, 'passage', `${id} must use passage inline mode`);
    if (id === 'tv_cd_ltvc_p8_b3' || id === 'tv_cd_ltvc_p9_b2') {
      assert.equal(spec.isPunctuationMode, true, `${id} must activate punctuation-only quick choices`);
      assert.ok(spec.quickChoices.length >= 2, `${id} must expose clickable punctuation quick choices`);
    }
  }

  // 4. Definition-matching fill-in questions keep their reading passage visible above step inputs
  for (const id of [
    'tv_cd_nt_p1_b1',
    'tv_cd_nt_p2_b1',
    'tv_cd_nt_p3_b1',
    'tv_cd_nt_p4_b1',
    'tv_cd_nt_p6_b1',
    'tv_cd_nt_p7_b1',
  ]) {
    const q = QUESTION_MAP[id];
    assert.ok(q && q.type === 'convenient_calc', `${id} must exist`);
    assert.equal(shouldHideExternalContextPassage(q), false, `${id} must keep reading passage visible`);
  }

  // 5. Click-to-split CN/VN/TN and click-to-underline Trạng ngữ activate cleanly
  for (const id of ['tv_cd_ltvc_p5_b2a', 'tv_cd_ltvc_p5_b2b']) {
    const q = QUESTION_MAP[id];
    assert.ok(q && q.type === 'essay', `${id} must exist`);
    const spec = getVietnameseSentenceSplitSpec(q);
    assert.ok(spec, `${id} must activate VietnameseSentenceSplitSpec`);
    assert.equal(spec.subparts.length, 6, `${id} must have 6 sentences`);
    assert.ok(spec.subparts.every((p) => p.supportsTrangNgu));
  }
  for (const id of ['tv_cd_ltvc_p6_b1a', 'tv_cd_ltvc_p6_b1b']) {
    const q = QUESTION_MAP[id];
    assert.ok(q && q.type === 'convenient_calc', `${id} must exist`);
    const spec = getVietnameseTrangNguSelectSpec(q);
    assert.ok(spec, `${id} must activate VietnameseTrangNguSelectSpec`);
    assert.equal(spec.steps.length, 5, `${id} must have 5 sentences`);
  }

  // 6. Interactive grading smoke checks across sentence_order, matching_pairs, drag_drop, multi_part_choice
  const orderQ = QUESTION_MAP['tv_cd_dh_p2_b2'];
  assert.ok(orderQ && orderQ.type === 'sentence_order');
  assert.equal(
    gradeQuestion(orderQ, { kind: 'sentence_order', selectedIndices: [4, 3, 2, 0, 5, 1] }).status,
    'correct',
  );

  const matchQ = QUESTION_MAP['tv_cd_dh_p8_b1'];
  assert.ok(matchQ && matchQ.type === 'matching_pairs');
  const fullPairs = Object.fromEntries(matchQ.pairs.map((p) => [p.id, p.id]));
  assert.equal(gradeQuestion(matchQ, { kind: 'matching_pairs', matches: fullPairs }).status, 'correct');

  const dragQ = QUESTION_MAP['tv_cd_ltvc_p1_b1'];
  assert.ok(dragQ && dragQ.type === 'drag_drop');
  const fullZones: Record<string, string> = {};
  for (const zone of dragQ.zones) {
    for (const itemId of zone.acceptedItemIds) {
      fullZones[itemId] = zone.id;
    }
  }
  assert.equal(gradeQuestion(dragQ, { kind: 'drag_drop', placements: fullZones }).status, 'correct');

  const multiQ = QUESTION_MAP['tv_cd_ltvc_p1_b2'];
  assert.ok(multiQ && multiQ.type === 'multi_part_choice');
  const fullChoices = Object.fromEntries(multiQ.statements.map((st) => [st.id, st.isTrue]));
  assert.equal(
    gradeQuestion(multiQ, { kind: 'multi_part_choice', selections: fullChoices }).status,
    'correct',
  );

  // 7. All 82 new specialist questions are self-contained (3 hints, valid rubric/passage, no cross-question refs)
  const newCdQuestions = ALL_QUESTIONS.filter((q) => /^tv_cd_/.test(q.id));
  assert.equal(newCdQuestions.length, 82, 'Expected 82 questions across the 3 new specialist topics');
  for (const q of newCdQuestions) {
    assert.ok(
      q.hints.step1.trim() && q.hints.step2.trim() && q.hints.step3.trim(),
      `${q.id} must have 3 progressive hints`,
    );
    assert.ok(
      !/vừa điền|ở Bài \d|ở Phiếu \d/i.test(q.prompt),
      `${q.id} must not contain dangling cross-question references`,
    );
  }
});

test('Toán 4 "Để Giỏi Toán con phải Giỏi Tính 4" bank: existing topic/lesson sync, vertical layout, fraction/remainder/distributive grading', async () => {
  const { buildVerticalMathLayout } = await import('../src/utils/verticalMathFormat');
  const { isFreeFormConvenientCalc, normalizeMathText } = await import('../src/utils/gradingEngine');

  // 1. Unicode minus (−) normalizes identically to ASCII hyphen (-)
  assert.equal(
    normalizeMathText('87 × (210 080 − 110 080)'),
    normalizeMathText('87 x (210080 - 110080)'),
  );

  // 2. All 97 imported calculation questions belong to Toán and existing topics/lessons across HK1 & HK2
  const gtQuestions = ALL_QUESTIONS.filter((q) => /^toan_gt_/.test(q.id));
  assert.equal(gtQuestions.length, 97, `Expected 97 toan_gt_* questions, found ${gtQuestions.length}`);

  const topicMap = new Map(TOPICS.map((t) => [t.id, t]));
  const lessonMap = new Map(LESSONS.map((l) => [l.id, l]));
  const coveredLessons = new Set<string>();

  for (const q of gtQuestions) {
    assert.equal(q.subjectId, 'toan', `${q.id} must belong to subject toan`);
    const topic = topicMap.get(q.topicId);
    const lesson = lessonMap.get(q.lessonId);
    assert.ok(topic && topic.subjectId === 'toan', `${q.id} must map to existing Toán topic ${q.topicId}`);
    assert.ok(
      lesson && lesson.subjectId === 'toan' && lesson.topicId === q.topicId,
      `${q.id} must map to existing Toán lesson ${q.lessonId} under topic ${q.topicId}`,
    );
    coveredLessons.add(q.lessonId);

    if (q.type === 'vertical_math') {
      const layout = buildVerticalMathLayout(q.operandA, q.operandB, q.operator);
      assert.ok(layout, `${q.id} must produce valid vertical math layout`);
      assert.equal(
        gradeQuestion(q, {
          kind: 'vertical_math',
          alignmentIndex: q.alignmentQuestion.correctIndex,
          resultText: q.finalResult.displayAnswer,
        }).status,
        'correct',
        `${q.id} must grade correct with spaced displayAnswer`,
      );
      assert.equal(
        gradeQuestion(q, {
          kind: 'vertical_math',
          alignmentIndex: q.alignmentQuestion.correctIndex,
          resultText: q.finalResult.displayAnswer.replace(/\s+/g, ''),
        }).status,
        'correct',
        `${q.id} must grade correct with unspaced integer`,
      );
    } else if (q.type === 'convenient_calc') {
      const isDistributive = q.lessonId === 'toan_hk2_b42';
      assert.equal(
        isFreeFormConvenientCalc(q),
        isDistributive,
        `${q.id} free-form mode mismatch (expected ${isDistributive})`,
      );
      if (isDistributive) {
        const freeText = `= ${q.steps[0].acceptedAnswers[0]}\n= ${q.steps[1].displayAnswer}`;
        assert.equal(
          gradeQuestion(q, { kind: 'convenient_calc', stepValues: {}, freeText }).status,
          'correct',
          `${q.id} distributive free-form workspace must grade full score`,
        );
      } else {
        const values: Record<string, string> = {};
        for (const st of q.steps) {
          assert.ok(
            st.label.length <= 54 && st.displayAnswer.trim().length <= 28,
            `${q.id} (${st.id}) must fit compact math grid constraints`,
          );
          values[st.id] = st.displayAnswer;
        }
        assert.equal(
          gradeQuestion(q, { kind: 'convenient_calc', stepValues: values, freeText: '' }).status,
          'correct',
          `${q.id} compact calculation grid must grade full score`,
        );
      }
    } else if (q.type === 'matching_pairs') {
      const fullMatches = Object.fromEntries(q.pairs.map((p) => [p.id, p.id]));
      assert.equal(
        gradeQuestion(q, { kind: 'matching_pairs', matches: fullMatches }).status,
        'correct',
        `${q.id} matching_pairs must grade full score`,
      );
      const uniqueRight = new Set(q.pairs.map((p) => p.rightText));
      assert.equal(uniqueRight.size, q.pairs.length, `${q.id} matching_pairs right values must be unique`);
    } else if (q.type === 'multiple_choice') {
      assert.equal(
        gradeQuestion(q, { kind: 'multiple_choice', selectedOptionId: q.correctOptionId }).status,
        'correct',
        `${q.id} multiple_choice must grade full score`,
      );
      const uniqueOpts = new Set(q.options.map((o) => o.text));
      assert.equal(uniqueOpts.size, 4, `${q.id} multiple_choice options must be distinct`);
    }
  }

  // 3. All 17 target natural-number & fraction lessons are covered
  const expectedLessons = [
    'toan_sgk_b22',
    'toan_sgk_b23',
    'toan_hk2_b38',
    'toan_hk2_b39',
    'toan_hk2_b41',
    'toan_hk2_b42',
    'toan_hk2_b43',
    'toan_hk2_b44',
    'toan_hk2_b48',
    'toan_hk2_b60',
    'toan_hk2_b61',
    'toan_hk2_b62',
    'toan_hk2_b63',
    'toan_hk2_b64',
    'toan_hk2_b66',
    'toan_hk2_b68',
    'toan_hk2_b70',
  ];
  assert.deepEqual([...coveredLessons].sort(), [...expectedLessons].sort());
});

test('Math typography formatter: tokenizes stacked fractions, compound/blank/variable fractions, and safely excludes dates, parallel lines, units, and typing hints', () => {
  assert.equal(isMathSubject('toan'), true);
  assert.equal(isMathSubject('toan_violympic'), true);
  assert.equal(isMathSubject('tieng_viet'), false);
  assert.equal(isMathSubject('khoa_hoc'), false);

  const getFractions = (input: string) =>
    tokenizeMathText(input).filter((t) => t.type === 'fraction');

  // 1. Standard numeric fractions
  assert.deepEqual(getFractions('18/24'), [
    { type: 'fraction', numerator: '18', denominator: '24' },
  ]);
  assert.deepEqual(getFractions('3/4 + 5/8 = 11/8'), [
    { type: 'fraction', numerator: '3', denominator: '4' },
    { type: 'fraction', numerator: '5', denominator: '8' },
    { type: 'fraction', numerator: '11', denominator: '8' },
  ]);
  assert.deepEqual(getFractions('Muốn lấy 3/6 m từ 4/6 m'), [
    { type: 'fraction', numerator: '3', denominator: '6' },
    { type: 'fraction', numerator: '4', denominator: '6' },
  ]);
  assert.deepEqual(getFractions('1/2 – 4/8'), [
    { type: 'fraction', numerator: '1', denominator: '2' },
    { type: 'fraction', numerator: '4', denominator: '8' },
  ]);

  // 2. Compound numerator/denominator fractions
  assert.deepEqual(getFractions('(3 × 8)/(4 × 9)'), [
    { type: 'fraction', numerator: '3 × 8', denominator: '4 × 9' },
  ]);
  assert.deepEqual(getFractions('(15 - 5 + 4) / 6'), [
    { type: 'fraction', numerator: '15 − 5 + 4', denominator: '6' },
  ]);

  // 3. Blank fractions & labeled/variable fractions
  assert.deepEqual(getFractions('? / 9'), [
    { type: 'fraction', numerator: '?', denominator: '9', numBlank: true },
  ]);
  assert.deepEqual(getFractions('8 / [ ? ]'), [
    { type: 'fraction', numerator: '8', denominator: '?', denBlank: true },
  ]);
  assert.deepEqual(getFractions('.../28'), [
    { type: 'fraction', numerator: '…', denominator: '28', numBlank: true },
  ]);
  assert.deepEqual(getFractions('35/(...)'), [
    { type: 'fraction', numerator: '35', denominator: '…', denBlank: true },
  ]);
  assert.deepEqual(getFractions('3/10 = Xoài/20 = Cam/50'), [
    { type: 'fraction', numerator: '3', denominator: '10' },
    { type: 'fraction', numerator: 'Xoài', denominator: '20' },
    { type: 'fraction', numerator: 'Cam', denominator: '50' },
  ]);
  assert.deepEqual(getFractions('a/b × b/a = 1 và n/1 = n'), [
    { type: 'fraction', numerator: 'a', denominator: 'b' },
    { type: 'fraction', numerator: 'b', denominator: 'a' },
    { type: 'fraction', numerator: 'n', denominator: '1' },
  ]);

  // 4. Exclusions: dates, parallel lines, units, word pairs, Đ/S, and typing hints
  const excludedSamples = [
    '31/12/1100',
    'ngày 31/12/...',
    'Ngày Phụ nữ Việt Nam 20/10',
    'Ngày Nhà giáo Việt Nam 20/11',
    '1/4/2024',
    'từ 2/5 đến 14/5',
    'ngày 15/5',
    'AB // DC',
    '45 km/giờ',
    '5 000 đồng/cái',
    '12 lượt/ngày',
    'cộng/trừ',
    'Đ/S',
    '(viết dạng a/b, ví dụ: 1/2)',
  ];
  for (const sample of excludedSamples) {
    assert.equal(
      hasMathFraction(sample),
      false,
      `Expected no stacked fraction in excluded sample: "${sample}"`,
    );
  }

  // 5. Mixed prompt: stack ONLY the actual fraction, preserve keyboard hint literal
  const mixedPrompt = 'Rút gọn phân số 18/24 (viết dạng a/b, ví dụ: 1/2):';
  assert.deepEqual(getFractions(mixedPrompt), [
    { type: 'fraction', numerator: '18', denominator: '24' },
  ]);

  // 6. Operator normalization
  assert.equal(normalizeMathOperators('5/6 - 1/3'), '5/6 − 1/3');
  assert.equal(normalizeMathOperators('Bài 2 - Tiết 3'), 'Bài 2 - Tiết 3');
  assert.equal(normalizeMathOperators('12 m^2 + 5 cm^2'), '12 m² + 5 cm²');
});

test('Math bank audit: all Math questions and SVG diagrams follow textbook mathematical typography', () => {
  const mathQuestions = ALL_QUESTIONS.filter((q) => isMathSubject(q.subjectId));
  assert.ok(mathQuestions.length >= 890, `Expected at least 890 Math questions, found ${mathQuestions.length}`);

  const issues: string[] = [];
  const checkField = (qid: string, field: string, text?: string) => {
    if (!text) return;
    if (/\d\s*\*\s*\d/.test(text)) {
      issues.push(`${qid}.${field}: raw ASCII '*' multiplication -> ${text.slice(0, 120)}`);
    }
    if (/\d\s+[xX]\s+\d/.test(text)) {
      issues.push(`${qid}.${field}: ASCII 'x' multiplication -> ${text.slice(0, 120)}`);
    }
    if (/\b(mm|cm|dm|km|m)2\b/.test(text)) {
      issues.push(`${qid}.${field}: ASCII unit power '2' -> ${text.slice(0, 120)}`);
    }
    if (/÷/.test(text)) {
      issues.push(`${qid}.${field}: raw '÷' division symbol -> ${text.slice(0, 120)}`);
    }
    const asciiMinusRe = /(?:\d|\))\s-\s(?:\d|\()/g;
    let m: RegExpExecArray | null;
    while ((m = asciiMinusRe.exec(text)) !== null) {
      const prefix = text.slice(Math.max(0, m.index - 14), m.index + 1);
      if (/(?:bài|câu|tuần|tiết|đề|phiếu|phần|mục|hình|trang|bước|cách|lớp|tập|ý)\s+\d+$/i.test(prefix)) {
        continue;
      }
      issues.push(`${qid}.${field}: ASCII binary '-' subtraction -> ${text.slice(Math.max(0, m.index - 15), m.index + 25)}`);
    }
  };

  for (const q of mathQuestions) {
    checkField(q.id, 'prompt', q.prompt);
    checkField(q.id, 'contextPassage', q.contextPassage);
    checkField(q.id, 'rubricGuide', q.rubricGuide);
    checkField(q.id, 'hints.step1', q.hints.step1);
    checkField(q.id, 'hints.step2', q.hints.step2);
    checkField(q.id, 'hints.step3', q.hints.step3);

    if (q.type === 'multiple_choice') {
      q.options.forEach((opt, i) => checkField(q.id, `options[${i}]`, opt.text));
      checkField(q.id, 'explanation', q.explanation);
    } else if (q.type === 'multi_part_choice') {
      q.statements.forEach((st, i) => {
        checkField(q.id, `statements[${i}].text`, st.text);
        checkField(q.id, `statements[${i}].explanation`, st.explanation);
      });
    } else if (q.type === 'convenient_calc') {
      checkField(q.id, 'expression', q.expression);
      q.steps.forEach((st, i) => {
        checkField(q.id, `steps[${i}].label`, st.label);
        checkField(q.id, `steps[${i}].displayAnswer`, st.displayAnswer);
      });
    } else if (q.type === 'word_problem') {
      checkField(q.id, 'problemText', q.problemText);
      q.steps.forEach((st, i) => {
        checkField(q.id, `steps[${i}].displayExpression`, st.displayExpression);
        checkField(q.id, `steps[${i}].displayResult`, st.displayResult);
      });
      checkField(q.id, 'displayFinalAnswer', q.displayFinalAnswer);
    } else if (q.type === 'matching_pairs') {
      q.pairs.forEach((p, i) => {
        checkField(q.id, `pairs[${i}].leftText`, p.leftText);
        checkField(q.id, `pairs[${i}].rightText`, p.rightText);
      });
    } else if (q.type === 'essay') {
      checkField(q.id, 'modelAnswer', q.modelAnswer);
    }
  }

  assert.deepEqual(issues, [], `Found Math typography issues:\n${issues.join('\n')}`);

  // Verify all Math SVG diagrams under public/assets/toan_vbt_nc, toan_sgk_vbt, toan_boi_duong, and toan_chon_loc use stacked SVG fractions (no slash fractions in <text>)
  const svgDirs = [
    'public/assets/toan_vbt_nc',
    'public/assets/toan_sgk_vbt',
    'public/assets/toan_boi_duong',
    'public/assets/toan_chon_loc',
    'public/assets/toan_iq',
  ];
  const svgSlashIssues: string[] = [];
  let totalMathSvgs = 0;

  for (const relDir of svgDirs) {
    const svgDir = path.resolve(process.cwd(), relDir);
    const svgFiles = fs.readdirSync(svgDir).filter((f) => f.endsWith('.svg'));
    assert.ok(svgFiles.length >= 10, `Expected at least 10 Math SVG diagrams in ${relDir}, found ${svgFiles.length}`);
    totalMathSvgs += svgFiles.length;

    for (const file of svgFiles) {
      const content = fs.readFileSync(path.join(svgDir, file), 'utf8');
      const textMatches = content.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g);
      for (const tm of textMatches) {
        const inner = tm[1].replace(/<[^>]+>/g, '').trim();
        if (/\d+\s*\/\s*\d+/.test(inner) && !/\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/.test(inner)) {
          svgSlashIssues.push(`${relDir}/${file}: "${inner}"`);
        }
      }
    }
  }
  assert.ok(totalMathSvgs >= 86, `Expected at least 86 Math SVG diagrams total, found ${totalMathSvgs}`);
  assert.deepEqual(svgSlashIssues, [], `Found unstacked slash fractions in Math SVGs:\n${svgSlashIssues.join('\n')}`);
});

test('SGK & VBT Toán 4 bank: curriculum alignment, SVG asset coverage, and canonical grading', () => {
  const sgkQuestions = ALL_QUESTIONS.filter((q) => q.id.startsWith('toan_sgkvbt_'));
  assert.ok(sgkQuestions.length >= 100, `Expected at least 100 toan_sgkvbt_* questions, found ${sgkQuestions.length}`);

  const seenIds = new Set<string>();
  const toanTopicIds = new Set(
    TOPICS.filter((t) => t.subjectId === 'toan' && t.topicCategory !== 'skill').map((t) => t.id),
  );
  const lessonMap = new Map(LESSONS.map((l) => [l.id, l]));
  const coveredTopics = new Set<string>();
  const referencedSgkSvgs = new Set<string>();

  for (const q of sgkQuestions) {
    assert.ok(!seenIds.has(q.id), `Duplicate question ID: ${q.id}`);
    seenIds.add(q.id);

    assert.equal(q.subjectId, 'toan', `${q.id} must belong to subjectId 'toan'`);
    assert.ok(toanTopicIds.has(q.topicId), `${q.id} references unknown toan topicId: ${q.topicId}`);
    coveredTopics.add(q.topicId);

    const lesson = lessonMap.get(q.lessonId);
    assert.ok(lesson, `${q.id} references unknown lessonId: ${q.lessonId}`);
    assert.equal(lesson.subjectId, 'toan', `${q.id} lesson ${q.lessonId} must belong to 'toan'`);
    assert.equal(lesson.topicId, q.topicId, `${q.id} lesson ${q.lessonId} topic mismatch (${lesson.topicId} !== ${q.topicId})`);

    assert.ok(q.prompt.trim().length > 0, `${q.id} has empty prompt`);
    assert.ok(q.rubricGuide.trim().length > 0, `${q.id} has empty rubricGuide`);
    assert.ok(q.hints.step1.trim().length > 0 && q.hints.step2.trim().length > 0 && q.hints.step3.trim().length > 0, `${q.id} must have 3 non-empty hints`);

    if (q.imageUrl) {
      const diskPath = path.resolve(process.cwd(), 'public', q.imageUrl.replace(/^\/+/, ''));
      assert.ok(fs.existsSync(diskPath), `${q.id} imageUrl not found on disk: ${q.imageUrl}`);
      if (q.imageUrl.startsWith('/assets/toan_sgk_vbt/')) {
        referencedSgkSvgs.add(path.basename(q.imageUrl));
      }
    }

    // Verify canonical answer grades 'correct' with full score
    if (q.type === 'multiple_choice') {
      const texts = new Set(q.options.map((o) => o.text.trim()));
      assert.equal(texts.size, q.options.length, `${q.id} has duplicate MC options`);
      const res = gradeQuestion(q, { kind: 'multiple_choice', selectedOptionId: q.correctOptionId });
      assert.equal(res.status, 'correct', `${q.id} failed canonical MC grading`);
      assert.equal(res.earnedPoints, q.points, `${q.id} did not award full points`);
    } else if (q.type === 'multi_part_choice') {
      const selections: Record<string, boolean> = {};
      for (const st of q.statements) selections[st.id] = st.isTrue;
      const res = gradeQuestion(q, { kind: 'multi_part_choice', selections });
      assert.equal(res.status, 'correct', `${q.id} failed canonical multi_part_choice grading`);
    } else if (q.type === 'matching_pairs') {
      const rightTexts = new Set(q.pairs.map((p) => p.rightText.trim()));
      assert.equal(rightTexts.size, q.pairs.length, `${q.id} has duplicate matching rightText`);
      const matches: Record<string, string> = {};
      for (const p of q.pairs) matches[p.id] = p.id;
      const res = gradeQuestion(q, { kind: 'matching_pairs', matches });
      assert.equal(res.status, 'correct', `${q.id} failed canonical matching_pairs grading`);
    } else if (q.type === 'vertical_math') {
      const res = gradeQuestion(q, {
        kind: 'vertical_math',
        alignmentIndex: q.alignmentQuestion?.correctIndex ?? 0,
        resultText: q.finalResult.displayAnswer,
      });
      assert.equal(res.status, 'correct', `${q.id} failed canonical vertical_math grading`);
    } else if (q.type === 'convenient_calc') {
      const stepValues: Record<string, string> = {};
      for (const st of q.steps) stepValues[st.id] = st.displayAnswer;
      const res = gradeQuestion(q, { kind: 'convenient_calc', stepValues });
      assert.equal(res.status, 'correct', `${q.id} failed canonical convenient_calc grading`);
    } else if (q.type === 'word_problem') {
      const steps: Record<string, { statementIndex: number; expressionText: string; resultText: string }> = {};
      for (const st of q.steps) {
        steps[st.id] = {
          statementIndex: st.correctStatementIndex,
          expressionText: st.displayExpression,
          resultText: st.displayResult,
        };
      }
      const res = gradeQuestion(q, {
        kind: 'word_problem',
        steps,
        finalAnswerText: q.displayFinalAnswer,
      });
      assert.equal(res.status, 'correct', `${q.id} failed canonical word_problem grading`);
    }
  }

  // Must cover all 12 existing toan topics
  assert.equal(coveredTopics.size, toanTopicIds.size, `Expected all ${toanTopicIds.size} toan topics covered, covered ${coveredTopics.size}`);

  // All SVGs in public/assets/toan_sgk_vbt must be referenced
  const sgkSvgDir = path.resolve(process.cwd(), 'public/assets/toan_sgk_vbt');
  const allSgkSvgs = fs.readdirSync(sgkSvgDir).filter((f) => f.endsWith('.svg'));
  assert.equal(allSgkSvgs.length, 16, `Expected 16 SVG diagrams in public/assets/toan_sgk_vbt, found ${allSgkSvgs.length}`);
  for (const svg of allSgkSvgs) {
    assert.ok(referencedSgkSvgs.has(svg), `Unreferenced SVG diagram in public/assets/toan_sgk_vbt: ${svg}`);
  }
});

test('MathFormat: renders parenthesized algebraic expressions as stacked fractions (e.g., (m × n)/2, (a + b)/2)', () => {
  const tokens1 = tokenizeMathText('Diện tích hình thoi: S = (m × n)/2');
  assert.ok(
    tokens1.some((t) => t.type === 'fraction' && t.numerator === 'm × n' && t.denominator === '2'),
    'Expected (m × n)/2 to tokenize as a stacked fraction',
  );
  const tokens2 = tokenizeMathText('Trung bình cộng: (a + b)/2');
  assert.ok(
    tokens2.some((t) => t.type === 'fraction' && t.numerator === 'a + b' && t.denominator === '2'),
    'Expected (a + b)/2 to tokenize as a stacked fraction',
  );
  assert.equal(hasMathFraction('S = (m × n)/2'), true);

  // Algebraic fractions with uppercase X / lowercase y / parenthesized products
  const tokensX = tokenizeMathText('Tìm X biết X/4 + 1/X = (X + 2)/44 và y/20 = 3/5');
  assert.ok(tokensX.some((t) => t.type === 'fraction' && t.numerator === 'X' && t.denominator === '4'));
  assert.ok(tokensX.some((t) => t.type === 'fraction' && t.numerator === '1' && t.denominator === 'X'));
  assert.ok(tokensX.some((t) => t.type === 'fraction' && t.numerator === 'X + 2' && t.denominator === '44'));
  assert.ok(tokensX.some((t) => t.type === 'fraction' && t.numerator === 'y' && t.denominator === '20'));
  const tokensComplex = tokenizeMathText('(399 × 45 + 55 × 399)/(1995 × 1996 − 1991 × 1995)');
  assert.ok(
    tokensComplex.some(
      (t) =>
        t.type === 'fraction' &&
        t.numerator === '399 × 45 + 55 × 399' &&
        t.denominator === '1995 × 1996 − 1991 × 1995',
    ),
  );
  // Non-fractions must NOT be tokenized as fractions
  assert.equal(hasMathFraction('Chọn Đ/S hoặc T/F và vận tốc km/h'), false);
});

test('Toán HK2: 100% of existing HK2 lessons (toan_hk2_b38..b73) have full coverage with zero unmapped questions', () => {
  const hk2Topics = TOPICS.filter(
    (t) => t.subjectId === 'toan' && t.semester === 'hk2' && t.topicCategory !== 'skill',
  );
  const hk2TopicIds = new Set(hk2Topics.map((t) => t.id));
  const hk2Lessons = LESSONS.filter((l) => l.subjectId === 'toan' && hk2TopicIds.has(l.topicId));
  assert.equal(hk2Topics.length, 6, 'Expected exactly 6 existing Toán HK2 topics');
  assert.equal(hk2Lessons.length, 36, 'Expected exactly 36 existing Toán HK2 lessons');

  const hk2LessonIds = new Set(hk2Lessons.map((l) => l.id));
  const byLesson = new Map<string, number>();
  for (const l of hk2Lessons) byLesson.set(l.id, 0);

  for (const q of ALL_QUESTIONS) {
    if (q.subjectId !== 'toan') continue;
    if (hk2TopicIds.has(q.topicId)) {
      assert.ok(hk2LessonIds.has(q.lessonId), `HK2 question ${q.id} maps to unknown lesson ${q.lessonId}`);
      byLesson.set(q.lessonId, (byLesson.get(q.lessonId) ?? 0) + 1);
    }
  }

  for (const lesson of hk2Lessons) {
    const count = byLesson.get(lesson.id) ?? 0;
    assert.ok(count >= 8, `Expected at least 8 questions in Toán HK2 lesson ${lesson.id}, found ${count}`);
  }
});

test('Point Scoring Visibility: shows points ONLY in exam mode and strips point wording in non-exam feedback', () => {
  assert.equal(shouldShowPointsForMode('exam'), true);
  assert.equal(shouldShowPointsForMode('lesson'), false);
  assert.equal(shouldShowPointsForMode('topic'), false);
  assert.equal(shouldShowPointsForMode('review_wrong'), false);
  assert.equal(shouldShowPointsForMode(undefined), false);
  assert.equal(shouldShowPointsForMode(null), false);

  const sampleCorrect = {
    questionId: 'q1',
    status: 'correct' as const,
    earnedPoints: 2,
    maxPoints: 2,
    items: [],
    summaryFeedback: 'Chính xác tuyệt đối! Con đã chọn đúng đáp án và đạt trọn 2/2 điểm.',
  };
  const samplePartial = {
    questionId: 'q2',
    status: 'partial' as const,
    earnedPoints: 1,
    maxPoints: 2,
    items: [],
    summaryFeedback: 'Con đã làm đúng một phần và đạt 1/2 điểm.',
  };
  const sampleWrong = {
    questionId: 'q3',
    status: 'wrong' as const,
    earnedPoints: 0,
    maxPoints: 2,
    items: [],
    summaryFeedback: 'Chưa chính xác (0/2 điểm).',
  };

  assert.equal(getGradeSummaryFeedback(sampleCorrect, true), sampleCorrect.summaryFeedback);
  assert.ok(!getGradeSummaryFeedback(sampleCorrect, false).toLowerCase().includes('điểm'));
  assert.ok(!getGradeSummaryFeedback(samplePartial, false).toLowerCase().includes('điểm'));
  assert.ok(!getGradeSummaryFeedback(sampleWrong, false).toLowerCase().includes('điểm'));
});

test('Bồi dưỡng Toán 4 (Trần Diên Hiển) bank: 100% Tuần 1–26 coverage, curriculum alignment, 40 SVG diagrams, zero tucked-in spoilers, and canonical grading', () => {
  const tdhQuestions = ALL_QUESTIONS.filter((q) => q.id.startsWith('toan_tdh_'));
  assert.ok(tdhQuestions.length >= 215, `Expected at least 215 toan_tdh_* questions, found ${tdhQuestions.length}`);

  const tuckedSpoilerPattern =
    /\((?:và\s+[^)]*=|và\s+biết|và\s+tương tự|và\s+Bài\s+\d+|Bài\s+\d+:|Ghi nhớ thêm:|Biết thêm:|Ngoài ra trong số|còn\s+\d+\s+tam giác vuông)/i;

  const seenIds = new Set<string>();
  const toanTopicIds = new Set(TOPICS.filter((t) => t.subjectId === 'toan').map((t) => t.id));
  const lessonMap = new Map(LESSONS.map((l) => [l.id, l]));
  const coveredWeeks = new Set<number>();
  const referencedTdhSvgs = new Set<string>();

  for (const q of tdhQuestions) {
    assert.ok(!seenIds.has(q.id), `Duplicate question ID: ${q.id}`);
    seenIds.add(q.id);

    assert.ok(!tuckedSpoilerPattern.test(q.prompt), `${q.id} prompt contains tucked-in exercise/spoiler: ${q.prompt}`);

    const wMatch = q.id.match(/^toan_tdh_w(\d+)_/);
    assert.ok(wMatch, `${q.id} must follow toan_tdh_wNN_* naming`);
    coveredWeeks.add(Number(wMatch[1]));

    assert.equal(q.subjectId, 'toan', `${q.id} must belong to subjectId 'toan'`);
    assert.ok(toanTopicIds.has(q.topicId), `${q.id} references unknown toan topicId: ${q.topicId}`);

    const lesson = lessonMap.get(q.lessonId);
    assert.ok(lesson, `${q.id} references unknown lessonId: ${q.lessonId}`);
    assert.equal(lesson.subjectId, 'toan', `${q.id} lesson ${q.lessonId} must belong to 'toan'`);
    assert.equal(lesson.topicId, q.topicId, `${q.id} lesson ${q.lessonId} topic mismatch (${lesson.topicId} !== ${q.topicId})`);

    assert.ok(q.prompt.trim().length > 0, `${q.id} has empty prompt`);
    assert.ok(q.rubricGuide.trim().length > 0, `${q.id} has empty rubricGuide`);
    assert.ok(
      q.hints.step1.trim().length > 0 && q.hints.step2.trim().length > 0 && q.hints.step3.trim().length > 0,
      `${q.id} must have 3 non-empty hints`,
    );

    if (q.imageUrl) {
      const diskPath = path.resolve(process.cwd(), 'public', q.imageUrl.replace(/^\/+/, ''));
      assert.ok(fs.existsSync(diskPath), `${q.id} imageUrl not found on disk: ${q.imageUrl}`);
      if (q.imageUrl.startsWith('/assets/toan_boi_duong/')) {
        referencedTdhSvgs.add(path.basename(q.imageUrl));
      }
    }

    if (q.type === 'multiple_choice') {
      const texts = new Set(q.options.map((o) => o.text.trim()));
      assert.equal(texts.size, q.options.length, `${q.id} has duplicate MC options`);
      const res = gradeQuestion(q, { kind: 'multiple_choice', selectedOptionId: q.correctOptionId });
      assert.equal(res.status, 'correct', `${q.id} failed canonical MC grading`);
      assert.equal(res.earnedPoints, q.points, `${q.id} did not award full points`);
    } else if (q.type === 'multi_part_choice') {
      const selections: Record<string, boolean> = {};
      for (const st of q.statements) selections[st.id] = st.isTrue;
      const res = gradeQuestion(q, { kind: 'multi_part_choice', selections });
      assert.equal(res.status, 'correct', `${q.id} failed canonical multi_part_choice grading`);
    } else if (q.type === 'matching_pairs') {
      const rightTexts = new Set(q.pairs.map((p) => p.rightText.trim()));
      assert.equal(rightTexts.size, q.pairs.length, `${q.id} has duplicate matching rightText`);
      const matches: Record<string, string> = {};
      for (const p of q.pairs) matches[p.id] = p.id;
      const res = gradeQuestion(q, { kind: 'matching_pairs', matches });
      assert.equal(res.status, 'correct', `${q.id} failed canonical matching_pairs grading`);
    } else if (q.type === 'vertical_math') {
      const res = gradeQuestion(q, {
        kind: 'vertical_math',
        alignmentIndex: q.alignmentQuestion?.correctIndex ?? 0,
        resultText: q.finalResult.displayAnswer,
      });
      assert.equal(res.status, 'correct', `${q.id} failed canonical vertical_math grading`);
    } else if (q.type === 'convenient_calc') {
      const stepValues: Record<string, string> = {};
      for (const st of q.steps) {
        assert.ok(!tuckedSpoilerPattern.test(st.label), `${q.id} step label contains tucked-in spoiler: ${st.label}`);
        stepValues[st.id] = st.displayAnswer;
      }
      const res = gradeQuestion(q, { kind: 'convenient_calc', stepValues });
      assert.equal(res.status, 'correct', `${q.id} failed canonical convenient_calc grading`);
    } else if (q.type === 'word_problem') {
      assert.ok(!tuckedSpoilerPattern.test(q.problemText), `${q.id} problemText contains tucked-in spoiler: ${q.problemText}`);
      assert.ok(
        !tuckedSpoilerPattern.test(q.finalAnswerUnit ?? ''),
        `${q.id} finalAnswerUnit contains tucked-in spoiler: ${q.finalAnswerUnit}`,
      );
      const steps: Record<string, { statementIndex: number; expressionText: string; resultText: string }> = {};
      for (const st of q.steps) {
        steps[st.id] = {
          statementIndex: st.correctStatementIndex,
          expressionText: st.displayExpression,
          resultText: st.displayResult,
        };
      }
      const res = gradeQuestion(q, {
        kind: 'word_problem',
        steps,
        finalAnswerText: q.displayFinalAnswer,
      });
      assert.equal(res.status, 'correct', `${q.id} failed canonical word_problem grading`);
    }
  }

  // Must cover all 26 weeks present in the uploaded PDF (Tuần 1..26)
  for (let w = 1; w <= 26; w++) {
    assert.ok(coveredWeeks.has(w), `Missing Bồi dưỡng Toán 4 questions for Tuần ${w}`);
  }

  // All 40 SVGs in public/assets/toan_boi_duong must be referenced
  const tdhSvgDir = path.resolve(process.cwd(), 'public/assets/toan_boi_duong');
  const allTdhSvgs = fs.readdirSync(tdhSvgDir).filter((f) => f.endsWith('.svg'));
  assert.equal(allTdhSvgs.length, 40, `Expected 40 SVG diagrams in public/assets/toan_boi_duong, found ${allTdhSvgs.length}`);
  for (const svg of allTdhSvgs) {
    assert.ok(referencedTdhSvgs.has(svg), `Unreferenced SVG diagram in public/assets/toan_boi_duong: ${svg}`);
  }
});

test('Chuyên đề Toán chọn lọc – nâng cao (216 bài): 100% coverage Bài 1–216, 14 Chủ đề, 22 SVG diagrams, and canonical grading', () => {
  const clTopic = TOPICS.find((t) => t.id === 'toan_hk2_cd_chon_loc');
  assert.ok(clTopic, 'Missing topic toan_hk2_cd_chon_loc');
  assert.equal(clTopic.subjectId, 'toan');
  assert.equal(clTopic.topicCategory, 'skill');

  const clLessons = LESSONS.filter((l) => l.topicId === 'toan_hk2_cd_chon_loc').sort((a, b) => a.order - b.order);
  assert.equal(clLessons.length, 14, `Expected 14 lessons in toan_hk2_cd_chon_loc, found ${clLessons.length}`);

  const clQuestions = ALL_QUESTIONS.filter((q) => q.id.startsWith('toan_cl_b'));
  assert.equal(clQuestions.length, 216, `Expected exactly 216 toan_cl_b* questions, found ${clQuestions.length}`);

  const expectedPerLesson = [14, 14, 14, 14, 14, 14, 14, 18, 16, 16, 18, 18, 18, 14];
  const countsByLesson = new Map<string, number>();
  for (const l of clLessons) countsByLesson.set(l.id, 0);

  const seenIds = new Set<string>();
  const referencedSvgs = new Set<string>();

  for (let i = 1; i <= 216; i++) {
    const expectedId = `toan_cl_b${String(i).padStart(3, '0')}`;
    const q = QUESTION_MAP[expectedId];
    assert.ok(q, `Missing question ${expectedId}`);
    assert.ok(!seenIds.has(q.id), `Duplicate ID: ${q.id}`);
    seenIds.add(q.id);

    assert.equal(q.subjectId, 'toan', `${q.id} must belong to 'toan'`);
    assert.equal(q.topicId, 'toan_hk2_cd_chon_loc', `${q.id} must belong to 'toan_hk2_cd_chon_loc'`);
    assert.ok(countsByLesson.has(q.lessonId), `${q.id} maps to unknown lesson ${q.lessonId}`);
    countsByLesson.set(q.lessonId, (countsByLesson.get(q.lessonId) ?? 0) + 1);

    assert.ok(q.prompt.trim().length > 0, `${q.id} has empty prompt`);
    assert.ok(q.rubricGuide.trim().length > 0, `${q.id} has empty rubricGuide`);
    assert.ok(
      q.hints.step1.trim().length > 0 && q.hints.step2.trim().length > 0 && q.hints.step3.trim().length > 0,
      `${q.id} must have 3 non-empty hints`,
    );

    // Every explanation / rubricGuide / step3 must cite the official source document & exact Bài number
    const expectedCitationPrefix = 'Nguồn: 216 Bài toán chọn lọc – nâng cao Lớp 4 (Thầy Trần Hữu Hiếu – MATHX)';
    const expectedBaiSuffix = `, Bài ${i}.`;
    assert.ok(
      q.hints.step3.includes(expectedCitationPrefix) && q.hints.step3.includes(expectedBaiSuffix),
      `${q.id} hints.step3 missing source citation (${expectedBaiSuffix})`,
    );
    assert.ok(
      q.rubricGuide.includes(expectedCitationPrefix) && q.rubricGuide.includes(expectedBaiSuffix),
      `${q.id} rubricGuide missing source citation (${expectedBaiSuffix})`,
    );
    if (q.type === 'multiple_choice') {
      assert.ok(
        q.explanation.includes(expectedCitationPrefix) && q.explanation.includes(expectedBaiSuffix),
        `${q.id} explanation missing source citation (${expectedBaiSuffix})`,
      );
    }

    // Strict math typography check on visible fields
    const visibleTexts = [q.prompt, q.hints.step1, q.hints.step2, q.hints.step3, q.rubricGuide];
    for (const txt of visibleTexts) {
      assert.ok(!/÷|\d\s\*\s\d|\d\s-\s\d/.test(txt), `${q.id} contains non-standard math operator in: ${txt}`);
    }

    if (q.imageUrl) {
      const diskPath = path.resolve(process.cwd(), 'public', q.imageUrl.replace(/^\/+/, ''));
      assert.ok(fs.existsSync(diskPath), `${q.id} imageUrl not found on disk: ${q.imageUrl}`);
      if (q.imageUrl.startsWith('/assets/toan_chon_loc/')) {
        referencedSvgs.add(path.basename(q.imageUrl));
      }
    }

    if (q.type === 'multiple_choice') {
      const texts = new Set(q.options.map((o) => o.text.trim()));
      assert.equal(texts.size, q.options.length, `${q.id} has duplicate MC options`);
      const res = gradeQuestion(q, { kind: 'multiple_choice', selectedOptionId: q.correctOptionId });
      assert.equal(res.status, 'correct', `${q.id} failed canonical MC grading`);
    } else if (q.type === 'multi_part_choice') {
      const selections: Record<string, boolean> = {};
      for (const st of q.statements) selections[st.id] = st.isTrue;
      const res = gradeQuestion(q, { kind: 'multi_part_choice', selections });
      assert.equal(res.status, 'correct', `${q.id} failed canonical multi_part_choice grading`);
    } else if (q.type === 'matching_pairs') {
      const matches: Record<string, string> = {};
      for (const p of q.pairs) matches[p.id] = p.id;
      const res = gradeQuestion(q, { kind: 'matching_pairs', matches });
      assert.equal(res.status, 'correct', `${q.id} failed canonical matching_pairs grading`);
    } else if (q.type === 'convenient_calc') {
      const stepValues: Record<string, string> = {};
      for (const st of q.steps) stepValues[st.id] = st.displayAnswer;
      const res = gradeQuestion(q, { kind: 'convenient_calc', stepValues });
      assert.equal(res.status, 'correct', `${q.id} failed canonical convenient_calc grading`);
    } else if (q.type === 'word_problem') {
      const steps: Record<string, { statementIndex: number; expressionText: string; resultText: string }> = {};
      for (const st of q.steps) {
        steps[st.id] = {
          statementIndex: st.correctStatementIndex,
          expressionText: st.displayExpression,
          resultText: st.displayResult,
        };
      }
      const res = gradeQuestion(q, { kind: 'word_problem', steps, finalAnswerText: q.displayFinalAnswer });
      assert.equal(res.status, 'correct', `${q.id} failed canonical word_problem grading`);
    }
  }

  clLessons.forEach((l, idx) => {
    assert.equal(
      countsByLesson.get(l.id),
      expectedPerLesson[idx],
      `Lesson ${l.id} expected ${expectedPerLesson[idx]} questions, got ${countsByLesson.get(l.id)}`,
    );
  });

  // Verify all 22 SVGs in public/assets/toan_chon_loc are referenced
  const clSvgDir = path.resolve(process.cwd(), 'public/assets/toan_chon_loc');
  const allClSvgs = fs.readdirSync(clSvgDir).filter((f) => f.endsWith('.svg'));
  assert.equal(allClSvgs.length, 22, `Expected 22 SVGs in public/assets/toan_chon_loc, found ${allClSvgs.length}`);
  for (const svg of allClSvgs) {
    assert.ok(referencedSvgs.has(svg), `Unreferenced SVG in public/assets/toan_chon_loc: ${svg}`);
  }

  // Spot-check verbatim PDF answers across all 14 Chủ đề
  const expectFill = (id: string, expected: string[]) => {
    const q = QUESTION_MAP[id];
    assert.ok(q && q.type === 'convenient_calc', `${id} expected convenient_calc`);
    assert.deepEqual(
      q.steps.map((s) => s.displayAnswer),
      expected,
      `${id} displayAnswer mismatch`,
    );
  };
  expectFill('toan_cl_b003', ['19']);
  expectFill('toan_cl_b008', ['2']);
  expectFill('toan_cl_b012', ['7']);
  expectFill('toan_cl_b013', ['0']);
  expectFill('toan_cl_b014', ['3']);
  expectFill('toan_cl_b021', ['1324', '4231', '3412', '2143']);
  expectFill('toan_cl_b024', ['471']);
  expectFill('toan_cl_b028', ['537']);
  expectFill('toan_cl_b037', ['4']);
  expectFill('toan_cl_b038', ['3']);
  expectFill('toan_cl_b045', ['11']);
  expectFill('toan_cl_b047', ['7']);
  expectFill('toan_cl_b057', ['3']);
  expectFill('toan_cl_b061', ['7']);
  expectFill('toan_cl_b069', ['3']);
  expectFill('toan_cl_b086', ['1 026 169']);
  expectFill('toan_cl_b089', ['24']);
  expectFill('toan_cl_b090', ['589']);
  expectFill('toan_cl_b092', ['20']);
  expectFill('toan_cl_b093', ['953210']);
  expectFill('toan_cl_b094', ['22 412']);
  expectFill('toan_cl_b096', ['6']);
  expectFill('toan_cl_b097', ['17']);
  expectFill('toan_cl_b098', ['81']);
  expectFill('toan_cl_b099', ['45']);
  expectFill('toan_cl_b102', ['103']);
  expectFill('toan_cl_b104', ['8']);
  expectFill('toan_cl_b112', ['198']);
  expectFill('toan_cl_b113', ['969']);
  expectFill('toan_cl_b114', ['117']);
  expectFill('toan_cl_b118', ['180']);
  expectFill('toan_cl_b122', ['36']);
  expectFill('toan_cl_b135', ['401']);
  expectFill('toan_cl_b138', ['5/6']);
  expectFill('toan_cl_b140', ['1716']);
  expectFill('toan_cl_b145', ['149']);
  expectFill('toan_cl_b148', ['370']);
  expectFill('toan_cl_b154', ['30']);
  expectFill('toan_cl_b161', ['42', '12']);
  expectFill('toan_cl_b162', ['36', '108']);
  expectFill('toan_cl_b165', ['12', '4']);
  expectFill('toan_cl_b174', ['8', '16']);
  expectFill('toan_cl_b179', ['25']);
  expectFill('toan_cl_b180', ['12', '10']);
  expectFill('toan_cl_b194', ['8', '9114']);
  expectFill('toan_cl_b198', ['9']);
  expectFill('toan_cl_b200', ['12']);
  expectFill('toan_cl_b201', ['4']);
  expectFill('toan_cl_b203', ['16']);
  expectFill('toan_cl_b209', ['11']);
  expectFill('toan_cl_b213', ['24']);
  expectFill('toan_cl_b215', ['67']);
  expectFill('toan_cl_b216', ['926']);
});

test('Tuyển tập 14 chuyên đề bồi dưỡng Toán 4 (ToánIQ.com): 100% coverage Chuyên đề 1–14, nguồn trích dẫn, 38 SVG và chấm điểm chuẩn', () => {
  const expectedTopicIds = [
    'toan_hk2_cd_iq01',
    'toan_hk2_cd_iq02',
    'toan_hk2_cd_iq03',
    'toan_hk2_cd_iq04',
    'toan_hk2_cd_iq05',
    'toan_hk2_cd_iq06',
    'toan_hk2_cd_iq07',
    'toan_hk2_cd_iq08',
    'toan_hk2_cd_iq09',
    'toan_hk2_cd_iq10',
    'toan_hk2_cd_iq11',
    'toan_hk2_cd_iq12',
    'toan_hk2_cd_iq13',
    'toan_hk2_cd_iq14',
  ];
  for (const tid of expectedTopicIds) {
    const topic = TOPICS.find((t) => t.id === tid);
    assert.ok(topic, `Missing ToánIQ topic ${tid}`);
    assert.equal(topic.subjectId, 'toan');
    assert.equal(topic.topicCategory, 'skill');
    assert.equal(topic.semester, 'hk2');
  }

  const iqLessons = LESSONS.filter((l) => expectedTopicIds.includes(l.topicId));
  assert.equal(iqLessons.length, 51, `Expected 51 ToánIQ lessons across 14 Chuyên đề, found ${iqLessons.length}`);
  const lessonIds = new Set(iqLessons.map((l) => l.id));

  const iqQuestions = ALL_QUESTIONS.filter((q) => q.id.startsWith('toan_iq_'));
  assert.equal(iqQuestions.length, 2063, `Expected 2063 standalone toan_iq_* questions across CD1–14, found ${iqQuestions.length}`);

  const expectedByTopic: Record<string, number> = {
    toan_hk2_cd_iq01: 115,
    toan_hk2_cd_iq02: 436,
    toan_hk2_cd_iq03: 119,
    toan_hk2_cd_iq04: 127,
    toan_hk2_cd_iq05: 113,
    toan_hk2_cd_iq06: 136,
    toan_hk2_cd_iq07: 47,
    toan_hk2_cd_iq08: 258,
    toan_hk2_cd_iq09: 107,
    toan_hk2_cd_iq10: 29,
    toan_hk2_cd_iq11: 128,
    toan_hk2_cd_iq12: 102,
    toan_hk2_cd_iq13: 240,
    toan_hk2_cd_iq14: 106,
  };
  for (const [tid, expectedCount] of Object.entries(expectedByTopic)) {
    const actualCount = iqQuestions.filter((q) => q.topicId === tid).length;
    assert.equal(actualCount, expectedCount, `Expected ${expectedCount} standalone questions in ${tid}, found ${actualCount}`);
  }

  const seenIds = new Set<string>();
  const countByLesson = new Map<string, number>();
  for (const l of iqLessons) countByLesson.set(l.id, 0);
  const referencedSvgs = new Set<string>();
  const expectedCitation = 'Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com)';

  for (const q of iqQuestions) {
    assert.ok(!seenIds.has(q.id), `Duplicate ToánIQ question ID: ${q.id}`);
    seenIds.add(q.id);

    assert.equal(q.subjectId, 'toan', `${q.id} must belong to 'toan'`);
    assert.ok(expectedTopicIds.includes(q.topicId), `${q.id} references unexpected topicId ${q.topicId}`);
    assert.ok(lessonIds.has(q.lessonId), `${q.id} references unknown lessonId ${q.lessonId}`);
    countByLesson.set(q.lessonId, (countByLesson.get(q.lessonId) ?? 0) + 1);

    assert.ok(q.prompt.trim().length > 0, `${q.id} has empty prompt`);
    assert.ok(q.rubricGuide.trim().length > 0, `${q.id} has empty rubricGuide`);
    assert.ok(
      q.hints.step1.trim().length > 0 && q.hints.step2.trim().length > 0 && q.hints.step3.trim().length > 0,
      `${q.id} must have 3 non-empty hints`,
    );

    // Mandatory source citation in explanation / rubricGuide / step3
    assert.ok(q.hints.step3.includes(expectedCitation), `${q.id} hints.step3 missing ToánIQ citation`);
    assert.ok(q.rubricGuide.includes(expectedCitation), `${q.id} rubricGuide missing ToánIQ citation`);
    if (q.type === 'multiple_choice') {
      assert.ok(q.explanation.includes(expectedCitation), `${q.id} explanation missing ToánIQ citation`);
    }

    if (q.imageUrl) {
      const diskPath = path.resolve(process.cwd(), 'public', q.imageUrl.replace(/^\/+/, ''));
      assert.ok(fs.existsSync(diskPath), `${q.id} imageUrl not found on disk: ${q.imageUrl}`);
      if (q.imageUrl.startsWith('/assets/toan_iq/')) {
        referencedSvgs.add(path.basename(q.imageUrl));
      }
    }

    // Canonical grading check
    if (q.type === 'multiple_choice') {
      const texts = new Set(q.options.map((o) => o.text.trim()));
      assert.equal(texts.size, q.options.length, `${q.id} has duplicate MC options`);
      const res = gradeQuestion(q, { kind: 'multiple_choice', selectedOptionId: q.correctOptionId });
      assert.equal(res.status, 'correct', `${q.id} failed canonical MC grading`);
    } else if (q.type === 'multi_part_choice') {
      const selections: Record<string, boolean> = {};
      for (const st of q.statements) selections[st.id] = st.isTrue;
      const res = gradeQuestion(q, { kind: 'multi_part_choice', selections });
      assert.equal(res.status, 'correct', `${q.id} failed canonical multi_part_choice grading`);
    } else if (q.type === 'matching_pairs') {
      const rightTexts = new Set(q.pairs.map((p) => p.rightText.trim()));
      assert.equal(rightTexts.size, q.pairs.length, `${q.id} has duplicate matching rightText`);
      const matches: Record<string, string> = {};
      for (const p of q.pairs) matches[p.id] = p.id;
      const res = gradeQuestion(q, { kind: 'matching_pairs', matches });
      assert.equal(res.status, 'correct', `${q.id} failed canonical matching_pairs grading`);
    } else if (q.type === 'convenient_calc') {
      const stepValues: Record<string, string> = {};
      for (const st of q.steps) stepValues[st.id] = st.displayAnswer;
      const res = gradeQuestion(q, { kind: 'convenient_calc', stepValues });
      assert.equal(res.status, 'correct', `${q.id} failed canonical convenient_calc grading`);
    } else if (q.type === 'word_problem') {
      const steps: Record<string, { statementIndex: number; expressionText: string; resultText: string }> = {};
      for (const st of q.steps) {
        steps[st.id] = {
          statementIndex: st.correctStatementIndex,
          expressionText: st.displayExpression,
          resultText: st.displayResult,
        };
      }
      const res = gradeQuestion(q, { kind: 'word_problem', steps, finalAnswerText: q.displayFinalAnswer });
      assert.equal(res.status, 'correct', `${q.id} failed canonical word_problem grading`);
    }
  }

  for (const lesson of iqLessons) {
    const count = countByLesson.get(lesson.id) ?? 0;
    assert.ok(count >= 12, `Expected at least 12 standalone questions in ToánIQ lesson ${lesson.id}, found ${count}`);
  }

  // Verify contiguous 1-to-1 numbering for CD8–CD14
  for (let i = 1; i <= 216; i++) {
    assert.ok(seenIds.has(`toan_iq_cd8_b${i}`), `Missing Chuyên đề 8 Bài ${i}`);
  }
  for (let i = 1; i <= 68; i++) {
    assert.ok(seenIds.has(`toan_iq_cd9_b${i}`), `Missing Chuyên đề 9 Bài ${i}`);
  }
  for (let i = 1; i <= 28; i++) {
    assert.ok(seenIds.has(`toan_iq_cd10_b${i}`), `Missing Chuyên đề 10 Bài ${i}`);
  }
  for (let i = 1; i <= 97; i++) {
    assert.ok(seenIds.has(`toan_iq_cd11_b${i}`), `Missing Chuyên đề 11 Bài ${i}`);
  }
  for (let i = 1; i <= 73; i++) {
    assert.ok(seenIds.has(`toan_iq_cd12_b${i}`), `Missing Chuyên đề 12 Bài ${i}`);
  }
  for (let i = 1; i <= 200; i++) {
    assert.ok(seenIds.has(`toan_iq_cd13_p1_b${i}`), `Missing Chuyên đề 13 Phần I Bài ${i}`);
  }
  for (let i = 1; i <= 38; i++) {
    assert.ok(seenIds.has(`toan_iq_cd13_p2_b${i}`), `Missing Chuyên đề 13 Phần II Bài ${i}`);
  }
  for (let i = 1; i <= 43; i++) {
    assert.ok(seenIds.has(`toan_iq_cd14_d1_b${i}`), `Missing Chuyên đề 14 Dạng 1 Bài ${i}`);
  }
  for (let i = 1; i <= 44; i++) {
    assert.ok(seenIds.has(`toan_iq_cd14_d2_b${i}`), `Missing Chuyên đề 14 Dạng 2 Bài ${i}`);
  }
  for (let i = 1; i <= 8; i++) {
    assert.ok(seenIds.has(`toan_iq_cd14_d5_b${i}`), `Missing Chuyên đề 14 Dạng 5 Bài ${i}`);
  }

  // Spot-check verified answers (including corrected PDF source typos)
  const expectIqFill = (id: string, expected: string[]) => {
    const q = ALL_QUESTIONS.find((item) => item.id === id);
    assert.ok(q && q.type === 'convenient_calc', `Expected convenient_calc question ${id}`);
    assert.deepEqual(
      q.steps.map((s) => s.displayAnswer),
      expected,
      `${id} displayAnswer mismatch`,
    );
  };
  expectIqFill('toan_iq_cd5_b1_2_4_6_s3', ['4320']);
  expectIqFill('toan_iq_cd5_b7_12_s2', ['4390']);
  const cd5b63 = ALL_QUESTIONS.find((item) => item.id === 'toan_iq_cd5_b63');
  assert.ok(cd5b63 && cd5b63.type === 'word_problem' && cd5b63.displayFinalAnswer === '221');
  expectIqFill('toan_iq_cd6_d1_b7', ['19']);
  expectIqFill('toan_iq_cd6_d1_b88', ['430']);
  expectIqFill('toan_iq_cd7_b7', ['3/4']);
  expectIqFill('toan_iq_cd7_b19', ['1286']);
  expectIqFill('toan_iq_cd7_b26', ['336']);
  expectIqFill('toan_iq_cd7_b42', ['32']);

  // Chuyên đề 8–10 spot checks (including corrected PDF source typos & stacked fractions)
  expectIqFill('toan_iq_cd8_lt_vd2', ['5449', '4426']);
  expectIqFill('toan_iq_cd8_d3_b5', ['3826', '1514', '2312']);
  expectIqFill('toan_iq_cd8_b4', ['128', '144']);
  expectIqFill('toan_iq_cd8_b12', ['101', '55']);
  expectIqFill('toan_iq_cd8_b30', ['37', '13']);
  expectIqFill('toan_iq_cd8_b56', ['68', '10']);
  expectIqFill('toan_iq_cd8_b130', ['67']);
  expectIqFill('toan_iq_cd8_b141', ['138']);
  expectIqFill('toan_iq_cd8_b189', ['1055', '954']);
  expectIqFill('toan_iq_cd8_b199', ['1/3']);
  expectIqFill('toan_iq_cd8_b200', ['4/5']);
  expectIqFill('toan_iq_cd8_b204', ['35/64']);
  expectIqFill('toan_iq_cd8_b207', ['110', '102']);
  expectIqFill('toan_iq_cd9_d1_b3', ['29; 47; 76', '40; 74; 136', '18; 25; 33', '120; 720; 5040']);
  expectIqFill('toan_iq_cd9_b34', ['55/56']);
  expectIqFill('toan_iq_cd9_b35', ['127']);
  const cd9b37 = ALL_QUESTIONS.find((item) => item.id === 'toan_iq_cd9_b37');
  assert.ok(cd9b37 && cd9b37.type === 'multiple_choice' && cd9b37.correctOptionId === 'C');
  expectIqFill('toan_iq_cd9_b61', ['200']);
  expectIqFill('toan_iq_cd9_b63', ['58']);
  expectIqFill('toan_iq_cd10_b20', ['118', '50']);
  expectIqFill('toan_iq_cd10_b27', ['9']);

  // Chuyên đề 11–14 spot checks (including corrected PDF source errata)
  expectIqFill('toan_iq_cd11_b46', ['124425']);
  expectIqFill('toan_iq_cd11_b56', ['2494']);
  expectIqFill('toan_iq_cd12_b57', ['5361']);
  expectIqFill('toan_iq_cd12_b62', ['149862']);
  expectIqFill('toan_iq_cd13_p1_b54', ['1464']);
  expectIqFill('toan_iq_cd13_p1_b64', ['371']);
  expectIqFill('toan_iq_cd13_p1_b128', ['90 300']);
  expectIqFill('toan_iq_cd13_p1_b151', ['60 006']);
  expectIqFill('toan_iq_cd13_p2_b2', ['16']);
  expectIqFill('toan_iq_cd14_d1_b29', ['3546']);
  expectIqFill('toan_iq_cd14_d2_b18', ['500']);
  expectIqFill('toan_iq_cd14_d2_b21', ['50']);
  expectIqFill('toan_iq_cd14_d5_b3', ['189']);

  // Verify all 38 SVGs in public/assets/toan_iq are referenced
  const iqSvgDir = path.resolve(process.cwd(), 'public/assets/toan_iq');
  const allIqSvgs = fs.readdirSync(iqSvgDir).filter((f) => f.endsWith('.svg'));
  assert.equal(allIqSvgs.length, 38, `Expected 38 SVGs in public/assets/toan_iq, found ${allIqSvgs.length}`);
  for (const svg of allIqSvgs) {
    assert.ok(referencedSvgs.has(svg), `Unreferenced SVG in public/assets/toan_iq: ${svg}`);
  }
});

test('Violympic Toán lớp 4 Vòng 8 Cấp xã (8 đề × 30 câu = 240 câu): completeness, lessons, SVGs, citations, errata & canonical grading', () => {
  const v8ExamIds = Array.from({ length: 8 }, (_, idx) => `vio_v8_de0${idx + 1}`);
  const examIdSet = new Set(EXAMS.map((e) => e.id));
  const vioTopicIds = new Set(TOPICS.filter((t) => t.subjectId === 'toan_violympic').map((t) => t.id));
  const vioLessonIds = new Set(LESSONS.filter((l) => l.subjectId === 'toan_violympic').map((l) => l.id));

  for (const examId of v8ExamIds) {
    assert.ok(examIdSet.has(examId), `Missing Violympic Vòng 8 exam metadata: ${examId}`);
  }
  for (const newLessonId of ['vio_b9', 'vio_b10', 'vio_b11']) {
    assert.ok(vioLessonIds.has(newLessonId), `Missing Violympic thematic lesson: ${newLessonId}`);
  }

  const v8Questions = ALL_QUESTIONS.filter((q) => q.id.startsWith('vio_v8_'));
  assert.equal(v8Questions.length, 240, `Expected 240 Violympic Vòng 8 questions, found ${v8Questions.length}`);

  const referencedV8Svgs = new Set<string>();
  const lessonUsage = new Set<string>();

  for (let de = 1; de <= 8; de++) {
    const examId = `vio_v8_de0${de}`;
    const examQs = ALL_QUESTIONS.filter((q) => q.examIds.includes(examId));
    assert.equal(examQs.length, 30, `Exam ${examId} must have exactly 30 questions, found ${examQs.length}`);

    for (let cau = 1; cau <= 30; cau++) {
      const qId = `vio_v8_d${de}_c${cau}`;
      const q = QUESTION_MAP[qId];
      assert.ok(q, `Missing Violympic Vòng 8 question ${qId}`);
      assert.equal(q.subjectId, 'toan_violympic');
      assert.ok(vioTopicIds.has(q.topicId), `${qId} has invalid topicId ${q.topicId}`);
      assert.ok(vioLessonIds.has(q.lessonId), `${qId} has invalid lessonId ${q.lessonId}`);
      lessonUsage.add(q.lessonId);
      assert.ok(q.examIds.includes(examId), `${qId} must include ${examId} in examIds`);

      const expectedCite = `Đề số ${de}, Câu ${cau}.`;
      assert.ok(
        q.rubricGuide.includes('Cô Trang (ToánIQ.com)') && q.rubricGuide.includes(expectedCite),
        `${qId} missing mandatory source citation in rubricGuide`,
      );
      assert.ok(
        q.hints.step3.includes('Cô Trang (ToánIQ.com)') && q.hints.step3.includes(expectedCite),
        `${qId} missing mandatory source citation in hints.step3`,
      );
      if (q.type === 'multiple_choice') {
        assert.ok(
          q.explanation.includes('Cô Trang (ToánIQ.com)') && q.explanation.includes(expectedCite),
          `${qId} missing mandatory source citation in explanation`,
        );
      }

      if (q.imageUrl) {
        const assetPath = path.resolve(process.cwd(), 'public', q.imageUrl.replace(/^\//, ''));
        assert.ok(fs.existsSync(assetPath), `${qId} references missing image ${q.imageUrl}`);
        const baseName = path.basename(q.imageUrl);
        if (baseName.startsWith('v8_')) {
          referencedV8Svgs.add(baseName);
        }
      }

      // Verify canonical grading achieves full marks
      if (q.type === 'multiple_choice') {
        const res = gradeQuestion(q, { kind: 'multiple_choice', selectedOptionId: q.correctOptionId });
        assert.equal(res.status, 'correct', `${qId} canonical MC grading failed`);
        assert.equal(res.earnedPoints, q.points);
      } else if (q.type === 'convenient_calc') {
        const stepValues = Object.fromEntries(q.steps.map((s) => [s.id, s.displayAnswer]));
        const res = gradeQuestion(q, { kind: 'convenient_calc', stepValues });
        assert.equal(res.status, 'correct', `${qId} canonical fill grading failed`);
        assert.equal(res.earnedPoints, q.points);
      } else if (q.type === 'multi_part_choice') {
        const selections = Object.fromEntries(q.statements.map((st) => [st.id, st.isTrue]));
        const res = gradeQuestion(q, { kind: 'multi_part_choice', selections });
        assert.equal(res.status, 'correct', `${qId} canonical multi-select grading failed`);
        assert.equal(res.earnedPoints, q.points);
      }
    }
  }

  // All 3 new Round 8 thematic lessons must be actively populated
  for (const lid of ['vio_b9', 'vio_b10', 'vio_b11']) {
    assert.ok(lessonUsage.has(lid), `Lesson ${lid} has no Vòng 8 questions mapped`);
  }

  // Verify all 40 v8_*.svg diagrams in public/assets/violympic are actively referenced
  const vioDir = path.resolve(process.cwd(), 'public/assets/violympic');
  const allV8Svgs = fs.readdirSync(vioDir).filter((f) => f.startsWith('v8_') && f.endsWith('.svg'));
  assert.equal(allV8Svgs.length, 40, `Expected 40 v8_*.svg files, found ${allV8Svgs.length}`);
  for (const svg of allV8Svgs) {
    assert.ok(referencedV8Svgs.has(svg), `Unreferenced Vòng 8 SVG: ${svg}`);
  }

  // Spot-check corrected PDF source errata & multi-select questions
  const expectV8Fill = (id: string, expected: string[]) => {
    const q = QUESTION_MAP[id];
    assert.ok(q && q.type === 'convenient_calc', `Expected convenient_calc for ${id}`);
    assert.deepEqual(q.steps.map((s) => s.displayAnswer), expected, `${id} answer mismatch`);
  };
  expectV8Fill('vio_v8_d1_c4', ['28']);
  expectV8Fill('vio_v8_d1_c14', ['1 014', '1 012']);
  expectV8Fill('vio_v8_d1_c28', ['2 011']);
  expectV8Fill('vio_v8_d3_c3', ['6']);
  expectV8Fill('vio_v8_d3_c5', ['5 321']);
  expectV8Fill('vio_v8_d8_c9', ['25']);
  expectV8Fill('vio_v8_d8_c15', ['16 368']);
  expectV8Fill('vio_v8_d8_c29', ['30']);

  for (const multiId of ['vio_v8_d1_c10', 'vio_v8_d1_c29', 'vio_v8_d3_c29', 'vio_v8_d8_c16', 'vio_v8_d8_c27']) {
    const q = QUESTION_MAP[multiId];
    assert.ok(q && q.type === 'multi_part_choice', `${multiId} must be multi_part_choice`);
    assert.ok(q.statements.filter((s) => s.isTrue).length >= 2, `${multiId} must have >= 2 true options`);
  }
});

test('Toán Violympic groups by competition levels (Cấp trường, Cấp Phường/xã) rather than HK1/HK2 semesters', async () => {
  const {
    buildViolympicExamLevelMap,
    buildViolympicScopedTargetId,
    getAvailableViolympicLevels,
    questionMatchesViolympicLevel,
    resolveViolympicExamLevel,
  } = await import('../src/utils/violympicLevelUtils');

  const vioSubject = SUBJECTS.find((s) => s.id === 'toan_violympic');
  assert.ok(vioSubject, 'toan_violympic subject metadata must exist');
  assert.ok(
    !/HK1|HK2|Học kì|Học kỳ/i.test(`${vioSubject.tagline} ${vioSubject.description}`),
    'toan_violympic metadata must not advertise HK1/HK2 semesters',
  );

  const vioExams = EXAMS.filter((e) => e.subjectId === 'toan_violympic');
  const vioTopics = TOPICS.filter((t) => t.subjectId === 'toan_violympic');
  const vioLessons = LESSONS.filter((l) => l.subjectId === 'toan_violympic');
  const vioQuestions = ALL_QUESTIONS.filter((q) => q.subjectId === 'toan_violympic');

  assert.equal(vioExams.length, 18, 'Expected 18 Toán Violympic exams');
  assert.equal(vioQuestions.length, 550, 'Expected 550 Toán Violympic questions');

  // Violympic items must not carry HK1/HK2 semester tags
  for (const ex of vioExams) {
    assert.equal(ex.semester, undefined, `Violympic exam ${ex.id} must not have a semester tag`);
  }
  for (const tp of vioTopics) {
    assert.equal(tp.semester, undefined, `Violympic topic ${tp.id} must not have a semester tag`);
  }
  for (const ls of vioLessons) {
    assert.equal(ls.semester, undefined, `Violympic lesson ${ls.id} must not have a semester tag`);
  }

  const levels = getAvailableViolympicLevels(vioExams);
  assert.deepEqual(
    levels.map((l) => l.id),
    ['cap_truong', 'cap_phuong_xa'],
    'Expected active levels Cấp trường and Cấp Phường/xã',
  );

  const capTruongExams = vioExams.filter((e) => resolveViolympicExamLevel(e) === 'cap_truong');
  const capPhuongXaExams = vioExams.filter((e) => resolveViolympicExamLevel(e) === 'cap_phuong_xa');
  assert.equal(capTruongExams.length, 10, 'Expected 10 Cấp trường exams (Vòng trường + Vòng 7)');
  assert.equal(capPhuongXaExams.length, 8, 'Expected 8 Cấp Phường/xã exams (Vòng 8)');

  const levelMap = buildViolympicExamLevelMap(vioExams);
  const capTruongQuestions = vioQuestions.filter((q) =>
    questionMatchesViolympicLevel(q, 'cap_truong', levelMap),
  );
  const capPhuongXaQuestions = vioQuestions.filter((q) =>
    questionMatchesViolympicLevel(q, 'cap_phuong_xa', levelMap),
  );
  assert.equal(capTruongQuestions.length, 310, 'Expected 310 Cấp trường questions');
  assert.equal(capPhuongXaQuestions.length, 240, 'Expected 240 Cấp Phường/xã questions');

  const capTruongLessons = vioLessons.filter((l) =>
    capTruongQuestions.some((q) => q.lessonId === l.id),
  );
  const capPhuongXaLessons = vioLessons.filter((l) =>
    capPhuongXaQuestions.some((q) => q.lessonId === l.id),
  );
  assert.equal(capTruongLessons.length, 8, 'Expected 8 populated lessons for Cấp trường');
  assert.equal(capPhuongXaLessons.length, 11, 'Expected 11 populated lessons for Cấp Phường/xã');

  assert.equal(buildViolympicScopedTargetId('vio_b1', 'all'), 'vio_b1');
  assert.equal(buildViolympicScopedTargetId('vio_b1', 'cap_truong'), 'vio_b1__cap_truong');
  assert.equal(buildViolympicScopedTargetId('vio_b1', 'cap_phuong_xa'), 'vio_b1__cap_phuong_xa');
});

test('Firestore persistentCache: L1 hit, TTL expiry, versionKey invalidation, single-flight dedupe, write-through patch & prefix cleanup', async () => {
  const {
    clearAllPersistentCaches,
    deleteCachedEntriesByPrefix,
    fetchWithPersistentCache,
    getCachedEnvelope,
    getPersistentCacheStats,
    patchCachedValue,
    setCachedEnvelope,
  } = await import('../src/firebase/persistentCache');

  await clearAllPersistentCaches();

  // 1. Single-flight deduplication: 4 concurrent callers invoke fetcher strictly ONCE
  let fetchCalls = 0;
  const results = await Promise.all([
    fetchWithPersistentCache(
      'test_single_flight',
      async () => {
        fetchCalls += 1;
        await new Promise((r) => setTimeout(r, 15));
        return { count: 42 };
      },
      { ttlMs: 60_000 },
    ),
    fetchWithPersistentCache(
      'test_single_flight',
      async () => {
        fetchCalls += 1;
        return { count: 99 };
      },
      { ttlMs: 60_000 },
    ),
    fetchWithPersistentCache(
      'test_single_flight',
      async () => {
        fetchCalls += 1;
        return { count: 100 };
      },
      { ttlMs: 60_000 },
    ),
    fetchWithPersistentCache(
      'test_single_flight',
      async () => {
        fetchCalls += 1;
        return { count: 101 };
      },
      { ttlMs: 60_000 },
    ),
  ]);
  assert.equal(fetchCalls, 1, 'Concurrent calls for the same key must execute only 1 fetch');
  for (const r of results) {
    assert.deepEqual(r, { count: 42 });
  }

  // 2. Subsequent hit within TTL must return cached value with 0 extra fetches
  const hit = await fetchWithPersistentCache(
    'test_single_flight',
    async () => {
      fetchCalls += 1;
      return { count: 999 };
    },
    { ttlMs: 60_000 },
  );
  assert.equal(fetchCalls, 1);
  assert.deepEqual(hit, { count: 42 });

  // 3. Write-through patch updates cached value in-place with 0 fetches
  const patched = await patchCachedValue<{ count: number }>('test_single_flight', (prev) => ({
    count: prev.count + 8,
  }));
  assert.deepEqual(patched, { count: 50 });
  const afterPatch = await getCachedEnvelope<{ count: number }>('test_single_flight', {
    ttlMs: 60_000,
  });
  assert.deepEqual(afterPatch?.data, { count: 50 });

  // 4. VersionKey mismatch invalidates cache automatically
  await setCachedEnvelope('test_versioned', ['a'], { versionKey: 'v1' });
  assert.deepEqual(
    (await getCachedEnvelope<string[]>('test_versioned', { ttlMs: 60_000, expectedVersion: 'v1' }))
      ?.data,
    ['a'],
  );
  assert.equal(
    await getCachedEnvelope<string[]>('test_versioned', { ttlMs: 60_000, expectedVersion: 'v2' }),
    null,
    'Mismatched versionKey must invalidate stale cache entry',
  );

  // 5. TTL expiry invalidates stale cache unless allowStale is true
  await setCachedEnvelope('test_expired', 'old', { fetchedAtMs: Date.now() - 120_000 });
  assert.equal(await getCachedEnvelope<string>('test_expired', { ttlMs: 60_000 }), null);
  assert.equal(
    (await getCachedEnvelope<string>('test_expired', { ttlMs: 60_000, allowStale: true }))?.data,
    'old',
  );

  // 6. Prefix deletion & stats
  await setCachedEnvelope('pref_user_1', 1);
  await setCachedEnvelope('pref_user_2', 2);
  deleteCachedEntriesByPrefix('pref_user_');
  assert.equal(await getCachedEnvelope<number>('pref_user_1', { ttlMs: 60_000 }), null);
  assert.equal(await getCachedEnvelope<number>('pref_user_2', { ttlMs: 60_000 }), null);

  const stats = await getPersistentCacheStats();
  assert.ok(stats.l1EntryCount >= 1);
  await clearAllPersistentCaches();
  const emptyStats = await getPersistentCacheStats();
  assert.equal(emptyStats.l1EntryCount, 0);
});

test('Admin lazy collection group mapping prevents 3,400-read questions dump on Overview & non-CMS tabs', async () => {
  const { getRequiredAdminGroupsForSection } = await import('../src/firebase/sharedDbService');

  // Overview must NOT eagerly pull ANY Cloud collections (0 reads on Admin open!)
  const overviewGroups = getRequiredAdminGroupsForSection('overview');
  assert.deepEqual(
    overviewGroups,
    [],
    'Admin overview must load 0 Cloud collection groups to eliminate idle admin read spikes',
  );

  // Non-CMS tabs must load ZERO shared admin CMS collection groups
  for (const section of [
    'students',
    'simulations',
    'learning_resources',
    'quests',
    'minigames',
    'gamification',
    'quota_monitor',
    'settings',
  ]) {
    assert.deepEqual(
      getRequiredAdminGroupsForSection(section),
      [],
      `Section ${section} must load 0 CMS collection groups`,
    );
  }

  // Question-heavy tabs must request the questions group explicitly
  assert.ok(getRequiredAdminGroupsForSection('questions').includes('questions'));
  assert.ok(getRequiredAdminGroupsForSection('exams').includes('questions'));
  assert.ok(getRequiredAdminGroupsForSection('quality_audit').includes('questions'));

  // Backup/restore must request all 6 groups
  assert.equal(getRequiredAdminGroupsForSection('backup_restore').length, 6);
});

test('Trạng Nguyên Tiếng Việt Vòng Phường/xã 100% QA audit: 12 exams, 361 questions, 300-pt scale, 49 assets, canonical grading', async () => {
  const { isTntvExamId, TNTV_EXAM_DISPLAY_META } = await import(
    '../src/data/questionBank/tiengVietTntvCurriculum'
  );
  const topicId = 'tv_hk2_cd_tntv_xa';
  const topic = TOPICS.find((t) => t.id === topicId);
  assert.ok(topic, 'Missing topic tv_hk2_cd_tntv_xa in TOPICS');
  assert.equal(topic.subjectId, 'tieng_viet');
  assert.equal(topic.semester, 'hk2');
  assert.equal(topic.topicCategory, 'skill');

  const expectedCounts: Record<number, number> = {
    1: 32,
    2: 30,
    3: 30,
    4: 30,
    5: 30,
    6: 30,
    7: 30,
    8: 30,
    9: 29, // PDF Đề số 9 đánh số nhảy qua Câu 11 (29 câu thực tế)
    10: 30,
    11: 30,
    12: 30,
  };

  const tntvQuestions = ALL_QUESTIONS.filter((q) => q.topicId === topicId);
  assert.equal(tntvQuestions.length, 361, `Expected 361 TNTV questions, got ${tntvQuestions.length}`);

  const referencedAssets = new Set<string>();
  const registerAsset = (url?: string) => {
    if (!url || !url.startsWith('/assets/tntv-xa-4/')) return;
    referencedAssets.add(url);
    const absPath = path.resolve('public', url.slice(1));
    assert.ok(fs.existsSync(absPath), `Missing TNTV asset on disk: ${url}`);
    assert.ok(fs.statSync(absPath).size > 0, `Empty TNTV asset on disk: ${url}`);
  };

  for (let num = 1; num <= 12; num += 1) {
    const padded = String(num).padStart(2, '0');
    const examId = `tv_tntv_xa_de${padded}`;
    const lessonId = `tv_tntv_xa_l${padded}`;
    const exam = EXAMS.find((e) => e.id === examId);
    const lesson = LESSONS.find((l) => l.id === lessonId);
    assert.ok(exam, `Missing exam ${examId}`);
    assert.ok(lesson, `Missing lesson ${lessonId}`);
    assert.equal(exam.subjectId, 'tieng_viet');
    assert.equal(lesson.subjectId, 'tieng_viet');
    assert.equal(lesson.topicId, topicId);
    assert.equal(isTntvExamId(examId), true);
    assert.ok(TNTV_EXAM_DISPLAY_META[examId], `Missing TNTV display metadata for ${examId}`);
    assert.ok(
      TNTV_EXAM_DISPLAY_META[examId].shortTitle.startsWith(`Đề số ${num} — `),
      `Invalid TNTV shortTitle for ${examId}`,
    );

    const examQuestions = tntvQuestions.filter((q) => q.examIds.includes(examId));
    assert.equal(
      examQuestions.length,
      expectedCounts[num],
      `Đề ${num} expected ${expectedCounts[num]} questions, got ${examQuestions.length}`,
    );
    // Standard Trạng Nguyên Tiếng Việt 300-point scale verification
    const totalPoints =
      Math.round(examQuestions.reduce((sum, q) => sum + q.points, 0) * 100) / 100;
    assert.equal(
      totalPoints,
      300,
      `Đề ${num} must total exact 300 points (got ${totalPoints})`,
    );
    if (expectedCounts[num] === 30) {
      for (const q of examQuestions) {
        assert.equal(q.points, 10, `${q.id} in 30-question exam must be 10 points`);
      }
    }

    const lessonQuestions = tntvQuestions.filter((q) => q.lessonId === lessonId);
    assert.equal(
      lessonQuestions.length,
      expectedCounts[num],
      `Lesson ${lessonId} expected ${expectedCounts[num]} questions, got ${lessonQuestions.length}`,
    );
  }

  for (const q of tntvQuestions) {
    assert.equal(q.subjectId, 'tieng_viet', `${q.id} wrong subjectId`);
    assert.ok(q.prompt.trim().length > 0, `${q.id} empty prompt`);
    assert.ok(
      q.hints.step3.includes('Nguồn: Bộ đề ôn luyện Trạng Nguyên Tiếng Việt lớp 4 cấp Phường/xã'),
      `${q.id} missing source citation in hints.step3`,
    );
    if (q.type === 'multiple_choice') {
      assert.ok(
        q.explanation.includes('Nguồn: Bộ đề ôn luyện Trạng Nguyên Tiếng Việt lớp 4 cấp Phường/xã'),
        `${q.id} missing source citation in explanation`,
      );
    }
    registerAsset(q.imageUrl);

    if (q.type === 'multiple_choice') {
      assert.ok(q.options.length >= 3, `${q.id} too few options`);
      for (const opt of q.options) {
        registerAsset(opt.imageUrl);
      }
      const res = gradeQuestion(q, { kind: 'multiple_choice', selectedOptionId: q.correctOptionId });
      assert.equal(res.status, 'correct', `${q.id} failed canonical MC grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'multi_part_choice') {
      const selections: Record<string, boolean> = {};
      for (const st of q.statements) {
        selections[st.id] = st.isTrue;
      }
      const res = gradeQuestion(q, { kind: 'multi_part_choice', selections });
      assert.equal(res.status, 'correct', `${q.id} failed canonical multi_part_choice grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'convenient_calc') {
      const stepValues: Record<string, string> = {};
      for (const step of q.steps) {
        stepValues[step.id] = step.acceptedAnswers[0];
      }
      const res = gradeQuestion(q, { kind: 'convenient_calc', stepValues });
      assert.equal(res.status, 'correct', `${q.id} failed canonical convenient_calc grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'matching_pairs') {
      const matches: Record<string, string> = {};
      for (const pair of q.pairs) {
        matches[pair.id] = pair.id;
      }
      const res = gradeQuestion(q, { kind: 'matching_pairs', matches });
      assert.equal(res.status, 'correct', `${q.id} failed canonical matching_pairs grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'drag_drop') {
      const placements: Record<string, string> = {};
      for (const zone of q.zones) {
        for (const itemId of zone.acceptedItemIds) {
          placements[itemId] = zone.id;
        }
      }
      const res = gradeQuestion(q, { kind: 'drag_drop', placements });
      assert.equal(res.status, 'correct', `${q.id} failed canonical drag_drop grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'sentence_order') {
      // Reconstruct canonical index sequence by matching q.words in order against q.correctSentence
      let remaining = q.correctSentence.trim();
      const used = new Set<number>();
      const selectedIndices: number[] = [];
      while (selectedIndices.length < q.words.length) {
        let matchedIdx = -1;
        let longestLen = -1;
        for (let i = 0; i < q.words.length; i += 1) {
          if (used.has(i)) continue;
          const w = q.words[i].trim();
          if (remaining.startsWith(w) && w.length > longestLen) {
            matchedIdx = i;
            longestLen = w.length;
          }
        }
        assert.ok(
          matchedIdx !== -1,
          `${q.id}: could not match remaining "${remaining}" with unused words ${JSON.stringify(
            q.words.filter((_, idx) => !used.has(idx)),
          )}`,
        );
        used.add(matchedIdx);
        selectedIndices.push(matchedIdx);
        remaining = remaining.slice(q.words[matchedIdx].trim().length).trimStart();
      }
      const res = gradeQuestion(q, { kind: 'sentence_order', selectedIndices });
      assert.equal(res.status, 'correct', `${q.id} failed canonical sentence_order grading`);
      assert.equal(res.earnedPoints, q.points);
    } else {
      assert.fail(`Unexpected TNTV question type on ${q.id}: ${q.type}`);
    }
  }

  // Ensure all 49 extracted images are referenced with 0 orphans
  const diskAssets = fs
    .readdirSync(path.resolve('public/assets/tntv-xa-4'))
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  assert.equal(diskAssets.length, 49, `Expected 49 TNTV assets on disk, found ${diskAssets.length}`);
  for (const filename of diskAssets) {
    assert.ok(
      referencedAssets.has(`/assets/tntv-xa-4/${filename}`),
      `Orphan TNTV image not referenced in any question: ${filename}`,
    );
  }
});

test('Tiếng Anh Luyện chuyên sâu Tập 2 (Units 11–20 + Test Yourself III & IV): 100% completeness, vocab coverage, synchronized assets & grading QA', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const {
    TIENG_ANH_CS2_EXAMS,
    TIENG_ANH_CS2_LESSONS,
    TIENG_ANH_CS2_QUESTIONS,
    TIENG_ANH_CS2_VOCAB_BY_UNIT,
  } = await import('../src/data/questionBank/tiengAnhChuyenSauTap2');

  // 1. All 32 CS2 lessons (3 per Unit 11–20 + Test Yourself III & IV) & 2 review exams are registered in curriculumMeta
  assert.equal(TIENG_ANH_CS2_LESSONS.length, 32, 'Expected 32 CS2 Tập 2 lessons');
  assert.equal(TIENG_ANH_CS2_EXAMS.length, 2, 'Expected 2 CS2 Tập 2 review exams');

  for (const lesson of TIENG_ANH_CS2_LESSONS) {
    assert.ok(
      LESSONS.some((l) => l.id === lesson.id),
      `CS2 lesson ${lesson.id} not registered in LESSONS`,
    );
    assert.ok(
      TOPICS.some((t) => t.id === lesson.topicId && t.subjectId === 'tieng_anh'),
      `CS2 lesson ${lesson.id} references missing topic ${lesson.topicId}`,
    );
    const lessonQs = ALL_QUESTIONS.filter((q) => q.lessonId === lesson.id);
    assert.ok(lessonQs.length >= 1, `CS2 lesson ${lesson.id} has 0 questions`);
  }

  for (const exam of TIENG_ANH_CS2_EXAMS) {
    assert.ok(
      EXAMS.some((e) => e.id === exam.id),
      `CS2 exam ${exam.id} not registered in EXAMS`,
    );
    const examQs = ALL_QUESTIONS.filter((q) => q.examIds.includes(exam.id));
    assert.ok(
      examQs.length >= 25,
      `CS2 review exam ${exam.id} should have full Parts I–VII (>=25 questions), got ${examQs.length}`,
    );
  }

  // 2. 100% of every vocabulary word across Units 11–20 appears in its unit's CS2 questions
  for (const [unitTopicId, vocabWords] of Object.entries(TIENG_ANH_CS2_VOCAB_BY_UNIT)) {
    assert.ok(vocabWords.length >= 8, `Unit ${unitTopicId} vocab list unexpectedly short`);
    const unitText = TIENG_ANH_CS2_QUESTIONS.filter((q) => q.topicId === unitTopicId)
      .map((q) => JSON.stringify(q).toLowerCase())
      .join(' ');
    for (const word of vocabWords) {
      assert.ok(
        unitText.includes(word.toLowerCase()),
        `Vocabulary item "${word}" missing in CS2 ${unitTopicId}`,
      );
    }
  }

  // 3. Unique IDs, valid local image assets (both english-gs & english-cs2), zero orphan CS2 SVGs, self-contained passages & canonical grading
  const seenIds = new Set<string>();
  const referencedCs2Assets = new Set<string>();

  for (const q of TIENG_ANH_CS2_QUESTIONS) {
    assert.equal(q.subjectId, 'tieng_anh');
    assert.ok(!seenIds.has(q.id), `Duplicate CS2 question ID: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(QUESTION_MAP[q.id], `${q.id} missing from ALL_QUESTIONS / QUESTION_MAP`);

    // Check every image URL (question-level & matching pair images) exists on disk
    const imageUrls: string[] = [];
    if (q.imageUrl) imageUrls.push(q.imageUrl);
    if (q.type === 'matching_pairs') {
      for (const pair of q.pairs) {
        if (pair.leftImageUrl) imageUrls.push(pair.leftImageUrl);
        if (pair.rightImageUrl) imageUrls.push(pair.rightImageUrl);
      }
    }
    for (const rawUrl of imageUrls) {
      const cleanPath = rawUrl.split('?')[0];
      assert.ok(
        cleanPath.startsWith('/assets/english-gs/') || cleanPath.startsWith('/assets/english-cs2/'),
        `${q.id} uses unexpected image path: ${rawUrl}`,
      );
      const diskPath = path.resolve('public', cleanPath.replace(/^\//, ''));
      assert.ok(fs.existsSync(diskPath), `${q.id} missing image on disk: ${diskPath}`);
      if (cleanPath.startsWith('/assets/english-cs2/')) {
        referencedCs2Assets.add(cleanPath);
      }
    }

    // Self-containment check: any question referring to "passage above" / "table" / "Read the passage" must have contextPassage
    if (/read the passage|passage above|look at the table|bài đọc phía trên|bảng hoạt động/i.test(q.prompt)) {
      assert.ok(
        Boolean(q.contextPassage && q.contextPassage.trim().length >= 40),
        `${q.id} references a passage/table in prompt but lacks contextPassage`,
      );
    }

    // Canonical grading check for EVERY CS2 question
    if (q.type === 'multiple_choice') {
      const res = gradeQuestion(q, { kind: 'multiple_choice', selectedOptionId: q.correctOptionId });
      assert.equal(res.status, 'correct', `${q.id} failed canonical MC grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'multi_part_choice') {
      const selections: Record<string, boolean> = {};
      for (const st of q.statements) {
        selections[st.id] = st.isTrue;
      }
      const res = gradeQuestion(q, { kind: 'multi_part_choice', selections });
      assert.equal(res.status, 'correct', `${q.id} failed canonical True/False grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'convenient_calc') {
      const stepValues: Record<string, string> = {};
      for (const st of q.steps) {
        stepValues[st.id] = st.displayAnswer;
      }
      const res = gradeQuestion(q, { kind: 'convenient_calc', stepValues });
      assert.equal(res.status, 'correct', `${q.id} failed canonical fill grading`);
      assert.equal(res.earnedPoints, q.points);
      assert.equal(
        gradeQuestion(q, { kind: 'convenient_calc', stepValues: {} }).earnedPoints,
        0,
        `${q.id} must score 0 when blank`,
      );
    } else if (q.type === 'matching_pairs') {
      const matches: Record<string, string> = {};
      for (const pair of q.pairs) {
        matches[pair.id] = pair.id;
      }
      const res = gradeQuestion(q, { kind: 'matching_pairs', matches });
      assert.equal(res.status, 'correct', `${q.id} failed canonical matching_pairs grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'drag_drop') {
      const placements: Record<string, string> = {};
      for (const zone of q.zones) {
        for (const itemId of zone.acceptedItemIds) {
          placements[itemId] = zone.id;
        }
      }
      const res = gradeQuestion(q, { kind: 'drag_drop', placements });
      assert.equal(res.status, 'correct', `${q.id} failed canonical drag_drop grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'sentence_order') {
      let remaining = q.correctSentence.trim();
      const used = new Set<number>();
      const selectedIndices: number[] = [];
      while (selectedIndices.length < q.words.length) {
        let matchedIdx = -1;
        let longestLen = -1;
        for (let i = 0; i < q.words.length; i += 1) {
          if (used.has(i)) continue;
          const w = q.words[i].trim();
          if (remaining.startsWith(w) && w.length > longestLen) {
            matchedIdx = i;
            longestLen = w.length;
          }
        }
        assert.ok(
          matchedIdx !== -1,
          `${q.id}: could not match remaining "${remaining}" with unused words ${JSON.stringify(
            q.words.filter((_, idx) => !used.has(idx)),
          )}`,
        );
        used.add(matchedIdx);
        selectedIndices.push(matchedIdx);
        remaining = remaining.slice(q.words[matchedIdx].trim().length).trimStart();
      }
      const res = gradeQuestion(q, { kind: 'sentence_order', selectedIndices });
      assert.equal(res.status, 'correct', `${q.id} failed canonical sentence_order grading`);
      assert.equal(res.earnedPoints, q.points);
    } else if (q.type === 'essay') {
      const res = gradeQuestion(q, { kind: 'essay', text: q.modelAnswer });
      assert.equal(res.status, 'correct', `${q.id} failed canonical essay grading`);
      assert.equal(gradeQuestion(q, { kind: 'essay', text: '' }).earnedPoints, 0);
    } else {
      assert.fail(`Unexpected CS2 question type on ${q.id}: ${q.type}`);
    }
  }

  // Zero orphan SVGs in public/assets/english-cs2
  const diskCs2Svgs = fs
    .readdirSync(path.resolve('public/assets/english-cs2'))
    .filter((f) => f.endsWith('.svg'));
  assert.equal(
    diskCs2Svgs.length,
    referencedCs2Assets.size,
    `Disk CS2 SVG count (${diskCs2Svgs.length}) must equal referenced count (${referencedCs2Assets.size})`,
  );
  for (const filename of diskCs2Svgs) {
    assert.ok(
      referencedCs2Assets.has(`/assets/english-cs2/${filename}`),
      `Orphan CS2 SVG not referenced in any question: ${filename}`,
    );
  }
});

test('Parent learning report diagnoses weak spots, error formats, and generates Zalo & Gmail summaries', async () => {
  const { buildLearningReportFromSessions, buildParentZaloSummaryText } = await import(
    '../src/utils/learningReportBuilder'
  );
  const { buildLearningReportEmail } = await import('../src/firebase/gmailService');

  const nowMs = Date.parse('2026-04-10T12:00:00.000Z');
  const mathQ = ALL_QUESTIONS.find((q) => q.subjectId === 'toan' && q.type === 'multiple_choice');
  const vnQ = ALL_QUESTIONS.find((q) => q.subjectId === 'tieng_viet');
  assert.ok(mathQ && vnQ, 'Expected math and Vietnamese questions to exist');

  const qMap = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

  const report = buildLearningReportFromSessions({
    studentName: 'Nguyễn Minh An',
    className: '4B',
    sessions: [
      {
        sessionId: 'sess_math_weak',
        mode: 'topic',
        studyMode: 'practice',
        subjectId: 'toan',
        targetId: mathQ.topicId,
        targetTitle: 'Chuyên đề Toán yếu',
        questionIds: [mathQ.id],
        shuffleOptions: false,
        optionOrderMap: {},
        answers: {},
        checkedMap: {},
        hintLevels: {},
        currentIndex: 0,
        elapsedSeconds: 360,
        status: 'completed',
        score: 5,
        maxScore: 10,
        accuracyPercent: 55,
        wrongQuestionIds: [mathQ.id],
        createdAtIso: new Date(nowMs - 3600_000).toISOString(),
        updatedAtIso: new Date(nowMs - 3600_000).toISOString(),
      },
      {
        sessionId: 'sess_vn_strong',
        mode: 'topic',
        studyMode: 'practice',
        subjectId: 'tieng_viet',
        targetId: vnQ.topicId,
        targetTitle: 'Chuyên đề Tiếng Việt tốt',
        questionIds: [vnQ.id],
        shuffleOptions: false,
        optionOrderMap: {},
        answers: {},
        checkedMap: {},
        hintLevels: {},
        currentIndex: 0,
        elapsedSeconds: 240,
        status: 'completed',
        score: 9.5,
        maxScore: 10,
        accuracyPercent: 95,
        wrongQuestionIds: [],
        createdAtIso: new Date(nowMs - 1800_000).toISOString(),
        updatedAtIso: new Date(nowMs - 1800_000).toISOString(),
      },
    ],
    wrongBank: {
      [mathQ.id]: {
        questionId: mathQ.id,
        subjectId: 'toan',
        topicId: mathQ.topicId,
        lessonId: mathQ.lessonId,
        wrongCount: 2,
        correctCount: 0,
        status: 'needs_review',
        firstWrongAtIso: new Date(nowMs - 86_400_000).toISOString(),
        lastWrongAtIso: new Date(nowMs - 3600_000).toISOString(),
        lastSourceTitle: 'Bài Toán phân số',
        lastEarnedPoints: 0,
        maxPoints: mathQ.points,
        lastStatus: 'wrong',
      },
    },
    level: 3,
    totalXp: 420,
    studyDays: 5,
    topics: TOPICS,
    lessons: LESSONS,
    questionMap: qMap,
    nowMs,
  });

  const mathRow = report.subjectRows.find((r) => r.subjectId === 'toan');
  assert.ok(mathRow);
  assert.equal(mathRow.wrongCount, 1);
  assert.equal(report.totalActiveWrongCount, 1);
  assert.ok(report.weakSpots.length >= 1, 'Expected at least 1 prioritized weak spot');
  assert.equal(report.weakSpots[0].subjectId, 'toan');
  assert.equal(report.weakSpots[0].severity, 'priority');
  assert.equal(report.questionTypeWeaknesses.length, 1);
  assert.equal(report.questionTypeWeaknesses[0].type, 'multiple_choice');
  assert.equal(report.questionTypeWeaknesses[0].sharePercent, 100);

  const zaloText = buildParentZaloSummaryText(report);
  assert.ok(zaloText.includes('Nguyễn Minh An'));
  assert.ok(zaloText.includes('ĐIỂM YẾU CẦN ƯU TIÊN CỦNG CỐ'));
  assert.ok(zaloText.includes(report.weakSpots[0].topicTitle));

  const email = buildLearningReportEmail(report);
  assert.ok(email.plainPreview.includes('Điểm yếu cần ưu tiên củng cố'));
  assert.ok(email.htmlBody.includes('Điểm yếu cần ưu tiên củng cố'));
});

test('Personal mistake notes: tag toggling, text upsert, auto-cleanup, length cap, and label formatting', async () => {
  const {
    MAX_MISTAKE_NOTE_LENGTH,
    clearMistakeNote,
    formatMistakeReasonLabels,
    hasMistakeNoteContent,
    toggleMistakeReasonTag,
    upsertMistakeNote,
  } = await import('../src/utils/mistakeNotes');

  let notes: import('../src/utils/mistakeNotes').MistakeNoteMap = {};
  notes = toggleMistakeReasonTag(notes, 'q_1', 'calc_error', '2026-04-01T08:00:00.000Z');
  assert.equal(hasMistakeNoteContent(notes['q_1']), true);
  assert.deepEqual(notes['q_1'].tags, ['calc_error']);

  notes = toggleMistakeReasonTag(notes, 'q_1', 'missed_detail', '2026-04-01T08:01:00.000Z');
  assert.deepEqual(formatMistakeReasonLabels(notes['q_1'].tags), [
    'Tính nhầm',
    'Đọc sót đề',
  ]);

  const veryLongText = 'a'.repeat(MAX_MISTAKE_NOTE_LENGTH + 75);
  notes = upsertMistakeNote(notes, 'q_1', { note: veryLongText }, '2026-04-01T08:02:00.000Z');
  assert.equal(notes['q_1'].note.length, MAX_MISTAKE_NOTE_LENGTH);

  notes = toggleMistakeReasonTag(notes, 'q_1', 'calc_error');
  notes = toggleMistakeReasonTag(notes, 'q_1', 'missed_detail');
  assert.equal(notes['q_1'].tags.length, 0);
  assert.equal(hasMistakeNoteContent(notes['q_1']), true);

  notes = upsertMistakeNote(notes, 'q_1', { note: '   ' });
  assert.equal(notes['q_1'], undefined);

  notes = upsertMistakeNote(notes, 'q_2', {
    tags: ['forgot_rule'],
    note: 'Ôn lại công thức diện tích',
  });
  assert.ok(notes['q_2']);
  notes = clearMistakeNote(notes, 'q_2');
  assert.equal(notes['q_2'], undefined);
});

test('Daily self-study goal & streak tracker: multi-session accumulation, live streak, grace window, best streak, and 7-day strip', async () => {
  const {
    computeStudyHabitSummary,
    sanitizeDailyGoalMinutes,
  } = await import('../src/utils/studyHabitTracker');

  assert.equal(sanitizeDailyGoalMinutes(15), 15);
  assert.equal(sanitizeDailyGoalMinutes(2), 10);
  assert.equal(sanitizeDailyGoalMinutes(999), 60);
  assert.equal(sanitizeDailyGoalMinutes('invalid'), 15);

  // Anchor at local noon on 2026-04-10 to avoid midnight timezone edge drift
  const anchorNow = new Date(2026, 3, 10, 12, 0, 0).getTime();
  const makeSession = (
    id: string,
    daysAgo: number,
    elapsedSeconds: number,
    status: 'completed' | 'in_progress' = 'completed',
  ) => {
    const d = new Date(2026, 3, 10 - daysAgo, 10, 0, 0).toISOString();
    return {
      sessionId: id,
      mode: 'lesson' as const,
      studyMode: 'practice' as const,
      subjectId: 'toan' as const,
      targetId: 'lesson_demo',
      targetTitle: 'Bài demo',
      questionIds: ['q1'],
      shuffleOptions: false,
      optionOrderMap: {},
      answers: {},
      checkedMap: {},
      hintLevels: {},
      currentIndex: 0,
      elapsedSeconds,
      status,
      score: 10,
      maxScore: 10,
      accuracyPercent: 100,
      wrongQuestionIds: [],
      createdAtIso: d,
      updatedAtIso: d,
    };
  };

  // Case 1: 3-day active streak ending today (two sessions today summing to 16 mins >= 15-min goal),
  // plus an earlier historical 4-day streak (daysAgo 10..13) to verify bestStreakDays = 4
  const sessionsActiveToday = [
    makeSession('s_today_1', 0, 600), // 10 min
    makeSession('s_today_2', 0, 360), // 6 min -> total 16 min
    makeSession('s_yest', 1, 900),    // 15 min
    makeSession('s_d2', 2, 420),      // 7 min
    makeSession('s_old_1', 10, 900),
    makeSession('s_old_2', 11, 900),
    makeSession('s_old_3', 12, 900),
    makeSession('s_old_4', 13, 900),
  ];

  const activeSummary = computeStudyHabitSummary(sessionsActiveToday, 15, anchorNow);
  assert.equal(activeSummary.goalMinutes, 15);
  assert.equal(activeSummary.todayMinutes, 16);
  assert.equal(activeSummary.todayCompletedSessions, 2);
  assert.equal(activeSummary.remainingMinutes, 0);
  assert.equal(activeSummary.progressPercent, 100);
  assert.equal(activeSummary.isTodayGoalMet, true);
  assert.equal(activeSummary.streakActiveToday, true);
  assert.equal(activeSummary.needsStudyTodayToKeepStreak, false);
  assert.equal(activeSummary.currentStreakDays, 3);
  assert.equal(activeSummary.bestStreakDays, 4);
  assert.equal(activeSummary.last7Days.length, 7);
  assert.equal(activeSummary.last7Days[6].isToday, true);
  assert.equal(activeSummary.last7Days[6].goalMet, true);
  assert.equal(activeSummary.weekActiveDaysCount, 3);
  assert.equal(activeSummary.weekGoalMetDaysCount, 2);
  assert.equal(activeSummary.weekTotalMinutes, 38);

  // Case 2: Grace streak (studied yesterday and day before, not yet today)
  const graceSummary = computeStudyHabitSummary(
    [makeSession('g1', 1, 600), makeSession('g2', 2, 600)],
    15,
    anchorNow,
  );
  assert.equal(graceSummary.todayMinutes, 0);
  assert.equal(graceSummary.isTodayGoalMet, false);
  assert.equal(graceSummary.streakActiveToday, false);
  assert.equal(graceSummary.needsStudyTodayToKeepStreak, true);
  assert.equal(graceSummary.currentStreakDays, 2);
  assert.equal(graceSummary.bestStreakDays, 2);

  // Case 3: Broken streak (last studied 3 days ago)
  const brokenSummary = computeStudyHabitSummary(
    [makeSession('b1', 3, 900), makeSession('b2', 4, 900)],
    20,
    anchorNow,
  );
  assert.equal(brokenSummary.currentStreakDays, 0);
  assert.equal(brokenSummary.bestStreakDays, 2);
  assert.equal(brokenSummary.needsStudyTodayToKeepStreak, false);
  assert.equal(brokenSummary.remainingMinutes, 20);
});

test('Quota Monitor tracks local reads/writes, coalesces events, builds 7-day history, and computes post-optimization projections', async () => {
  const {
    buildQuotaSummaryText,
    clearRecentQuotaEvents,
    computeClassroomProjection,
    getQuotaHealthSnapshot,
    resetTodayLocalQuotaMetrics,
    trackFirestoreRead,
    trackFirestoreWrite,
  } = await import('../src/firebase/quotaMonitor');

  resetTodayLocalQuotaMetrics();
  trackFirestoreRead('curriculum', 5);
  trackFirestoreRead('curriculum', 3); // coalesces within 1.5s into 8
  trackFirestoreWrite('progress', 2);

  const snap = getQuotaHealthSnapshot();
  assert.equal(snap.metrics.readsToday, 8);
  assert.equal(snap.metrics.writesToday, 2);
  assert.equal(snap.sessionReads, 8);
  assert.equal(snap.sessionWrites, 2);
  assert.equal(snap.topReadCategory?.category, 'curriculum');
  assert.equal(snap.topReadCategory?.count, 8);
  assert.equal(snap.topWriteCategory?.category, 'progress');
  assert.equal(snap.historyLast7Days.length >= 1, true);
  assert.equal(snap.recentEvents.length, 2);
  assert.equal(snap.recentEvents[0].op, 'write');
  assert.equal(snap.recentEvents[1].op, 'read');
  assert.equal(snap.recentEvents[1].count, 8);

  const proj = computeClassroomProjection({
    warningPercent: 70,
    criticalPercent: 90,
    estimatedActiveStudents: 40,
    avgLessonsPerStudentPerDay: 3,
    estimatedNewStudentsToday: 2,
    cloudCurriculumDocCount: 650,
  });
  assert.equal(proj.breakdown.perReturningReads, 5);
  assert.equal(proj.breakdown.perReturningWrites, 10);
  assert.equal(proj.breakdown.returningReads, 200);
  assert.equal(proj.breakdown.coldReads, 1324);
  assert.equal(proj.breakdown.teacherReads, 65);
  assert.equal(proj.projectedReads, 1589);
  assert.equal(proj.projectedWrites, 428);
  assert.ok(proj.maxSafeDailyStudents > 1500);

  const reportText = buildQuotaSummaryText(snap);
  assert.ok(reportText.includes('Báo cáo hạn mức Firestore'));
  assert.ok(reportText.includes('8 đọc'));

  clearRecentQuotaEvents();
  assert.equal(getQuotaHealthSnapshot().recentEvents.length, 0);
  resetTodayLocalQuotaMetrics();
});

test('Catalog Smart Helper: Vietnamese diacritic-insensitive search, smart next recommendation priorities, and catalog sorting', async () => {
  const {
    computeSubjectSmartRecommendation,
    matchesVietnameseQuery,
    normalizeVietnameseSearch,
    sortCatalogEntries,
  } = await import('../src/utils/catalogSmartHelper');

  // 1. Vietnamese diacritic-insensitive & multi-token AND search
  assert.equal(normalizeVietnameseSearch('  Đề Ôn Tập   Phân Số  '), 'de on tap phan so');
  assert.equal(matchesVietnameseQuery('Bài 53: Khái niệm phân số', 'phan so'), true);
  assert.equal(matchesVietnameseQuery('Đề ôn tập Toán số 3', 'toan de 3'), true);
  assert.equal(matchesVietnameseQuery('Đề ôn tập Toán số 3', 'toan de 9'), false);
  assert.equal(matchesVietnameseQuery('Tuần 20 — Phép cộng', ''), true);

  // Build lightweight test fixtures from real curriculum
  const toanLessons = LESSONS.filter((l) => l.subjectId === 'toan').slice(0, 2);
  const toanExams = EXAMS.filter((e) => e.subjectId === 'toan').slice(0, 1);
  const toanTopics = TOPICS.filter((t) => t.subjectId === 'toan').slice(0, 1);
  assert.ok(toanLessons.length >= 2 && toanExams.length >= 1 && toanTopics.length >= 1);

  const l1Qs = ALL_QUESTIONS.filter((q) => q.lessonId === toanLessons[0].id);
  const l2Qs = ALL_QUESTIONS.filter((q) => q.lessonId === toanLessons[1].id);
  const ex1Qs = ALL_QUESTIONS.filter((q) => q.examIds.includes(toanExams[0].id));
  const tp1Qs = ALL_QUESTIONS.filter((q) => q.topicId === toanTopics[0].id);
  assert.ok(l1Qs.length > 0 && l2Qs.length > 0 && ex1Qs.length > 0 && tp1Qs.length > 0);

  const nowIso = new Date().toISOString();
  const baseParams = {
    subjectId: 'toan' as const,
    subjectName: 'Toán',
    studyMode: 'practice' as const,
    lessonsAllowed: true,
    topicsAllowed: true,
    examsAllowed: true,
    semesterLessons: toanLessons,
    semesterTopics: toanTopics,
    semesterExams: toanExams,
    getLessonQuestions: (id: string) => (id === toanLessons[0].id ? l1Qs : id === toanLessons[1].id ? l2Qs : []),
    getTopicQuestions: (id: string) => (id === toanTopics[0].id ? tp1Qs : []),
    getExamQuestions: (id: string) => (id === toanExams[0].id ? ex1Qs : []),
  };

  // Priority 1: Active wrong questions in subject -> targeted mistake review drill
  const wrongBank: WrongQuestionBankMap = {
    [l1Qs[0].id]: {
      questionId: l1Qs[0].id,
      subjectId: 'toan',
      topicId: l1Qs[0].topicId,
      lessonId: l1Qs[0].lessonId,
      wrongCount: 2,
      correctCount: 0,
      status: 'needs_review',
      srsLevel: 0,
      nextReviewAtIso: nowIso,
      firstWrongAtIso: nowIso,
      lastWrongAtIso: nowIso,
      lastSourceTitle: toanLessons[0].title,
      lastEarnedPoints: 0,
      maxPoints: l1Qs[0].points,
      lastStatus: 'wrong',
    },
  };
  const recWrong = computeSubjectSmartRecommendation({
    ...baseParams,
    sessions: [],
    wrongBank,
  });
  assert.ok(recWrong);
  assert.equal(recWrong.kind, 'wrong_review');
  assert.deepEqual(recWrong.questionIds, [l1Qs[0].id]);

  // Priority 2: Completed lesson < 80% accuracy -> low-score retry
  const lowScoreSession: SavedSession = {
    sessionId: 'sess_low',
    mode: 'lesson',
    studyMode: 'practice',
    subjectId: 'toan',
    targetId: toanLessons[0].id,
    targetTitle: toanLessons[0].title,
    questionIds: l1Qs.map((q) => q.id),
    shuffleOptions: false,
    optionOrderMap: {},
    answers: {},
    checkedMap: {},
    hintLevels: {},
    currentIndex: 0,
    elapsedSeconds: 180,
    status: 'completed',
    score: 6,
    maxScore: 10,
    accuracyPercent: 60,
    wrongQuestionIds: [],
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };
  const recLow = computeSubjectSmartRecommendation({
    ...baseParams,
    sessions: [lowScoreSession],
    wrongBank: {},
  });
  assert.ok(recLow);
  assert.equal(recLow.kind, 'low_score_retry');
  assert.equal(recLow.targetId, toanLessons[0].id);

  // Priority 3: Lesson 1 passed (>= 80%), Lesson 2 uncompleted -> next lesson
  const highScoreSession: SavedSession = { ...lowScoreSession, sessionId: 'sess_high', accuracyPercent: 90 };
  const recNextLesson = computeSubjectSmartRecommendation({
    ...baseParams,
    sessions: [highScoreSession],
    wrongBank: {},
  });
  assert.ok(recNextLesson);
  assert.equal(recNextLesson.kind, 'next_lesson');
  assert.equal(recNextLesson.targetId, toanLessons[1].id);

  // Priority 4: All lessons completed >= 80% -> next uncompleted exam
  const lesson2Done: SavedSession = {
    ...highScoreSession,
    sessionId: 'sess_l2',
    targetId: toanLessons[1].id,
    targetTitle: toanLessons[1].title,
  };
  const recNextExam = computeSubjectSmartRecommendation({
    ...baseParams,
    sessions: [highScoreSession, lesson2Done],
    wrongBank: {},
  });
  assert.ok(recNextExam);
  assert.equal(recNextExam.kind, 'next_exam');
  assert.equal(recNextExam.targetId, toanExams[0].id);

  // 3. Catalog sorting: priority_todo & shortest_first
  const entries = [
    { id: 'done', hasDraft: false, needsReview: false, isDone: true, questionCount: 5 },
    { id: 'todo', hasDraft: false, needsReview: false, isDone: false, questionCount: 20 },
    { id: 'review', hasDraft: false, needsReview: true, isDone: true, questionCount: 10 },
    { id: 'draft', hasDraft: true, needsReview: false, isDone: false, questionCount: 15 },
  ];
  assert.deepEqual(
    sortCatalogEntries(entries, 'priority_todo', (e) => e).map((e) => e.id),
    ['draft', 'review', 'todo', 'done'],
  );
  assert.deepEqual(
    sortCatalogEntries(entries, 'shortest_first', (e) => e).map((e) => e.id),
    ['done', 'review', 'draft', 'todo'],
  );
  assert.deepEqual(
    sortCatalogEntries(entries, 'default', (e) => e).map((e) => e.id),
    ['done', 'todo', 'review', 'draft'],
  );
});

test('Resource Library Helper: diacritic-insensitive search, quick-resume suggestion priority, and completion sorting', async () => {
  const {
    matchesLearningResourceSearch,
    matchesMathSimulationSearch,
    pickLibraryQuickSuggestion,
    sortByCompletionPriority,
  } = await import('../src/utils/resourceLibraryHelper');

  const sampleResource = {
    id: 'res_12',
    subjectId: 'toan',
    semester: 'hk2' as const,
    category: 'video_lesson' as const,
    lessonNumber: 53,
    topicTitle: 'Phân số cơ bản',
    title: 'Bài 53: Khái niệm phân số',
    description: 'Hướng dẫn đọc và viết phân số trực quan',
    xpReward: 20,
    starReward: 1,
    order: 1,
    status: 'published' as const,
  };
  assert.equal(matchesLearningResourceSearch(sampleResource, 'phan so'), true);
  assert.equal(matchesLearningResourceSearch(sampleResource, 'bai 53'), true);
  assert.equal(matchesLearningResourceSearch(sampleResource, 'truc quan 53'), false);
  assert.equal(matchesLearningResourceSearch(sampleResource, 'huong dan phan so'), true);
  assert.equal(matchesLearningResourceSearch(sampleResource, 'hinh thoi'), false);

  const sampleSim = {
    id: 'sim_1',
    subjectId: 'toan',
    semester: 'hk1' as const,
    lessonNumber: 12,
    topicTitle: 'Góc và đơn vị đo góc',
    title: 'Đo góc nhọn, góc tù, góc bẹt',
    description: 'Thước đo góc tương tác',
    fileName: 'goc.html',
    fileSizeBytes: 12000,
    xpReward: 25,
    starReward: 1,
    order: 1,
    status: 'published' as const,
  };
  assert.equal(matchesMathSimulationSearch(sampleSim, 'goc tu'), true);
  assert.equal(matchesMathSimulationSearch(sampleSim, 'bai 12'), true);
  assert.equal(matchesMathSimulationSearch(sampleSim, 'thuoc do'), true);
  assert.equal(matchesMathSimulationSearch(sampleSim, 'so tu nhien'), false);

  const pool = [
    { id: 'a', locked: false, done: true },
    { id: 'b', locked: true, done: false },
    { id: 'c', locked: false, done: false },
    { id: 'd', locked: false, done: false },
  ];

  // Unfinished recent item 'd' wins over first todo 'c'
  const sugRecent = pickLibraryQuickSuggestion({
    items: pool,
    recentId: 'd',
    isLocked: (i) => i.locked,
    isCompleted: (id) => pool.find((i) => i.id === id)?.done ?? false,
  });
  assert.equal(sugRecent?.kind, 'recent');
  assert.equal(sugRecent?.item.id, 'd');

  // If recent item 'a' is already completed, suggest next unlocked unfinished item 'c' (skipping locked 'b')
  const sugNext = pickLibraryQuickSuggestion({
    items: pool,
    recentId: 'a',
    isLocked: (i) => i.locked,
    isCompleted: (id) => pool.find((i) => i.id === id)?.done ?? false,
  });
  assert.equal(sugNext?.kind, 'next_todo');
  assert.equal(sugNext?.item.id, 'c');

  // If all unlocked items are completed, offer quick revisit to recent item
  const sugRevisit = pickLibraryQuickSuggestion({
    items: pool,
    recentId: 'a',
    isLocked: (i) => i.locked,
    isCompleted: () => true,
  });
  assert.equal(sugRevisit?.kind, 'recent');
  assert.equal(sugRevisit?.item.id, 'a');

  // Completion sorting brings unfinished items first while preserving relative order
  assert.deepEqual(
    sortByCompletionPriority(pool, 'todo_first', (id) => id === 'a' || id === 'c').map((i) => i.id),
    ['b', 'd', 'a', 'c'],
  );
  assert.deepEqual(
    sortByCompletionPriority(pool, 'default', (id) => id === 'a').map((i) => i.id),
    ['a', 'b', 'c', 'd'],
  );
});

test('37. Mobile Navigation Helper: builds up to 5 thumb-zone tabs, respects access control & badges, and hides on practice/admin', () => {
  // All allowed -> 5 primary tabs with active badges
  const fullTabs = buildMobileBottomTabs({
    catalogAccess: 'allowed',
    valleyAccess: 'allowed',
    questsAccess: 'allowed',
    miniGamesAccess: 'allowed',
    progressAccess: 'allowed',
    pendingWrongCount: 4,
    claimableQuestCount: 2,
  });
  assert.deepEqual(
    fullTabs.map((t) => t.id),
    ['map', 'catalog', 'valley', 'quests', 'progress'],
  );
  assert.equal(fullTabs.find((t) => t.id === 'valley')?.badgeCount, 4);
  assert.equal(fullTabs.find((t) => t.id === 'quests')?.badgeCount, 2);

  // Locked tabs keep visibility with badgeCount suppressed to 0
  const lockedTabs = buildMobileBottomTabs({
    catalogAccess: 'allowed',
    valleyAccess: 'locked_member_only',
    questsAccess: 'locked_member_only',
    miniGamesAccess: 'allowed',
    progressAccess: 'allowed',
    pendingWrongCount: 7,
    claimableQuestCount: 3,
  });
  assert.equal(lockedTabs.length, 5);
  assert.equal(lockedTabs.find((t) => t.id === 'valley')?.access, 'locked_member_only');
  assert.equal(lockedTabs.find((t) => t.id === 'valley')?.badgeCount, 0);
  assert.equal(lockedTabs.find((t) => t.id === 'quests')?.badgeCount, 0);

  // When a primary tab is hidden and Mini Games is available, Mini Games fills the 5th slot before Thành tích
  const fallbackTabs = buildMobileBottomTabs({
    catalogAccess: 'allowed',
    valleyAccess: 'hidden',
    questsAccess: 'allowed',
    miniGamesAccess: 'allowed',
    progressAccess: 'allowed',
    pendingWrongCount: 5,
    claimableQuestCount: 1,
  });
  assert.deepEqual(
    fallbackTabs.map((t) => t.id),
    ['map', 'catalog', 'quests', 'minigames', 'progress'],
  );

  // Visibility rules: hidden on practice and admin, shown on browsing/summary routes
  assert.equal(shouldShowMobileBottomNav('practice'), false);
  assert.equal(shouldShowMobileBottomNav('admin'), false);
  assert.equal(shouldShowMobileBottomNav('map'), true);
  assert.equal(shouldShowMobileBottomNav('catalog'), true);
  assert.equal(shouldShowMobileBottomNav('valley'), true);
  assert.equal(shouldShowMobileBottomNav('quests'), true);
  assert.equal(shouldShowMobileBottomNav('minigames'), true);
  assert.equal(shouldShowMobileBottomNav('progress'), true);
  assert.equal(shouldShowMobileBottomNav('summary'), true);

  // Active tab resolution maps practice/summary back to catalog
  assert.equal(isMobileTabActive('map', 'map'), true);
  assert.equal(isMobileTabActive('catalog', 'summary'), true);
  assert.equal(isMobileTabActive('catalog', 'practice'), true);
  assert.equal(isMobileTabActive('valley', 'summary'), false);
});

test('38. Summary Insights Helper: personal record delta, star tiers, weak format highlights, and compact duration', () => {
  const makeSession = (
    id: string,
    accuracyPercent: number,
    updatedAtIso: string,
    targetId = 'toan_b1',
  ): SavedSession => ({
    sessionId: id,
    subjectId: 'toan',
    mode: 'lesson',
    studyMode: 'practice',
    targetId,
    targetTitle: 'Bài 1',
    status: 'completed',
    questionIds: ['q1', 'q2'],
    shuffleOptions: false,
    optionOrderMap: {},
    currentIndex: 1,
    answers: {},
    checkedMap: {},
    hintLevels: {},
    score: accuracyPercent / 10,
    maxScore: 10,
    accuracyPercent,
    elapsedSeconds: 95,
    createdAtIso: updatedAtIso,
    updatedAtIso,
    wrongQuestionIds: [],
  });

  // First attempt -> neutral with no comparison label
  const first = makeSession('s1', 70, '2026-03-01T10:00:00Z');
  assert.equal(computePersonalComparison(first, [first]).label, null);

  // New personal best -> celebrate tone & boost
  const second = makeSession('s2', 90, '2026-03-02T10:00:00Z');
  const bestComp = computePersonalComparison(second, [first, second]);
  assert.equal(bestComp.isNewPersonalBest, true);
  assert.equal(bestComp.tone, 'celebrate');
  assert.equal(bestComp.deltaFromLast, 20);
  assert.ok(bestComp.label?.includes('+20%'));

  // Improvement over last attempt without beating all-time best -> improved tone
  const dip = makeSession('s3', 60, '2026-03-03T10:00:00Z');
  const rebound = makeSession('s4', 80, '2026-03-04T10:00:00Z');
  const impComp = computePersonalComparison(rebound, [first, second, dip, rebound]);
  assert.equal(impComp.isNewPersonalBest, false);
  assert.equal(impComp.tone, 'improved');
  assert.equal(impComp.deltaFromLast, 20);
  assert.ok(impComp.label?.includes('60%'));

  // Star tiers
  assert.equal(computeSummaryStarTier(100, true).stars, 3);
  assert.equal(computeSummaryStarTier(85, false).stars, 3);
  assert.equal(computeSummaryStarTier(65, false).stars, 2);
  assert.equal(computeSummaryStarTier(30, false).stars, 1);
  assert.equal(computeSummaryStarTier(0, false).stars, 0);

  // Weak format highlights (top 2 wrong/partial formats sorted by count)
  const sampleQ = (id: string, type: MultipleChoiceQuestion['type']): MultipleChoiceQuestion => ({
    id,
    subjectId: 'toan',
    topicId: 't1',
    lessonId: 'l1',
    examIds: [],
    type,
    difficulty: 'co_ban',
    points: 1,
    prompt: '1 + 1 = ?',
    options: [{ id: 'A', text: '2' }],
    correctOptionId: 'A',
    explanation: '2',
    hints: SAMPLE_HINTS,
    rubricGuide: 'A',
  });
  const weakRows = [
    {
      question: sampleQ('w1', 'multiple_choice'),
      grade: {
        questionId: 'w1',
        status: 'wrong' as const,
        earnedPoints: 0,
        maxPoints: 1,
        items: [],
        summaryFeedback: 'Chưa đúng',
      },
    },
    {
      question: sampleQ('w2', 'multiple_choice'),
      grade: {
        questionId: 'w2',
        status: 'partial' as const,
        earnedPoints: 0.5,
        maxPoints: 1,
        items: [],
        summaryFeedback: 'Đạt một phần',
      },
    },
    {
      question: sampleQ('w3', 'multiple_choice'),
      grade: {
        questionId: 'w3',
        status: 'correct' as const,
        earnedPoints: 1,
        maxPoints: 1,
        items: [],
        summaryFeedback: 'Đúng',
      },
    },
  ];
  const highlights = computeWeakFormatHighlights(weakRows, () => 'Trắc nghiệm');
  assert.equal(highlights.length, 1);
  assert.equal(highlights[0].count, 2);

  // Duration formatting
  assert.equal(formatSummaryDuration(135, false), '2 phút 15 giây');
  assert.equal(formatSummaryDuration(135, true), '2p 15g');
  assert.equal(formatSummaryDuration(42, true), '42 giây');
});

test('Firestore quota optimization: decoupled curriculumVersion & per-subject Cloud question gating', async () => {
  const {
    ALL_SUBJECTS_WILDCARD,
    DEFAULT_CURRICULUM_VERSION,
    generateNextCurriculumVersion,
    mergeCloudQuestionSubjects,
    resolveCurriculumVersionKey,
    sanitizeCloudQuestionSubjects,
    shouldFetchCloudCatalogMetadata,
    shouldFetchCloudQuestionsForSubject,
  } = await import('../src/utils/curriculumQuotaHelper');

  // 1. Settings updatedAtIso changes must NEVER alter curriculumVersion cache key
  assert.equal(resolveCurriculumVersionKey(null), DEFAULT_CURRICULUM_VERSION);
  const settingsOnlyUpdatedAt = {
    updatedAtIso: '2026-04-01T10:00:00Z',
    curriculumVersion: undefined,
  };
  assert.equal(resolveCurriculumVersionKey(settingsOnlyUpdatedAt), DEFAULT_CURRICULUM_VERSION);
  assert.equal(shouldFetchCloudCatalogMetadata(null), false);
  assert.equal(shouldFetchCloudCatalogMetadata(settingsOnlyUpdatedAt), false);
  assert.equal(shouldFetchCloudCatalogMetadata({ curriculumVersion: DEFAULT_CURRICULUM_VERSION }), false);
  const settingsV1 = {
    updatedAtIso: '2026-04-01T10:00:00Z',
    curriculumVersion: 'cv_1743500000000',
  };
  assert.equal(shouldFetchCloudCatalogMetadata(settingsV1), true);
  const settingsV1AfterBannerEdit = {
    updatedAtIso: '2026-04-02T23:59:59Z',
    curriculumVersion: 'cv_1743500000000',
  };
  assert.equal(resolveCurriculumVersionKey(settingsV1), 'cv_1743500000000');
  assert.equal(resolveCurriculumVersionKey(settingsV1AfterBannerEdit), 'cv_1743500000000');

  // 2. Per-subject Cloud question fetch gating (0 reads when excluded or empty)
  assert.equal(shouldFetchCloudQuestionsForSubject('toan', null), false);
  assert.equal(
    shouldFetchCloudQuestionsForSubject('toan', { cloudQuestionSubjects: [] }),
    false,
  );
  assert.equal(
    shouldFetchCloudQuestionsForSubject('toan', { cloudQuestionSubjects: ['tieng_viet'] }),
    false,
  );
  assert.equal(
    shouldFetchCloudQuestionsForSubject('toan', { cloudQuestionSubjects: ['tieng_viet', 'toan'] }),
    true,
  );
  assert.equal(
    shouldFetchCloudQuestionsForSubject('khoa_hoc', {
      cloudQuestionSubjects: [ALL_SUBJECTS_WILDCARD],
    }),
    true,
  );
  // Legacy doc with undefined cloudQuestionSubjects must NEVER trigger surprise 600-doc /questions scans (0 reads!)
  assert.equal(shouldFetchCloudQuestionsForSubject('toan', {}), false);
  assert.equal(
    shouldFetchCloudQuestionsForSubject('toan', { curriculumVersion: 'cv_1743500000000' }),
    false,
  );

  // 3. Merging and sanitizing subject lists stays bounded & deduplicated
  assert.deepEqual(
    mergeCloudQuestionSubjects(['toan'], ['tieng_viet', 'toan']),
    ['toan', 'tieng_viet'],
  );
  assert.deepEqual(
    mergeCloudQuestionSubjects(['toan'], [], true),
    [ALL_SUBJECTS_WILDCARD],
  );
  assert.deepEqual(
    mergeCloudQuestionSubjects([ALL_SUBJECTS_WILDCARD], ['tieng_anh']),
    [ALL_SUBJECTS_WILDCARD],
  );
  const boundedSubjects = sanitizeCloudQuestionSubjects(
    Array.from({ length: 50 }, (_, i) => `subj_${i}`),
  );
  assert.equal(boundedSubjects?.length, 30);
  assert.equal(
    generateNextCurriculumVersion(1743500000000),
    `cv_${(1743500000000).toString(36)}`,
  );
  assert.notEqual(
    generateNextCurriculumVersion(1743500000000),
    generateNextCurriculumVersion(1743500001000),
  );
});

test('Training Valley Insights: diacritic-insensitive search, conquest milestones, mistake patterns, and sprint sizes', () => {
  // 1. Diacritic-insensitive Vietnamese normalization & multi-token search
  assert.equal(normalizeVietnameseSearch('  Phân Số & Đường Thẳng Đẹp '), 'phan so & duong thang dep');
  assert.equal(matchesValleySearch('', ['Bất kỳ câu nào']), true);
  assert.equal(
    matchesValleySearch('phan so', ['Tính giá trị của phân số thập phân', 'Bài 12']),
    true,
  );
  assert.equal(
    matchesValleySearch('duong thang vuong goc', ['Hai đường thẳng vuông góc trong hình học']),
    true,
  );
  assert.equal(
    matchesValleySearch('phan so hon so', ['Tính giá trị của phân số thập phân']),
    false,
  );

  // 2. Conquest milestone rank progression, near-goal nudge, due prompt, and all-clear state
  const emptyMilestone = computeValleyMilestone(0, 0, 0);
  assert.equal(emptyMilestone.rankLabel, 'Người khởi hành');
  assert.equal(emptyMilestone.isAllClear, false);
  assert.equal(emptyMilestone.nextGoal, 5);

  const nearGoalMilestone = computeValleyMilestone(8, 6, 4);
  assert.equal(nearGoalMilestone.rankLabel, 'Tân binh Chăm chỉ');
  assert.equal(nearGoalMilestone.nextGoal, 10);
  assert.equal(nearGoalMilestone.remainingToGoal, 2);
  assert.ok(nearGoalMilestone.encouragementText.includes('2 câu nữa'));

  const dueMilestone = computeValleyMilestone(20, 15, 7);
  assert.equal(dueMilestone.rankLabel, 'Thợ săn Lỗi sai');
  assert.equal(dueMilestone.nextGoal, 35);
  assert.ok(dueMilestone.encouragementText.includes('5 câu'));

  const allClearMaster = computeValleyMilestone(24, 0, 0);
  assert.equal(allClearMaster.isAllClear, true);
  assert.equal(allClearMaster.progressPercent, 100);
  assert.equal(allClearMaster.rankLabel, 'Bậc thầy chinh phục');

  // 3. Top mistake pattern scoped strictly to currently visible subject/question IDs
  const sampleNotes = {
    q1: { questionId: 'q1', tags: ['calc_error' as const], note: 'Cộng nhầm nhớ 1', updatedAtIso: '2026-01-01T00:00:00Z' },
    q2: { questionId: 'q2', tags: ['calc_error' as const, 'missed_detail' as const], note: '', updatedAtIso: '2026-01-01T00:00:00Z' },
    q3: { questionId: 'q3', tags: ['forgot_rule' as const], note: '', updatedAtIso: '2026-01-01T00:00:00Z' },
    q4: { questionId: 'q4', tags: ['forgot_rule' as const], note: '', updatedAtIso: '2026-01-01T00:00:00Z' },
    q5: { questionId: 'q5', tags: ['forgot_rule' as const], note: '', updatedAtIso: '2026-01-01T00:00:00Z' },
  };
  assert.equal(computeTopMistakePattern(sampleNotes, []), null);
  assert.equal(computeTopMistakePattern({}, ['q1', 'q2']), null);

  // Scoped only to q1, q2, q3 -> calc_error wins (2 vs 1), ignoring q4 & q5 outside scope
  const scopedTop = computeTopMistakePattern(sampleNotes, ['q1', 'q2', 'q3']);
  assert.ok(scopedTop !== null);
  assert.equal(scopedTop.tagId, 'calc_error');
  assert.equal(scopedTop.count, 2);
  assert.ok(scopedTop.tip.length > 10);

  // 4. Bite-sized sprint choices
  assert.deepEqual(getValleySprintChoices(0), []);
  assert.deepEqual(getValleySprintChoices(3), [3]);
  assert.deepEqual(getValleySprintChoices(5), [5]);
  assert.deepEqual(getValleySprintChoices(8), [5, 8]);
  assert.deepEqual(getValleySprintChoices(25), [5, 10]);

  // 5. Semester quick counts across HK1, HK2, and Cả năm (all)
  const semLookup = buildSemesterLookupMaps({
    lessons: [
      { id: 'l_hk1', topicId: 't_hk1', subjectId: 'toan', title: 'Bài HK1', summary: '', order: 1, estimatedMinutes: 10, semester: 'hk1' },
      { id: 'l_hk2', topicId: 't_hk2', subjectId: 'toan', title: 'Bài HK2', summary: '', order: 2, estimatedMinutes: 10, semester: 'hk2' },
    ],
  });
  const nowIso = '2026-05-10T00:00:00.000Z';
  const nowMs = Date.parse(nowIso);
  const makeMockQuestion = (
    id: string,
    subjectId: 'toan' | 'tieng_viet' | 'tieng_anh',
    topicId: string,
    lessonId: string,
  ): MultipleChoiceQuestion => ({
    id,
    subjectId,
    topicId,
    lessonId,
    examIds: [],
    type: 'multiple_choice',
    difficulty: 'co_ban',
    points: 1,
    prompt: id,
    options: [
      { id: 'a', text: 'A' },
      { id: 'b', text: 'B' },
    ],
    correctOptionId: 'a',
    hints: SAMPLE_HINTS,
    explanation: 'Giải thích mẫu',
    rubricGuide: 'Chọn đáp án đúng.',
  });
  const mockQuestionMap: Record<string, MultipleChoiceQuestion> = {
    q_hk1_pending: makeMockQuestion('q_hk1_pending', 'toan', 't_hk1', 'l_hk1'),
    q_hk2_pending: makeMockQuestion('q_hk2_pending', 'tieng_viet', 't_hk2', 'l_hk2'),
    q_hk2_mastered: makeMockQuestion('q_hk2_mastered', 'tieng_anh', 't_hk2', 'l_hk2'),
  };
  const mockBank: WrongQuestionBankMap = {
    q_hk1_pending: {
      questionId: 'q_hk1_pending',
      subjectId: 'toan',
      topicId: 't_hk1',
      lessonId: 'l_hk1',
      wrongCount: 2,
      correctCount: 0,
      status: 'needs_review',
      firstWrongAtIso: nowIso,
      lastWrongAtIso: nowIso,
      lastSourceTitle: 'Bài HK1',
      lastEarnedPoints: 0,
      maxPoints: 1,
      lastStatus: 'wrong',
    },
    q_hk2_pending: {
      questionId: 'q_hk2_pending',
      subjectId: 'tieng_viet',
      topicId: 't_hk2',
      lessonId: 'l_hk2',
      wrongCount: 1,
      correctCount: 0,
      status: 'needs_review',
      firstWrongAtIso: nowIso,
      lastWrongAtIso: nowIso,
      lastSourceTitle: 'Bài HK2',
      lastEarnedPoints: 0,
      maxPoints: 1,
      lastStatus: 'wrong',
    },
    q_hk2_mastered: {
      questionId: 'q_hk2_mastered',
      subjectId: 'tieng_anh',
      topicId: 't_hk2',
      lessonId: 'l_hk2',
      wrongCount: 1,
      correctCount: 2,
      status: 'mastered',
      srsLevel: 4,
      firstWrongAtIso: nowIso,
      lastWrongAtIso: nowIso,
      lastMasteredAtIso: nowIso,
      lastSourceTitle: 'Bài HK2',
      lastEarnedPoints: 1,
      maxPoints: 1,
      lastStatus: 'correct',
    },
  };
  const semCounts = computeValleySemesterCounts(mockBank, mockQuestionMap, semLookup, nowMs);
  assert.deepEqual(semCounts.all, { pending: 2, mastered: 1, dueNow: 2, total: 3 });
  assert.deepEqual(semCounts.hk1, { pending: 1, mastered: 0, dueNow: 1, total: 1 });
  assert.deepEqual(semCounts.hk2, { pending: 1, mastered: 1, dueNow: 1, total: 2 });

  // 6. Clean subject grouping (needsReview priority, masteredOnly, empty)
  const grouped = groupValleySubjects(
    [
      { id: 'khoa_hoc', name: 'Khoa học' },
      { id: 'tieng_viet', name: 'Tiếng Việt' },
      { id: 'toan', name: 'Toán' },
      { id: 'tieng_anh', name: 'Tiếng Anh' },
    ],
    {
      toan: { pending: 8, mastered: 2, dueNow: 5, total: 10 },
      tieng_viet: { pending: 3, mastered: 1, dueNow: 3, total: 4 },
      tieng_anh: { pending: 0, mastered: 4, dueNow: 0, total: 4 },
    },
  );
  assert.deepEqual(
    grouped.needsReview.map((s) => s.id),
    ['toan', 'tieng_viet'],
  );
  assert.deepEqual(
    grouped.masteredOnly.map((s) => s.id),
    ['tieng_anh'],
  );
  assert.deepEqual(
    grouped.empty.map((s) => s.id),
    ['khoa_hoc'],
  );
  assert.equal(grouped.totalPendingQuestions, 11);
  assert.equal(grouped.totalDueQuestions, 8);
  assert.equal(grouped.totalMasteredQuestions, 7);
});

test('Firestore Quota Helpers: server-confirmed empty caching, smart grading upload filtering, and 24h connection probe TTL', async () => {
  const {
    CONNECTION_CHECK_TTL_MS,
    MAX_STUDENT_ANSWERS_UPLOAD_PER_SESSION,
    isConnectionCheckFresh,
    shouldCacheFirestoreQueryResult,
    shouldUploadStudentAnswerForGrading,
  } = await import('../src/utils/firestoreQuotaHelpers');

  // 1. Empty collection caching prevents infinite re-read loops while respecting offline empty cache
  assert.equal(shouldCacheFirestoreQueryResult(5, true, false), true);
  assert.equal(shouldCacheFirestoreQueryResult(0, false, false), true); // fresh server empty snapshot
  assert.equal(shouldCacheFirestoreQueryResult(0, true, true), true); // fallback getDocsFromServer confirmed empty
  assert.equal(shouldCacheFirestoreQueryResult(0, true, false), false); // unconfirmed offline cache empty

  // 2. Smart studentAnswers upload filter
  assert.equal(MAX_STUDENT_ANSWERS_UPLOAD_PER_SESSION, 12);
  assert.equal(shouldUploadStudentAnswerForGrading(undefined), false);
  assert.equal(
    shouldUploadStudentAnswerForGrading({ kind: 'multiple_choice', selectedOptionId: 'a' }),
    false,
  );
  assert.equal(
    shouldUploadStudentAnswerForGrading({ kind: 'essay', text: '   ' }),
    false,
  );
  assert.equal(
    shouldUploadStudentAnswerForGrading({ kind: 'essay', text: 'Bài văn tả cây phượng sân trường em.' }),
    true,
  );
  assert.equal(
    shouldUploadStudentAnswerForGrading({
      kind: 'word_problem',
      steps: { s1: { statementIndex: null, expressionText: '', resultText: '' } },
      finalAnswerText: '',
    }),
    false,
  );
  assert.equal(
    shouldUploadStudentAnswerForGrading({
      kind: 'word_problem',
      steps: { s1: { statementIndex: 0, expressionText: '12 + 8', resultText: '20' } },
      finalAnswerText: '20 quả',
    }),
    true,
  );
  // Single-blank 100%-correct auto-graded convenient_calc skips redundant Cloud write
  assert.equal(
    shouldUploadStudentAnswerForGrading(
      { kind: 'convenient_calc', stepValues: { s1: '42' } },
      { earnedPoints: 2, maxPoints: 2 },
    ),
    false,
  );
  // Single-blank wrong/partial convenient_calc still uploads for teacher inspection
  assert.equal(
    shouldUploadStudentAnswerForGrading(
      { kind: 'convenient_calc', stepValues: { s1: '41' } },
      { earnedPoints: 0, maxPoints: 2 },
    ),
    true,
  );
  // Multi-step or freeText convenient_calc uploads even when auto-graded full score
  assert.equal(
    shouldUploadStudentAnswerForGrading(
      { kind: 'convenient_calc', stepValues: { s1: '(25 + 75) × 4', s2: '400' } },
      { earnedPoints: 2, maxPoints: 2 },
    ),
    true,
  );
  assert.equal(
    shouldUploadStudentAnswerForGrading(
      { kind: 'convenient_calc', stepValues: {}, freeText: '= 100 × 4\n= 400' },
      { earnedPoints: 2, maxPoints: 2 },
    ),
    true,
  );
  // Completely blank convenient_calc never uploads
  assert.equal(
    shouldUploadStudentAnswerForGrading(
      { kind: 'convenient_calc', stepValues: { s1: '   ' }, freeText: '' },
      { earnedPoints: 0, maxPoints: 2 },
    ),
    false,
  );

  // 3. 24-hour connection probe TTL
  const baseNow = 1_800_000_000_000;
  assert.equal(isConnectionCheckFresh(null, baseNow), false);
  assert.equal(isConnectionCheckFresh(undefined, baseNow), false);
  assert.equal(isConnectionCheckFresh(0, baseNow), false);
  assert.equal(isConnectionCheckFresh(baseNow - 1000, baseNow), true);
  assert.equal(isConnectionCheckFresh(baseNow - CONNECTION_CHECK_TTL_MS + 1000, baseNow), true);
  assert.equal(isConnectionCheckFresh(baseNow - CONNECTION_CHECK_TTL_MS, baseNow), false);
  assert.equal(isConnectionCheckFresh(baseNow + 5000, baseNow), false);
});

test('Firestore persistentCache resilience: Stale-on-Error offline/quota fallback and expired entry pruning', async () => {
  const {
    deleteCachedEntry,
    fetchWithPersistentCache,
    getCachedEnvelope,
    pruneExpiredCacheEntries,
    setCachedEnvelope,
  } = await import('../src/firebase/persistentCache');

  const staleKey = 'test_stale_fallback_v1';
  const freshKey = 'test_prune_fresh_v1';
  const oldKey = 'test_prune_old_v1';

  // 1. Seed an expired entry (2 hours old) and verify Stale-on-Error serves it when network/quota fails
  await setCachedEnvelope(staleKey, { score: 95, label: 'cached-offline' }, {
    fetchedAtMs: Date.now() - 2 * 60 * 60 * 1000,
  });
  let fetchAttempts = 0;
  const fallbackVal = await fetchWithPersistentCache(
    staleKey,
    async () => {
      fetchAttempts += 1;
      throw new Error('Quota exceeded for quota metric');
    },
    { ttlMs: 60 * 1000, fallbackToStaleOnError: true },
  );
  assert.equal(fetchAttempts, 1);
  assert.deepEqual(fallbackVal, { score: 95, label: 'cached-offline' });

  // Opt-out (fallbackToStaleOnError: false) still propagates the error cleanly
  await assert.rejects(
    () =>
      fetchWithPersistentCache(
        staleKey,
        async () => {
          throw new Error('strict network failure');
        },
        { ttlMs: 60 * 1000, fallbackToStaleOnError: false },
      ),
    /strict network failure/,
  );

  // 2. pruneExpiredCacheEntries removes entries older than maxAgeMs while keeping fresh entries intact
  await setCachedEnvelope(oldKey, 'expired-value', {
    fetchedAtMs: Date.now() - 20 * 24 * 60 * 60 * 1000, // 20 days ago
  });
  await setCachedEnvelope(freshKey, 'fresh-value', {
    fetchedAtMs: Date.now(),
  });
  const prunedCount = await pruneExpiredCacheEntries(14 * 24 * 60 * 60 * 1000);
  assert.ok(prunedCount >= 1, 'Expected at least 1 expired cache entry pruned');
  assert.equal(await getCachedEnvelope(oldKey, { allowStale: true }), null);
  assert.equal((await getCachedEnvelope<string>(freshKey, { allowStale: true }))?.data, 'fresh-value');

  deleteCachedEntry(staleKey);
  deleteCachedEntry(freshKey);
  deleteCachedEntry(oldKey);
});

test('Math Simulation Workshop Helper: local bookmarks, personal notes cap & cleanup, filter counts, topic progress, and status filtering', () => {
  const mem = new Map<string, string>();
  const fakeStorage = {
    get length() {
      return mem.size;
    },
    clear() {
      mem.clear();
    },
    getItem(key: string) {
      return mem.has(key) ? mem.get(key)! : null;
    },
    key(index: number) {
      return Array.from(mem.keys())[index] ?? null;
    },
    removeItem(key: string) {
      mem.delete(key);
    },
    setItem(key: string, value: string) {
      mem.set(key, String(value));
    },
  } as Storage;

  // 1. Local bookmarks toggle cleanly
  assert.deepEqual(loadBookmarkedSimulationIds(fakeStorage), []);
  assert.deepEqual(toggleBookmarkedSimulationId('sim_1', fakeStorage), ['sim_1']);
  assert.deepEqual(toggleBookmarkedSimulationId('sim_2', fakeStorage), ['sim_2', 'sim_1']);
  assert.deepEqual(toggleBookmarkedSimulationId('sim_1', fakeStorage), ['sim_2']);
  assert.deepEqual(loadBookmarkedSimulationIds(fakeStorage), ['sim_2']);

  // 2. Local personal study notes trim, enforce max length, and auto-clean when cleared
  const longNote = '  ' + 'A'.repeat(SIMULATION_NOTE_MAX_LENGTH + 40) + '  ';
  const saved = saveMathSimulationNote('sim_2', longNote, fakeStorage);
  assert.equal(saved.sim_2.length, SIMULATION_NOTE_MAX_LENGTH);
  assert.equal(loadMathSimulationNotes(fakeStorage).sim_2.length, SIMULATION_NOTE_MAX_LENGTH);
  const cleared = saveMathSimulationNote('sim_2', '   ', fakeStorage);
  assert.equal(cleared.sim_2, undefined);

  // 3. Filter counts, topic progress, and workshop filtering
  const sampleSims = [
    {
      id: 'sim_1',
      title: 'Bài 1: Khái niệm phân số',
      subjectId: 'toan',
      semester: 'hk2' as const,
      topicTitle: 'Phân số',
      lessonNumber: 1,
      description: 'Chia hình trực quan',
      xpReward: 20,
      starReward: 1,
      status: 'published' as const,
      storageType: 'inline' as const,
      fileName: 'sim_1.html',
      fileSizeBytes: 1024,
      order: 1,
      createdAtIso: '',
      updatedAtIso: '',
    },
    {
      id: 'sim_2',
      title: 'Bài 2: Quy đồng mẫu số',
      subjectId: 'toan',
      semester: 'hk2' as const,
      topicTitle: 'Phân số',
      lessonNumber: 2,
      description: 'Tìm mẫu số chung',
      xpReward: 20,
      starReward: 1,
      status: 'published' as const,
      storageType: 'inline' as const,
      fileName: 'sim_2.html',
      fileSizeBytes: 1024,
      order: 2,
      createdAtIso: '',
      updatedAtIso: '',
    },
    {
      id: 'sim_3',
      title: 'Bài 3: Hình bình hành',
      subjectId: 'toan',
      semester: 'hk2' as const,
      topicTitle: 'Hình học',
      lessonNumber: 3,
      description: 'Kéo thả cạnh song song',
      xpReward: 20,
      starReward: 1,
      status: 'published' as const,
      storageType: 'inline' as const,
      fileName: 'sim_3.html',
      fileSizeBytes: 1024,
      order: 3,
      createdAtIso: '',
      updatedAtIso: '',
    },
  ];
  const isExplored = (id: string) => id === 'sim_1';
  const bookmarkedSet = new Set(['sim_2']);

  assert.deepEqual(
    computeSimulationFilterCounts({
      simulations: sampleSims,
      isExplored,
      bookmarkedIds: bookmarkedSet,
    }),
    { all: 3, unexplored: 2, explored: 1, bookmarked: 1 },
  );

  assert.deepEqual(computeTopicSimulationProgress(sampleSims.slice(0, 2), isExplored), {
    exploredCount: 1,
    totalCount: 2,
    percent: 50,
    isCompleted: false,
  });

  const bookmarkedOnly = filterSimulationsForWorkshop({
    simulations: sampleSims,
    searchQuery: '',
    statusFilter: 'bookmarked',
    topicFilter: 'all',
    sortBy: 'default',
    isExplored,
    bookmarkedIds: bookmarkedSet,
  });
  assert.deepEqual(
    bookmarkedOnly.map((s) => s.id),
    ['sim_2'],
  );

  const todoFirst = filterSimulationsForWorkshop({
    simulations: sampleSims,
    searchQuery: 'phan so',
    statusFilter: 'all',
    topicFilter: 'Phân số',
    sortBy: 'todo_first',
    isExplored,
    bookmarkedIds: bookmarkedSet,
  });
  assert.deepEqual(
    todoFirst.map((s) => s.id),
    ['sim_2', 'sim_1'],
  );
});

test('Phase 1 Firestore Optimization: diffRecordEntries, shouldBumpCurriculumVersion, and zero-regression guardrails', async () => {
  const { diffRecordEntries, shouldBumpCurriculumVersion } = await import(
    '../src/utils/firestoreQuotaHelpers'
  );

  // 1. diffRecordEntries filters out unchanged references AND structurally identical clones
  const sharedRef = { title: 'Đề 1', published: true };
  const prevOverrides = {
    ex_1: sharedRef,
    ex_2: { title: 'Đề 2', published: true },
    ex_3: { title: 'Đề 3', published: false },
  };
  const nextOverrides = {
    ex_1: sharedRef, // same ref -> skip
    ex_2: { title: 'Đề 2', published: true }, // cloned identical object -> skip
    ex_3: { title: 'Đề 3 (sửa)', published: false }, // modified -> include
    ex_4: { title: 'Đề 4 mới', published: true }, // added -> include
    ex_5: undefined, // undefined -> skip
  };
  const changed = diffRecordEntries(prevOverrides, nextOverrides);
  assert.deepEqual(
    changed.map(([id]) => id),
    ['ex_3', 'ex_4'],
  );
  assert.deepEqual(diffRecordEntries(prevOverrides, prevOverrides), []);

  // 2. shouldBumpCurriculumVersion skips draft-only edits and no-op updates
  assert.equal(
    shouldBumpCurriculumVersion({
      patchedSubjects: [],
      patchedExams: [{ status: 'draft' }],
      patchedTopics: [],
      patchedLessons: [{ status: 'draft' }],
      patchedQuestions: [{ status: 'draft' }],
      hiddenSyncOpsCount: 0,
    }),
    false,
  );
  assert.equal(
    shouldBumpCurriculumVersion({
      patchedSubjects: [],
      patchedExams: [],
      patchedTopics: [],
      patchedLessons: [],
      patchedQuestions: [{ status: 'published' }],
      hiddenSyncOpsCount: 0,
    }),
    true,
  );
  assert.equal(
    shouldBumpCurriculumVersion({
      patchedSubjects: [{ status: 'archived' }],
      patchedExams: [],
      patchedTopics: [],
      patchedLessons: [],
      patchedQuestions: [],
      hiddenSyncOpsCount: 1,
    }),
    true,
  );

  // 3. Static guardrails verifying Phase 1 fixes remain in place
  const rootDir = process.cwd();
  const adminShellSrc = fs.readFileSync(
    path.join(rootDir, 'src/components/admin/AdminDashboardShell.tsx'),
    'utf-8',
  );
  assert.ok(adminShellSrc.includes('diffRecordEntries(cms.subjectOverrides, nextCms.subjectOverrides)'));
  assert.ok(adminShellSrc.includes('diffRecordEntries(cms.examOverrides, nextCms.examOverrides)'));
  assert.ok(adminShellSrc.includes('diffRecordEntries(cms.topicOverrides, nextCms.topicOverrides)'));
  assert.ok(adminShellSrc.includes('diffRecordEntries(cms.lessonOverrides, nextCms.lessonOverrides)'));
  assert.ok(adminShellSrc.includes('shouldBumpCurriculumVersion('));

  const sheetsModalSrc = fs.readFileSync(
    path.join(rootDir, 'src/components/admin/AdminGoogleSheetsSyncModal.tsx'),
    'utf-8',
  );
  assert.ok(sheetsModalSrc.includes('getCachedStudentProgressSnapshotForAdmin'));
  assert.ok(sheetsModalSrc.includes('hydrateFromCacheOnly'));

  const systemSectionsSrc = fs.readFileSync(
    path.join(rootDir, 'src/components/admin/AdminSystemSections.tsx'),
    'utf-8',
  );
  assert.ok(systemSectionsSrc.includes('confirmFullCloudSeed'));

  const configSrc = fs.readFileSync(path.join(rootDir, 'src/firebase/config.ts'), 'utf-8');
  assert.ok(configSrc.includes("doc(db, 'appSettings', 'global')"));
  assert.ok(!configSrc.includes("doc(db, 'test', 'connection')"));

  // Ensure student catalog route always subscribes to published simulations
  const appSrc = fs.readFileSync(path.join(rootDir, 'src/App.tsx'), 'utf-8');
  assert.ok(
    appSrc.includes("route !== 'catalog' && route !== 'practice' && route !== 'summary'"),
    'App.tsx must load publishedSimulations on catalog, practice, and summary routes',
  );
});

test('Phase 2 Firestore Optimization: shared-PC cache security, ContentManifest gating, visibility pause controller, and guardrails', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const {
    areContentManifestsEqual,
    createVisibilityPauseController,
    ENROLLMENT_IDLE_PAUSE_MS,
    isSensitiveIdbCacheKey,
    isSensitiveLocalStorageKey,
    mergeContentManifest,
    sanitizeContentManifest,
    shouldSkipCollectionByManifestFlag,
    shouldSkipSubjectByManifest,
  } = await import('../src/utils/firestoreQuotaHelpers');

  // 1. Sensitive cache key classification (P1-3)
  assert.equal(isSensitiveIdbCacheKey('vqtt_idb_admin_student_enrollments_v1'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_idb_admin_student_whitelist_v1'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_admin_group_v1_questions'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_admin_student_progress_v1_uid123'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_idb_admin_simulations_v4'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_idb_admin_learning_resources_v3'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_idb_admin_quests_v2'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_idb_admin_minigames_v2'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_user_profile_cache_v2_uid123'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_cloud_sessions_v1_uid123'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_idb_player_profile_v1_uid123'), true);
  assert.equal(isSensitiveIdbCacheKey('vqtt_pending_student_count_v1'), true);
  // Public published caches must be preserved (0 extra reads on next sign-in)
  assert.equal(isSensitiveIdbCacheKey('vqtt_idb_published_simulations_v4'), false);
  assert.equal(isSensitiveIdbCacheKey('vqtt_idb_published_learning_resources_v3'), false);
  assert.equal(isSensitiveIdbCacheKey('vqtt_public_app_settings_v1'), false);

  assert.equal(isSensitiveLocalStorageKey('vqtt_last_gradebook_sheet_v1'), true);
  assert.equal(isSensitiveLocalStorageKey('vqtt_user_profile_cache_v1_uid123'), true);
  assert.equal(isSensitiveLocalStorageKey('vqtt_synced_xp_events_v1_uid123'), true);
  // Device ID & audio preferences must be preserved
  assert.equal(isSensitiveLocalStorageKey('vqtt_device_id_v1'), false);
  assert.equal(isSensitiveLocalStorageKey('vqtt_sound_enabled_v1'), false);

  // 2. ContentManifest sanitization, equality & safe gating (P2-4)
  assert.equal(sanitizeContentManifest(null), undefined);
  assert.equal(sanitizeContentManifest({}), undefined);
  const manifest = sanitizeContentManifest({
    simSubjects: ['toan', 'khoa_hoc', 'toan', 'invalid space!'],
    resourceSubjects: ['tieng_viet'],
    hasCustomQuests: false,
    hasCustomMiniGames: true,
  });
  assert.deepEqual(manifest, {
    simSubjects: ['khoa_hoc', 'toan'],
    resourceSubjects: ['tieng_viet'],
    hasCustomQuests: false,
    hasCustomMiniGames: true,
  });
  const sameMerged = mergeContentManifest(manifest, { simSubjects: ['toan', 'khoa_hoc'] });
  assert.equal(areContentManifestsEqual(manifest, sameMerged), true);
  const changedMerged = mergeContentManifest(manifest, { simSubjects: ['toan'] });
  assert.equal(areContentManifestsEqual(manifest, changedMerged), false);

  // Undefined manifest fields MUST NEVER skip fetching (backward compatibility)
  assert.equal(shouldSkipSubjectByManifest(undefined, 'toan'), false);
  assert.equal(shouldSkipCollectionByManifestFlag(undefined), false);
  // Explicit manifest lists skip ONLY unpopulated subjects / false flags
  assert.equal(shouldSkipSubjectByManifest(['khoa_hoc', 'toan'], 'toan'), false);
  assert.equal(shouldSkipSubjectByManifest(['khoa_hoc', 'toan'], 'tieng_viet'), true);
  assert.equal(shouldSkipSubjectByManifest([], 'toan'), true);
  assert.equal(shouldSkipCollectionByManifestFlag(false), true);
  assert.equal(shouldSkipCollectionByManifestFlag(true), false);

  // 3. Visibility-aware idle pause controller (P1-4)
  assert.equal(ENROLLMENT_IDLE_PAUSE_MS, 2 * 60 * 1000);
  let attachCount = 0;
  let detachCount = 0;
  let scheduledCb: (() => void) | null = null;
  let clearedCount = 0;
  const ctrl = createVisibilityPauseController({
    idleDelayMs: 120_000,
    attach: () => {
      attachCount += 1;
      return () => {
        detachCount += 1;
      };
    },
    timers: {
      setTimeout: (fn) => {
        scheduledCb = fn;
        return 42;
      },
      clearTimeout: () => {
        scheduledCb = null;
        clearedCount += 1;
      },
    },
  });
  assert.equal(attachCount, 1);
  assert.equal(ctrl.isAttached(), true);
  // Hide then return before 2 minutes -> cancels timer, stays attached without re-attaching
  ctrl.onVisibilityChange(true);
  assert.ok(scheduledCb !== null);
  ctrl.onVisibilityChange(false);
  assert.equal(clearedCount, 1);
  assert.equal(attachCount, 1);
  assert.equal(detachCount, 0);
  // Hide and let 2-minute timer fire -> detaches listener
  ctrl.onVisibilityChange(true);
  const fireIdleDetach = scheduledCb as (() => void) | null;
  assert.ok(fireIdleDetach !== null);
  fireIdleDetach();
  assert.equal(detachCount, 1);
  assert.equal(ctrl.isAttached(), false);
  // Return visible -> re-attaches immediately
  ctrl.onVisibilityChange(false);
  assert.equal(attachCount, 2);
  assert.equal(ctrl.isAttached(), true);
  // Dispose -> detaches cleanly
  ctrl.dispose();
  assert.equal(detachCount, 2);
  assert.equal(ctrl.isAttached(), false);

  // 4. Static guardrails for Phase 2 fixes
  const rootDir = process.cwd();
  const authSrc = fs.readFileSync(path.join(rootDir, 'src/firebase/authContext.tsx'), 'utf-8');
  assert.ok(authSrc.includes('clearSensitiveSessionCaches('));
  assert.ok(authSrc.includes('invalidateAdminSimulationsCache()'));
  assert.ok(authSrc.includes('invalidateAdminLearningResourcesCache()'));

  const accessSrc = fs.readFileSync(path.join(rootDir, 'src/firebase/studentAccessService.ts'), 'utf-8');
  assert.ok(accessSrc.includes('createVisibilityPauseController('));

  const simSrc = fs.readFileSync(path.join(rootDir, 'src/firebase/simulationService.ts'), 'utf-8');
  assert.ok(simSrc.includes('shouldSkipSubjectByManifest('));
  const simPubReader = simSrc.slice(
    simSrc.indexOf('function readPublishedSimsSync'),
    simSrc.indexOf('function writePublishedSimsCache')
  );
  assert.ok(simPubReader.length > 0);
  assert.ok(!/\bADMIN_SIMS_IDB_KEY\b/.test(simPubReader));
  assert.ok(!simPubReader.includes('adminSimsCache'));

  const resSrc = fs.readFileSync(path.join(rootDir, 'src/firebase/learningResourceService.ts'), 'utf-8');
  assert.ok(resSrc.includes('shouldSkipSubjectByManifest('));
  const resPubReader = resSrc.slice(
    resSrc.indexOf('function readPublishedResourcesSync'),
    resSrc.indexOf('function writePublishedResourcesCache')
  );
  assert.ok(resPubReader.length > 0);
  assert.ok(!resPubReader.includes('ADMIN_RESOURCES_IDB_KEY'));
  assert.ok(!resPubReader.includes('adminResourcesCache'));

  const questSrc = fs.readFileSync(path.join(rootDir, 'src/game/quests/questFirebaseService.ts'), 'utf-8');
  assert.ok(questSrc.includes('shouldSkipCollectionByManifestFlag('));
  const questPubReader = questSrc.slice(
    questSrc.indexOf('export function subscribePublishedQuestDefinitions'),
    questSrc.indexOf('export function subscribeAdminQuestDefinitions')
  );
  assert.ok(questPubReader.length > 0);
  assert.ok(!questPubReader.includes('ADMIN_QUESTS_IDB_KEY'));

  const mgSrc = fs.readFileSync(path.join(rootDir, 'src/game/minigames/miniGameFirebaseService.ts'), 'utf-8');
  assert.ok(mgSrc.includes('shouldSkipCollectionByManifestFlag('));
  const mgPubReader = mgSrc.slice(
    mgSrc.indexOf('export function subscribePublishedMiniGameConfigs'),
    mgSrc.indexOf('export function subscribeAdminMiniGameConfigs')
  );
  assert.ok(mgPubReader.length > 0);
  assert.ok(!mgPubReader.includes('ADMIN_MINIGAMES_IDB_KEY'));

  assert.equal(isSensitiveIdbCacheKey('vqtt_user_stats_write_ts_v1_uid123'), true);

  const sharedDbSrc = fs.readFileSync(path.join(rootDir, 'src/firebase/sharedDbService.ts'), 'utf-8');
  assert.ok(sharedDbSrc.includes("'contentManifest.simSubjects'"));
  assert.ok(sharedDbSrc.includes("'contentManifest.resourceSubjects'"));

  const rulesSrc = fs.readFileSync(path.join(rootDir, 'firestore.rules'), 'utf-8');
  assert.ok(rulesSrc.includes('function isValidContentManifest(cm)'));
  assert.ok(rulesSrc.includes("'contentManifest'"));
});

test('Learning Resources, Video & Crossword upgrade: local bookmarks, notes, crossword draft auto-save, best time, mobile word fill & 0 Firestore reads/writes', async () => {
  const {
    applyWordStringToCrosswordRow,
    buildCrosswordRowSignature,
    clearCrosswordDraft,
    formatDurationMMSS,
    getAllLearningResourceNoteIds,
    getBookmarkedLearningResourceIds,
    getCrosswordBestTime,
    getCrosswordDraftProgressSummary,
    getLearningResourceNote,
    isLearningResourceBookmarked,
    loadCrosswordDraft,
    pickLibraryQuickSuggestion,
    recordCrosswordBestTime,
    saveCrosswordDraft,
    saveLearningResourceNote,
    toggleBookmarkedLearningResource,
  } = await import('../src/utils/resourceLibraryHelper');

  // Mock minimal browser window + localStorage for isolated unit test execution
  const store = new Map<string, string>();
  const dispatchedEvents: string[] = [];
  const prevWindow = (globalThis as Record<string, unknown>).window;
  const prevEvent = (globalThis as Record<string, unknown>).Event;
  (globalThis as Record<string, unknown>).Event = class MockEvent {
    type: string;
    constructor(type: string) {
      this.type = type;
    }
  };
  (globalThis as Record<string, unknown>).window = {
    localStorage: {
      getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
      removeItem: (key: string) => {
        store.delete(key);
      },
    },
    dispatchEvent: (ev: { type?: string }) => {
      if (ev?.type) dispatchedEvents.push(ev.type);
      return true;
    },
  };

  try {
    // 1. Bookmarks toggle & order
    assert.equal(isLearningResourceBookmarked('res_v1'), false);
    assert.equal(toggleBookmarkedLearningResource('res_v1'), true);
    assert.equal(toggleBookmarkedLearningResource('res_v2'), true);
    assert.equal(isLearningResourceBookmarked('res_v1'), true);
    assert.deepEqual(getBookmarkedLearningResourceIds(), ['res_v2', 'res_v1']);
    assert.equal(toggleBookmarkedLearningResource('res_v1'), false);
    assert.deepEqual(getBookmarkedLearningResourceIds(), ['res_v2']);

    // 2. Personal study notes (save, 600-char cap, clear on whitespace)
    const longNote = 'A'.repeat(700);
    const savedLong = saveLearningResourceNote('res_v2', longNote);
    assert.equal(savedLong.length, 600);
    assert.equal(getLearningResourceNote('res_v2').length, 600);
    assert.equal(getAllLearningResourceNoteIds().has('res_v2'), true);
    saveLearningResourceNote('res_v2', '   ');
    assert.equal(getLearningResourceNote('res_v2'), '');
    assert.equal(getAllLearningResourceNoteIds().has('res_v2'), false);

    // 3. Crossword auto-save draft, row-signature invalidation, and progress summary
    const sig = buildCrosswordRowSignature([5, 4, 6]);
    assert.equal(sig, '5,4,6');
    saveCrosswordDraft('cw_1', {
      rowSignature: sig,
      answers: [
        ['S', 'O', 'T', 'U', 'N'],
        ['', '', '', ''],
        ['', '', '', '', '', ''],
      ],
      solvedRows: [true, false, false],
      hintsUsed: 1,
      elapsedSeconds: 47,
      updatedAtMs: Date.now(),
    });

    const loaded = loadCrosswordDraft('cw_1', '5,4,6');
    assert.ok(loaded);
    assert.equal(loaded?.hintsUsed, 1);
    assert.equal(loaded?.elapsedSeconds, 47);
    assert.equal(loadCrosswordDraft('cw_1', '5,4,7'), null, 'Mismatched row signature must invalidate stale draft');

    const summary = getCrosswordDraftProgressSummary('cw_1', [5, 4, 6]);
    assert.deepEqual(summary, { solvedCount: 1, totalRows: 3, filledCells: 5 });
    assert.equal(getCrosswordDraftProgressSummary('cw_1', [5, 4, 9]), null);

    // 4. Quick suggestion prioritizes in-progress crossword draft ahead of recent/todo
    const sug = pickLibraryQuickSuggestion({
      items: [{ id: 'vid_1' }, { id: 'cw_1' }, { id: 'vid_2' }],
      recentId: 'vid_1',
      isCompleted: () => false,
      getInProgressLabel: (item) => (item.id === 'cw_1' ? '1/3 hàng' : null),
    });
    assert.ok(sug);
    assert.equal(sug?.kind, 'in_progress');
    assert.equal(sug?.item.id, 'cw_1');
    assert.equal(sug?.kicker, 'Tiếp tục giải dở · 1/3 hàng');

    clearCrosswordDraft('cw_1');
    assert.equal(loadCrosswordDraft('cw_1', '5,4,6'), null);

    // 5. Crossword best time & MM:SS formatter
    assert.equal(getCrosswordBestTime('cw_1'), null);
    assert.deepEqual(recordCrosswordBestTime('cw_1', 95, 0), { bestSeconds: 95, isNewBest: true });
    assert.deepEqual(recordCrosswordBestTime('cw_1', 120, 1), { bestSeconds: 95, isNewBest: false });
    assert.deepEqual(recordCrosswordBestTime('cw_1', 64, 0), { bestSeconds: 64, isNewBest: true });
    assert.equal(getCrosswordBestTime('cw_1'), 64);
    assert.equal(formatDurationMMSS(64), '1:04');
    assert.equal(formatDurationMMSS(0), '0:00');

    // 6. Mobile quick full-word fill (accent-insensitive & strict accent modes)
    assert.deepEqual(applyWordStringToCrosswordRow('Số chẵn!', 6, true), ['S', 'O', 'C', 'H', 'A', 'N']);
    assert.deepEqual(applyWordStringToCrosswordRow('Số chẵn', 6, false), ['S', 'Ố', 'C', 'H', 'Ẵ', 'N']);
    assert.deepEqual(applyWordStringToCrosswordRow('TOÁN', 6, true), ['T', 'O', 'A', 'N', '', '']);

    assert.ok(dispatchedEvents.length >= 4, 'Local mutations must notify listeners via RESOURCE_META_CHANGE_EVENT');
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as Record<string, unknown>).window;
    } else {
      (globalThis as Record<string, unknown>).window = prevWindow;
    }
    if (prevEvent === undefined) {
      delete (globalThis as Record<string, unknown>).Event;
    } else {
      (globalThis as Record<string, unknown>).Event = prevEvent;
    }
  }

  // 7. Strict 0-Firestore static guardrail across all upgraded modules
  const rootDir = process.cwd();
  const zeroFirestoreFiles = [
    'src/utils/resourceLibraryHelper.ts',
    'src/components/views/LearningResourcesLibraryModal.tsx',
    'src/components/views/CrosswordGameViewer.tsx',
    'src/components/views/YouTubeVideoLessonViewer.tsx',
    'src/components/views/HeyzineLessonViewer.tsx',
  ];
  for (const relPath of zeroFirestoreFiles) {
    const src = fs.readFileSync(path.join(rootDir, relPath), 'utf-8');
    assert.ok(
      !/from\s+['"]firebase\/firestore['"]/.test(src),
      `${relPath} must not import firebase/firestore`,
    );
    assert.ok(
      !/\b(getDoc|getDocs|setDoc|updateDoc|addDoc|deleteDoc|onSnapshot)\s*\(/.test(src),
      `${relPath} must not invoke Firestore read/write SDK calls`,
    );
  }
});

test('Learning resources & simulations guardrails: no cross-subject truncation, no getDocsCacheFirst partial-cache trap, v4 cache key migration', () => {
  const rootDir = process.cwd();
  const resSrc = fs.readFileSync(path.join(rootDir, 'src/firebase/learningResourceService.ts'), 'utf-8');
  assert.ok(!resSrc.includes('limit(80)'), 'Published learning resources must not truncate at 80 docs across all subjects');
  assert.ok(!resSrc.includes('limit(120)'), 'Admin learning resources must not truncate at 120 docs');
  assert.ok(!resSrc.includes('getDocsCacheFirst('), 'Learning resources must not use getDocsCacheFirst partial-cache trap');
  assert.ok(resSrc.includes("where('subjectId', '==', subjectId)"), 'Student learning resources must query per-subject to prevent cross-subject truncation and save reads');
  assert.ok(resSrc.includes('vqtt_idb_published_learning_resources_v4_'), 'Published learning resources must use v4 per-subject IDB cache prefix');
  assert.ok(resSrc.includes('vqtt_idb_admin_learning_resources_v4'), 'Admin learning resources must use v4 IDB cache key');
  assert.ok(resSrc.includes('LEGACY_PUBLISHED_RESOURCES_IDB_KEY_V3'), 'Legacy v3 cache must be cleaned up automatically');

  const simSrc = fs.readFileSync(path.join(rootDir, 'src/firebase/simulationService.ts'), 'utf-8');
  assert.ok(!simSrc.includes('getDocsCacheFirst('), 'Simulations must not use getDocsCacheFirst partial-cache trap');
  assert.ok(!simSrc.includes('limit(100)'), 'Simulations query limit must exceed 100');
});

test('Practice Arena, SummaryView & TrainingValleyView local assist helpers + strict 0-Firestore guardrails', () => {
  // 1. LocalStorage persistence for text scale & valley preferences
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
  };
  const prevWindow = (globalThis as Record<string, unknown>).window;
  (globalThis as Record<string, unknown>).window = { localStorage: mockStorage };

  try {
    assert.equal(loadPracticeTextScale(), 'normal');
    savePracticeTextScale('large');
    assert.equal(loadPracticeTextScale(), 'large');
    savePracticeTextScale('normal');
    assert.equal(loadPracticeTextScale(), 'normal');

    assert.deepEqual(loadValleyPrefs(), { sprintSize: 10, sortMode: 'default' });
    saveValleyPrefs({ sprintSize: 5, sortMode: 'most_missed' });
    assert.deepEqual(loadValleyPrefs(), { sprintSize: 5, sortMode: 'most_missed' });
    saveValleyPrefs({ sprintSize: 10, sortMode: 'newest' });
    assert.deepEqual(loadValleyPrefs(), { sprintSize: 10, sortMode: 'newest' });
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as Record<string, unknown>).window;
    } else {
      (globalThis as Record<string, unknown>).window = prevWindow;
    }
  }

  // 2. Multiple-choice option elimination (immutable toggle & auto-uneliminate on select)
  let elim = toggleEliminatedOption({}, 'q1', 'opt_b');
  assert.deepEqual(elim, { q1: ['opt_b'] });
  elim = toggleEliminatedOption(elim, 'q1', 'opt_d');
  assert.deepEqual(elim, { q1: ['opt_b', 'opt_d'] });
  elim = uneliminateOption(elim, 'q1', 'opt_b');
  assert.deepEqual(elim, { q1: ['opt_d'] });
  elim = toggleEliminatedOption(elim, 'q1', 'opt_d');
  assert.deepEqual(elim, {});

  // 3. Safe horizontal touch swipe detection (rejects vertical scroll & slow drags)
  assert.equal(detectHorizontalSwipe(-95, 12, 240), 'left');
  assert.equal(detectHorizontalSwipe(110, -20, 310), 'right');
  assert.equal(detectHorizontalSwipe(-40, 5, 200), null, 'Short swipe must be ignored');
  assert.equal(detectHorizontalSwipe(-90, 75, 220), null, 'Diagonal/vertical scroll must be ignored');
  assert.equal(detectHorizontalSwipe(-120, 10, 850), null, 'Slow drag must be ignored');

  // 4. Targeted retry IDs for SummaryView (wrong, flagged, noted — deduplicated in original order)
  const sampleItems = [
    { questionId: 'q1', status: 'correct' as const },
    { questionId: 'q2', status: 'wrong' as const },
    { questionId: 'q3', status: 'partial' as const },
    { questionId: 'q2', status: 'wrong' as const },
  ];
  const flagged = new Set(['q1', 'q3']);
  const notes = {
    q1: { questionId: 'q1', tags: ['calc_error' as const], note: '', updatedAtIso: '2026-01-01T00:00:00Z' },
    q3: { questionId: 'q3', tags: [], note: 'Đọc kỹ đơn vị đo', updatedAtIso: '2026-01-01T00:00:00Z' },
  };
  assert.deepEqual(buildTargetedRetryIds(sampleItems, 'wrong', flagged, notes), ['q2', 'q3']);
  assert.deepEqual(buildTargetedRetryIds(sampleItems, 'flagged', flagged, notes), ['q1', 'q3']);
  assert.deepEqual(buildTargetedRetryIds(sampleItems, 'noted', flagged, notes), ['q1', 'q3']);

  // 5. Training Valley entry sorting
  const valleyEntries = [
    { id: 'a', record: { wrongCount: 1, lastWrongAtIso: '2026-03-01T10:00:00Z' } },
    { id: 'b', record: { wrongCount: 4, lastWrongAtIso: '2026-02-20T10:00:00Z' } },
    { id: 'c', record: { wrongCount: 2, lastWrongAtIso: '2026-03-10T10:00:00Z' } },
  ];
  assert.deepEqual(
    sortValleyLessonEntries(valleyEntries, 'default').map((e) => e.id),
    ['a', 'b', 'c'],
  );
  assert.deepEqual(
    sortValleyLessonEntries(valleyEntries, 'most_missed').map((e) => e.id),
    ['b', 'c', 'a'],
  );
  assert.deepEqual(
    sortValleyLessonEntries(valleyEntries, 'newest').map((e) => e.id),
    ['c', 'a', 'b'],
  );

  // 6. Strict 0-Firestore static guardrail across all upgraded Practice/Summary/Valley modules
  const rootDir = process.cwd();
  const zeroFirestoreFiles = [
    'src/utils/practiceAssistHelper.ts',
    'src/components/practice/QuestionRenderer.tsx',
    'src/components/views/PracticeArena.tsx',
    'src/components/views/SummaryView.tsx',
    'src/components/views/TrainingValleyView.tsx',
  ];
  for (const relPath of zeroFirestoreFiles) {
    const src = fs.readFileSync(path.join(rootDir, relPath), 'utf-8');
    assert.ok(
      !/from\s+['"]firebase\/firestore['"]/.test(src),
      `${relPath} must not import firebase/firestore`,
    );
    assert.ok(
      !/\b(getDoc|getDocs|setDoc|updateDoc|addDoc|deleteDoc|onSnapshot)\s*\(/.test(src),
      `${relPath} must not invoke Firestore read/write SDK calls`,
    );
  }
});

test('Math question bank prompts: zero leading book/week/section/exercise-number prefixes', () => {
  const mathQuestions = ALL_QUESTIONS.filter(
    (q) => q.subjectId === 'toan' || q.subjectId === 'toan_violympic',
  );
  assert.ok(mathQuestions.length >= 3700, `Expected >= 3700 Math questions, found ${mathQuestions.length}`);

  const forbiddenLeadingPrefix =
    /^(?:\((?:Bồi dưỡng Toán|Phần\s+[IVXAB]+|Bài\s+\d+|Câu\s+\d+|Tuần\s+\d+)|\[|(?:(?:Loại\s+\d+|Dạng\s+\d+|Phần\s+[IVXAB]+)\s*(?:[–-]\s*)?)?(?:(?:Bài\s+\d+\s*·\s*(?:Tiết\s+\d+\s*·\s*)?)?(?:Bài tập minh họa|Bài minh họa|Bài toán mẫu|Bài toán|Bài mẫu|Bài|Ví dụ phân tích|Ví dụ mẫu|Ví dụ|VD\d*|Dạng\s+\d+)(?:\s+[0-9a-zA-Z]+)?(?:\s*\([^)]*\))?)\s*:)/i;

  for (const q of mathQuestions) {
    assert.ok(q.prompt.trim().length > 0, `${q.id} has empty prompt`);
    assert.ok(!/^\s/.test(q.prompt), `${q.id} prompt has unexpected leading whitespace`);
    assert.ok(
      !forbiddenLeadingPrefix.test(q.prompt),
      `${q.id} prompt must not start with book/week/exercise prefix: ${q.prompt.slice(0, 120)}`,
    );
  }
});

test('A4 Colorful Worksheet & Exam Print Engine: all 9 question types, QR audio deduplication, anti-spoiler, seeded shuffle key sync, and 0-Firestore guardrail', async () => {
  const {
    buildListeningQrUrl,
    buildPrintableWorksheet,
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  } = await import('../src/utils/worksheetPrintBuilder');

  // 1. Pick 1 real question from each of the 9 curriculum question types
  const requiredTypes = [
    'multiple_choice',
    'multi_part_choice',
    'vertical_math',
    'convenient_calc',
    'word_problem',
    'essay',
    'sentence_order',
    'matching_pairs',
    'drag_drop',
  ] as const;

  const sampleNine = requiredTypes.map((t) => {
    const found = ALL_QUESTIONS.find((q) => q.type === t);
    assert.ok(found, `Expected at least one question of type ${t}`);
    return found;
  });

  const model9 = buildPrintableWorksheet(
    {
      subjectId: 'toan',
      subjectName: 'Toán',
      title: 'Phiếu tổng hợp 9 dạng bài',
      questions: sampleNine,
    },
    {
      ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
      sectionGrouping: 'by_type',
      includeAnswerKey: true,
    },
    'https://trithuc4.example.com',
  );

  assert.equal(model9.totalQuestions, 9);
  assert.equal(model9.sections.length, 2, 'by_type must split into Objective and Constructed sections');
  assert.ok(model9.estimatedStudentPages >= 1);
  assert.ok(model9.estimatedAnswerKeyPages >= 1);

  for (const item of model9.allItems) {
    assert.ok(item.cleanPrompt.trim().length > 0, `${item.question.id} must have cleanPrompt`);
    assert.ok(item.quickAnswerSummary.trim().length > 0, `${item.question.id} must have quickAnswerSummary`);
    if (item.question.type === 'matching_pairs' && item.question.pairs.length >= 2) {
      assert.ok(item.matchingDisplay, 'matching_pairs must generate matchingDisplay');
      const isIdentity = item.matchingDisplay.rightItems.every(
        (r, idx) => r.id === item.matchingDisplay!.leftItems[idx].id,
      );
      assert.equal(isIdentity, false, 'matching_pairs right column must not spoil answers in identity order');
    }
    if (item.question.type === 'word_problem') {
      assert.ok(item.writingLinesCount >= 5, 'word_problem must allocate >= 5 writing lines');
    }
  }

  // 2. English listening questions: consecutive shared audioUrl deduplicates into 1 QR card + shared siblings
  const sharedAudioTrackQs = ALL_QUESTIONS.filter(
    (q) => q.audioUrl && q.audioUrl.trim().length > 0,
  );
  assert.ok(sharedAudioTrackQs.length >= 5, 'Expected English listening questions with audioUrl');
  const firstTrackUrl = sharedAudioTrackQs[0].audioUrl!.trim();
  const trackGroup = sharedAudioTrackQs.filter((q) => q.audioUrl?.trim() === firstTrackUrl);
  assert.ok(trackGroup.length >= 2, 'Expected multiple consecutive questions sharing a listening track');

  const engModel = buildPrintableWorksheet(
    {
      subjectId: 'tieng_anh',
      subjectName: 'Tiếng Anh',
      title: 'Đề thi thử Tiếng Anh HK1',
      defaultTemplate: 'exam',
      questions: trackGroup,
    },
    {
      ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
      template: 'exam',
      shuffleQuestions: false,
      shuffleOptions: false,
    },
    'https://trithuc4.example.com',
  );

  assert.equal(engModel.audioQuestionCount, trackGroup.length);
  assert.equal(engModel.allItems[0].audioQr?.showQrCard, true, 'First question of track must show QR card');
  assert.equal(
    engModel.allItems[0].audioQr?.qrUrl,
    buildListeningQrUrl(trackGroup[0].id, 'https://trithuc4.example.com'),
  );
  assert.equal(
    engModel.allItems[0].audioQr?.sharedQuestionRange,
    `Câu 1 – Câu ${trackGroup.length}`,
  );
  for (let i = 1; i < engModel.allItems.length; i += 1) {
    assert.equal(
      engModel.allItems[i].audioQr?.showQrCard,
      false,
      `Subsequent track question ${i + 1} must show compact shared reference instead of duplicate QR`,
    );
    assert.equal(engModel.allItems[i].audioQr?.sharedRefNumber, 1);
  }

  // 3. Anti-spoiler: English image captions must be hidden on student printout
  const engCaptioned = ALL_QUESTIONS.find(
    (q) => q.subjectId === 'tieng_anh' && q.imageUrl && q.imageCaption?.trim(),
  );
  if (engCaptioned) {
    const capModel = buildPrintableWorksheet(
      {
        subjectId: 'tieng_anh',
        subjectName: 'Tiếng Anh',
        title: 'Test Anti-Spoiler',
        questions: [engCaptioned],
      },
      DEFAULT_WORKSHEET_PRINT_OPTIONS,
    );
    assert.equal(
      capModel.allItems[0].showImageCaptionOnSheet,
      false,
      'English image captions must never spoil vocabulary on printed sheets',
    );
  }

  // 4. Seeded shuffle determinism & 100% Answer Key alignment
  const mcQuestions = ALL_QUESTIONS.filter((q) => q.type === 'multiple_choice').slice(0, 12);
  const shuffledA = buildPrintableWorksheet(
    { subjectId: 'toan', subjectName: 'Toán', title: 'Đề trộn', questions: mcQuestions },
    { ...DEFAULT_WORKSHEET_PRINT_OPTIONS, shuffleQuestions: true, shuffleOptions: true, shuffleSeed: 404 },
  );
  const shuffledB = buildPrintableWorksheet(
    { subjectId: 'toan', subjectName: 'Toán', title: 'Đề trộn', questions: mcQuestions },
    { ...DEFAULT_WORKSHEET_PRINT_OPTIONS, shuffleQuestions: true, shuffleOptions: true, shuffleSeed: 404 },
  );
  assert.equal(shuffledA.examCode, '404');
  assert.deepEqual(shuffledA.quickMcKeyItems, shuffledB.quickMcKeyItems, 'Same seed must produce identical answer key');
  for (const keyEntry of shuffledA.quickMcKeyItems) {
    const item = shuffledA.allItems.find((it) => it.displayNumber === keyEntry.displayNumber);
    assert.ok(item && item.mcOptions);
    const matchedOpt = item.mcOptions.find((o) => o.letter === keyEntry.letter);
    assert.ok(matchedOpt?.isCorrect, `Quick key letter ${keyEntry.letter} for Câu ${keyEntry.displayNumber} must match correct option`);
  }

  // 4b. Question count selector, grading guide toggle, and Đội Chiến binh branding option
  const limitedModel = buildPrintableWorksheet(
    { subjectId: 'toan', subjectName: 'Toán', title: 'Đề rút gọn', questions: mcQuestions },
    {
      ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
      questionLimit: 5,
      includeGradingGuide: false,
      showBrandIdentity: false,
      shuffleQuestions: true,
      shuffleSeed: 404,
    },
  );
  assert.equal(limitedModel.availableQuestionsCount, 12);
  assert.equal(limitedModel.totalQuestions, 5);
  assert.equal(limitedModel.quickMcKeyItems.length, 5);
  assert.equal(limitedModel.options.includeGradingGuide, false);
  assert.equal(limitedModel.options.showBrandIdentity, false);
  assert.equal(DEFAULT_WORKSHEET_PRINT_OPTIONS.showBrandIdentity, true);
  assert.equal(DEFAULT_WORKSHEET_PRINT_OPTIONS.includeGradingGuide, true);

  // 4c. Generous surplus writing space for essays, multi-part essays, word problems, and sentence ordering
  const longCompositionEssay = ALL_QUESTIONS.find(
    (q) =>
      q.type === 'essay' &&
      !/\ba\)\s/.test(q.prompt) &&
      q.modelAnswer &&
      q.modelAnswer.split(/\s+/).length >= 100,
  );
  assert.ok(longCompositionEssay, 'Should find a long Vietnamese composition essay in curriculum bank');
  const longEssayModel = buildPrintableWorksheet(
    {
      subjectId: longCompositionEssay.subjectId,
      subjectName: 'Tiếng Việt',
      title: 'Tập làm văn',
      questions: [longCompositionEssay],
    },
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  );
  assert.ok(
    longEssayModel.allItems[0].writingLinesCount >= 15 &&
      longEssayModel.allItems[0].writingLinesCount <= 24,
    `Long composition essay should receive 15–24 surplus writing lines, got ${longEssayModel.allItems[0].writingLinesCount}`,
  );

  const multiPartEssay = ALL_QUESTIONS.find(
    (q) => q.type === 'essay' && /(?:^|\n)\s*a\)\s/.test(q.prompt) && /(?:^|\n)\s*b\)\s/.test(q.prompt),
  );
  assert.ok(multiPartEssay, 'Should find a multi-part essay in curriculum bank');
  const multiPartModel = buildPrintableWorksheet(
    {
      subjectId: multiPartEssay.subjectId,
      subjectName: 'Toán',
      title: 'Tự luận nhiều ý',
      questions: [multiPartEssay],
    },
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  );
  assert.ok(multiPartModel.allItems[0].essaySubparts && multiPartModel.allItems[0].essaySubparts.length >= 2);
  for (const sp of multiPartModel.allItems[0].essaySubparts!) {
    assert.ok(
      sp.lines >= 4,
      `Multi-part essay subpart "${sp.label}" must allocate at least 4 writing lines, got ${sp.lines}`,
    );
  }

  const wordProblemQ = ALL_QUESTIONS.find((q) => q.type === 'word_problem');
  assert.ok(wordProblemQ, 'Should find a word_problem question in curriculum bank');
  const wordProblemModel = buildPrintableWorksheet(
    {
      subjectId: wordProblemQ.subjectId,
      subjectName: 'Toán',
      title: 'Giải toán có lời văn',
      questions: [wordProblemQ],
    },
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  );
  assert.ok(
    wordProblemModel.allItems[0].writingLinesCount >= 8,
    `Word problem must allocate at least 8 writing lines, got ${wordProblemModel.allItems[0].writingLinesCount}`,
  );

  const sentenceOrderQ = ALL_QUESTIONS.find((q) => q.type === 'sentence_order');
  assert.ok(sentenceOrderQ, 'Should find a sentence_order question in curriculum bank');
  const sentenceOrderModel = buildPrintableWorksheet(
    {
      subjectId: sentenceOrderQ.subjectId,
      subjectName: 'Tiếng Anh',
      title: 'Sắp xếp câu',
      questions: [sentenceOrderQ],
    },
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  );
  assert.ok(
    sentenceOrderModel.allItems[0].writingLinesCount >= 2,
    `Sentence order must allocate at least 2 writing lines, got ${sentenceOrderModel.allItems[0].writingLinesCount}`,
  );

  // 5. PDF filename builder, branding hygiene, official logo check & strict 0-Firestore static guardrail
  const { buildWorksheetPdfFilename } = await import('../src/utils/worksheetPdfExporter');
  assert.equal(
    buildWorksheetPdfFilename(shuffledA),
    'PhieuLuyenTap_De_tron_MaDe404.pdf',
    'PDF filename must strip Vietnamese diacritics and include exam code when shuffled',
  );

  const rootDir = process.cwd();
  const printFiles = [
    'src/utils/worksheetPrintBuilder.ts',
    'src/utils/worksheetPdfExporter.ts',
    'src/components/print/QrCodeBadge.tsx',
    'src/components/print/QrListeningPage.tsx',
    'src/components/print/PrintableWorksheetDocument.tsx',
    'src/components/print/PrintWorksheetModal.tsx',
  ];
  for (const relPath of printFiles) {
    const src = fs.readFileSync(path.join(rootDir, relPath), 'utf-8');
    assert.ok(
      !/from\s+['"]firebase\/firestore['"]/.test(src),
      `${relPath} must not import firebase/firestore`,
    );
    assert.ok(
      !/\b(getDoc|getDocs|setDoc|updateDoc|addDoc|deleteDoc|onSnapshot)\s*\(/.test(src),
      `${relPath} must not invoke Firestore read/write SDK calls`,
    );
    assert.ok(
      !/Sương Bạch/i.test(src),
      `${relPath} must not contain "Sương Bạch" branding text`,
    );
  }

  for (const logoFile of [
    'src/components/print/PrintableWorksheetDocument.tsx',
    'src/utils/worksheetPdfExporter.ts',
  ]) {
    const src = fs.readFileSync(path.join(rootDir, logoFile), 'utf-8');
    assert.ok(
      src.includes('/pwa-512x512.png'),
      `${logoFile} must reference the official /pwa-512x512.png logo in the brand identity header`,
    );
    assert.ok(
      !src.includes('item.sectionTag'),
      `${logoFile} must not render redundant item.sectionTag prefixes on printed worksheets`,
    );
  }
});

test('A4 Colorful Worksheet & English Bank Audit: exact letter-blank boxes, MC wrapping, QR listening audio & zero-leak prompts', async () => {
  const {
    hasInlineLetterBlanks,
    normalizeInlineBlankExpression,
    parseInlineLetterBlankTokens,
    parsePromptDisplay,
  } = await import('../src/utils/questionDisplay');
  const {
    buildPrintableWorksheet,
    computeMcColumns,
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  } = await import('../src/utils/worksheetPrintBuilder');
  const {
    buildSpokenScriptTurns,
    pickNaturalEnglishVoice,
  } = await import('../src/components/practice/ListeningAudioPlayer');

  const englishQs = ALL_QUESTIONS.filter((q) => q.subjectId === 'tieng_anh');
  assert.ok(englishQs.length >= 2300, `Expected full English bank, got ${englishQs.length}`);

  // 1. Every inlineLetterBlanks English question must match answer length, fixed letters, and word count
  let ilbChecked = 0;
  for (const q of englishQs) {
    const { cleanPrompt } = parsePromptDisplay(q.prompt);
    assert.equal(
      /^(?:Part\s+\w+|Unit\s+\d+|Review\s+\d+|Starter)\s*[:\-–—·]/i.test(cleanPrompt),
      false,
      `${q.id} cleanPrompt must not leak leading section prefix: "${cleanPrompt.slice(0, 60)}"`,
    );

    if (q.type === 'convenient_calc' && q.inlineLetterBlanks) {
      ilbChecked += 1;
      const ans = (q.steps[0]?.displayAnswer || '').trim();
      const ansClean = ans.replace(/\s+/g, '');
      const ansWords = ans.split(/\s+/).filter(Boolean).length;
      const normalized = normalizeInlineBlankExpression(q.expression);

      for (const expr of [q.expression, normalized]) {
        const tokens = parseInlineLetterBlankTokens(expr);
        const nonSpace = tokens.filter((t) => t.kind !== 'space');
        const wordCount = tokens.filter((t) => t.kind === 'space').length + 1;
        assert.equal(
          nonSpace.length,
          ansClean.length,
          `${q.id} (${expr}) box count must equal answer length (${ans})`,
        );
        assert.equal(
          wordCount,
          ansWords,
          `${q.id} (${expr}) word spacing must match answer words (${ans})`,
        );
        nonSpace.forEach((tk, idx) => {
          if (tk.kind === 'letter') {
            assert.equal(
              tk.value.toLowerCase(),
              ansClean[idx].toLowerCase(),
              `${q.id} fixed letter mismatch at index ${idx} for "${ans}"`,
            );
          }
        });
      }
    } else if (q.type === 'convenient_calc' && !q.inlineLetterBlanks && q.expression) {
      assert.equal(
        hasInlineLetterBlanks(q.expression),
        false,
        `${q.id} sentence blank "${q.expression}" must not be misclassified as inline letter blanks`,
      );
    }
  }
  assert.ok(ilbChecked >= 380, `Expected >= 380 inlineLetterBlanks items audited, got ${ilbChecked}`);

  // Spot-check the 3 exact examples from screenshots: "S _ _ _ _ _" (street), "s t r __ __ t", "b __ g"
  assert.equal(
    parseInlineLetterBlankTokens(normalizeInlineBlankExpression('S _ _ _ _ _')).filter(
      (t) => t.kind === 'blank',
    ).length,
    5,
  );
  assert.equal(
    parseInlineLetterBlankTokens('s t r __ __ t').filter((t) => t.kind === 'blank').length,
    2,
  );
  assert.equal(
    parseInlineLetterBlankTokens('b __ g').filter((t) => t.kind === 'blank').length,
    1,
  );

  // 2. Multi-word MC options ("office worker", "factory worker") must use 2 columns to avoid ugly wrapping
  assert.equal(
    computeMcColumns([
      { id: 'a', text: 'office worker' },
      { id: 'b', text: 'factory worker' },
      { id: 'c', text: 'farmer' },
      { id: 'd', text: 'farm' },
    ]),
    2,
  );
  assert.equal(
    computeMcColumns([
      { id: 'a', text: 'apple' },
      { id: 'b', text: 'banana' },
      { id: 'c', text: 'orange' },
      { id: 'd', text: 'grape' },
    ]),
    4,
  );

  // 3. HK2 Mock Exam 203 groups Q1-Q5 listening questions into a single QR card and keeps sentence blanks normal
  const hk2Exam203 = englishQs.filter((q) => q.examIds?.includes('ta_thi_thu_hk2_203'));
  const ws203 = buildPrintableWorksheet(
    {
      subjectId: 'tieng_anh',
      subjectName: 'Tiếng Anh',
      title: 'Đề thi thử HK2 - Đề 203',
      questions: hk2Exam203,
    },
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
    'https://trithuc4.example.com',
  );
  const qrCards = ws203.allItems.filter((it) => it.audioQr?.showQrCard);
  assert.equal(qrCards.length, 1, 'HK2 exam listening questions Q1-Q5 must share 1 QR card');
  assert.equal(qrCards[0].audioQr?.sharedQuestionRange, 'Câu 1 – Câu 5');
  assert.equal(
    ws203.allItems.find((it) => it.question.id === 'ta_thi_thu_hk2_203_q04')?.normalizedInlineBlankExpr,
    undefined,
    'Sentence fill-in blank must not render square letter boxes',
  );

  // 4. Natural English TTS voice filter & dialogue prefix cleanup
  const mockVoices = [
    { name: 'Albert', lang: 'en-US' },
    { name: 'Bubbles', lang: 'en-US' },
    { name: 'Samantha', lang: 'en-US' },
    { name: 'Google US English', lang: 'en-US' },
  ] as unknown as SpeechSynthesisVoice[];
  assert.equal(pickNaturalEnglishVoice(mockVoices, 'en-US')?.name, 'Google US English');

  const turns = buildSpokenScriptTurns(
    'Question 1. Boy: Where do you live, Mai? Girl: I live at 45 Quang Trung Street.',
  );
  assert.equal(turns.length, 3);
  assert.equal(turns[1].text, 'Where do you live, Mai?');
  assert.equal(turns[1].speaker, 'male');
  assert.equal(turns[2].text, 'I live at 45 Quang Trung Street.');
  assert.equal(turns[2].speaker, 'female');
});

test('English question bank audit: zero textbook theory dumps and zero unintended Vietnamese in student-facing fields', async () => {
  const { shouldShowImageCaption } = await import('../src/utils/questionDisplay');
  const VN_DIACRITIC_RE =
    /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
  const THEORY_DUMP_RE = /(I\.\s*VOCABULARY|II\.\s*GRAMMAR|III\.\s*PHONICS|Nguồn:)/i;

  const VOCAB_VN_MEANING_IDS = new Set([
    'ta_cs2_u11_v1', 'ta_cs2_u11_v2',
    'ta_cs2_u12_v1', 'ta_cs2_u12_v2',
    'ta_cs2_u13_v1', 'ta_cs2_u13_v2',
    'ta_cs2_u19_voc_1', 'ta_cs2_u19_voc_2', 'ta_cs2_u19_voc_3',
    'ta_cs2_u20_voc_1',
  ]);
  const VN_TO_EN_TRANSLATION_IDS = new Set([
    'ta_hk1_p03_q01', 'ta_hk1_p03_q02', 'ta_hk1_p03_q03', 'ta_hk1_p03_q04', 'ta_hk1_p03_q05',
  ]);

  const hasUnallowedVn = (text?: string) =>
    Boolean(text && VN_DIACRITIC_RE.test(text.replace(/caf[ée]/gi, 'cafe')));

  const englishQs = ALL_QUESTIONS.filter((q) => q.subjectId === 'tieng_anh');
  assert.ok(englishQs.length >= 2300, `Expected >= 2300 English questions, got ${englishQs.length}`);

  const violations: string[] = [];
  for (const q of englishQs) {
    if (q.contextPassage && THEORY_DUMP_RE.test(q.contextPassage)) {
      violations.push(`THEORY_DUMP ${q.id}`);
    }
    const check = (field: string, val?: string) => {
      if (hasUnallowedVn(val)) {
        violations.push(`VN ${q.id}.${field}: ${String(val).slice(0, 80)}`);
      }
    };

    check('prompt', q.prompt);
    check('contextPassage', q.contextPassage);
    if (shouldShowImageCaption(q, false)) check('imageCaption', q.imageCaption);
    if ('instruction' in q) check('instruction', q.instruction);
    if ('placeholder' in q) check('placeholder', q.placeholder);
    if ('expression' in q && !VN_TO_EN_TRANSLATION_IDS.has(q.id)) check('expression', q.expression);
    if ('underlineSentence' in q) check('underlineSentence', q.underlineSentence);
    if ('leftColumnTitle' in q) check('leftColumnTitle', q.leftColumnTitle);
    if ('rightColumnTitle' in q) check('rightColumnTitle', q.rightColumnTitle);
    if ('trueLabel' in q) check('trueLabel', q.trueLabel);
    if ('falseLabel' in q) check('falseLabel', q.falseLabel);
    if ('options' in q) q.options.forEach((o, i) => check(`options[${i}].text`, o.text));
    if ('pairs' in q) {
      q.pairs.forEach((p, i) => {
        check(`pairs[${i}].leftText`, p.leftText);
        if (!VOCAB_VN_MEANING_IDS.has(q.id)) check(`pairs[${i}].rightText`, p.rightText);
      });
    }
    if ('steps' in q) {
      q.steps.forEach((s, i) => {
        if ('label' in s) check(`steps[${i}].label`, s.label);
        if ('placeholder' in s) check(`steps[${i}].placeholder`, s.placeholder);
      });
    }
    if ('zones' in q) {
      q.zones.forEach((z, i) => {
        check(`zones[${i}].label`, z.label);
        check(`zones[${i}].description`, z.description);
      });
    }
    if ('items' in q) q.items.forEach((it, i) => check(`items[${i}].label`, it.label));
    if ('statements' in q) q.statements.forEach((st, i) => check(`statements[${i}].text`, st.text));
    if ('words' in q) q.words.forEach((w, i) => check(`words[${i}]`, w));
  }

  assert.deepEqual(violations, [], `Found English bank violations:\n${violations.slice(0, 20).join('\n')}`);
});

test('Display & A4 layout audit: inline <u>/**bold** parsing, Word Box chips, MC columns, and balanced image placement', async () => {
  const { parseWordBoxExpression, stripInlineFormatting, hasInlineRichFormatting } = await import(
    '../src/utils/questionDisplay'
  );
  const { parseInlineMarkupSpans } = await import('../src/utils/worksheetPdfExporter');
  const { buildPrintableWorksheet, computeMcColumns, DEFAULT_WORKSHEET_PRINT_OPTIONS } =
    await import('../src/utils/worksheetPrintBuilder');

  // 1. Inline markup parser produces clean spans with zero raw <u>/<b>/** tags
  const spans1 = parseInlineMarkupSpans('thr<u>ee</u>');
  assert.deepEqual(spans1, [
    { text: 'thr' },
    { text: 'ee', underline: true, bold: true },
  ]);
  const spans2 = parseInlineMarkupSpans('D (m<u>i</u>lk) — **đúng**');
  assert.equal(spans2.map((s) => s.text).join(''), 'D (milk) — đúng');
  assert.ok(spans2.some((s) => s.text === 'i' && s.underline));
  assert.ok(spans2.some((s) => s.text === 'đúng' && s.bold));
  assert.equal(stripInlineFormatting('bel<u>ie</u>ve **hay**'), 'believe hay');
  assert.equal(hasInlineRichFormatting('m<u>i</u>lk'), true);
  assert.equal(hasInlineRichFormatting('plain word'), false);

  // 2. MC column measurement ignores raw <u> tags so short phonics words stay compact (4 cols)
  const phonicsCols = computeMcColumns([
    { id: 'a', text: 'thr<u>ee</u>' },
    { id: 'b', text: 'agr<u>ee</u>' },
    { id: 'c', text: 'scr<u>ee</u>n' },
    { id: 'd', text: 'm<u>i</u>lk' },
  ]);
  assert.equal(phonicsCols, 4);

  // 3. Word box parser extracts horizontal word chips and ignores Math multi-part expressions
  const wb = parseWordBoxExpression('Word box: in | busy | quiet | at | big');
  assert.deepEqual(wb, { label: 'Word box', words: ['in', 'busy', 'quiet', 'at', 'big'] });
  assert.equal(parseWordBoxExpression('a) 75 + 29 | b) 27 + 84'), null);

  // 4. Balanced 3-tier A4 image layout classification
  const qCompactBlank = ALL_QUESTIONS.find((q) => q.id === 'ta_gs_st_01');
  const qCompactClockMc = ALL_QUESTIONS.find((q) => q.id === 'ta_hk1_p04_q01');
  const qPassageIllustration = ALL_QUESTIONS.find((q) => q.id === 'ta_gs_u01_r1_01');
  const qWideRoute = ALL_QUESTIONS.find((q) => q.id === 'ta_cs2_u17_ex10');
  const qMap = ALL_QUESTIONS.find((q) => q.id === 'lsdl_pdf_de01_q2');
  assert.ok(qCompactBlank && qCompactClockMc && qPassageIllustration && qWideRoute && qMap);

  const enModel = buildPrintableWorksheet(
    {
      subjectId: 'tieng_anh',
      subjectName: 'Tiếng Anh',
      title: 'Layout Audit',
      questions: [qCompactBlank, qCompactClockMc, qPassageIllustration, qWideRoute],
    },
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  );
  assert.equal(enModel.allItems[0].imageLayout, 'side_left');
  assert.equal(enModel.allItems[1].imageLayout, 'side_left');
  assert.equal(enModel.allItems[2].imageLayout, 'center');
  assert.equal(enModel.allItems[3].imageLayout, 'center');

  const geoModel = buildPrintableWorksheet(
    {
      subjectId: 'lich_su_dia_li',
      subjectName: 'Lịch sử & Địa lí',
      title: 'Map Layout Audit',
      questions: [qMap],
    },
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  );
  assert.equal(geoModel.allItems[0].imageLayout, 'center');
});

test('Công nghệ inline prompt blanks & universal print question-status filter (all subjects, zero Firestore)', async () => {
  const {
    buildPrintableWorksheet,
    buildQuestionStatusMap,
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  } = await import('../src/utils/worksheetPrintBuilder');

  // 1. All 24 Công nghệ "Điền từ thích hợp vào chỗ trống" essay questions render inline blanks with 0 separate essay lines
  const cnFillBlanks = ALL_QUESTIONS.filter(
    (q) =>
      q.subjectId === 'cong_nghe' &&
      q.type === 'essay' &&
      /điền\s+từ\s+thích\s+hợp\s+vào\s+chỗ\s+trống/i.test(q.prompt),
  );
  assert.equal(cnFillBlanks.length, 24, `Expected 24 Công nghệ fill-blank essays, got ${cnFillBlanks.length}`);

  const cnModel = buildPrintableWorksheet(
    {
      subjectId: 'cong_nghe',
      subjectName: 'Công nghệ',
      title: 'Ôn tập Công nghệ',
      questions: cnFillBlanks,
    },
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  );

  for (const item of cnModel.allItems) {
    assert.ok(item.inlinePromptBlankSpec, `${item.question.id} must produce inlinePromptBlankSpec`);
    assert.equal(item.writingLinesCount, 0, `${item.question.id} must NOT render separate essay writing box`);
    const blanks = item.inlinePromptBlankSpec.segments.filter((s) => s.type === 'blank');
    assert.ok(blanks.length >= 1, `${item.question.id} must have >= 1 inline blank segment`);
    for (const b of blanks) {
      if (b.type === 'blank') {
        assert.ok(b.widthMm >= 40, `${item.question.id} inline blank width (${b.widthMm}mm) must be generous for Grade-4 handwriting`);
      }
    }
    const headerText = item.inlinePromptBlankSpec.segments[0];
    assert.ok(
      headerText?.type === 'text' && headerText.text.includes('(...)'),
      `${item.question.id} must preserve '(...)' inside the instruction header instead of replacing it`,
    );
    assert.equal(
      item.quickAnswerSummary,
      item.question.type === 'essay' ? item.question.modelAnswer.trim() : '',
      `${item.question.id} answer key must display exact short answer`,
    );
  }

  // 2. Multi-part essay fill-blank (tv_t32_t2_b3a) must keep essaySubparts instead of collapsing into inlinePromptBlankSpec
  const multiPartFill = QUESTION_MAP['tv_t32_t2_b3a'];
  assert.ok(multiPartFill);
  const tvModel = buildPrintableWorksheet(
    {
      subjectId: 'tieng_viet',
      subjectName: 'Tiếng Việt',
      title: 'Multi-part check',
      questions: [multiPartFill],
    },
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  );
  assert.equal(tvModel.allItems[0].inlinePromptBlankSpec, undefined);
  assert.ok((tvModel.allItems[0].essaySubparts?.length ?? 0) >= 2);

  // 3. Universal question-status map & filtering across sessions + wrongBank
  const sampleQs = ALL_QUESTIONS.filter((q) => q.subjectId === 'toan').slice(0, 5);
  assert.equal(sampleQs.length, 5);
  const [q0, q1, q2, q3, q4] = sampleQs;

  const statusMap = buildQuestionStatusMap(
    [
      {
        sessionId: 's1',
        mode: 'lesson',
        subjectId: 'toan',
        targetId: 't1',
        targetTitle: 'Test',
        status: 'completed',
        questionIds: [q0.id, q1.id, q2.id],
        shuffleOptions: false,
        optionOrderMap: {},
        currentIndex: 2,
        answers: {},
        checkedMap: { [q0.id]: true, [q1.id]: true, [q2.id]: true },
        hintLevels: {},
        score: 2,
        maxScore: 3,
        accuracyPercent: 67,
        wrongQuestionIds: [q1.id],
        elapsedSeconds: 60,
        createdAtIso: '2026-01-01T10:00:00.000Z',
        updatedAtIso: '2026-01-01T10:05:00.000Z',
      },
      {
        sessionId: 's2',
        mode: 'lesson',
        subjectId: 'toan',
        targetId: 't1',
        targetTitle: 'In Progress',
        status: 'in_progress',
        questionIds: [q3.id, q4.id],
        shuffleOptions: false,
        optionOrderMap: {},
        currentIndex: 0,
        answers: {},
        checkedMap: { [q3.id]: true },
        hintLevels: {},
        score: 1,
        maxScore: 2,
        accuracyPercent: 50,
        wrongQuestionIds: [],
        elapsedSeconds: 20,
        createdAtIso: '2026-01-02T10:00:00.000Z',
        updatedAtIso: '2026-01-02T10:02:00.000Z',
      },
    ],
    {
      [q1.id]: {
        questionId: q1.id,
        subjectId: 'toan',
        topicId: q1.topicId,
        lessonId: q1.lessonId,
        wrongCount: 1,
        correctCount: 0,
        status: 'needs_review',
        firstWrongAtIso: '2026-01-01T10:05:00.000Z',
        lastWrongAtIso: '2026-01-01T10:05:00.000Z',
        lastSourceTitle: 'Test',
        lastEarnedPoints: 0,
        maxPoints: 1,
        lastStatus: 'wrong',
      },
    },
  );

  // Expected: q0=correct, q1=wrong, q2=correct, q3=correct (checked in_progress), q4=unanswered
  assert.equal(statusMap[q0.id], 'correct');
  assert.equal(statusMap[q1.id], 'wrong');
  assert.equal(statusMap[q2.id], 'correct');
  assert.equal(statusMap[q3.id], 'correct');
  assert.equal(statusMap[q4.id], undefined);

  const req = {
    subjectId: 'toan' as const,
    subjectName: 'Toán học',
    title: 'Filter Test',
    questions: sampleQs,
    questionStatusMap: statusMap,
  };

  const wrongOnly = buildPrintableWorksheet(req, {
    ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
    questionStatusFilter: 'wrong',
  });
  assert.deepEqual(wrongOnly.questionStatusCounts, {
    all: 5,
    unanswered: 1,
    wrong: 1,
    unmastered: 2,
    correct: 3,
  });
  assert.deepEqual(wrongOnly.allItems.map((i) => i.question.id), [q1.id]);

  const unmasteredOnly = buildPrintableWorksheet(req, {
    ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
    questionStatusFilter: 'unmastered',
  });
  assert.deepEqual(unmasteredOnly.allItems.map((i) => i.question.id), [q1.id, q4.id]);

  const unansweredOnly = buildPrintableWorksheet(req, {
    ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
    questionStatusFilter: 'unanswered',
  });
  assert.deepEqual(unansweredOnly.allItems.map((i) => i.question.id), [q4.id]);

  const correctOnly = buildPrintableWorksheet(req, {
    ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
    questionStatusFilter: 'correct',
  });
  assert.deepEqual(correctOnly.allItems.map((i) => i.question.id), [q0.id, q2.id, q3.id]);

  // Empty-match filter (0 wrong questions when statusMap is empty) returns 0 items cleanly
  const emptyWrong = buildPrintableWorksheet(
    { ...req, questionStatusMap: {} },
    { ...DEFAULT_WORKSHEET_PRINT_OPTIONS, questionStatusFilter: 'wrong' },
  );
  assert.equal(emptyWrong.totalQuestions, 0);
  assert.equal(emptyWrong.availableQuestionsCount, 0);
  assert.equal(emptyWrong.sourceQuestionsCount, 5);
  assert.equal(emptyWrong.sections.length, 0);
});

test('Lịch sử & Địa lí 4 KNTT Bài 15–17 (18 exams / 207 questions): 100% completeness, 10đ scoring, assets, canonical grading & A4 print layout', async () => {
  const {
    buildPrintableWorksheet,
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  } = await import('../src/utils/worksheetPrintBuilder');

  const expectedExams: Array<{
    examId: string;
    lessonId: string;
    expectedCount: number;
  }> = [
    { examId: 'lsdl_b15_m101', lessonId: 'lsdl_sgk_b15', expectedCount: 12 },
    { examId: 'lsdl_b15_m102', lessonId: 'lsdl_sgk_b15', expectedCount: 12 },
    { examId: 'lsdl_b15_m103', lessonId: 'lsdl_sgk_b15', expectedCount: 12 },
    { examId: 'lsdl_b15_de01', lessonId: 'lsdl_sgk_b15', expectedCount: 11 },
    { examId: 'lsdl_b15_de02', lessonId: 'lsdl_sgk_b15', expectedCount: 11 },
    { examId: 'lsdl_b15_de03', lessonId: 'lsdl_sgk_b15', expectedCount: 11 },
    { examId: 'lsdl_b16_m101', lessonId: 'lsdl_sgk_b16', expectedCount: 12 },
    { examId: 'lsdl_b16_m102', lessonId: 'lsdl_sgk_b16', expectedCount: 12 },
    { examId: 'lsdl_b16_m103', lessonId: 'lsdl_sgk_b16', expectedCount: 12 },
    { examId: 'lsdl_b16_de01', lessonId: 'lsdl_sgk_b16', expectedCount: 11 },
    { examId: 'lsdl_b16_de02', lessonId: 'lsdl_sgk_b16', expectedCount: 11 },
    { examId: 'lsdl_b16_de03', lessonId: 'lsdl_sgk_b16', expectedCount: 11 },
    { examId: 'lsdl_b17_m101', lessonId: 'lsdl_sgk_b17', expectedCount: 12 },
    { examId: 'lsdl_b17_m102', lessonId: 'lsdl_sgk_b17', expectedCount: 12 },
    { examId: 'lsdl_b17_m103', lessonId: 'lsdl_sgk_b17', expectedCount: 12 },
    { examId: 'lsdl_b17_de01', lessonId: 'lsdl_sgk_b17', expectedCount: 11 },
    { examId: 'lsdl_b17_de02', lessonId: 'lsdl_sgk_b17', expectedCount: 11 },
    { examId: 'lsdl_b17_de03', lessonId: 'lsdl_sgk_b17', expectedCount: 11 },
  ];

  const examIdSet = new Set(expectedExams.map((e) => e.examId));
  const seenQuestionIds = new Set<string>();
  const referencedImages = new Set<string>();
  let totalQuestions = 0;

  for (const spec of expectedExams) {
    const examMeta = EXAMS.find((e) => e.id === spec.examId);
    assert.ok(examMeta, `Missing ExamMeta for ${spec.examId}`);
    assert.equal(examMeta.subjectId, 'lich_su_dia_li');
    assert.equal(examMeta.semester, 'hk2');

    const qs = ALL_QUESTIONS.filter((q) => q.examIds.includes(spec.examId));
    assert.equal(
      qs.length,
      spec.expectedCount,
      `${spec.examId} expected ${spec.expectedCount} questions, got ${qs.length}`,
    );

    const pointSum = qs.reduce((acc, q) => acc + q.points, 0);
    assert.ok(
      Math.abs(pointSum - 10) < 0.001,
      `${spec.examId} must total 10.0 points, got ${pointSum}`,
    );

    for (const q of qs) {
      totalQuestions += 1;
      assert.ok(!seenQuestionIds.has(q.id), `Duplicate question ID ${q.id}`);
      seenQuestionIds.add(q.id);
      assert.equal(QUESTION_MAP[q.id]?.id, q.id, `${q.id} missing in QUESTION_MAP`);
      assert.equal(q.subjectId, 'lich_su_dia_li');
      assert.equal(q.topicId, 'lsdl_sgk_cd4');
      assert.equal(q.lessonId, spec.lessonId, `${q.id} has wrong lessonId`);
      assert.ok(q.prompt.trim().length > 10, `${q.id} has empty/short prompt`);
      assert.ok(q.rubricGuide.trim().length > 10, `${q.id} has empty rubricGuide`);
      assert.ok(q.hints.step1.trim().length > 5, `${q.id} missing hints.step1`);
      assert.ok(q.hints.step2.trim().length > 5, `${q.id} missing hints.step2`);
      assert.ok(q.hints.step3.trim().length > 5, `${q.id} missing hints.step3`);

      if (q.imageUrl) {
        referencedImages.add(q.imageUrl);
        const rel = q.imageUrl.replace(/^\/+/, '');
        const diskPath = rel.startsWith('src/')
          ? path.resolve(process.cwd(), rel)
          : path.resolve(process.cwd(), 'public', rel);
        assert.ok(
          fs.existsSync(diskPath),
          `${q.id} references missing asset ${q.imageUrl} (checked ${diskPath})`,
        );
      }

      // Canonical grading verification for all 207 questions
      let graded;
      if (q.type === 'multiple_choice') {
        graded = gradeQuestion(q, {
          kind: 'multiple_choice',
          selectedOptionId: q.correctOptionId,
        });
      } else if (q.type === 'multi_part_choice') {
        graded = gradeQuestion(q, {
          kind: 'multi_part_choice',
          selections: Object.fromEntries(q.statements.map((s) => [s.id, s.isTrue])),
        });
      } else if (q.type === 'matching_pairs') {
        graded = gradeQuestion(q, {
          kind: 'matching_pairs',
          matches: Object.fromEntries(q.pairs.map((p) => [p.id, p.id])),
        });
      } else if (q.type === 'drag_drop') {
        const placements: Record<string, string> = {};
        for (const z of q.zones) {
          for (const itemId of z.acceptedItemIds) {
            placements[itemId] = z.id;
          }
        }
        graded = gradeQuestion(q, {
          kind: 'drag_drop',
          placements,
        });
      } else if (q.type === 'essay') {
        graded = gradeQuestion(q, {
          kind: 'essay',
          text: q.modelAnswer,
        });
      } else {
        assert.fail(`Unexpected question type ${(q as { type: string }).type} on ${q.id}`);
      }

      assert.equal(
        graded.status,
        'correct',
        `${q.id} (${q.type}) failed canonical grading: earned ${graded.earnedPoints}/${q.points}`,
      );
      assert.ok(
        Math.abs(graded.earnedPoints - q.points) < 0.001,
        `${q.id} earned ${graded.earnedPoints} instead of full ${q.points}`,
      );
    }

    // Verify A4 worksheet print builder & synced answer keys
    const ws = buildPrintableWorksheet(
      {
        subjectId: 'lich_su_dia_li',
        subjectName: 'Lịch sử & Địa lí',
        title: examMeta.title,
        questions: qs,
      },
      {
        ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
        includeAnswerKey: true,
      },
    );
    assert.equal(ws.totalQuestions, spec.expectedCount, `${spec.examId} print item count mismatch`);
    for (const item of ws.allItems) {
      assert.ok(
        item.quickAnswerSummary.trim().length > 0,
        `${item.question.id} produced empty quickAnswerSummary on A4 print`,
      );
      if (
        item.question.imageUrl &&
        /(lsdl_b15|lsdl_b16|lsdl_b17|ban_do_viet_nam_2025)/i.test(item.question.imageUrl)
      ) {
        assert.equal(
          item.imageLayout,
          'center',
          `${item.question.id} wide visual (${item.question.imageUrl}) must center on A4`,
        );
      }
    }
  }

  assert.equal(totalQuestions, 207, `Expected 207 total questions for Bài 15–17, got ${totalQuestions}`);

  // Verify no stray questions exist with unknown examIds in this set
  const matchedInAll = ALL_QUESTIONS.filter((q) => q.examIds.some((id) => examIdSet.has(id)));
  assert.equal(matchedInAll.length, 207);

  // Verify the 18 newly updated exam sets stay strictly in "Bộ đề ôn tập" (getQuestionsByExam)
  // and never pollute Lesson (Bài 15, 16, 17) or Topic (Chủ đề 4) practice lists.
  for (const spec of expectedExams) {
    assert.equal(
      getQuestionsByExam(spec.examId).length,
      spec.expectedCount,
      `getQuestionsByExam(${spec.examId}) should return ${spec.expectedCount} questions`,
    );
  }
  const b15LessonQs = getQuestionsByLesson('lsdl_sgk_b15');
  const b16LessonQs = getQuestionsByLesson('lsdl_sgk_b16');
  const b17LessonQs = getQuestionsByLesson('lsdl_sgk_b17');
  const cd4TopicQs = getQuestionsByTopic('lsdl_sgk_cd4');
  const cd5TopicQs = getQuestionsByTopic('lsdl_sgk_cd5');
  assert.equal(b15LessonQs.length, 22, `Bài 15 lesson should keep 22 practice questions, got ${b15LessonQs.length}`);
  assert.equal(b16LessonQs.length, 21, `Bài 16 lesson should keep 21 practice questions, got ${b16LessonQs.length}`);
  assert.equal(b17LessonQs.length, 21, `Bài 17 lesson should keep 21 practice questions, got ${b17LessonQs.length}`);
  assert.equal(cd4TopicQs.length, 148, `Chủ đề 4 (Bắc Trung Bộ và Nam Trung Bộ) should keep 148 practice questions, got ${cd4TopicQs.length}`);
  assert.equal(cd5TopicQs.length, 106, `Chủ đề 5 (Nam Bộ) should keep 106 practice questions, got ${cd5TopicQs.length}`);
  for (const q of [...b15LessonQs, ...b16LessonQs, ...b17LessonQs, ...cd4TopicQs, ...cd5TopicQs]) {
    assert.ok(
      !q.examIds.some((id) => examIdSet.has(id)),
      `Exam-only question ${q.id} leaked into Lesson/Topic practice list`,
    );
  }

  // Verify Lịch sử & Địa lí 4 topics match the official SGK KNTT table of contents (Mở đầu + Chủ đề 1–5)
  const lsdlTopics = TOPICS.filter((t) => t.subjectId === 'lich_su_dia_li').sort(
    (a, b) => a.order - b.order,
  );
  assert.deepEqual(
    lsdlTopics.map((t) => ({ id: t.id, title: t.title, semester: t.semester })),
    [
      { id: 'lsdl_sgk_cd0', title: 'Mở đầu', semester: 'hk1' },
      { id: 'lsdl_sgk_cd1', title: 'Chủ đề 1: Địa phương em (Tỉnh, Thành phố)', semester: 'hk1' },
      { id: 'lsdl_sgk_cd2', title: 'Chủ đề 2: Trung du và miền núi phía Bắc', semester: 'hk1' },
      { id: 'lsdl_sgk_cd3', title: 'Chủ đề 3: Đồng bằng Bắc Bộ', semester: 'hk1' },
      { id: 'lsdl_sgk_cd4', title: 'Chủ đề 4: Bắc Trung Bộ và Nam Trung Bộ', semester: 'hk2' },
      { id: 'lsdl_sgk_cd5', title: 'Chủ đề 5: Nam Bộ', semester: 'hk2' },
    ],
  );

  // Verify HK2 per-lesson exams (lsdl_nh_b15..b27) are removed from EXAMS and all 18 Bài 15–17 exams use unified naming
  const removedHk2LessonExams = EXAMS.filter(
    (e) => e.subjectId === 'lich_su_dia_li' && /^lsdl_nh_b(\d+)$/.test(e.id) && Number(e.id.slice(9)) >= 15,
  );
  assert.equal(removedHk2LessonExams.length, 0, 'HK2 per-lesson exams (lsdl_nh_b15..b27) must be removed');
  for (const spec of expectedExams) {
    const ex = EXAMS.find((e) => e.id === spec.examId);
    assert.ok(ex && /^Bài kiểm tra Bài 1[567] — Đề số [1-6]\b/.test(ex.title), `${spec.examId} title must follow unified "Bài kiểm tra Bài ..." format (got "${ex?.title}")`);
  }

  // Verify all 9 custom SVG charts/tables and 4 watercolor illustrations are wired and on disk
  const expectedAssets = [
    '/assets/imported/ban_do_viet_nam_2025.jpg',
    '/src/assets/images/lsdl_b15_terrain_nature_1798794200796.jpg',
    '/src/assets/images/lsdl_b16_sea_economy_1798794201774.jpg',
    '/src/assets/images/lsdl_b16_highland_farms_1798794202664.jpg',
    '/src/assets/images/lsdl_b17_heritage_culture_1798794203420.jpg',
    '/assets/lich_su_dia_li/lsdl_b15_c6_climate_a.svg',
    '/assets/lich_su_dia_li/lsdl_b15_c6_climate_b.svg',
    '/assets/lich_su_dia_li/lsdl_b15_c6_climate_c.svg',
    '/assets/lich_su_dia_li/lsdl_b16_c6_table_101.svg',
    '/assets/lich_su_dia_li/lsdl_b16_c6_table_102.svg',
    '/assets/lich_su_dia_li/lsdl_b16_c6_table_103.svg',
    '/assets/lich_su_dia_li/lsdl_b17_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b17_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b17_c6_cards_103.svg',
  ];
  for (const assetUrl of expectedAssets) {
    assert.ok(
      referencedImages.has(assetUrl),
      `Expected asset ${assetUrl} to be referenced in Bài 15–17 question bank`,
    );
  }
});

test('56. KNTT Lịch sử & Địa lí 4 Bài 18–20 (18 exam sets, 207 questions): 100% integration, canonical grading, A4 print, assets & isolation', async () => {
  const {
    buildPrintableWorksheet,
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  } = await import('../src/utils/worksheetPrintBuilder');

  const expectedExams: { examId: string; lessonId: string; expectedCount: number }[] = [
    { examId: 'lsdl_b18_m101', lessonId: 'lsdl_sgk_b18', expectedCount: 12 },
    { examId: 'lsdl_b18_m102', lessonId: 'lsdl_sgk_b18', expectedCount: 12 },
    { examId: 'lsdl_b18_m103', lessonId: 'lsdl_sgk_b18', expectedCount: 12 },
    { examId: 'lsdl_b18_de01', lessonId: 'lsdl_sgk_b18', expectedCount: 11 },
    { examId: 'lsdl_b18_de02', lessonId: 'lsdl_sgk_b18', expectedCount: 11 },
    { examId: 'lsdl_b18_de03', lessonId: 'lsdl_sgk_b18', expectedCount: 11 },
    { examId: 'lsdl_b19_m101', lessonId: 'lsdl_sgk_b19', expectedCount: 12 },
    { examId: 'lsdl_b19_m102', lessonId: 'lsdl_sgk_b19', expectedCount: 12 },
    { examId: 'lsdl_b19_m103', lessonId: 'lsdl_sgk_b19', expectedCount: 12 },
    { examId: 'lsdl_b19_de01', lessonId: 'lsdl_sgk_b19', expectedCount: 11 },
    { examId: 'lsdl_b19_de02', lessonId: 'lsdl_sgk_b19', expectedCount: 11 },
    { examId: 'lsdl_b19_de03', lessonId: 'lsdl_sgk_b19', expectedCount: 11 },
    { examId: 'lsdl_b20_m101', lessonId: 'lsdl_sgk_b20', expectedCount: 12 },
    { examId: 'lsdl_b20_m102', lessonId: 'lsdl_sgk_b20', expectedCount: 12 },
    { examId: 'lsdl_b20_m103', lessonId: 'lsdl_sgk_b20', expectedCount: 12 },
    { examId: 'lsdl_b20_de01', lessonId: 'lsdl_sgk_b20', expectedCount: 11 },
    { examId: 'lsdl_b20_de02', lessonId: 'lsdl_sgk_b20', expectedCount: 11 },
    { examId: 'lsdl_b20_de03', lessonId: 'lsdl_sgk_b20', expectedCount: 11 },
  ];

  const examIdSet = new Set(expectedExams.map((e) => e.examId));
  const seenQuestionIds = new Set<string>();
  const referencedImages = new Set<string>();
  let totalQuestions = 0;

  for (const spec of expectedExams) {
    const examMeta = EXAMS.find((e) => e.id === spec.examId);
    assert.ok(examMeta, `Missing ExamMeta for ${spec.examId}`);
    assert.equal(examMeta.subjectId, 'lich_su_dia_li');
    assert.equal(examMeta.semester, 'hk2');
    assert.ok(
      /^Bài kiểm tra Bài (18|19|20) — Đề số [1-6]\b/.test(examMeta.title),
      `${spec.examId} title must follow unified format (got "${examMeta.title}")`,
    );
    assert.ok(
      /^Bài (18|19|20) • Đề [1-6]$/.test(examMeta.code),
      `${spec.examId} code must follow unified format (got "${examMeta.code}")`,
    );

    const qs = getQuestionsByExam(spec.examId);
    assert.equal(
      qs.length,
      spec.expectedCount,
      `${spec.examId} expected ${spec.expectedCount} questions, got ${qs.length}`,
    );

    const pointSum = qs.reduce((acc, q) => acc + q.points, 0);
    assert.ok(
      Math.abs(pointSum - 10) < 0.001,
      `${spec.examId} must total 10.0 points, got ${pointSum}`,
    );

    for (const q of qs) {
      totalQuestions += 1;
      assert.ok(!seenQuestionIds.has(q.id), `Duplicate question ID ${q.id}`);
      seenQuestionIds.add(q.id);
      assert.equal(QUESTION_MAP[q.id]?.id, q.id, `${q.id} missing in QUESTION_MAP`);
      assert.equal(q.subjectId, 'lich_su_dia_li');
      assert.equal(q.topicId, 'lsdl_sgk_cd4');
      assert.equal(q.lessonId, spec.lessonId, `${q.id} has wrong lessonId`);
      assert.ok(q.prompt.trim().length > 10, `${q.id} has empty/short prompt`);
      assert.ok(q.rubricGuide.trim().length > 10, `${q.id} has empty rubricGuide`);
      assert.ok(q.hints.step1.trim().length > 5, `${q.id} missing hints.step1`);
      assert.ok(q.hints.step2.trim().length > 5, `${q.id} missing hints.step2`);
      assert.ok(q.hints.step3.trim().length > 5, `${q.id} missing hints.step3`);

      if (q.imageUrl) {
        referencedImages.add(q.imageUrl);
        const rel = q.imageUrl.replace(/^\/+/, '');
        const diskPath = rel.startsWith('src/')
          ? path.resolve(process.cwd(), rel)
          : path.resolve(process.cwd(), 'public', rel);
        assert.ok(
          fs.existsSync(diskPath),
          `${q.id} references missing asset ${q.imageUrl} (checked ${diskPath})`,
        );
      }

      // Canonical grading verification for all 207 questions across all interactive types
      let graded;
      if (q.type === 'multiple_choice') {
        graded = gradeQuestion(q, {
          kind: 'multiple_choice',
          selectedOptionId: q.correctOptionId,
        });
      } else if (q.type === 'multi_part_choice') {
        graded = gradeQuestion(q, {
          kind: 'multi_part_choice',
          selections: Object.fromEntries(q.statements.map((s) => [s.id, s.isTrue])),
        });
      } else if (q.type === 'matching_pairs') {
        graded = gradeQuestion(q, {
          kind: 'matching_pairs',
          matches: Object.fromEntries(q.pairs.map((p) => [p.id, p.id])),
        });
      } else if (q.type === 'drag_drop') {
        const placements: Record<string, string> = {};
        for (const z of q.zones) {
          for (const itemId of z.acceptedItemIds) {
            placements[itemId] = z.id;
          }
        }
        graded = gradeQuestion(q, {
          kind: 'drag_drop',
          placements,
        });
      } else if (q.type === 'sentence_order') {
        // Reconstruct canonical index sequence from correctSentence
        const selectedIndices: number[] = [];
        let remaining = q.correctSentence.trim();
        const used = new Set<number>();
        while (selectedIndices.length < q.words.length) {
          const nextIdx = q.words.findIndex(
            (w, idx) => !used.has(idx) && remaining.startsWith(w),
          );
          assert.ok(
            nextIdx >= 0,
            `${q.id} sentence_order could not align remaining "${remaining}" with words`,
          );
          used.add(nextIdx);
          selectedIndices.push(nextIdx);
          remaining = remaining.slice(q.words[nextIdx].length).trimStart();
        }
        graded = gradeQuestion(q, {
          kind: 'sentence_order',
          selectedIndices,
        });
      } else if (q.type === 'convenient_calc') {
        graded = gradeQuestion(q, {
          kind: 'convenient_calc',
          stepValues: Object.fromEntries(
            q.steps.map((st) => [st.id, st.displayAnswer]),
          ),
        });
      } else if (q.type === 'essay') {
        graded = gradeQuestion(q, {
          kind: 'essay',
          text: q.modelAnswer,
        });
      } else {
        assert.fail(`Unexpected question type ${(q as { type: string }).type} on ${q.id}`);
      }

      assert.equal(
        graded.status,
        'correct',
        `${q.id} (${q.type}) failed canonical grading: earned ${graded.earnedPoints}/${q.points}`,
      );
      assert.ok(
        Math.abs(graded.earnedPoints - q.points) < 0.001,
        `${q.id} earned ${graded.earnedPoints} instead of full ${q.points}`,
      );
    }

    // Verify A4 worksheet print builder & synced answer keys
    const ws = buildPrintableWorksheet(
      {
        subjectId: 'lich_su_dia_li',
        subjectName: 'Lịch sử & Địa lí',
        title: examMeta.title,
        questions: qs,
      },
      {
        ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
        includeAnswerKey: true,
      },
    );
    assert.equal(ws.totalQuestions, spec.expectedCount, `${spec.examId} print item count mismatch`);
    for (const item of ws.allItems) {
      assert.ok(
        item.quickAnswerSummary.trim().length > 0,
        `${item.question.id} produced empty quickAnswerSummary on A4 print`,
      );
      if (
        item.question.imageUrl &&
        /(lsdl_b18|lsdl_b19|lsdl_b20)/i.test(item.question.imageUrl)
      ) {
        assert.equal(
          item.imageLayout,
          'center',
          `${item.question.id} wide visual (${item.question.imageUrl}) must center on A4`,
        );
      }
    }
  }

  assert.equal(totalQuestions, 207, `Expected 207 total questions for Bài 18–20, got ${totalQuestions}`);
  const matchedInAll = ALL_QUESTIONS.filter((q) => q.examIds.some((id) => examIdSet.has(id)));
  assert.equal(matchedInAll.length, 207);

  // Verify 100% isolation: Bài 18–20 exam-only questions never pollute Bài học or Chủ đề practice lists
  const b18LessonQs = getQuestionsByLesson('lsdl_sgk_b18');
  const b19LessonQs = getQuestionsByLesson('lsdl_sgk_b19');
  const b20LessonQs = getQuestionsByLesson('lsdl_sgk_b20');
  const cd4TopicQs = getQuestionsByTopic('lsdl_sgk_cd4');
  for (const q of [...b18LessonQs, ...b19LessonQs, ...b20LessonQs, ...cd4TopicQs]) {
    assert.ok(
      !q.examIds.some((id) => examIdSet.has(id)),
      `Exam-only question ${q.id} leaked into Lesson/Topic practice list`,
    );
  }

  // Verify all 14 new visual assets (3 watercolor illustrations + 2 sketch maps + 9 card tables) are wired and on disk
  const expectedAssets = [
    '/src/assets/images/lsdl_b18_patriotic_tradition_1798817213140.jpg',
    '/src/assets/images/lsdl_b19_co_do_hue_1798817214043.jpg',
    '/src/assets/images/lsdl_b20_pho_co_hoi_an_1798817214329.jpg',
    '/assets/lich_su_dia_li/lsdl_b18_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b18_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b18_c6_cards_103.svg',
    '/assets/lich_su_dia_li/lsdl_b19_luoc_do_hue.svg',
    '/assets/lich_su_dia_li/lsdl_b19_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b19_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b19_c6_cards_103.svg',
    '/assets/lich_su_dia_li/lsdl_b20_luoc_do_hoi_an.svg',
    '/assets/lich_su_dia_li/lsdl_b20_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b20_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b20_c6_cards_103.svg',
  ];
  for (const assetUrl of expectedAssets) {
    assert.ok(
      referencedImages.has(assetUrl),
      `Expected asset ${assetUrl} to be referenced in Bài 18–20 question bank`,
    );
  }
});

test('Lịch sử & Địa lí 4 KNTT Bài 21, 22, 23 (18 Bộ đề = 207 câu): 100% completeness, unified naming, topic/lesson isolation, visual assets, canonical grading & A4 print', async () => {
  const {
    buildPrintableWorksheet,
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  } = await import('../src/utils/worksheetPrintBuilder');
  const { isLichSuKnttB15B17ExamId } = await import(
    '../src/data/questionBank/lichSuDiaLiKnttB15B17Helpers'
  );

  const expectedExams: {
    examId: string;
    lessonId: string;
    topicId: string;
    expectedCount: number;
  }[] = [
    // Bài 21 (Chủ đề 4)
    { examId: 'lsdl_b21_m101', lessonId: 'lsdl_sgk_b21', topicId: 'lsdl_sgk_cd4', expectedCount: 12 },
    { examId: 'lsdl_b21_m102', lessonId: 'lsdl_sgk_b21', topicId: 'lsdl_sgk_cd4', expectedCount: 12 },
    { examId: 'lsdl_b21_m103', lessonId: 'lsdl_sgk_b21', topicId: 'lsdl_sgk_cd4', expectedCount: 12 },
    { examId: 'lsdl_b21_de01', lessonId: 'lsdl_sgk_b21', topicId: 'lsdl_sgk_cd4', expectedCount: 11 },
    { examId: 'lsdl_b21_de02', lessonId: 'lsdl_sgk_b21', topicId: 'lsdl_sgk_cd4', expectedCount: 11 },
    { examId: 'lsdl_b21_de03', lessonId: 'lsdl_sgk_b21', topicId: 'lsdl_sgk_cd4', expectedCount: 11 },
    // Bài 22 (Chủ đề 5)
    { examId: 'lsdl_b22_m101', lessonId: 'lsdl_sgk_b22', topicId: 'lsdl_sgk_cd5', expectedCount: 12 },
    { examId: 'lsdl_b22_m102', lessonId: 'lsdl_sgk_b22', topicId: 'lsdl_sgk_cd5', expectedCount: 12 },
    { examId: 'lsdl_b22_m103', lessonId: 'lsdl_sgk_b22', topicId: 'lsdl_sgk_cd5', expectedCount: 12 },
    { examId: 'lsdl_b22_de01', lessonId: 'lsdl_sgk_b22', topicId: 'lsdl_sgk_cd5', expectedCount: 11 },
    { examId: 'lsdl_b22_de02', lessonId: 'lsdl_sgk_b22', topicId: 'lsdl_sgk_cd5', expectedCount: 11 },
    { examId: 'lsdl_b22_de03', lessonId: 'lsdl_sgk_b22', topicId: 'lsdl_sgk_cd5', expectedCount: 11 },
    // Bài 23 (Chủ đề 5)
    { examId: 'lsdl_b23_m101', lessonId: 'lsdl_sgk_b23', topicId: 'lsdl_sgk_cd5', expectedCount: 12 },
    { examId: 'lsdl_b23_m102', lessonId: 'lsdl_sgk_b23', topicId: 'lsdl_sgk_cd5', expectedCount: 12 },
    { examId: 'lsdl_b23_m103', lessonId: 'lsdl_sgk_b23', topicId: 'lsdl_sgk_cd5', expectedCount: 12 },
    { examId: 'lsdl_b23_de01', lessonId: 'lsdl_sgk_b23', topicId: 'lsdl_sgk_cd5', expectedCount: 11 },
    { examId: 'lsdl_b23_de02', lessonId: 'lsdl_sgk_b23', topicId: 'lsdl_sgk_cd5', expectedCount: 11 },
    { examId: 'lsdl_b23_de03', lessonId: 'lsdl_sgk_b23', topicId: 'lsdl_sgk_cd5', expectedCount: 11 },
  ];

  const examIdSet = new Set(expectedExams.map((e) => e.examId));
  const seenQuestionIds = new Set<string>();
  const referencedImages = new Set<string>();
  let totalQuestions = 0;

  for (const spec of expectedExams) {
    assert.equal(
      isLichSuKnttB15B17ExamId(spec.examId),
      true,
      `${spec.examId} must be registered in LICH_SU_KNTT_B15_B17_EXAM_ID_SET`,
    );
    const examMeta = EXAMS.find((e) => e.id === spec.examId);
    assert.ok(examMeta, `Missing ExamMeta for ${spec.examId}`);
    assert.equal(examMeta.subjectId, 'lich_su_dia_li');
    assert.equal(examMeta.semester, 'hk2');
    assert.equal(examMeta.examCategory, 'review');
    assert.ok(
      /^Bài kiểm tra Bài (21|22|23) — Đề số [1-6]\b/.test(examMeta.title),
      `${spec.examId} title must follow unified format (got "${examMeta.title}")`,
    );
    assert.ok(
      /^Bài (21|22|23) • Đề [1-6]$/.test(examMeta.code),
      `${spec.examId} code must follow unified format (got "${examMeta.code}")`,
    );

    const qs = getQuestionsByExam(spec.examId);
    assert.equal(
      qs.length,
      spec.expectedCount,
      `${spec.examId} expected ${spec.expectedCount} questions, got ${qs.length}`,
    );

    const pointSum = qs.reduce((acc, q) => acc + q.points, 0);
    assert.ok(
      Math.abs(pointSum - 10) < 0.001,
      `${spec.examId} must total 10.0 points, got ${pointSum}`,
    );

    for (const q of qs) {
      totalQuestions += 1;
      assert.ok(!seenQuestionIds.has(q.id), `Duplicate question ID ${q.id}`);
      seenQuestionIds.add(q.id);
      assert.equal(QUESTION_MAP[q.id]?.id, q.id, `${q.id} missing in QUESTION_MAP`);
      assert.equal(q.subjectId, 'lich_su_dia_li');
      assert.equal(q.topicId, spec.topicId, `${q.id} has wrong topicId`);
      assert.equal(q.lessonId, spec.lessonId, `${q.id} has wrong lessonId`);
      assert.ok(q.prompt.trim().length > 10, `${q.id} has empty/short prompt`);
      assert.ok(q.rubricGuide.trim().length > 10, `${q.id} has empty rubricGuide`);
      assert.ok(q.hints.step1.trim().length > 5, `${q.id} missing hints.step1`);
      assert.ok(q.hints.step2.trim().length > 5, `${q.id} missing hints.step2`);
      assert.ok(q.hints.step3.trim().length > 5, `${q.id} missing hints.step3`);

      if (q.imageUrl) {
        referencedImages.add(q.imageUrl);
        const rel = q.imageUrl.replace(/^\/+/, '');
        const diskPath = rel.startsWith('src/')
          ? path.resolve(process.cwd(), rel)
          : path.resolve(process.cwd(), 'public', rel);
        assert.ok(
          fs.existsSync(diskPath),
          `${q.id} references missing asset ${q.imageUrl} (checked ${diskPath})`,
        );
      }

      // Canonical grading verification for all 207 questions across all interactive types
      let graded;
      if (q.type === 'multiple_choice') {
        graded = gradeQuestion(q, {
          kind: 'multiple_choice',
          selectedOptionId: q.correctOptionId,
        });
      } else if (q.type === 'multi_part_choice') {
        graded = gradeQuestion(q, {
          kind: 'multi_part_choice',
          selections: Object.fromEntries(q.statements.map((s) => [s.id, s.isTrue])),
        });
      } else if (q.type === 'matching_pairs') {
        graded = gradeQuestion(q, {
          kind: 'matching_pairs',
          matches: Object.fromEntries(q.pairs.map((p) => [p.id, p.id])),
        });
      } else if (q.type === 'drag_drop') {
        const placements: Record<string, string> = {};
        for (const z of q.zones) {
          for (const itemId of z.acceptedItemIds) {
            placements[itemId] = z.id;
          }
        }
        graded = gradeQuestion(q, {
          kind: 'drag_drop',
          placements,
        });
      } else if (q.type === 'sentence_order') {
        const selectedIndices: number[] = [];
        let remaining = q.correctSentence.trim();
        const used = new Set<number>();
        while (selectedIndices.length < q.words.length) {
          const nextIdx = q.words.findIndex(
            (w, idx) => !used.has(idx) && remaining.startsWith(w),
          );
          assert.ok(
            nextIdx >= 0,
            `${q.id} sentence_order could not align remaining "${remaining}" with words`,
          );
          used.add(nextIdx);
          selectedIndices.push(nextIdx);
          remaining = remaining.slice(q.words[nextIdx].length).trimStart();
        }
        graded = gradeQuestion(q, {
          kind: 'sentence_order',
          selectedIndices,
        });
      } else if (q.type === 'convenient_calc') {
        graded = gradeQuestion(q, {
          kind: 'convenient_calc',
          stepValues: Object.fromEntries(
            q.steps.map((st) => [st.id, st.displayAnswer]),
          ),
        });
      } else if (q.type === 'essay') {
        graded = gradeQuestion(q, {
          kind: 'essay',
          text: q.modelAnswer,
        });
      } else {
        assert.fail(`Unexpected question type ${(q as { type: string }).type} on ${q.id}`);
      }

      assert.equal(
        graded.status,
        'correct',
        `${q.id} (${q.type}) failed canonical grading: earned ${graded.earnedPoints}/${q.points}`,
      );
      assert.ok(
        Math.abs(graded.earnedPoints - q.points) < 0.001,
        `${q.id} earned ${graded.earnedPoints} instead of full ${q.points}`,
      );
    }

    // Verify A4 worksheet print builder & synced answer keys
    const ws = buildPrintableWorksheet(
      {
        subjectId: 'lich_su_dia_li',
        subjectName: 'Lịch sử & Địa lí',
        title: examMeta.title,
        questions: qs,
      },
      {
        ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
        includeAnswerKey: true,
      },
    );
    assert.equal(ws.totalQuestions, spec.expectedCount, `${spec.examId} print item count mismatch`);
    for (const item of ws.allItems) {
      assert.ok(
        item.quickAnswerSummary.trim().length > 0,
        `${item.question.id} produced empty quickAnswerSummary on A4 print`,
      );
      if (
        item.question.imageUrl &&
        /(lsdl_b21|lsdl_b22|lsdl_b23)/i.test(item.question.imageUrl)
      ) {
        assert.equal(
          item.imageLayout,
          'center',
          `${item.question.id} wide visual (${item.question.imageUrl}) must center on A4`,
        );
      }
    }
  }

  assert.equal(totalQuestions, 207, `Expected 207 total questions for Bài 21–23, got ${totalQuestions}`);
  const matchedInAll = ALL_QUESTIONS.filter((q) => q.examIds.some((id) => examIdSet.has(id)));
  assert.equal(matchedInAll.length, 207);

  // Verify 100% isolation: Bài 21–23 exam-only questions never pollute Bài học or Chủ đề practice lists
  const b21LessonQs = getQuestionsByLesson('lsdl_sgk_b21');
  const b22LessonQs = getQuestionsByLesson('lsdl_sgk_b22');
  const b23LessonQs = getQuestionsByLesson('lsdl_sgk_b23');
  const cd4TopicQs = getQuestionsByTopic('lsdl_sgk_cd4');
  const cd5TopicQs = getQuestionsByTopic('lsdl_sgk_cd5');
  for (const q of [...b21LessonQs, ...b22LessonQs, ...b23LessonQs, ...cd4TopicQs, ...cd5TopicQs]) {
    assert.ok(
      !q.examIds.some((id) => examIdSet.has(id)),
      `Exam-only question ${q.id} leaked into Lesson/Topic practice list`,
    );
  }

  // Verify all 18 new visual assets (3 watercolor illustrations + 6 schematic maps + 9 card tables) are wired and on disk
  const expectedAssets = [
    '/src/assets/images/lsdl_b21_cong_chieng_tay_nguyen_1798851149894.jpg',
    '/src/assets/images/lsdl_b22_thien_nhien_nam_bo_1798851150172.jpg',
    '/src/assets/images/lsdl_b23_san_xuat_nam_bo_1798851151302.jpg',
    '/assets/lich_su_dia_li/lsdl_b21_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b21_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b21_c6_cards_103.svg',
    '/assets/lich_su_dia_li/lsdl_b22_so_do_101.svg',
    '/assets/lich_su_dia_li/lsdl_b22_so_do_102.svg',
    '/assets/lich_su_dia_li/lsdl_b22_so_do_103.svg',
    '/assets/lich_su_dia_li/lsdl_b22_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b22_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b22_c6_cards_103.svg',
    '/assets/lich_su_dia_li/lsdl_b23_so_do_101.svg',
    '/assets/lich_su_dia_li/lsdl_b23_so_do_102.svg',
    '/assets/lich_su_dia_li/lsdl_b23_so_do_103.svg',
    '/assets/lich_su_dia_li/lsdl_b23_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b23_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b23_c6_cards_103.svg',
  ];
  for (const assetUrl of expectedAssets) {
    assert.ok(
      referencedImages.has(assetUrl),
      `Expected asset ${assetUrl} to be referenced in Bài 21–23 question bank`,
    );
  }
});

test('58. Exam catalog organizer groups Lịch sử & Địa lí HK2 by lesson, de-duplicates titles, and preserves 100% of exams across all 7 subjects', () => {
  // 1. Lịch sử & Địa lí HK2: 72 exams must split into 12 lesson groups (Bài 15 → Bài 26), 6 exams each
  const lsdlHk2Exams = EXAMS.filter((e) => e.subjectId === 'lich_su_dia_li' && e.semester === 'hk2');
  assert.equal(lsdlHk2Exams.length, 72, 'Expected 72 HK2 Lịch sử & Địa lí exams');

  const lsdlHk2Groups = organizeExamsForCatalog({
    subjectId: 'lich_su_dia_li',
    exams: lsdlHk2Exams,
    selectedSemester: 'hk2',
    selectedViolympicLevel: 'all',
    isVietnameseTntvExamScope: false,
    hasSearchQuery: false,
  });

  assert.equal(lsdlHk2Groups.length, 12, `Expected 12 lesson groups (Bài 15–26), got ${lsdlHk2Groups.length}`);
  const expectedLessons = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26];

  lsdlHk2Groups.forEach((group, idx) => {
    const lessonNum = expectedLessons[idx];
    assert.equal(group.id, `lsdl_lesson_${lessonNum}`);
    assert.equal(group.jumpLabel, `Bài ${lessonNum}`);
    assert.equal(group.title, LSDL_HK2_LESSON_CATALOG[lessonNum].title);
    assert.equal(group.gridCols, 3);
    assert.equal(group.exams.length, 6, `Bài ${lessonNum} must have 6 exams`);

    // Theme kickers appear cleanly at the start of Chủ đề 4 (Bài 15) and Chủ đề 5 (Bài 22)
    if (lessonNum === 15) {
      assert.equal(group.themeKicker, 'Chủ đề 4 · Bắc Trung Bộ và Nam Trung Bộ');
    } else if (lessonNum === 22) {
      assert.equal(group.themeKicker, 'Chủ đề 5 · Nam Bộ');
    } else {
      assert.equal(group.themeKicker, undefined, `Non-start lesson Bài ${lessonNum} should not repeat themeKicker`);
    }

    // Verify concise de-duplicated card titles inside each lesson group
    const shortTitles = group.exams.map((ex) => {
      assert.equal(parseLsdlKnttLessonNumber(ex.id), lessonNum);
      const info = getExamCardDisplayInfo(ex, group.id);
      assert.ok(
        !info.shortTitle.includes('Bài kiểm tra'),
        `De-duplicated card title must omit repeated prefix: ${info.shortTitle}`,
      );
      assert.equal(
        info.subtitle,
        undefined,
        `Card ${ex.id} must not display a noisy sheet/topic subtitle (got "${info.subtitle}")`,
      );
      return info.shortTitle;
    });
    assert.deepEqual(shortTitles, [
      'Đề số 1',
      'Đề số 2',
      'Đề số 3',
      'Đề số 4',
      'Đề số 5',
      'Đề số 6',
    ]);
  });

  // 2. Across all 7 subjects & semester views ('all', 'hk1', 'hk2'), zero exams are dropped or duplicated,
  // and no exam card renders a redundant sheet/topic subtitle line.
  const semesters: Array<'all' | 'hk1' | 'hk2'> = ['all', 'hk1', 'hk2'];
  for (const subj of SUBJECTS) {
    for (const sem of semesters) {
      const scoped = EXAMS.filter(
        (e) => e.subjectId === subj.id && (sem === 'all' || e.semester === sem),
      );
      const groups = organizeExamsForCatalog({
        subjectId: subj.id,
        exams: scoped,
        selectedSemester: sem,
        selectedViolympicLevel: 'all',
        isVietnameseTntvExamScope: false,
        hasSearchQuery: false,
      });

      const flattenedIds = groups.flatMap((g) => g.exams.map((e) => e.id));
      assert.equal(
        flattenedIds.length,
        scoped.length,
        `${subj.id} (${sem}): flattened group count (${flattenedIds.length}) must equal input (${scoped.length})`,
      );
      assert.equal(
        new Set(flattenedIds).size,
        scoped.length,
        `${subj.id} (${sem}): duplicate exam IDs detected across catalog groups`,
      );
      for (const g of groups) {
        assert.ok(g.id.length > 0 && g.title.length > 0 && g.jumpLabel.length > 0);
        assert.ok(g.gridCols === 2 || g.gridCols === 3);
        const seenTitlesInGroup = new Set<string>();
        for (const ex of g.exams) {
          const cardInfo = getExamCardDisplayInfo(ex, g.id);
          assert.ok(
            cardInfo.shortTitle.trim().length > 0,
            `Exam ${ex.id} in ${g.id} must have a non-empty shortTitle`,
          );
          assert.equal(
            cardInfo.subtitle,
            undefined,
            `Exam ${ex.id} in ${g.id} must not display a card subtitle (got "${cardInfo.subtitle}")`,
          );
          assert.ok(
            !seenTitlesInGroup.has(cardInfo.shortTitle),
            `Duplicate card shortTitle "${cardInfo.shortTitle}" inside group ${g.id} (${subj.id})`,
          );
          seenTitlesInGroup.add(cardInfo.shortTitle);
        }
      }
    }
  }

  // 3. Spot-check prefix stripping on Khoa học, Công nghệ, and Tiếng Việt TNTV
  const khLessonExam = EXAMS.find((e) => e.id.startsWith('kh_nh_b'));
  if (khLessonExam) {
    const khInfo = getExamCardDisplayInfo(khLessonExam, 'kh_hk2_lesson');
    assert.ok(!khInfo.shortTitle.startsWith('Đề kiểm tra '), `Khoa học prefix not stripped: ${khInfo.shortTitle}`);
  }
  const cnLessonExam = EXAMS.find((e) => e.id.startsWith('cn_nh_de') && e.title.includes('Bài '));
  if (cnLessonExam) {
    const cnInfo = getExamCardDisplayInfo(cnLessonExam, 'cn_lesson');
    assert.ok(cnInfo.shortTitle.startsWith('Bài '), `Công nghệ lesson card should lead with Bài name: ${cnInfo.shortTitle}`);
    assert.ok(Boolean(cnInfo.codeLabel), 'Công nghệ lesson card should carry compact codeLabel');
  }
  const tntvExam = EXAMS.find((e) => e.id.startsWith('tv_tntv_xa_de'));
  if (tntvExam) {
    const tntvInfo = getExamCardDisplayInfo(tntvExam, 'tv_tntv');
    assert.ok(tntvInfo.shortTitle.startsWith('Đề '), `TNTV card shortTitle should be concise: ${tntvInfo.shortTitle}`);
    assert.ok(
      tntvInfo.difficultyLabel === 'Cơ bản' || tntvInfo.difficultyLabel === 'Nâng cao',
      'TNTV card should expose plain-text difficulty label',
    );
  }
});

test('59. Lịch sử & Địa lí 4 KNTT Bài 24, 25, 26 (18 bộ đề · 207 câu): 100% completeness, unified naming, canonical grading, 14 visuals, A4 print & exam-only isolation', async () => {
  const {
    buildPrintableWorksheet,
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  } = await import('../src/utils/worksheetPrintBuilder');
  const { isLichSuKnttB15B17ExamId } = await import(
    '../src/data/questionBank/lichSuDiaLiKnttB15B17Helpers'
  );

  const expectedExams: Array<{
    examId: string;
    expectedCount: number;
    lessonId: string;
    topicId: string;
    expectedPrefix: string;
  }> = [
    // Bài 24 (6 bộ đề: 3 × 12 câu + 3 × 11 câu = 69 câu)
    { examId: 'lsdl_b24_m101', expectedCount: 12, lessonId: 'lsdl_sgk_b24', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 24 — Đề số 1' },
    { examId: 'lsdl_b24_m102', expectedCount: 12, lessonId: 'lsdl_sgk_b24', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 24 — Đề số 2' },
    { examId: 'lsdl_b24_m103', expectedCount: 12, lessonId: 'lsdl_sgk_b24', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 24 — Đề số 3' },
    { examId: 'lsdl_b24_de01', expectedCount: 11, lessonId: 'lsdl_sgk_b24', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 24 — Đề số 4' },
    { examId: 'lsdl_b24_de02', expectedCount: 11, lessonId: 'lsdl_sgk_b24', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 24 — Đề số 5' },
    { examId: 'lsdl_b24_de03', expectedCount: 11, lessonId: 'lsdl_sgk_b24', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 24 — Đề số 6' },
    // Bài 25 (6 bộ đề: 3 × 12 câu + 3 × 11 câu = 69 câu)
    { examId: 'lsdl_b25_m101', expectedCount: 12, lessonId: 'lsdl_sgk_b25', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 25 — Đề số 1' },
    { examId: 'lsdl_b25_m102', expectedCount: 12, lessonId: 'lsdl_sgk_b25', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 25 — Đề số 2' },
    { examId: 'lsdl_b25_m103', expectedCount: 12, lessonId: 'lsdl_sgk_b25', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 25 — Đề số 3' },
    { examId: 'lsdl_b25_de01', expectedCount: 11, lessonId: 'lsdl_sgk_b25', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 25 — Đề số 4' },
    { examId: 'lsdl_b25_de02', expectedCount: 11, lessonId: 'lsdl_sgk_b25', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 25 — Đề số 5' },
    { examId: 'lsdl_b25_de03', expectedCount: 11, lessonId: 'lsdl_sgk_b25', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 25 — Đề số 6' },
    // Bài 26 (6 bộ đề: 3 × 12 câu + 3 × 11 câu = 69 câu)
    { examId: 'lsdl_b26_m101', expectedCount: 12, lessonId: 'lsdl_sgk_b26', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 26 — Đề số 1' },
    { examId: 'lsdl_b26_m102', expectedCount: 12, lessonId: 'lsdl_sgk_b26', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 26 — Đề số 2' },
    { examId: 'lsdl_b26_m103', expectedCount: 12, lessonId: 'lsdl_sgk_b26', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 26 — Đề số 3' },
    { examId: 'lsdl_b26_de01', expectedCount: 11, lessonId: 'lsdl_sgk_b26', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 26 — Đề số 4' },
    { examId: 'lsdl_b26_de02', expectedCount: 11, lessonId: 'lsdl_sgk_b26', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 26 — Đề số 5' },
    { examId: 'lsdl_b26_de03', expectedCount: 11, lessonId: 'lsdl_sgk_b26', topicId: 'lsdl_sgk_cd5', expectedPrefix: 'Bài kiểm tra Bài 26 — Đề số 6' },
  ];

  const examIdSet = new Set(expectedExams.map((e) => e.examId));
  const seenQuestionIds = new Set<string>();
  const referencedImages = new Set<string>();
  let totalQuestions = 0;

  // Verify Bài 24 curriculum lesson exists in LESSONS under Chủ đề 5
  const b24Lesson = LESSONS.find((l) => l.id === 'lsdl_sgk_b24');
  assert.ok(b24Lesson, 'Missing curriculum lesson lsdl_sgk_b24');
  assert.equal(b24Lesson.topicId, 'lsdl_sgk_cd5');

  for (const spec of expectedExams) {
    assert.equal(
      isLichSuKnttB15B17ExamId(spec.examId),
      true,
      `${spec.examId} must be registered in LICH_SU_KNTT_B15_B17_EXAM_ID_SET`,
    );
    const examMeta = EXAMS.find((e) => e.id === spec.examId);
    assert.ok(examMeta, `Missing ExamMeta for ${spec.examId}`);
    assert.equal(examMeta.subjectId, 'lich_su_dia_li');
    assert.equal(examMeta.semester, 'hk2');
    assert.equal(examMeta.examCategory, 'review');
    assert.ok(
      examMeta.title.startsWith(spec.expectedPrefix),
      `Exam ${spec.examId} title "${examMeta.title}" must start with "${spec.expectedPrefix}"`,
    );
    assert.ok(
      /^Bài (24|25|26) • Đề [1-6]$/.test(examMeta.code),
      `${spec.examId} code must follow unified format (got "${examMeta.code}")`,
    );

    const qs = getQuestionsByExam(spec.examId);
    assert.equal(
      qs.length,
      spec.expectedCount,
      `${spec.examId} expected ${spec.expectedCount} questions, got ${qs.length}`,
    );

    const pointSum = qs.reduce((acc, q) => acc + q.points, 0);
    assert.ok(
      Math.abs(pointSum - 10) < 0.001,
      `${spec.examId} must total 10.0 points, got ${pointSum}`,
    );

    for (const q of qs) {
      totalQuestions += 1;
      assert.ok(!seenQuestionIds.has(q.id), `Duplicate question ID ${q.id}`);
      seenQuestionIds.add(q.id);
      assert.equal(QUESTION_MAP[q.id]?.id, q.id, `${q.id} missing in QUESTION_MAP`);
      assert.equal(q.subjectId, 'lich_su_dia_li');
      assert.equal(q.topicId, spec.topicId, `${q.id} has wrong topicId`);
      assert.equal(q.lessonId, spec.lessonId, `${q.id} has wrong lessonId`);
      assert.ok(q.prompt.trim().length > 10, `${q.id} has empty/short prompt`);
      assert.ok(q.rubricGuide.trim().length > 10, `${q.id} has empty rubricGuide`);
      assert.ok(q.hints.step1.trim().length > 5, `${q.id} missing hints.step1`);
      assert.ok(q.hints.step2.trim().length > 5, `${q.id} missing hints.step2`);
      assert.ok(q.hints.step3.trim().length > 5, `${q.id} missing hints.step3`);

      if (q.imageUrl) {
        referencedImages.add(q.imageUrl);
        const rel = q.imageUrl.replace(/^\/+/, '');
        const diskPath = rel.startsWith('src/')
          ? path.resolve(process.cwd(), rel)
          : path.resolve(process.cwd(), 'public', rel);
        assert.ok(
          fs.existsSync(diskPath),
          `${q.id} references missing asset ${q.imageUrl} (checked ${diskPath})`,
        );
      }

      // Canonical grading verification across all interactive types
      let graded;
      if (q.type === 'multiple_choice') {
        graded = gradeQuestion(q, {
          kind: 'multiple_choice',
          selectedOptionId: q.correctOptionId,
        });
      } else if (q.type === 'multi_part_choice') {
        graded = gradeQuestion(q, {
          kind: 'multi_part_choice',
          selections: Object.fromEntries(q.statements.map((s) => [s.id, s.isTrue])),
        });
      } else if (q.type === 'matching_pairs') {
        graded = gradeQuestion(q, {
          kind: 'matching_pairs',
          matches: Object.fromEntries(q.pairs.map((p) => [p.id, p.id])),
        });
      } else if (q.type === 'essay') {
        graded = gradeQuestion(q, {
          kind: 'essay',
          text: q.modelAnswer,
        });
      } else {
        assert.fail(`Unexpected question type ${(q as { type: string }).type} on ${q.id}`);
      }

      assert.equal(
        graded.status,
        'correct',
        `${q.id} (${q.type}) failed canonical grading: earned ${graded.earnedPoints}/${q.points}`,
      );
      assert.ok(
        Math.abs(graded.earnedPoints - q.points) < 0.001,
        `${q.id} earned ${graded.earnedPoints} instead of full ${q.points}`,
      );
    }

    // Verify A4 worksheet print builder & synced answer keys
    const ws = buildPrintableWorksheet(
      {
        subjectId: 'lich_su_dia_li',
        subjectName: 'Lịch sử & Địa lí',
        title: examMeta.title,
        questions: qs,
      },
      {
        ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
        includeAnswerKey: true,
      },
    );
    assert.equal(ws.totalQuestions, spec.expectedCount, `${spec.examId} print item count mismatch`);
    for (const item of ws.allItems) {
      assert.ok(
        item.quickAnswerSummary.trim().length > 0,
        `${item.question.id} produced empty quickAnswerSummary on A4 print`,
      );
      if (
        item.question.imageUrl &&
        /(lsdl_b24|lsdl_b25|lsdl_b26)/i.test(item.question.imageUrl)
      ) {
        assert.equal(
          item.imageLayout,
          'center',
          `${item.question.id} wide visual (${item.question.imageUrl}) must center on A4`,
        );
      }
    }
  }

  assert.equal(totalQuestions, 207, `Expected 207 total questions for Bài 24–26, got ${totalQuestions}`);
  const matchedInAll = ALL_QUESTIONS.filter((q) => q.examIds.some((id) => examIdSet.has(id)));
  assert.equal(matchedInAll.length, 207);

  // Verify 100% isolation: Bài 24–26 exam-only questions never pollute Bài học or Chủ đề practice lists
  const b24LessonQs = getQuestionsByLesson('lsdl_sgk_b24');
  const b25LessonQs = getQuestionsByLesson('lsdl_sgk_b25');
  const b26LessonQs = getQuestionsByLesson('lsdl_sgk_b26');
  const cd5TopicQs = getQuestionsByTopic('lsdl_sgk_cd5');
  for (const q of [...b24LessonQs, ...b25LessonQs, ...b26LessonQs, ...cd5TopicQs]) {
    assert.ok(
      !q.examIds.some((id) => examIdSet.has(id)),
      `Exam-only question ${q.id} leaked into Lesson/Topic practice list`,
    );
  }

  // Verify all 14 new visual assets (3 watercolor illustrations + 2 schematic maps + 9 card tables) are wired and on disk
  const expectedAssets = [
    '/src/assets/images/lsdl_b24_van_hoa_nam_bo_1798875076569.jpg',
    '/src/assets/images/lsdl_b25_tp_ho_chi_minh_1798875078375.jpg',
    '/src/assets/images/lsdl_b26_dia_dao_cu_chi_1798875085562.jpg',
    '/assets/lich_su_dia_li/lsdl_b24_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b24_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b24_c6_cards_103.svg',
    '/assets/lich_su_dia_li/lsdl_b25_so_do_tiep_giap.svg',
    '/assets/lich_su_dia_li/lsdl_b25_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b25_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b25_c6_cards_103.svg',
    '/assets/lich_su_dia_li/lsdl_b26_so_do_vi_tri.svg',
    '/assets/lich_su_dia_li/lsdl_b26_c6_cards_101.svg',
    '/assets/lich_su_dia_li/lsdl_b26_c6_cards_102.svg',
    '/assets/lich_su_dia_li/lsdl_b26_c6_cards_103.svg',
  ];
  for (const assetUrl of expectedAssets) {
    assert.ok(
      referencedImages.has(assetUrl),
      `Expected asset ${assetUrl} to be referenced in Bài 24–26 question bank`,
    );
  }
});

test('60. Công nghệ 4 KNTT Bài 7–12 (36 Bộ đề ôn tập, 360 câu hỏi, 48 hình ảnh/sơ đồ/bảng biểu, chấm chuẩn 10đ & in A4)', async () => {
  const {
    buildPrintableWorksheet,
    DEFAULT_WORKSHEET_PRINT_OPTIONS,
  } = await import('../src/utils/worksheetPrintBuilder');
  const lessonNumbers = [7, 8, 9, 10, 11, 12] as const;
  const expectedExams: Array<{
    examId: string;
    lessonNum: number;
    lessonId: string;
    expectedCount: number;
    expectedCode: string;
    expectedTitlePrefix: string;
    expectedDuration: number;
  }> = [];

  for (const n of lessonNumbers) {
    const lessonId = `cn_sgk_b${n}`;
    expectedExams.push(
      {
        examId: `cn_b${n}_m101`,
        lessonNum: n,
        lessonId,
        expectedCount: 12,
        expectedCode: `Bài ${n} • Đề 1`,
        expectedTitlePrefix: `Bài kiểm tra Bài ${n} — Đề số 1`,
        expectedDuration: 40,
      },
      {
        examId: `cn_b${n}_m102`,
        lessonNum: n,
        lessonId,
        expectedCount: 12,
        expectedCode: `Bài ${n} • Đề 2`,
        expectedTitlePrefix: `Bài kiểm tra Bài ${n} — Đề số 2`,
        expectedDuration: 40,
      },
      {
        examId: `cn_b${n}_m103`,
        lessonNum: n,
        lessonId,
        expectedCount: 12,
        expectedCode: `Bài ${n} • Đề 3`,
        expectedTitlePrefix: `Bài kiểm tra Bài ${n} — Đề số 3`,
        expectedDuration: 40,
      },
      {
        examId: `cn_b${n}_de01`,
        lessonNum: n,
        lessonId,
        expectedCount: 8,
        expectedCode: `Bài ${n} • Đề 4`,
        expectedTitlePrefix: `Bài kiểm tra Bài ${n} — Đề số 4`,
        expectedDuration: 30,
      },
      {
        examId: `cn_b${n}_de02`,
        lessonNum: n,
        lessonId,
        expectedCount: 8,
        expectedCode: `Bài ${n} • Đề 5`,
        expectedTitlePrefix: `Bài kiểm tra Bài ${n} — Đề số 5`,
        expectedDuration: 30,
      },
      {
        examId: `cn_b${n}_de03`,
        lessonNum: n,
        lessonId,
        expectedCount: 8,
        expectedCode: `Bài ${n} • Đề 6`,
        expectedTitlePrefix: `Bài kiểm tra Bài ${n} — Đề số 6`,
        expectedDuration: 30,
      },
    );
  }

  assert.equal(expectedExams.length, 36);
  const examIdSet = new Set(expectedExams.map((e) => e.examId));
  const referencedImages = new Set<string>();
  let totalQuestions = 0;

  for (const spec of expectedExams) {
    const examMeta = EXAMS.find((e) => e.id === spec.examId);
    assert.ok(examMeta, `Missing ExamMeta for ${spec.examId}`);
    assert.equal(examMeta.subjectId, 'cong_nghe', `${spec.examId} wrong subjectId`);
    assert.equal(examMeta.semester, 'hk2', `${spec.examId} wrong semester`);
    assert.equal(examMeta.examCategory, 'review', `${spec.examId} wrong examCategory`);
    assert.equal(examMeta.durationMinutes, spec.expectedDuration, `${spec.examId} wrong durationMinutes`);
    assert.equal(examMeta.code, spec.expectedCode, `${spec.examId} wrong code`);
    assert.ok(
      examMeta.title.startsWith(spec.expectedTitlePrefix),
      `${spec.examId} title "${examMeta.title}" does not start with "${spec.expectedTitlePrefix}"`,
    );

    const qs = getQuestionsByExam(spec.examId);
    assert.equal(
      qs.length,
      spec.expectedCount,
      `${spec.examId} expected ${spec.expectedCount} questions, got ${qs.length}`,
    );
    totalQuestions += qs.length;

    const totalPts = qs.reduce((sum, q) => sum + q.points, 0);
    assert.ok(
      Math.abs(totalPts - 10) < 0.001,
      `${spec.examId} total points = ${totalPts}, expected 10.0`,
    );

    for (const q of qs) {
      assert.equal(q.subjectId, 'cong_nghe', `${q.id} wrong subjectId`);
      assert.equal(q.topicId, 'cn_sgk_p2', `${q.id} wrong topicId`);
      assert.equal(q.lessonId, spec.lessonId, `${q.id} wrong lessonId`);
      assert.ok(q.prompt.trim().length > 10, `${q.id} has empty/short prompt`);
      assert.ok(q.rubricGuide.trim().length > 10, `${q.id} has empty rubricGuide`);
      assert.ok(q.hints.step1.trim().length > 5, `${q.id} missing hints.step1`);
      assert.ok(q.hints.step2.trim().length > 5, `${q.id} missing hints.step2`);
      assert.ok(q.hints.step3.trim().length > 5, `${q.id} missing hints.step3`);

      if (q.imageUrl) {
        referencedImages.add(q.imageUrl);
        const rel = q.imageUrl.replace(/^\/+/, '');
        const diskPath = rel.startsWith('src/')
          ? path.resolve(process.cwd(), rel)
          : path.resolve(process.cwd(), 'public', rel);
        assert.ok(
          fs.existsSync(diskPath),
          `${q.id} references missing asset ${q.imageUrl} (checked ${diskPath})`,
        );
      }

      let graded;
      if (q.type === 'multiple_choice') {
        graded = gradeQuestion(q, {
          kind: 'multiple_choice',
          selectedOptionId: q.correctOptionId,
        });
      } else if (q.type === 'multi_part_choice') {
        graded = gradeQuestion(q, {
          kind: 'multi_part_choice',
          selections: Object.fromEntries(q.statements.map((s) => [s.id, s.isTrue])),
        });
      } else if (q.type === 'matching_pairs') {
        graded = gradeQuestion(q, {
          kind: 'matching_pairs',
          matches: Object.fromEntries(q.pairs.map((p) => [p.id, p.id])),
        });
      } else if (q.type === 'convenient_calc') {
        graded = gradeQuestion(q, {
          kind: 'convenient_calc',
          stepValues: Object.fromEntries(q.steps.map((s) => [s.id, s.displayAnswer])),
        });
      } else if (q.type === 'essay') {
        graded = gradeQuestion(q, {
          kind: 'essay',
          text: q.modelAnswer,
        });
      } else {
        assert.fail(`Unexpected question type ${(q as { type: string }).type} on ${q.id}`);
      }

      assert.equal(
        graded.status,
        'correct',
        `${q.id} (${q.type}) failed canonical grading: earned ${graded.earnedPoints}/${q.points}`,
      );
      assert.ok(
        Math.abs(graded.earnedPoints - q.points) < 0.001,
        `${q.id} earned ${graded.earnedPoints} instead of full ${q.points}`,
      );
    }

    const ws = buildPrintableWorksheet(
      {
        subjectId: 'cong_nghe',
        subjectName: 'Công nghệ',
        title: examMeta.title,
        questions: qs,
      },
      {
        ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
        includeAnswerKey: true,
      },
    );
    assert.equal(ws.totalQuestions, spec.expectedCount, `${spec.examId} print item count mismatch`);
    for (const item of ws.allItems) {
      assert.ok(
        item.quickAnswerSummary.trim().length > 0,
        `${item.question.id} produced empty quickAnswerSummary on A4 print`,
      );
      if (
        item.question.imageUrl &&
        /(cn_b7|cn_b8|cn_b9|cn_b10|cn_b11|cn_b12)/i.test(item.question.imageUrl)
      ) {
        assert.equal(
          item.imageLayout,
          'center',
          `${item.question.id} wide visual (${item.question.imageUrl}) must center on A4`,
        );
      }
    }
  }

  assert.equal(totalQuestions, 360, `Expected 360 total questions for Công nghệ Bài 7–12, got ${totalQuestions}`);
  const matchedInAll = ALL_QUESTIONS.filter((q) => q.examIds.some((id) => examIdSet.has(id)));
  assert.equal(matchedInAll.length, 360);

  // Verify 100% exam-only isolation: Bài 7–12 exam questions never leak into Bài học / Chủ đề practice lists
  const practiceQs = [
    ...lessonNumbers.flatMap((n) => getQuestionsByLesson(`cn_sgk_b${n}`)),
    ...getQuestionsByTopic('cn_sgk_p2'),
  ];
  for (const q of practiceQs) {
    assert.ok(
      !q.examIds.some((id) => examIdSet.has(id)),
      `Exam-only Công nghệ question ${q.id} leaked into Lesson/Topic practice list`,
    );
  }

  // Verify all 48 visual assets (6 watercolor JPGs + 42 SVGs) exist on disk and are referenced
  const expectedAssets = [
    '/assets/cong_nghe/cn_b7_bo_lap_ghep.jpg',
    '/assets/cong_nghe/cn_b8_mo_hinh_bap_benh.jpg',
    '/assets/cong_nghe/cn_b9_mo_hinh_robot.jpg',
    '/assets/cong_nghe/cn_b10_do_choi_dan_gian.jpg',
    '/assets/cong_nghe/cn_b11_lam_den_long.jpg',
    '/assets/cong_nghe/cn_b12_chuon_chuon_thang_bang.jpg',
    ...lessonNumbers.flatMap((n) => [
      `/assets/cong_nghe/cn_b${n}_c1_101.svg`,
      `/assets/cong_nghe/cn_b${n}_c1_102.svg`,
      `/assets/cong_nghe/cn_b${n}_c1_103.svg`,
      `/assets/cong_nghe/cn_b${n}_c7_101.svg`,
      `/assets/cong_nghe/cn_b${n}_c7_102.svg`,
      `/assets/cong_nghe/cn_b${n}_c7_103.svg`,
    ]),
    '/assets/cong_nghe/cn_b11_c8_table_101.svg',
    '/assets/cong_nghe/cn_b11_c8_table_102.svg',
    '/assets/cong_nghe/cn_b11_c8_table_103.svg',
    '/assets/cong_nghe/cn_b12_c8_table_101.svg',
    '/assets/cong_nghe/cn_b12_c8_table_102.svg',
    '/assets/cong_nghe/cn_b12_c8_table_103.svg',
  ];
  assert.equal(expectedAssets.length, 48);
  for (const assetUrl of expectedAssets) {
    const diskPath = path.resolve(process.cwd(), 'public', assetUrl.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(diskPath), `Missing Công nghệ visual asset on disk: ${diskPath}`);
    assert.ok(
      referencedImages.has(assetUrl),
      `Expected Công nghệ visual asset ${assetUrl} to be referenced in Bài 7–12 question bank`,
    );
  }

  // Verify catalog organization & card formatting in examCatalogOrganizer
  const { organizeExamsForCatalog, getExamCardDisplayInfo } = await import(
    '../src/utils/examCatalogOrganizer'
  );
  const cnExams = EXAMS.filter((e) => e.subjectId === 'cong_nghe');
  const groups = organizeExamsForCatalog({
    subjectId: 'cong_nghe',
    exams: cnExams,
    selectedSemester: 'hk2',
  });
  for (const n of lessonNumbers) {
    const grp = groups.find((g) => g.id === `cn_lesson_${n}`);
    assert.ok(grp, `Missing catalog group cn_lesson_${n}`);
    assert.equal(grp.gridCols, 3, `cn_lesson_${n} should use 3-column grid`);
    assert.equal(grp.accentTone, 'amber', `cn_lesson_${n} should use amber accentTone`);
    assert.equal(grp.exams.length, 6, `cn_lesson_${n} should contain 6 exams`);
    grp.exams.forEach((exam, idx) => {
      const card = getExamCardDisplayInfo(exam, grp.id);
      assert.equal(
        card.shortTitle,
        `Đề số ${idx + 1}`,
        `cn_lesson_${n} card #${idx + 1} (${exam.id}) formatted as "${card.shortTitle}" instead of "Đề số ${idx + 1}"`,
      );
    });
  }
});





