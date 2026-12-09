import {
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
} from '../../../types/curriculum';

const TOPIC_HINT_STEP1: Record<string, string> = {
  kh_sgk_cd1:
    'Đọc kĩ hiện tượng khoa học trong câu hỏi và liên hệ kiến thức Chủ đề 1: Chất (nước, không khí, gió và bão).',
  kh_sgk_cd2:
    'Đọc kĩ hiện tượng khoa học trong câu hỏi và liên hệ kiến thức Chủ đề 2: Năng lượng (ánh sáng, âm thanh, nhiệt độ và truyền nhiệt).',
  kh_sgk_cd3:
    'Đọc kĩ tình huống trong câu hỏi và liên hệ kiến thức Chủ đề 3: Thực vật và động vật (nhu cầu sống, trao đổi chất, chăm sóc).',
};

export function khMc(
  num: number,
  topicId: 'kh_sgk_cd1' | 'kh_sgk_cd2' | 'kh_sgk_cd3',
  lessonId: string,
  difficulty: Question['difficulty'],
  prompt: string,
  options: [string, string, string, string],
  correctOptionId: 'a' | 'b' | 'c' | 'd',
  explanation: string,
): MultipleChoiceQuestion {
  const id = `kh_nh_c${String(num).padStart(3, '0')}`;
  const optionObjs = (['a', 'b', 'c', 'd'] as const).map((optId, idx) => ({
    id: optId,
    text: options[idx],
  }));
  const correctText = optionObjs.find((o) => o.id === correctOptionId)?.text ?? '';

  return {
    id,
    subjectId: 'khoa_hoc',
    topicId,
    lessonId,
    examIds: [],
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
        'Đọc kĩ câu hỏi và xác định kiến thức Khoa học lớp 4 liên quan.',
      step2: 'So sánh bốn phương án A, B, C, D và loại trừ những phương án sai bản chất khoa học.',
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
  // Match explicit per-statement segment like "b) Sai: ..." or "b) Sai vì ..." up to next "c)" / "d)" or end
  const pattern = new RegExp(
    `(?:^|\\s)${label}\\)\\s*(.+?)(?=\\s+[a-d]\\)|\\s+[a-d],\\s*[a-d]|$)`,
    'i',
  );
  const match = fullExplanation.match(pattern);
  if (match && match[1]) {
    const cleaned = match[1].trim().replace(/\s+/g, ' ');
    if (cleaned.length >= 6) return cleaned;
  }
  return isTrue
    ? `Đúng theo kiến thức bài học. (${fullExplanation})`
    : `Sai theo kiến thức bài học. (${fullExplanation})`;
}

export function khTf(
  num: number,
  topicId: 'kh_sgk_cd1' | 'kh_sgk_cd2' | 'kh_sgk_cd3',
  lessonId: string,
  prompt: string,
  statements: [
    [string, boolean],
    [string, boolean],
    [string, boolean],
    [string, boolean],
  ],
  explanation: string,
): MultiPartChoiceQuestion {
  const id = `kh_nh_c${String(num).padStart(3, '0')}`;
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
    subjectId: 'khoa_hoc',
    topicId,
    lessonId,
    examIds: [],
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
      step2: 'Đối chiếu từng chi tiết trong mỗi nhận định với bản chất khoa học đã học để xác định Đúng hay Sai.',
      step3: `Đáp án từng ý: ${answerSummary}. Giải thích: ${explanation}`,
    },
    rubricGuide: `Mỗi ý xác định đúng đạt 0,25 điểm (tổng 1 điểm): ${answerSummary}. ${explanation}`,
  };
}
