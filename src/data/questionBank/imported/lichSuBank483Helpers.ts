import {
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
} from '../../../types/curriculum';

export type LsdlTopicId =
  | 'lsdl_sgk_cd2'
  | 'lsdl_sgk_cd3'
  | 'lsdl_sgk_cd4'
  | 'lsdl_sgk_cd5';

const TOPIC_HINT_STEP1: Record<LsdlTopicId, string> = {
  lsdl_sgk_cd2:
    'Đọc kĩ câu hỏi và nhớ lại kiến thức Chủ đề 2: Trung du và miền núi phía Bắc (thiên nhiên, dân cư, văn hoá, Đền Hùng).',
  lsdl_sgk_cd3:
    'Đọc kĩ câu hỏi và liên hệ Chủ đề 3: Đồng bằng Bắc Bộ (thiên nhiên, sản xuất, văn hoá, sông Hồng, Thăng Long – Hà Nội, Văn Miếu).',
  lsdl_sgk_cd4:
    'Đọc kĩ câu hỏi và liên hệ Chủ đề 4: Bắc Trung Bộ và Nam Trung Bộ (thiên nhiên, dân cư, sản xuất, văn hoá, Cố đô Huế, Phố cổ Hội An, Lễ hội Cồng chiêng Tây Nguyên).',
  lsdl_sgk_cd5:
    'Đọc kĩ câu hỏi và liên hệ Chủ đề 5: Nam Bộ (thiên nhiên, dân cư, sản xuất, Thành phố Hồ Chí Minh, Địa đạo Củ Chi).',
};

function resolveLsdlExamIds(examId: string): string[] {
  const m = /^lsdl_nh_b(\d+)$/.exec(examId);
  if (m && Number(m[1]) >= 15) return [];
  return examId ? [examId] : [];
}

export function lsMc(
  num: number,
  topicId: LsdlTopicId,
  lessonId: string,
  examId: string,
  difficulty: Question['difficulty'],
  prompt: string,
  options: [string, string, string, string],
  correctOptionId: 'a' | 'b' | 'c' | 'd',
  explanation: string,
): MultipleChoiceQuestion {
  const id = `lsdl_nh_c${String(num).padStart(3, '0')}`;
  const optionObjs = (['a', 'b', 'c', 'd'] as const).map((optId, idx) => ({
    id: optId,
    text: options[idx],
  }));
  const correctText = optionObjs.find((o) => o.id === correctOptionId)?.text ?? '';

  return {
    id,
    subjectId: 'lich_su_dia_li',
    topicId,
    lessonId,
    examIds: resolveLsdlExamIds(examId),
    type: 'multiple_choice',
    difficulty,
    prompt,
    points: 1,
    options: optionObjs,
    correctOptionId,
    explanation,
    hints: {
      step1:
        TOPIC_HINT_STEP1[topicId] ??
        'Đọc kĩ câu hỏi và nhớ lại kiến thức Lịch sử và Địa lí lớp 4 liên quan.',
      step2:
        'Đối chiếu bốn phương án A, B, C, D với địa danh, sự kiện và đặc điểm tự nhiên – văn hóa đã học để loại trừ đáp án sai.',
      step3: `Đáp án đúng là ${correctOptionId.toUpperCase()} ("${correctText}"). Giải thích: ${explanation}`,
    },
    rubricGuide: `Chọn đúng đáp án ${correctOptionId.toUpperCase()} ("${correctText}"): 1.0 điểm. ${explanation}`,
  };
}

function extractStatementExplanation(
  fullExplanation: string,
  label: 'a' | 'b' | 'c' | 'd',
  isTrue: boolean,
): string {
  // Format 1: "Ý a) Đúng theo SGK trang 19; Ý b) Đúng ...; Ý d) Sai, ..."
  const yiPattern = new RegExp(
    `(?:Ý\\s*)?${label}\\)\\s*([^;]+?)(?=\\s*;\\s*(?:Ý\\s*)?[a-d]\\)|$)`,
    'i',
  );
  const yiMatch = fullExplanation.match(yiPattern);
  if (yiMatch && yiMatch[1]) {
    const cleaned = yiMatch[1].trim().replace(/\s+/g, ' ');
    if (cleaned.length >= 4) return cleaned;
  }

  // Format 2: "Nhận định a, b, c đúng theo SGK trang 66. Nhận định d sai vì ..."
  const sentences = fullExplanation
    .split(/(?<=[.!?;])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  for (const sentence of sentences) {
    const mentionsLabel = new RegExp(
      `Nhận\\s+định\\s+(?:[a-d](?:\\s*,\\s*|\\s+và\\s+))*${label}(?:\\b|\\s|,|\\.)`,
      'i',
    );
    if (mentionsLabel.test(sentence)) {
      return sentence;
    }
  }

  return isTrue
    ? `Nhận định đúng theo kiến thức bài học. (${fullExplanation})`
    : `Nhận định sai theo kiến thức bài học. (${fullExplanation})`;
}

export function lsTf(
  num: number,
  topicId: LsdlTopicId,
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
  const id = `lsdl_nh_c${String(num).padStart(3, '0')}`;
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

  const answerSummary = builtStatements
    .map((s) => `${s.label}) ${s.isTrue ? 'Đúng' : 'Sai'}`)
    .join(', ');

  return {
    id,
    subjectId: 'lich_su_dia_li',
    topicId,
    lessonId,
    examIds: resolveLsdlExamIds(examId),
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    prompt,
    points: 1,
    trueLabel: 'Đúng',
    falseLabel: 'Sai',
    statements: builtStatements,
    hints: {
      step1:
        TOPIC_HINT_STEP1[topicId] ??
        'Đọc kĩ bối cảnh và từng nhận định a, b, c, d trong câu hỏi.',
      step2:
        'Kiểm tra từng địa danh, mốc thời gian và đặc điểm tự nhiên – lịch sử trong mỗi ý để xác định Đúng hay Sai.',
      step3: `Đáp án từng ý: ${answerSummary}. Giải thích: ${explanation}`,
    },
    rubricGuide: `Mỗi ý xác định đúng đạt 0,25 điểm (tổng 1 điểm): ${answerSummary}. ${explanation}`,
  };
}
