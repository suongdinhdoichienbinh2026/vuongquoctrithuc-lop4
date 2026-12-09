import {
  EssayCriterion,
  EssayQuestion,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
} from '../../../types/curriculum';

const TOPIC_HINT_STEP1: Record<'cn_sgk_p1' | 'cn_sgk_p2', string> = {
  cn_sgk_p1:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Phần Một: Công nghệ và đời sống (hoa, cây cảnh và kĩ thuật trồng, chăm sóc trong chậu).',
  cn_sgk_p2:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Phần Hai: Thủ công kĩ thuật (bộ lắp ghép mô hình, đồ chơi dân gian, đèn lồng và chuồn chuồn thăng bằng).',
};

function makeCnId(num: number): string {
  return `cn_nh_c${String(num).padStart(3, '0')}`;
}

export function cnMc(
  num: number,
  topicId: 'cn_sgk_p1' | 'cn_sgk_p2',
  lessonId: string,
  examId: string,
  difficulty: Question['difficulty'],
  prompt: string,
  options: [string, string, string, string],
  correctOptionId: 'a' | 'b' | 'c' | 'd',
  explanation: string,
): MultipleChoiceQuestion {
  const optionObjs = (['a', 'b', 'c', 'd'] as const).map((optId, idx) => ({
    id: optId,
    text: options[idx],
  }));
  const correctText = optionObjs.find((o) => o.id === correctOptionId)?.text ?? '';

  return {
    id: makeCnId(num),
    subjectId: 'cong_nghe',
    topicId,
    lessonId,
    examIds: [examId],
    type: 'multiple_choice',
    difficulty,
    prompt,
    points: 1,
    options: optionObjs,
    correctOptionId,
    explanation,
    hints: {
      step1: TOPIC_HINT_STEP1[topicId],
      step2: 'So sánh 4 phương án A, B, C, D và loại trừ những phương án không đúng kĩ thuật hoặc không an toàn.',
      step3: `Đáp án đúng là ${correctOptionId.toUpperCase()} ("${correctText}"). Giải thích: ${explanation}`,
    },
    rubricGuide: `Chọn đúng phương án ${correctOptionId.toUpperCase()} ("${correctText}"): 1.0 điểm. ${explanation}`,
  };
}

function extractStatementExplanation(
  fullExplanation: string,
  label: 'a' | 'b' | 'c' | 'd',
  isTrue: boolean,
): string {
  const pattern = new RegExp(
    `(?:^|;|\\s)${label}\\)\\s*([^;]+)`,
    'i',
  );
  const match = fullExplanation.match(pattern);
  if (match && match[1]) {
    const cleaned = match[1].trim().replace(/\.$/, '');
    if (cleaned.length >= 4) {
      return `${cleaned}.`;
    }
  }
  return isTrue
    ? `Đúng theo kiến thức bài học. (${fullExplanation})`
    : `Sai theo kiến thức bài học. (${fullExplanation})`;
}

export function cnTf(
  num: number,
  topicId: 'cn_sgk_p1' | 'cn_sgk_p2',
  lessonId: string,
  examId: string,
  prompt: string,
  statements: [
    [string, boolean],
    [string, boolean],
    [string, boolean],
    [string, boolean],
  ],
  explanation: string,
): MultiPartChoiceQuestion {
  const labels = ['a', 'b', 'c', 'd'] as const;
  const builtStatements = labels.map((label, idx) => {
    const [text, isTrue] = statements[idx];
    return {
      id: label,
      label,
      text,
      isTrue,
      points: 0.25,
      explanation: extractStatementExplanation(explanation, label, isTrue),
    };
  });
  const summary = builtStatements
    .map((s) => `${s.label}) ${s.isTrue ? 'Đúng' : 'Sai'}`)
    .join(', ');

  return {
    id: makeCnId(num),
    subjectId: 'cong_nghe',
    topicId,
    lessonId,
    examIds: [examId],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    prompt,
    points: 1,
    trueLabel: 'Đúng',
    falseLabel: 'Sai',
    statements: builtStatements,
    hints: {
      step1: TOPIC_HINT_STEP1[topicId],
      step2: 'Kiểm tra cẩn thận từng chi tiết của mỗi phát biểu a, b, c, d với quy trình kĩ thuật và an toàn đã học.',
      step3: `Đáp án từng ý: ${summary}. Giải thích: ${explanation}`,
    },
    rubricGuide: `Mỗi ý xác định đúng đạt 0,25 điểm (tổng 1 điểm): ${summary}. ${explanation}`,
  };
}

