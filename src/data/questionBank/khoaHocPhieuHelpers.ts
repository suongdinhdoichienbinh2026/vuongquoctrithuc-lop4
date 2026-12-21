import {
  ConvenientCalcQuestion,
  EssayCriterion,
  EssayQuestion,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
} from '../../types/curriculum';

export interface FillBlankItemSpec {
  sentence: string;
  displayAnswer: string;
  acceptedAnswers: string[];
}

export interface MatchingSpec {
  stationName: string;
  instruction: string;
  leftColumnTitle?: string;
  rightColumnTitle?: string;
  pairs: [string, string][];
  rightOrder?: [string, string, string, string];
  hint1?: string;
}

export interface TrueFalseGroupSpec {
  groupTitle: string;
  statements: {
    text: string;
    isTrue: boolean;
    explanation: string;
  }[];
}

export interface McqSpec {
  prompt: string;
  options: [string, string, string, string];
  correct: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface EssaySpec {
  prompt: string;
  modelAnswer: string;
  criteria: {
    label: string;
    keywords: string[];
    minMatches?: number;
    sampleDetail: string;
  }[];
}

export interface ScienceWorksheetLessonSpec {
  lessonNumber: number;
  topicId: string;
  lessonId: string;
  fillStationName: string;
  fillPrompt: string;
  fillBlanks: [FillBlankItemSpec, FillBlankItemSpec];
  matching: MatchingSpec;
  tfStationName: string;
  tfGroups: [TrueFalseGroupSpec, TrueFalseGroupSpec];
  mcqStationName: string;
  mcqs: [McqSpec, McqSpec];
  essayStationName: string;
  essays: [EssaySpec, EssaySpec];
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function distributeEssayPoints(count: number, total = 2): number[] {
  if (count === 1) return [total];
  if (count === 2) return [1, 1];
  if (count === 3) return [0.75, 0.75, 0.5];
  const base = Math.round((total / count) * 100) / 100;
  const arr = Array.from({ length: count }, () => base);
  const sumRest = Math.round(base * (count - 1) * 100) / 100;
  arr[count - 1] = Math.round((total - sumRest) * 100) / 100;
  return arr;
}

export function buildScienceWorksheetLesson(
  spec: ScienceWorksheetLessonSpec,
): Question[] {
  const num = pad2(spec.lessonNumber);
  const basePrefix = `kh_pbt_b${num}`;

  // Trạm 1: Điền khuyết (convenient_calc — 2 blanks)
  const fillQuestion: ConvenientCalcQuestion = {
    id: `${basePrefix}_t1`,
    subjectId: 'khoa_hoc',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    points: 2,
    prompt: `Trạm 1 · ${spec.fillStationName} (Điền khuyết): ${spec.fillPrompt}`,
    expression: '',
    steps: spec.fillBlanks.map((item, idx) => ({
      id: `${basePrefix}_t1_s${idx + 1}`,
      label: `${idx + 1}. ${item.sentence}`,
      placeholder: 'Nhập từ hoặc cụm từ thích hợp...',
      displayAnswer: item.displayAnswer,
      acceptedAnswers: item.acceptedAnswers,
      points: 1,
    })),
    hints: {
      step1: 'Đọc kĩ từng câu và chú ý các từ khóa khoa học đứng trước và sau chỗ trống (___).',
      step2: 'Nhớ lại kiến thức trọng tâm trong SGK Khoa học 4 (Kết nối tri thức với cuộc sống) của bài học này.',
      step3: `Đáp án gợi ý: 1) ${spec.fillBlanks[0].displayAnswer}; 2) ${spec.fillBlanks[1].displayAnswer}.`,
    },
    rubricGuide: 'Mỗi chỗ trống điền đúng đạt 1 điểm (tổng 2 điểm).',
  };

  // Trạm 2: Ghép đôi (matching_pairs — 4 pairs)
  const pairIds = ['p1', 'p2', 'p3', 'p4'] as const;
  const matchQuestion: MatchingPairsQuestion = {
    id: `${basePrefix}_t2`,
    subjectId: 'khoa_hoc',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    points: 2,
    prompt: `Trạm 2 · ${spec.matching.stationName} (Ghép đôi): ${spec.matching.instruction}`,
    instruction: 'Bấm chọn 1 mục ở Cột A, sau đó bấm vào nội dung tương ứng ở Cột B để nối cặp.',
    leftColumnTitle: spec.matching.leftColumnTitle ?? 'Cột A',
    rightColumnTitle: spec.matching.rightColumnTitle ?? 'Cột B',
    pairs: spec.matching.pairs.map(([leftText, rightText], idx) => ({
      id: pairIds[idx],
      leftText,
      rightText,
    })),
    rightOrder: spec.matching.rightOrder ?? ['p3', 'p1', 'p4', 'p2'],
    hints: {
      step1: spec.matching.hint1 ?? 'Đọc kĩ từng mục ở Cột A và tìm đặc điểm hoặc ý nghĩa tương ứng ở Cột B.',
      step2: 'Ghép những cặp quen thuộc, dễ nhận biết trước để thu hẹp lựa chọn cho các cặp còn lại.',
      step3: spec.matching.pairs
        .map(([l, r], idx) => `${idx + 1}) ${l} → ${r}`)
        .join(' | '),
    },
    rubricGuide: 'Mỗi cặp ghép đúng đạt 0,5 điểm (tổng 2 điểm).',
  };

  // Trạm 3: Đúng / Sai (2 multi_part_choice questions, 4 statements each)
  const tfQuestions: MultiPartChoiceQuestion[] = spec.tfGroups.map((group, gIdx) => {
    const labels = ['a', 'b', 'c', 'd'];
    const summaryAnswers = group.statements
      .map((st, idx) => `${labels[idx]}) ${st.isTrue ? 'Đúng' : 'Sai'}`)
      .join(', ');
    return {
      id: `${basePrefix}_t3_${gIdx + 1}`,
      subjectId: 'khoa_hoc',
      topicId: spec.topicId,
      lessonId: spec.lessonId,
      examIds: [],
      type: 'multi_part_choice',
      difficulty: 'van_dung',
      points: 2,
      prompt: `Trạm 3 · ${spec.tfStationName} (Đúng / Sai — Phần ${gIdx + 1}): Đọc kĩ từng nhận định về "${group.groupTitle}" và chọn Đúng hoặc Sai.`,
      trueLabel: 'Đúng',
      falseLabel: 'Sai',
      statements: group.statements.map((st, sIdx) => ({
        id: `${basePrefix}_t3_${gIdx + 1}_${labels[sIdx]}`,
        label: labels[sIdx],
        text: st.text,
        isTrue: st.isTrue,
        points: 0.5,
        explanation: st.explanation,
      })),
      hints: {
        step1: `Đọc chậm từng nhận định thuộc nhóm "${group.groupTitle}", chú ý các từ phủ định như "không", "chỉ", "tuyệt đối".`,
        step2: 'Đối chiếu mỗi phát biểu với kiến thức khoa học và quan sát thực tế hằng ngày.',
        step3: `Đáp án chuẩn: ${summaryAnswers}.`,
      },
      rubricGuide: 'Mỗi nhận định chọn đúng Đúng/Sai đạt 0,5 điểm (tổng 2 điểm).',
    };
  });

  // Trạm 4: Trắc nghiệm (2 multiple_choice questions)
  const mcqLetters = ['A', 'B', 'C', 'D'] as const;
  const mcqQuestions: MultipleChoiceQuestion[] = spec.mcqs.map((mcq, mIdx) => ({
    id: `${basePrefix}_t4_${mIdx + 1}`,
    subjectId: 'khoa_hoc',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'multiple_choice',
    difficulty: mIdx === 0 ? 'co_ban' : 'van_dung',
    points: 1,
    prompt: `Trạm 4 · ${spec.mcqStationName} (Trắc nghiệm ${mIdx + 1}/2): ${mcq.prompt}`,
    options: mcq.options.map((text, oIdx) => ({
      id: mcqLetters[oIdx],
      text,
    })),
    correctOptionId: mcq.correct,
    explanation: mcq.explanation,
    hints: {
      step1: 'Đọc kĩ câu hỏi và xác định từ khóa trọng tâm trước khi xem 4 phương án.',
      step2: 'Loại trừ các phương án sai rõ ràng hoặc trái với kiến thức Khoa học lớp 4.',
      step3: `Chọn đáp án ${mcq.correct}: ${mcq.explanation}`,
    },
    rubricGuide: `Chọn đúng đáp án ${mcq.correct} đạt 1 điểm.`,
  }));

  // Trạm 5: Tự luận (2 essay questions)
  const essayQuestions: EssayQuestion[] = spec.essays.map((essay, eIdx) => {
    const pts = distributeEssayPoints(essay.criteria.length, 2);
    const criteria: EssayCriterion[] = essay.criteria.map((c, cIdx) => ({
      id: `${basePrefix}_t5_${eIdx + 1}_c${cIdx + 1}`,
      label: c.label,
      keywords: c.keywords,
      minMatches: c.minMatches ?? 1,
      points: pts[cIdx],
      sampleDetail: c.sampleDetail,
    }));
    return {
      id: `${basePrefix}_t5_${eIdx + 1}`,
      subjectId: 'khoa_hoc',
      topicId: spec.topicId,
      lessonId: spec.lessonId,
      examIds: [],
      type: 'essay',
      difficulty: 'nang_cao',
      points: 2,
      prompt: `Trạm 5 · ${spec.essayStationName} (Tự luận ${eIdx + 1}/2): ${essay.prompt}`,
      minWords: 12,
      placeholder: 'Viết câu trả lời chi tiết, rõ ràng thành câu hoàn chỉnh...',
      criteria,
      modelAnswer: essay.modelAnswer,
      hints: {
        step1: 'Đọc kĩ câu hỏi để xác định đủ các ý cần trình bày.',
        step2: `Gợi ý các ý chính cần nêu: ${essay.criteria.map((c) => c.label).join('; ')}.`,
        step3: essay.modelAnswer,
      },
      rubricGuide: `Trình bày đầy đủ ${essay.criteria.length} ý trọng tâm đạt tối đa 2 điểm.`,
    };
  });

  return [
    fillQuestion,
    matchQuestion,
    ...tfQuestions,
    ...mcqQuestions,
    ...essayQuestions,
  ];
}
