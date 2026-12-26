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
import { TOAN_CHON_LOC_LESSONS, TOAN_CHON_LOC_TOPIC_ID } from './toanChonLocCurriculum';

export const CL_IMG_BASE = '/assets/toan_chon_loc/';

export const CL_SOURCE_TITLE =
  '216 Bài toán chọn lọc – nâng cao Lớp 4 (Thầy Trần Hữu Hiếu – MATHX)';

const LESSON_TITLE_BY_ID: Record<string, string> = Object.fromEntries(
  TOAN_CHON_LOC_LESSONS.map((l) => [l.id, l.title]),
);

/**
 * Tạo chú thích trích dẫn nguồn tài liệu chuẩn cho từng bài trong bộ 216 bài toán chọn lọc.
 */
export function clSourceCitation(lessonId: string, questionId: string): string {
  const lessonTitle = LESSON_TITLE_BY_ID[lessonId] ?? lessonId;
  const match = questionId.match(/b(\d+)$/i);
  const baiNum = match ? Number(match[1]) : null;
  const baiPart = baiNum !== null ? `, Bài ${baiNum}` : '';
  return `Nguồn: ${CL_SOURCE_TITLE} – ${lessonTitle}${baiPart}.`;
}

function appendCitation(text: string, citation: string): string {
  const trimmed = text.trim();
  if (trimmed.includes('Nguồn:')) return trimmed;
  return `${trimmed}\n(${citation})`;
}

function withHintCitation(hints: HintSteps, citation: string): HintSteps {
  return {
    step1: hints.step1,
    step2: hints.step2,
    step3: appendCitation(hints.step3, citation),
  };
}

export function clIntAccepted(n: number | string, unit?: string): string[] {
  const s = String(n).trim();
  const digitsOnly = s.replace(/\s+/g, '');
  const withSpaces = digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const withDots = digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const set = new Set<string>([s, digitsOnly, withSpaces, withDots]);
  if (unit) {
    for (const v of Array.from(set)) {
      set.add(`${v} ${unit}`);
      set.add(`${v}${unit}`);
    }
  }
  return Array.from(set);
}

export function clFracAccepted(num: number, den: number, unit?: string): string[] {
  const base = [`${num}/${den}`, `${num} / ${den}`];
  const set = new Set<string>(base);
  if (unit) {
    for (const v of base) {
      set.add(`${v} ${unit}`);
    }
  }
  return Array.from(set);
}