export function cnMatch(
  num: number,
  topicId: 'cn_sgk_p1' | 'cn_sgk_p2',
  lessonId: string,
  examId: string,
  prompt: string,
  pairs: [string, string, string][], // [id ('a'..'d'), leftText, rightText]
  rightOrder: string[],
  modelAnswer: string,
  explanation: string,
): MatchingPairsQuestion {
  return {
    id: makeCnId(num),
    subjectId: 'cong_nghe',
    topicId,
    lessonId,
    examIds: [examId],
    type: 'matching_pairs',
    difficulty: 'van_dung',
    prompt,
    points: 2,
    instruction: 'Chọn một mục ở cột trái rồi chọn nội dung tương ứng ở cột phải để ghép thành cặp đúng.',
    leftColumnTitle: 'Cột A',
    rightColumnTitle: 'Cột B',
    pairs: pairs.map(([id, leftText, rightText]) => ({
      id,
      leftText,
      rightText,
    })),
    rightOrder,
    hints: {
      step1: TOPIC_HINT_STEP1[topicId],
      step2: 'Đọc lần lượt từng mục ở cột trái, tìm từ khóa đặc trưng nhất ở cột phải rồi ghép đôi.',
      step3: `Kết quả ghép đúng: ${modelAnswer} ${explanation}`,
    },
    rubricGuide: `Ghép đúng mỗi cặp đạt 0,5 điểm (tổng 2 điểm). Đáp án: ${modelAnswer}`,
  };
}

export function cnFill(
  num: number,
  topicId: 'cn_sgk_p1' | 'cn_sgk_p2',
  lessonId: string,
  examId: string,
  prompt: string,
  modelAnswer: string,
  keywords: string[],
  explanation: string,
): EssayQuestion {
  return {
    id: makeCnId(num),
    subjectId: 'cong_nghe',
    topicId,
    lessonId,
    examIds: [examId],
    type: 'essay',
    difficulty: 'co_ban',
    prompt,
    points: 1,
    minWords: 1,
    placeholder: 'Nhập từ hoặc cụm từ thích hợp vào chỗ trống...',
    criteria: [
      {
        id: 'c1',
        label: `Điền đúng từ/cụm từ: "${modelAnswer}"`,
        keywords,
        minMatches: 1,
        points: 1,
        sampleDetail: modelAnswer,
      },
    ],
    modelAnswer,
    hints: {
      step1: TOPIC_HINT_STEP1[topicId],
      step2: 'Đọc cả câu hoàn chỉnh và nhớ lại thuật ngữ Công nghệ lớp 4 phù hợp với chỗ trống (...).',
      step3: `Đáp án đúng: "${modelAnswer}". ${explanation}`,
    },
    rubricGuide: `Điền đúng "${modelAnswer}": 1.0 điểm. ${explanation}`,
  };
}

export function cnEssay(
  num: number,
  topicId: 'cn_sgk_p1' | 'cn_sgk_p2',
  lessonId: string,
  examId: string,
  prompt: string,
  modelAnswer: string,
  criteria: EssayCriterion[],
  explanation: string,
): EssayQuestion {
  return {
    id: makeCnId(num),
    subjectId: 'cong_nghe',
    topicId,
    lessonId,
    examIds: [examId],
    type: 'essay',
    difficulty: 'van_dung',
    prompt,
    points: 2,
    minWords: 8,
    placeholder: 'Viết câu trả lời đầy đủ ý, rõ ràng theo kiến thức Công nghệ lớp 4...',
    criteria,
    modelAnswer,
    hints: {
      step1: TOPIC_HINT_STEP1[topicId],
      step2: 'Trình bày rõ ràng từng ý chính hoặc từng bước thực hiện theo đúng quy trình kĩ thuật.',
      step3: `Gợi ý đáp án: ${explanation}`,
    },
    rubricGuide: `Tổng 2.0 điểm theo các ý trọng tâm: ${explanation}`,
  };
}
