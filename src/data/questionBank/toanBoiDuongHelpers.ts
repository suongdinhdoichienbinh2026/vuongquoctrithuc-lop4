import {
  BaseQuestion,
  ConvenientCalcQuestion,
  HintSteps,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  WordProblemQuestion,
  WordProblemStep,
} from '../../types/curriculum';

import {
  frac as gtFrac,
  fracAccepted as gtFracAccepted,
} from './toanGioiTinhHelpers';

export {
  gtVerticalMath,
  gtIntCalcGrid,
  gtFracCalcGrid,
  gtRemainderDivisionGroup,
  gtConvenientDistributive,
  intAccepted,
  frac,
  formatFrac,
} from './toanGioiTinhHelpers';

export function fracAccepted(numOrFrac: number | { n: number; d: number }, den?: number): string[] {
  if (typeof numOrFrac === 'number') {
    if (den === undefined || den === 0) {
      throw new Error(`Invalid fraction arguments: (${numOrFrac}, ${den})`);
    }
    return gtFracAccepted(gtFrac(numOrFrac, den));
  }
  return gtFracAccepted(numOrFrac);
}

export const TDH_IMG_BASE = '/assets/toan_boi_duong/';

interface TdhBaseSpec {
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
    ? {
        imageUrl: `${TDH_IMG_BASE}${image}`,
        ...(imageCaption ? { imageCaption } : {}),
      }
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

export function tdhMc(
  spec: TdhBaseSpec & {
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

export function tdhTf(
  spec: TdhBaseSpec & {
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
    statements: spec.items.map((it, idx) => ({
      id: `s${idx + 1}`,
      label: labels[idx] ?? `${idx + 1})`,
      text: it.text.replace(/^[a-f]\)\s*/i, ''),
      isTrue: it.isTrue,
      explanation: it.explanation,
      points: perItemPts[idx],
    })),
    hints: toHints(spec.hints),
    rubricGuide: spec.rubricGuide,
  };
}

export function tdhMatch(
  spec: TdhBaseSpec & {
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
    difficulty: spec.difficulty ?? 'van_dung',
    prompt: spec.prompt,
    instruction:
      spec.instruction ??
      'Bấm chọn từng mục ở Cột A rồi nối với kết quả tương ứng ở Cột B.',
    leftColumnTitle: spec.leftTitle ?? 'Biểu thức / Yêu cầu',
    rightColumnTitle: spec.rightTitle ?? 'Giá trị tương ứng',
    points: spec.points ?? 2,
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

function cleanTdhDisplay(
  display: string,
  accepted: string[],
): { displayAnswer: string; acceptedAnswers: string[] } {
  const stripped = display.replace(/\s*\([^)]*\)\s*$/g, '').trim();
  const finalDisplay = stripped || display.trim();
  const mergedAccepted = Array.from(
    new Set([...accepted, ...(finalDisplay ? [finalDisplay] : [])]),
  );
  return {
    displayAnswer: finalDisplay,
    acceptedAnswers: mergedAccepted,
  };
}

export function tdhFill(
  spec: TdhBaseSpec & {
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
      : 0.5;
  const builtSteps = spec.steps.map((st, idx) => {
    const { displayAnswer, acceptedAnswers } = cleanTdhDisplay(st.display, st.accepted);
    return {
      id: `st${idx + 1}`,
      label: st.label,
      placeholder: st.placeholder ?? 'Nhập kết quả...',
      acceptedAnswers,
      displayAnswer,
      points: st.points ?? defaultPerStep,
    };
  });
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
    difficulty: spec.difficulty ?? 'van_dung',
    prompt: spec.prompt,
    expression: spec.expression ?? '',
    points: totalPoints,
    ...mediaFields(spec.image, spec.imageCaption),
    steps: builtSteps,
    hints: toHints(spec.hints),
    rubricGuide: spec.rubricGuide,
  };
}

export interface TdhWordStepSpec {
  stepTitle: string;
  statementOptions: [string, string, string];
  correctStatementIndex: 0 | 1 | 2;
  acceptedExpressions: string[];
  displayExpression: string;
  acceptedResults: string[];
  displayResult: string;
  unit: string;
}

export function tdhWordProblem(
  spec: TdhBaseSpec & {
    problemText: string;
    steps: TdhWordStepSpec[];
    finalAnswerLabel?: string;
    acceptedFinalAnswers: string[];
    displayFinalAnswer: string;
    finalAnswerUnit: string;
  },
): WordProblemQuestion {
  const totalPoints = spec.points ?? 2;
  const finalAnswerPoints = 0.5;
  const stepsTotal = Number((totalPoints - finalAnswerPoints).toFixed(2));
  const perStepTotals = splitPoints(stepsTotal, spec.steps.length);

  const builtSteps: WordProblemStep[] = spec.steps.map((st, idx) => {
    const stepMax = perStepTotals[idx];
    const statementPoints = Number((stepMax * 0.4).toFixed(2));
    const calculationPoints = Number((stepMax - statementPoints).toFixed(2));
    return {
      id: `ws${idx + 1}`,
      stepTitle: st.stepTitle,
      statementOptions: st.statementOptions,
      correctStatementIndex: st.correctStatementIndex,
      statementPoints,
      expressionPlaceholder: 'Nhập phép tính...',
      acceptedExpressions: st.acceptedExpressions,
      displayExpression: st.displayExpression,
      resultPlaceholder: 'Nhập kết quả...',
      acceptedResults: st.acceptedResults,
      displayResult: st.displayResult,
      unit: st.unit,
      calculationPoints,
    };
  });

  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'word_problem',
    difficulty: spec.difficulty ?? 'nang_cao',
    prompt: spec.prompt,
    problemText: spec.problemText,
    points: totalPoints,
    ...mediaFields(spec.image, spec.imageCaption),
    steps: builtSteps,
    finalAnswerLabel: spec.finalAnswerLabel ?? 'Đáp số',
    acceptedFinalAnswers: spec.acceptedFinalAnswers,
    displayFinalAnswer: spec.displayFinalAnswer,
    finalAnswerUnit: spec.finalAnswerUnit,
    finalAnswerPoints,
    hints: toHints(spec.hints),
    rubricGuide: spec.rubricGuide,
  };
}
