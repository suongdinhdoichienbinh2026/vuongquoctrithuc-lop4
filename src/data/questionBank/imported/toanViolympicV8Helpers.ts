import {
  ConvenientCalcQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceOption,
  MultipleChoiceQuestion,
} from '../../../types/curriculum';

export type V8LessonId =
  | 'vio_b1'
  | 'vio_b2'
  | 'vio_b3'
  | 'vio_b4'
  | 'vio_b5'
  | 'vio_b6'
  | 'vio_b7'
  | 'vio_b8'
  | 'vio_b9'
  | 'vio_b10'
  | 'vio_b11';

const LESSON_TO_TOPIC: Record<V8LessonId, string> = {
  vio_b1: 'vio_cd1',
  vio_b2: 'vio_cd1',
  vio_b3: 'vio_cd2',
  vio_b4: 'vio_cd2',
  vio_b5: 'vio_cd3',
  vio_b6: 'vio_cd3',
  vio_b7: 'vio_cd4',
  vio_b8: 'vio_cd4',
  vio_b9: 'vio_cd2',
  vio_b10: 'vio_cd3',
  vio_b11: 'vio_cd4',
};

export function v8Cite(deNum: number, cauNum: number): string {
  return `Nguồn: Tuyển tập 8 đề ôn thi Violympic Toán lớp 4 Vòng 8 cấp Xã/Phường năm 2026 – 2027 – Cô Trang (ToánIQ.com) – Đề số ${deNum}, Câu ${cauNum}.`;
}

