import {
  ConvenientCalcQuestion,
  ConvenientCalcStep,
  HintSteps,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  WordProblemQuestion,
  WordProblemStep,
} from '../../types/curriculum';
import {
  TOAN_IQ_CD1_TOPIC_ID,
  TOAN_IQ_CD2_TOPIC_ID,
  TOAN_IQ_CD3_TOPIC_ID,
  TOAN_IQ_CD4_TOPIC_ID,
  TOAN_IQ_CD5_TOPIC_ID,
  TOAN_IQ_CD6_TOPIC_ID,
  TOAN_IQ_CD7_TOPIC_ID,
  TOAN_IQ_CD8_TOPIC_ID,
  TOAN_IQ_CD9_TOPIC_ID,
  TOAN_IQ_CD10_TOPIC_ID,
  TOAN_IQ_CD11_TOPIC_ID,
  TOAN_IQ_CD12_TOPIC_ID,
  TOAN_IQ_CD13_TOPIC_ID,
  TOAN_IQ_CD14_TOPIC_ID,
} from './toanIqCurriculum';

export const IQ_IMG_BASE = '/assets/toan_iq/';

export const IQ_SOURCE_TITLE =
  'Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com)';

export function resolveIqTopicId(lessonId: string): string {
  if (lessonId.startsWith('toan_iq_cd1_')) return TOAN_IQ_CD1_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd2_')) return TOAN_IQ_CD2_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd3_')) return TOAN_IQ_CD3_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd4_')) return TOAN_IQ_CD4_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd5_')) return TOAN_IQ_CD5_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd6_')) return TOAN_IQ_CD6_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd7_')) return TOAN_IQ_CD7_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd8_')) return TOAN_IQ_CD8_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd9_')) return TOAN_IQ_CD9_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd10_')) return TOAN_IQ_CD10_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd11_')) return TOAN_IQ_CD11_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd12_')) return TOAN_IQ_CD12_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd13_')) return TOAN_IQ_CD13_TOPIC_ID;
  if (lessonId.startsWith('toan_iq_cd14_')) return TOAN_IQ_CD14_TOPIC_ID;
  return TOAN_IQ_CD7_TOPIC_ID;
}

export function iqCitation(sourceRef: string): string {
  const clean = sourceRef.replace(/\.+$/, '').trim();
  return `Nguồn: ${IQ_SOURCE_TITLE} – ${clean}.`;
}

function appendCitation(text: string, sourceRef: string): string {
  const trimmed = text.trim();
  if (trimmed.includes('Nguồn:')) return trimmed;
  return `${trimmed}\n(${iqCitation(sourceRef)})`;
}

function withHintCitation(hints: HintSteps, sourceRef: string): HintSteps {
  return {
    step1: hints.step1,
    step2: hints.step2,
    step3: appendCitation(hints.step3, sourceRef),
  };
}

export function iqIntAccepted(n: number | string, unit?: string): string[] {
  const s = String(n).trim();
  const digitsOnly = s.replace(/\s+/g, '');
  const withSpaces = /^-?\d+$/.test(digitsOnly)
    ? digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    : s;
  const withDots = /^-?\d+$/.test(digitsOnly)
    ? digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
    : s;
  const set = new Set<string>([s, digitsOnly, withSpaces, withDots]);
  if (unit) {
    for (const v of Array.from(set)) {
      set.add(`${v} ${unit}`);
      set.add(`${v}${unit}`);
    }
  }
  return Array.from(set);
}

export function iqFracAccepted(num: number, den: number, unit?: string): string[] {
  const base = [`${num}/${den}`, `${num} / ${den}`];
  const set = new Set<string>(base);
  if (unit) {
    for (const v of base) {
      set.add(`${v} ${unit}`);
    }
  }
  return Array.from(set);
}

export function iqDivRemAccepted(q: number, r: number): string[] {
  const qVars = iqIntAccepted(q);
  const rVars = iqIntAccepted(r);
  const set = new Set<string>();
  for (const qv of qVars) {
    for (const rv of rVars) {
      set.add(`${qv} dư ${rv}`);
      set.add(`${qv} (dư ${rv})`);
      set.add(`${qv}, dư ${rv}`);
    }
  }
  return Array.from(set);
}

