import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import { EXAMS, LESSONS, TOPICS } from '../src/data/curriculumMeta';
import { ALL_QUESTIONS, QUESTION_MAP } from '../src/data/questionBank';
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
import { gradeQuestion } from '../src/utils/gradingEngine';
import { buildLearningReportFromSessions } from '../src/utils/learningReportBuilder';
import {
  hasInlineLetterBlanks,
  normalizeInlineBlankExpression,
  parsePromptDisplay,
  shouldShowImageCaption,
} from '../src/utils/questionDisplay';
import {
  getDueSrsQuestionIds,
  isRecordDueForSrs,
  recordSingleCheckIntoWrongBank,
  SRS_INTERVAL_DAYS,
  WrongQuestionBankMap,
} from '../src/utils/wrongQuestionBank';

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

  // Verify every subject has HK1 and HK2 coverage
  for (const sub of SUBJECTS) {
    const subLessons = LESSONS.filter((l) => l.subjectId === sub.id);
    const subTopics = TOPICS.filter((t) => t.subjectId === sub.id);
    const subExams = EXAMS.filter((e) => e.subjectId === sub.id);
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
    essayGradedCount: 0,
    essayPendingCount: 0,
    subjectRows: [],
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