export function v8NumVariants(n: number | string, unit?: string): string[] {
  const rawStr = String(n).trim();
  if (/^[<>=]$/.test(rawStr)) {
    return [rawStr];
  }
  const raw = rawStr.replace(/[\s.,]/g, '');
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

export function v8FormatDisplay(n: number | string): string {
  const rawStr = String(n).trim();
  if (/^[<>=]$/.test(rawStr) || !/^\d+$/.test(rawStr.replace(/[\s.,]/g, ''))) {
    return rawStr;
  }
  const raw = rawStr.replace(/[\s.,]/g, '');
  return raw.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export interface V8McInput {
  de: number;
  cau: number;
  lessonId: V8LessonId;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  contextPassage?: string;
  imageUrl?: string;
  imageCaption?: string;
  options: Array<string | { text: string; imageUrl?: string }>;
  correctLetter: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  step1?: string;
  step2?: string;
}

export function v8Mc(input: V8McInput): MultipleChoiceQuestion {
  const id = `vio_v8_d${input.de}_c${input.cau}`;
  const examId = `vio_v8_de0${input.de}`;
  const letters: Array<'a' | 'b' | 'c' | 'd'> = ['a', 'b', 'c', 'd'];
  const options: MultipleChoiceOption[] = input.options.map((item, idx) =>
    typeof item === 'string'
      ? { id: letters[idx], text: item }
      : { id: letters[idx], text: item.text, ...(item.imageUrl ? { imageUrl: item.imageUrl } : {}) },
  );
  const correctOpt = options.find((o) => o.id === input.correctLetter);
  const answerText = correctOpt ? correctOpt.text : '';
  const topicId = LESSON_TO_TOPIC[input.lessonId];
  const fullExplanation = `${input.explanation} ${v8Cite(input.de, input.cau)}`;

  return {
    id,
    subjectId: 'toan_violympic',
    topicId,
    lessonId: input.lessonId,
    examIds: [examId],
    type: 'multiple_choice',
    difficulty: input.difficulty,
    prompt: input.prompt,
    ...(input.contextPassage ? { contextPassage: input.contextPassage } : {}),
    ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
    ...(input.imageCaption ? { imageCaption: input.imageCaption } : {}),
    points: 10,
    options,
    correctOptionId: input.correctLetter,
    explanation: fullExplanation,
    hints: {
      step1: input.step1 ?? 'Đọc kĩ đề bài và xác định các dữ kiện toán học quan trọng.',
      step2: input.step2 ?? 'Áp dụng công thức hoặc tính chất phù hợp rồi đối chiếu các phương án.',
      step3: `Đáp án đúng là "${answerText}". ${fullExplanation}`,
    },
    rubricGuide: `Chọn đúng "${answerText}": 10 điểm. ${fullExplanation}`,
  };
}

export interface V8FillInput {
  de: number;
  cau: number;
  lessonId: V8LessonId;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  contextPassage?: string;
  expression?: string;
  inputLabel: string;
  placeholder?: string;
  answer: number | string;
  unit?: string;
  extraAccepted?: string[];
  imageUrl?: string;
  imageCaption?: string;
  explanation: string;
  step1?: string;
  step2?: string;
}

export function v8Fill(input: V8FillInput): ConvenientCalcQuestion {
  const id = `vio_v8_d${input.de}_c${input.cau}`;
  const examId = `vio_v8_de0${input.de}`;
  const topicId = LESSON_TO_TOPIC[input.lessonId];
  const display = v8FormatDisplay(input.answer);
  const accepted = Array.from(
    new Set([...v8NumVariants(input.answer, input.unit), ...(input.extraAccepted ?? [])]),
  );
  const fullExplanation = `${input.explanation} ${v8Cite(input.de, input.cau)}`;

  return {
    id,
    subjectId: 'toan_violympic',
    topicId,
    lessonId: input.lessonId,
    examIds: [examId],
    type: 'convenient_calc',
    difficulty: input.difficulty,
    prompt: input.prompt,
    ...(input.contextPassage ? { contextPassage: input.contextPassage } : {}),
    ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
    ...(input.imageCaption ? { imageCaption: input.imageCaption } : {}),
    points: 10,
    expression: input.expression ?? '',
    steps: [
      {
        id: `${id}_ans`,
        label: input.inputLabel,
        placeholder: input.placeholder ?? (/^[<>=]$/.test(String(input.answer)) ? 'Nhập <, = hoặc >' : 'Nhập kết quả số...'),
        acceptedAnswers: accepted,
        displayAnswer: display,
        points: 10,
      },
    ],
    hints: {
      step1: input.step1 ?? 'Đọc kĩ yêu cầu và xác định phép tính hoặc quy luật cần tìm.',
      step2: input.step2 ?? 'Thực hiện từng bước tính toán cẩn thận rồi kiểm tra lại kết quả.',
      step3: `Đáp án đúng là ${display}. ${fullExplanation}`,
    },
    rubricGuide: `Điền đúng kết quả ${display}: 10 điểm. ${fullExplanation}`,
  };
}

export interface V8DualFillInput {
  de: number;
  cau: number;
  lessonId: V8LessonId;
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

export function v8DualFill(input: V8DualFillInput): ConvenientCalcQuestion {
  const id = `vio_v8_d${input.de}_c${input.cau}`;
  const examId = `vio_v8_de0${input.de}`;
  const topicId = LESSON_TO_TOPIC[input.lessonId];
  const d1 = v8FormatDisplay(input.ans1);
  const d2 = v8FormatDisplay(input.ans2);
  const fullExplanation = `${input.explanation} ${v8Cite(input.de, input.cau)}`;

  return {
    id,
    subjectId: 'toan_violympic',
    topicId,
    lessonId: input.lessonId,
    examIds: [examId],
    type: 'convenient_calc',
    difficulty: input.difficulty,
    prompt: input.prompt,
    points: 10,
    expression: input.expression ?? '',
    steps: [
      {
        id: `${id}_s1`,
        label: input.label1,
        placeholder: 'Nhập số thứ nhất...',
        acceptedAnswers: v8NumVariants(input.ans1),
        displayAnswer: d1,
        points: 5,
      },
      {
        id: `${id}_s2`,
        label: input.label2,
        placeholder: 'Nhập số thứ hai...',
        acceptedAnswers: v8NumVariants(input.ans2),
        displayAnswer: d2,
        points: 5,
      },
    ],
    hints: {
      step1: input.step1 ?? 'Xác định tổng và hiệu của hai số cần tìm.',
      step2: input.step2 ?? 'Số lớn = (Tổng + Hiệu) : 2; số bé = Số lớn − Hiệu.',
      step3: `Đáp án đúng là ${d1} và ${d2}. ${fullExplanation}`,
    },
    rubricGuide: `Điền đúng cả hai ô (${d1} và ${d2}): 10 điểm (mỗi ô 5 điểm). ${fullExplanation}`,
  };
}

export interface V8MultiSelectInput {
  de: number;
  cau: number;
  lessonId: V8LessonId;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  imageUrl?: string;
  imageCaption?: string;
  items: Array<{
    label: string;
    text: string;
    isTrue: boolean;
    explanation: string;
  }>;
  summaryExplanation: string;
  step1?: string;
  step2?: string;
}

export function v8MultiSelect(input: V8MultiSelectInput): MultiPartChoiceQuestion {
  const id = `vio_v8_d${input.de}_c${input.cau}`;
  const examId = `vio_v8_de0${input.de}`;
  const topicId = LESSON_TO_TOPIC[input.lessonId];
  const cite = v8Cite(input.de, input.cau);
  const perItemPts = input.items.length === 4 ? [2.5, 2.5, 2.5, 2.5] : input.items.map(() => 10 / input.items.length);

  return {
    id,
    subjectId: 'toan_violympic',
    topicId,
    lessonId: input.lessonId,
    examIds: [examId],
    type: 'multi_part_choice',
    difficulty: input.difficulty,
    prompt: `${input.prompt} (Chọn Đúng với các phương án được chọn, Sai với các phương án không chọn)`,
    ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
    ...(input.imageCaption ? { imageCaption: input.imageCaption } : {}),
    points: 10,
    trueLabel: 'Chọn (Đúng)',
    falseLabel: 'Không chọn (Sai)',
    statements: input.items.map((it, idx) => ({
      id: `${id}_st${idx + 1}`,
      label: it.label,
      text: it.text,
      isTrue: it.isTrue,
      points: perItemPts[idx],
      explanation: it.explanation,
    })),
    hints: {
      step1: input.step1 ?? 'Kiểm tra cẩn thận từng phương án A, B, C, D vì câu hỏi có thể có nhiều đáp án đúng.',
      step2: input.step2 ?? 'Tính toán hoặc đối chiếu định nghĩa toán học cho từng lựa chọn.',
      step3: `${input.summaryExplanation} ${cite}`,
    },
    rubricGuide: `Đánh giá đúng cả ${input.items.length} phương án: 10 điểm. ${input.summaryExplanation} ${cite}`,
  };
}