export function iqFormatNum(n: number): string {
  const s = String(n);
  if (Math.abs(n) < 10000) return s;
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function iqMc(params: {
  id: string;
  lessonId: string;
  sourceRef: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  contextPassage?: string;
  image?: string;
  imageCaption?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hints: HintSteps;
  rubricGuide?: string;
}): MultipleChoiceQuestion {
  const ids = ['A', 'B', 'C', 'D'] as const;
  return {
    id: params.id,
    subjectId: 'toan',
    topicId: resolveIqTopicId(params.lessonId),
    lessonId: params.lessonId,
    examIds: [],
    type: 'multiple_choice',
    difficulty: params.difficulty ?? 'van_dung',
    points: 1,
    prompt: params.prompt,
    contextPassage: params.contextPassage,
    imageUrl: params.image ? `${IQ_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    options: params.options.map((text, idx) => ({ id: ids[idx], text })),
    correctOptionId: ids[params.correctIndex],
    explanation: appendCitation(params.explanation, params.sourceRef),
    hints: withHintCitation(params.hints, params.sourceRef),
    rubricGuide: appendCitation(params.rubricGuide ?? params.explanation, params.sourceRef),
  };
}

export function iqTf(params: {
  id: string;
  lessonId: string;
  sourceRef: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  contextPassage?: string;
  image?: string;
  imageCaption?: string;
  statements: Array<{
    label: string;
    text: string;
    isTrue: boolean;
    explanation: string;
  }>;
  hints: HintSteps;
  rubricGuide: string;
}): MultiPartChoiceQuestion {
  const ptsEach = 0.5;
  return {
    id: params.id,
    subjectId: 'toan',
    topicId: resolveIqTopicId(params.lessonId),
    lessonId: params.lessonId,
    examIds: [],
    type: 'multi_part_choice',
    difficulty: params.difficulty ?? 'van_dung',
    points: Number((params.statements.length * ptsEach).toFixed(2)),
    prompt: params.prompt,
    contextPassage: params.contextPassage,
    imageUrl: params.image ? `${IQ_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    statements: params.statements.map((st, idx) => ({
      id: `s${idx + 1}`,
      label: st.label,
      text: st.text,
      isTrue: st.isTrue,
      points: ptsEach,
      explanation: st.explanation,
    })),
    hints: withHintCitation(params.hints, params.sourceRef),
    rubricGuide: appendCitation(params.rubricGuide, params.sourceRef),
  };
}

export function iqMatch(params: {
  id: string;
  lessonId: string;
  sourceRef: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  instruction?: string;
  leftColumnTitle?: string;
  rightColumnTitle?: string;
  image?: string;
  imageCaption?: string;
  pairs: Array<{ left: string; right: string }>;
  hints: HintSteps;
  rubricGuide: string;
}): MatchingPairsQuestion {
  const ids = params.pairs.map((_, idx) => `p${idx + 1}`);
  // Deterministic non-trivial permutation for right column so pairs are never pre-aligned
  const rightOrder = ids.map((_, idx) => ids[(idx * 3 + 2) % ids.length]);
  // Ensure permutation has all unique ids (fallback to simple rotation if gcd(3, n) !== 1)
  const uniqueCheck = new Set(rightOrder);
  const finalRightOrder =
    uniqueCheck.size === ids.length
      ? rightOrder
      : ids.map((_, idx) => ids[(idx + 2) % ids.length]);

  return {
    id: params.id,
    subjectId: 'toan',
    topicId: resolveIqTopicId(params.lessonId),
    lessonId: params.lessonId,
    examIds: [],
    type: 'matching_pairs',
    difficulty: params.difficulty ?? 'van_dung',
    points: 2,
    prompt: params.prompt,
    instruction:
      params.instruction ?? 'Nối mỗi ô ở cột trái với ô có giá trị bằng nhau ở cột phải.',
    leftColumnTitle: params.leftColumnTitle ?? 'Biểu thức / Giá trị 1',
    rightColumnTitle: params.rightColumnTitle ?? 'Biểu thức / Giá trị 2',
    imageUrl: params.image ? `${IQ_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    pairs: params.pairs.map((p, idx) => ({
      id: ids[idx],
      leftText: p.left,
      rightText: p.right,
    })),
    rightOrder: finalRightOrder,
    hints: withHintCitation(params.hints, params.sourceRef),
    rubricGuide: appendCitation(params.rubricGuide, params.sourceRef),
  };
}

export function iqFill(params: {
  id: string;
  lessonId: string;
  sourceRef: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  expression: string;
  contextPassage?: string;
  image?: string;
  imageCaption?: string;
  steps: Array<{
    label: string;
    placeholder: string;
    displayAnswer: string;
    acceptedAnswers: string[];
    points?: number;
  }>;
  hints: HintSteps;
  rubricGuide: string;
}): ConvenientCalcQuestion {
  const mappedSteps: ConvenientCalcStep[] = params.steps.map((st, idx) => ({
    id: `s${idx + 1}`,
    label: st.label,
    placeholder: st.placeholder,
    displayAnswer: st.displayAnswer,
    acceptedAnswers: Array.from(new Set([st.displayAnswer, ...st.acceptedAnswers])),
    points: st.points ?? 1,
  }));
  const totalPts = mappedSteps.reduce((sum, st) => sum + st.points, 0);
  return {
    id: params.id,
    subjectId: 'toan',
    topicId: resolveIqTopicId(params.lessonId),
    lessonId: params.lessonId,
    examIds: [],
    type: 'convenient_calc',
    difficulty: params.difficulty ?? 'van_dung',
    points: Number(totalPts.toFixed(2)),
    prompt: params.prompt,
    contextPassage: params.contextPassage,
    expression: params.expression,
    imageUrl: params.image ? `${IQ_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    steps: mappedSteps,
    hints: withHintCitation(params.hints, params.sourceRef),
    rubricGuide: appendCitation(params.rubricGuide, params.sourceRef),
  };
}

export function iqWordProblem(params: {
  id: string;
  lessonId: string;
  sourceRef: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  problemText: string;
  image?: string;
  imageCaption?: string;
  steps: Array<{
    stepTitle: string;
    statementOptions: string[];
    correctStatementIndex: number;
    expressionPlaceholder?: string;
    displayExpression: string;
    acceptedExpressions: string[];
    resultPlaceholder?: string;
    displayResult: string;
    acceptedResults: string[];
    unit: string;
  }>;
  finalAnswerLabel?: string;
  displayFinalAnswer: string;
  acceptedFinalAnswers: string[];
  finalAnswerUnit: string;
  hints: HintSteps;
  rubricGuide: string;
}): WordProblemQuestion {
  const mappedSteps: WordProblemStep[] = params.steps.map((st, idx) => ({
    id: `wp${idx + 1}`,
    stepTitle: st.stepTitle,
    statementOptions: st.statementOptions,
    correctStatementIndex: st.correctStatementIndex,
    statementPoints: 0.5,
    expressionPlaceholder: st.expressionPlaceholder ?? 'Nhập phép tính',
    displayExpression: st.displayExpression,
    acceptedExpressions: Array.from(new Set([st.displayExpression, ...st.acceptedExpressions])),
    resultPlaceholder: st.resultPlaceholder ?? 'Nhập kết quả',
    displayResult: st.displayResult,
    acceptedResults: Array.from(new Set([st.displayResult, ...st.acceptedResults])),
    unit: st.unit,
    calculationPoints: 1,
  }));
  const finalPts = 0.5;
  const totalPts =
    mappedSteps.reduce((s, st) => s + st.statementPoints + st.calculationPoints, 0) + finalPts;
  return {
    id: params.id,
    subjectId: 'toan',
    topicId: resolveIqTopicId(params.lessonId),
    lessonId: params.lessonId,
    examIds: [],
    type: 'word_problem',
    difficulty: params.difficulty ?? 'nang_cao',
    points: Number(totalPts.toFixed(2)),
    prompt: params.prompt,
    problemText: params.problemText,
    imageUrl: params.image ? `${IQ_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    steps: mappedSteps,
    finalAnswerLabel: params.finalAnswerLabel ?? 'Đáp số',
    displayFinalAnswer: params.displayFinalAnswer,
    acceptedFinalAnswers: Array.from(
      new Set([params.displayFinalAnswer, ...params.acceptedFinalAnswers]),
    ),
    finalAnswerUnit: params.finalAnswerUnit,
    finalAnswerPoints: finalPts,
    hints: withHintCitation(params.hints, params.sourceRef),
    rubricGuide: appendCitation(params.rubricGuide, params.sourceRef),
  };
}