export function clMc(params: {
  id: string;
  lessonId: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  points?: number;
  prompt: string;
  contextPassage?: string;
  image?: string;
  imageCaption?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  hints: HintSteps;
  rubricGuide?: string;
}): MultipleChoiceQuestion {
  const ids = ['A', 'B', 'C', 'D'] as const;
  const citation = clSourceCitation(params.lessonId, params.id);
  const fullExplanation = appendCitation(params.explanation, citation);
  return {
    id: params.id,
    subjectId: 'toan',
    topicId: TOAN_CHON_LOC_TOPIC_ID,
    lessonId: params.lessonId,
    examIds: [],
    type: 'multiple_choice',
    difficulty: params.difficulty ?? 'nang_cao',
    points: params.points ?? 1,
    prompt: params.prompt,
    contextPassage: params.contextPassage,
    imageUrl: params.image ? `${CL_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    options: params.options.map((text, idx) => ({ id: ids[idx], text })),
    correctOptionId: ids[params.correctIndex],
    explanation: fullExplanation,
    hints: withHintCitation(params.hints, citation),
    rubricGuide: appendCitation(params.rubricGuide ?? params.explanation, citation),
  };
}

export function clTf(params: {
  id: string;
  lessonId: string;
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
  const citation = clSourceCitation(params.lessonId, params.id);
  return {
    id: params.id,
    subjectId: 'toan',
    topicId: TOAN_CHON_LOC_TOPIC_ID,
    lessonId: params.lessonId,
    examIds: [],
    type: 'multi_part_choice',
    difficulty: params.difficulty ?? 'nang_cao',
    points: Number((params.statements.length * ptsEach).toFixed(2)),
    prompt: params.prompt,
    contextPassage: params.contextPassage,
    imageUrl: params.image ? `${CL_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    statements: params.statements.map((st, idx) => ({
      id: `s${idx + 1}`,
      label: st.label,
      text: st.text,
      isTrue: st.isTrue,
      points: ptsEach,
      explanation: st.explanation,
    })),
    hints: withHintCitation(params.hints, citation),
    rubricGuide: appendCitation(params.rubricGuide, citation),
  };
}

export function clMatch(params: {
  id: string;
  lessonId: string;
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
  const rightOrder =
    ids.length >= 4
      ? [ids[2], ids[0], ids[3], ids[1], ...ids.slice(4)]
      : ids.length === 3
        ? [ids[1], ids[2], ids[0]]
        : [...ids].reverse();
  const citation = clSourceCitation(params.lessonId, params.id);
  return {
    id: params.id,
    subjectId: 'toan',
    topicId: TOAN_CHON_LOC_TOPIC_ID,
    lessonId: params.lessonId,
    examIds: [],
    type: 'matching_pairs',
    difficulty: params.difficulty ?? 'nang_cao',
    points: 2,
    prompt: params.prompt,
    instruction: params.instruction ?? 'Nối mỗi mục ở cột trái với kết quả đúng tương ứng ở cột phải.',
    leftColumnTitle: params.leftColumnTitle ?? 'Mục cần xác định',
    rightColumnTitle: params.rightColumnTitle ?? 'Kết quả tương ứng',
    imageUrl: params.image ? `${CL_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    pairs: params.pairs.map((p, idx) => ({
      id: ids[idx],
      leftText: p.left,
      rightText: p.right,
    })),
    rightOrder,
    hints: withHintCitation(params.hints, citation),
    rubricGuide: appendCitation(params.rubricGuide, citation),
  };
}

export function clFill(params: {
  id: string;
  lessonId: string;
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
  const citation = clSourceCitation(params.lessonId, params.id);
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
    topicId: TOAN_CHON_LOC_TOPIC_ID,
    lessonId: params.lessonId,
    examIds: [],
    type: 'convenient_calc',
    difficulty: params.difficulty ?? 'nang_cao',
    points: Number(totalPts.toFixed(2)),
    prompt: params.prompt,
    contextPassage: params.contextPassage,
    expression: params.expression,
    imageUrl: params.image ? `${CL_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    steps: mappedSteps,
    hints: withHintCitation(params.hints, citation),
    rubricGuide: appendCitation(params.rubricGuide, citation),
  };
}

export function clWordProblem(params: {
  id: string;
  lessonId: string;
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
  const citation = clSourceCitation(params.lessonId, params.id);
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
  const totalPts = mappedSteps.reduce((s, st) => s + st.statementPoints + st.calculationPoints, 0) + finalPts;
  return {
    id: params.id,
    subjectId: 'toan',
    topicId: TOAN_CHON_LOC_TOPIC_ID,
    lessonId: params.lessonId,
    examIds: [],
    type: 'word_problem',
    difficulty: params.difficulty ?? 'nang_cao',
    points: Number(totalPts.toFixed(2)),
    prompt: params.prompt,
    problemText: params.problemText,
    imageUrl: params.image ? `${CL_IMG_BASE}${params.image}` : undefined,
    imageCaption: params.imageCaption,
    steps: mappedSteps,
    finalAnswerLabel: params.finalAnswerLabel ?? 'Đáp số',
    displayFinalAnswer: params.displayFinalAnswer,
    acceptedFinalAnswers: Array.from(
      new Set([params.displayFinalAnswer, ...params.acceptedFinalAnswers]),
    ),
    finalAnswerUnit: params.finalAnswerUnit,
    finalAnswerPoints: finalPts,
    hints: withHintCitation(params.hints, citation),
    rubricGuide: appendCitation(params.rubricGuide, citation),
  };
}
