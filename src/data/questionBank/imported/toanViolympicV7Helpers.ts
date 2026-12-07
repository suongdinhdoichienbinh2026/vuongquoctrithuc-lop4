import {
  ConvenientCalcQuestion,
  MultipleChoiceOption,
  MultipleChoiceQuestion,
} from '../../../types/curriculum';

export type V7LessonId =
  | 'vio_b1'
  | 'vio_b2'
  | 'vio_b3'
  | 'vio_b4'
  | 'vio_b5'
  | 'vio_b6'
  | 'vio_b7'
  | 'vio_b8';

const LESSON_TO_TOPIC: Record<V7LessonId, string> = {
  vio_b1: 'vio_cd1',
  vio_b2: 'vio_cd1',
  vio_b3: 'vio_cd2',
  vio_b4: 'vio_cd2',
  vio_b5: 'vio_cd3',
  vio_b6: 'vio_cd3',
  vio_b7: 'vio_cd4',
  vio_b8: 'vio_cd4',
};

export function numVariants(n: number | string, unit?: string): string[] {
  const raw = String(n).replace(/[\s.,]/g, '');
  const spaced = raw.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const dotted = raw.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const set = new Set<string>([raw, spaced, dotted]);
  if (unit) {
    set.add(`${raw}${unit}`);
    set.add(`${raw} ${unit}`);
    set.add(`${spaced} ${unit}`);
  }
  return Array.from(set);
}

export function formatDisplayNum(n: number | string): string {
  const raw = String(n).replace(/[\s.,]/g, '');
  return raw.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export interface V7McInput {
  id: string;
  examId: string;
  lessonId: V7LessonId;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  imageUrl?: string;
  imageCaption?: string;
  options: Array<string | { text: string; imageUrl?: string }>;
  correctLetter: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  step1?: string;
  step2?: string;
}

export function v7Mc(input: V7McInput): MultipleChoiceQuestion {
  const letters: Array<'a' | 'b' | 'c' | 'd'> = ['a', 'b', 'c', 'd'];
  const options: MultipleChoiceOption[] = input.options.map((item, idx) =>
    typeof item === 'string'
      ? { id: letters[idx], text: item }
      : { id: letters[idx], text: item.text, ...(item.imageUrl ? { imageUrl: item.imageUrl } : {}) },
  );
  const correctOpt = options.find((o) => o.id === input.correctLetter);
  const answerText = correctOpt ? correctOpt.text : '';
  const topicId = LESSON_TO_TOPIC[input.lessonId];

  return {
    id: input.id,
    subjectId: 'toan_violympic',
    topicId,
    lessonId: input.lessonId,
    examIds: [input.examId],
    type: 'multiple_choice',
    difficulty: input.difficulty,
    prompt: input.prompt,
    ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
    ...(input.imageCaption ? { imageCaption: input.imageCaption } : {}),
    points: 10,
    options,
    correctOptionId: input.correctLetter,
    explanation: input.explanation,
    hints: {
      step1: input.step1 ?? 'Đọc kĩ đề bài và xác định các dữ kiện quan trọng.',
      step2: input.step2 ?? 'Áp dụng công thức hoặc tính chất toán học phù hợp rồi kiểm tra lại.',
      step3: `Đáp án đúng là "${answerText}". ${input.explanation}`,
    },
    rubricGuide: `Chọn đúng "${answerText}": 10 điểm. ${input.explanation}`,
  };
}

export interface V7FillInput {
  id: string;
  examId: string;
  lessonId: V7LessonId;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  expression?: string;
  inputLabel: string;
  answer: number | string;
  unit?: string;
  extraAccepted?: string[];
  imageUrl?: string;
  imageCaption?: string;
  explanation: string;
  step1?: string;
  step2?: string;
}

export function v7Fill(input: V7FillInput): ConvenientCalcQuestion {
  const topicId = LESSON_TO_TOPIC[input.lessonId];
  const display = formatDisplayNum(input.answer);
  const accepted = Array.from(
    new Set([...numVariants(input.answer, input.unit), ...(input.extraAccepted ?? [])]),
  );

  return {
    id: input.id,
    subjectId: 'toan_violympic',
    topicId,
    lessonId: input.lessonId,
    examIds: [input.examId],
    type: 'convenient_calc',
    difficulty: input.difficulty,
    prompt: input.prompt,
    ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
    ...(input.imageCaption ? { imageCaption: input.imageCaption } : {}),
    points: 10,
    expression: input.expression ?? '',
    steps: [
      {
        id: `${input.id}_ans`,
        label: input.inputLabel,
        placeholder: 'Nhập kết quả số...',
        acceptedAnswers: accepted,
        displayAnswer: display,
        points: 10,
      },
    ],
    hints: {
      step1: input.step1 ?? 'Đọc kĩ yêu cầu và xác định phép tính hoặc quy luật cần tìm.',
      step2: input.step2 ?? 'Thực hiện tính toán cẩn thận theo từng bước.',
      step3: `Đáp án đúng là ${display}. ${input.explanation}`,
    },
    rubricGuide: `Điền đúng kết quả ${display}: 10 điểm. ${input.explanation}`,
  };
}

export interface V7DualFillInput {
  id: string;
  examId: string;
  lessonId: V7LessonId;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  expression?: string;
  label1: string;
  ans1: number | string;
  label2: string;
  ans2: number | string;
  explanation: string;
  step1?: string;
  step2?: string;
}

export function v7DualFill(input: V7DualFillInput): ConvenientCalcQuestion {
  const topicId = LESSON_TO_TOPIC[input.lessonId];
  const d1 = formatDisplayNum(input.ans1);
  const d2 = formatDisplayNum(input.ans2);

  return {
    id: input.id,
    subjectId: 'toan_violympic',
    topicId,
    lessonId: input.lessonId,
    examIds: [input.examId],
    type: 'convenient_calc',
    difficulty: input.difficulty,
    prompt: input.prompt,
    points: 10,
    expression: input.expression ?? '',
    steps: [
      {
        id: `${input.id}_s1`,
        label: input.label1,
        placeholder: 'Nhập số thứ nhất...',
        acceptedAnswers: numVariants(input.ans1),
        displayAnswer: d1,
        points: 5,
      },
      {
        id: `${input.id}_s2`,
        label: input.label2,
        placeholder: 'Nhập số thứ hai...',
        acceptedAnswers: numVariants(input.ans2),
        displayAnswer: d2,
        points: 5,
      },
    ],
    hints: {
      step1: input.step1 ?? 'Đổi đơn vị đo thời gian bằng phép chia có dư.',
      step2: input.step2 ?? 'Thương là đơn vị lớn, số dư là đơn vị nhỏ.',
      step3: `Đáp án đúng là ${d1} và ${d2}. ${input.explanation}`,
    },
    rubricGuide: `Điền đúng cả hai ô (${d1} và ${d2}): 10 điểm (mỗi ô 5 điểm). ${input.explanation}`,
  };
}
