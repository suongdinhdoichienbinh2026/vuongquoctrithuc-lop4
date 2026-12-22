import {
  BaseQuestion,
  ConvenientCalcQuestion,
  EssayQuestion,
  HintSteps,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
} from '../../types/curriculum';

export const IMG_BASE = '/assets/toan_vbt_nc/';

interface BaseSpec {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: BaseQuestion['difficulty'];
  prompt: string;
  points?: number;
  image?: string;
  imageCaption?: string;
  hints: [string, string, string];
  rubricGuide: string;
}

function toHints(h: [string, string, string]): HintSteps {
  return { step1: h[0], step2: h[1], step3: h[2] };
}

function mediaFields(image?: string, imageCaption?: string) {
  return image
    ? { imageUrl: `${IMG_BASE}${image}`, ...(imageCaption ? { imageCaption } : {}) }
    : {};
}

function splitPoints(total: number, count: number): number[] {
  if (count <= 0) return [];
  const base = Number((total / count).toFixed(2));
  const arr = Array.from({ length: count }, () => base);
  const sumExceptLast = Number((base * (count - 1)).toFixed(2));
  arr[count - 1] = Number((total - sumExceptLast).toFixed(2));
  return arr;
}

export function vbtMc(
  spec: BaseSpec & {
    options: [string, string, string, string];
    correct: 'a' | 'b' | 'c' | 'd';
    explanation: string;
  },
): MultipleChoiceQuestion {
  const letters: ('a' | 'b' | 'c' | 'd')[] = ['a', 'b', 'c', 'd'];
  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'multiple_choice',
    difficulty: spec.difficulty ?? 'van_dung',
    prompt: spec.prompt,
    points: spec.points ?? 1,
    ...mediaFields(spec.image, spec.imageCaption),
    options: spec.options.map((text, idx) => ({ id: letters[idx], text })),
    correctOptionId: spec.correct,
    explanation: spec.explanation,
    hints: toHints(spec.hints),
    rubricGuide: spec.rubricGuide,
  };
}

export function vbtTf(
  spec: BaseSpec & {
    items: { text: string; isTrue: boolean; explanation: string }[];
  },
): MultiPartChoiceQuestion {
  const totalPoints = spec.points ?? Number((spec.items.length * 0.5).toFixed(2));
  const perItemPts = splitPoints(totalPoints, spec.items.length);
  const labels = ['a)', 'b)', 'c)', 'd)', 'e)', 'f)'];
  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'multi_part_choice',
    difficulty: spec.difficulty ?? 'van_dung',
    prompt: spec.prompt,
    points: totalPoints,
    ...mediaFields(spec.image, spec.imageCaption),
    trueLabel: 'Đ',
    falseLabel: 'S',
    statements: spec.items.map((it, idx) => {
      const cleanedText = it.text.replace(/^[a-f]\)\s*/i, '');
      return {
        id: `s${idx + 1}`,
        label: labels[idx] ?? `${idx + 1})`,
        text: cleanedText,
        isTrue: it.isTrue,
        explanation: it.explanation,
        points: perItemPts[idx],
      };
    }),
    hints: toHints(spec.hints),
    rubricGuide: spec.rubricGuide,
  };
}

export function vbtMatch(
  spec: BaseSpec & {
    leftTitle?: string;
    rightTitle?: string;
    instruction?: string;
    pairs: [string, string][];
  },
): MatchingPairsQuestion {
  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'matching_pairs',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt,
    instruction:
      spec.instruction ??
      'Bấm chọn từng mục ở Cột A rồi nối với kết quả tương ứng ở Cột B.',
    leftColumnTitle: spec.leftTitle ?? 'Biểu thức / Phép tính',
    rightColumnTitle: spec.rightTitle ?? 'Giá trị tương ứng',
    points: spec.points ?? 1.5,
    ...mediaFields(spec.image, spec.imageCaption),
    pairs: spec.pairs.map(([leftText, rightText], idx) => ({
      id: `p${idx + 1}`,
      leftText,
      rightText,
    })),
    hints: toHints(spec.hints),
    rubricGuide: spec.rubricGuide,
  };
}

export function vbtFill(
  spec: BaseSpec & {
    expression?: string;
    steps: {
      label: string;
      placeholder?: string;
      accepted: string[];
      display: string;
      points?: number;
    }[];
  },
): ConvenientCalcQuestion {
  const defaultPerStep =
    spec.points !== undefined
      ? Number((spec.points / spec.steps.length).toFixed(2))
      : spec.steps.length <= 2
        ? 0.5
        : spec.steps.length <= 4
          ? 0.5
          : 0.25;
  const builtSteps = spec.steps.map((st, idx) => ({
    id: `st${idx + 1}`,
    label: st.label,
    placeholder: st.placeholder ?? 'Nhập đáp án...',
    acceptedAnswers: st.accepted,
    displayAnswer: st.display,
    points: st.points ?? defaultPerStep,
  }));
  const totalPoints =
    spec.points ??
    Number(builtSteps.reduce((sum, s) => sum + s.points, 0).toFixed(2));
  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'convenient_calc',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt,
    expression: spec.expression ?? '',
    points: totalPoints,
    ...mediaFields(spec.image, spec.imageCaption),
    steps: builtSteps,
    hints: toHints(spec.hints),
    rubricGuide: spec.rubricGuide,
  };
}

export function vbtEssay(
  spec: BaseSpec & {
    placeholder?: string;
    minWords?: number;
    criteria: {
      label: string;
      keywords: string[];
      minMatches?: number;
      points?: number;
    }[];
    modelAnswer: string;
  },
): EssayQuestion {
  const totalPoints = spec.points ?? 2;
  const critPts = splitPoints(totalPoints, spec.criteria.length);
  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'essay',
    difficulty: spec.difficulty ?? 'van_dung',
    prompt: spec.prompt,
    points: totalPoints,
    minWords: spec.minWords ?? 6,
    placeholder:
      spec.placeholder ??
      'Bài giải:\nTrình bày đầy đủ lời giải, phép tính và đáp số vào khung này...',
    ...mediaFields(spec.image, spec.imageCaption),
    criteria: spec.criteria.map((c, idx) => ({
      id: `c${idx + 1}`,
      label: c.label,
      keywords: c.keywords,
      minMatches: c.minMatches ?? 1,
      points: c.points ?? critPts[idx],
      sampleDetail: c.label,
    })),
    modelAnswer: spec.modelAnswer,
    hints: toHints(spec.hints),
    rubricGuide: spec.rubricGuide,
  };
}
