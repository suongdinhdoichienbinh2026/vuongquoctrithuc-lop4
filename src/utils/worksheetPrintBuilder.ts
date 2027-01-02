import {
  MatchingPairItem,
  MultipleChoiceOption,
  Question,
  SavedSession,
  SubjectId,
} from '../types/curriculum';
import type { WrongQuestionBankMap } from './wrongQuestionBank';
import { extractEssaySubparts } from './essaySubparts';
import { getVietnameseInlineBlankSpec } from './inlinePassageBlanks';
import {
  normalizeInlineBlankExpression,
  parseInlineLetterBlankTokens,
  parsePromptDisplay,
  parseWordBoxExpression,
  shouldShowImageCaption,
  stripInlineFormatting,
} from './questionDisplay';

export type WorksheetTemplate = 'worksheet' | 'exam';
export type WorksheetFontScale = 'standard' | 'large';
export type WorksheetSectionGrouping = 'original' | 'by_type';
export type WorksheetQuestionStatus = 'unanswered' | 'wrong' | 'correct';
export type WorksheetQuestionStatusFilter =
  | 'all'
  | 'unanswered'
  | 'wrong'
  | 'unmastered'
  | 'correct';

export type WorksheetQuestionStatusCounts = Record<WorksheetQuestionStatusFilter, number>;

export type InlinePromptBlankSegment =
  | { type: 'text'; text: string }
  | { type: 'blank'; widthMm: number };

export interface InlinePromptBlankSpec {
  segments: InlinePromptBlankSegment[];
  blankCount: number;
}

export interface WorksheetPrintOptions {
  template: WorksheetTemplate;
  fontScale: WorksheetFontScale;
  sectionGrouping: WorksheetSectionGrouping;
  includeAnswerKey: boolean;
  includeGradingGuide: boolean;
  includeAudioTranscriptInKey: boolean;
  showBrandIdentity: boolean;
  questionStatusFilter: WorksheetQuestionStatusFilter;
  questionLimit: number | null;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  shuffleSeed: number;
  schoolName: string;
  studentName: string;
  className: string;
  customTitle: string;
  durationMinutes: number | null;
}

export interface WorksheetPrintRequest {
  subjectId: SubjectId;
  subjectName: string;
  title: string;
  subtitle?: string;
  durationMinutes?: number | null;
  defaultTemplate?: WorksheetTemplate;
  questions: Question[];
  /** Optional in-memory question status map (zero Firestore) for filtering printable questions */
  questionStatusMap?: Record<string, WorksheetQuestionStatus>;
}

export interface SubjectPrintTheme {
  id: string;
  primary: string;
  secondary: string;
  accent: string;
  softBg: string;
  softAccentBg: string;
  border: string;
  badgeText: string;
  headerGradient: string;
  motifLabel: string;
}

export interface PrintableMcOption {
  letter: string;
  originalId: string;
  text: string;
  imageUrl?: string;
  isCorrect: boolean;
}

export interface PrintableMatchingDisplay {
  leftItems: Array<{ num: number; id: string; text: string; imageUrl?: string }>;
  rightItems: Array<{ letter: string; id: string; text: string; imageUrl?: string }>;
  answerPairsText: string;
}

export interface PrintableAudioQrInfo {
  hasAudio: boolean;
  qrUrl: string;
  showQrCard: boolean;
  sharedQuestionRange?: string;
  sharedRefNumber?: number;
  trackLabel: string;
  hasAudioFile: boolean;
  audioScript?: string;
}

export type PrintableImageLayout = 'side_left' | 'left' | 'center';

export interface PrintableQuestionItem {
  displayNumber: number;
  question: Question;
  sectionTag?: string;
  cleanPrompt: string;
  showImageCaptionOnSheet: boolean;
  isWideImage: boolean;
  imageLayout: PrintableImageLayout;
  mcOptions?: PrintableMcOption[];
  mcColumns?: 1 | 2 | 4;
  matchingDisplay?: PrintableMatchingDisplay;
  writingLinesCount: number;
  inlinePromptBlankSpec?: InlinePromptBlankSpec;
  essaySubparts?: Array<{ key: string; label: string; text: string; lines: number }>;
  convenientCalcExtraLines?: number;
  dragDropZoneLines?: number[];
  vietnameseInlinePassage?: ReturnType<typeof getVietnameseInlineBlankSpec>;
  normalizedInlineBlankExpr?: string;
  audioQr?: PrintableAudioQrInfo;
  quickAnswerSummary: string;
  detailedSolution: string;
}

export interface PrintableSection {
  id: string;
  title: string;
  subtitle?: string;
  totalPoints: number;
  items: PrintableQuestionItem[];
}

export interface PrintableWorksheetModel {
  title: string;
  subtitle: string;
  subjectId: SubjectId;
  subjectName: string;
  theme: SubjectPrintTheme;
  options: WorksheetPrintOptions;
  examCode: string | null;
  sourceQuestionsCount: number;
  availableQuestionsCount: number;
  questionStatusCounts: WorksheetQuestionStatusCounts;
  totalQuestions: number;
  totalPoints: number;
  audioQuestionCount: number;
  sections: PrintableSection[];
  allItems: PrintableQuestionItem[];
  quickMcKeyItems: Array<{ displayNumber: number; letter: string; points: number }>;
  estimatedStudentPages: number;
  estimatedAnswerKeyPages: number;
}

const PREFS_STORAGE_KEY = 'trithuc4_worksheet_print_prefs_v1';

export const DEFAULT_WORKSHEET_PRINT_OPTIONS: WorksheetPrintOptions = {
  template: 'worksheet',
  fontScale: 'standard',
  sectionGrouping: 'original',
  includeAnswerKey: true,
  includeGradingGuide: true,
  includeAudioTranscriptInKey: true,
  showBrandIdentity: true,
  questionStatusFilter: 'all',
  questionLimit: null,
  shuffleQuestions: false,
  shuffleOptions: false,
  shuffleSeed: 101,
  schoolName: 'Trường Tiểu học ....................................',
  studentName: '',
  className: '4......',
  customTitle: '',
  durationMinutes: null,
};

export function loadWorksheetPrintPrefs(): Partial<WorksheetPrintOptions> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<WorksheetPrintOptions>;
    const prefs: Partial<WorksheetPrintOptions> = {
      template: parsed.template === 'exam' ? 'exam' : 'worksheet',
      fontScale: parsed.fontScale === 'large' ? 'large' : 'standard',
      sectionGrouping: parsed.sectionGrouping === 'by_type' ? 'by_type' : 'original',
      includeAnswerKey:
        typeof parsed.includeAnswerKey === 'boolean' ? parsed.includeAnswerKey : true,
      includeGradingGuide:
        typeof parsed.includeGradingGuide === 'boolean' ? parsed.includeGradingGuide : true,
      includeAudioTranscriptInKey:
        typeof parsed.includeAudioTranscriptInKey === 'boolean'
          ? parsed.includeAudioTranscriptInKey
          : true,
      showBrandIdentity:
        typeof parsed.showBrandIdentity === 'boolean' ? parsed.showBrandIdentity : true,
    };
    if (typeof parsed.schoolName === 'string') {
      prefs.schoolName = parsed.schoolName;
    }
    if (typeof parsed.studentName === 'string') {
      prefs.studentName = parsed.studentName;
    }
    if (typeof parsed.className === 'string') {
      prefs.className = parsed.className;
    }
    return prefs;
  } catch {
    return {};
  }
}

export function saveWorksheetPrintPrefs(options: WorksheetPrintOptions): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      PREFS_STORAGE_KEY,
      JSON.stringify({
        template: options.template,
        fontScale: options.fontScale,
        sectionGrouping: options.sectionGrouping,
        includeAnswerKey: options.includeAnswerKey,
        includeGradingGuide: options.includeGradingGuide,
        includeAudioTranscriptInKey: options.includeAudioTranscriptInKey,
        showBrandIdentity: options.showBrandIdentity,
        schoolName: options.schoolName,
        studentName: options.studentName,
        className: options.className,
      }),
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function getSubjectPrintTheme(subjectId: SubjectId): SubjectPrintTheme {
  switch (subjectId) {
    case 'toan':
      return {
        id: 'toan',
        primary: '#0284C7',
        secondary: '#2563EB',
        accent: '#F59E0B',
        softBg: '#F0F9FF',
        softAccentBg: '#FFFBEB',
        border: '#7DD3FC',
        badgeText: '#075985',
        headerGradient: 'linear-gradient(135deg, #0284C7 0%, #2563EB 65%, #38BDF8 100%)',
        motifLabel: 'Toán học Lớp 4',
      };
    case 'tieng_viet':
      return {
        id: 'tieng_viet',
        primary: '#DB2777',
        secondary: '#9333EA',
        accent: '#F97316',
        softBg: '#FDF2F8',
        softAccentBg: '#FFF7ED',
        border: '#F9A8D4',
        badgeText: '#9D174D',
        headerGradient: 'linear-gradient(135deg, #DB2777 0%, #A855F7 65%, #F472B6 100%)',
        motifLabel: 'Tiếng Việt Lớp 4',
      };
    case 'tieng_anh':
      return {
        id: 'tieng_anh',
        primary: '#4F46E5',
        secondary: '#0891B2',
        accent: '#F43F5E',
        softBg: '#EEF2FF',
        softAccentBg: '#ECFEFF',
        border: '#A5B4FC',
        badgeText: '#3730A3',
        headerGradient: 'linear-gradient(135deg, #4F46E5 0%, #0284C7 62%, #06B6D4 100%)',
        motifLabel: 'English Grade 4',
      };
    case 'khoa_hoc':
      return {
        id: 'khoa_hoc',
        primary: '#059669',
        secondary: '#0D9488',
        accent: '#EAB308',
        softBg: '#ECFDF5',
        softAccentBg: '#FEFCE8',
        border: '#6EE7B7',
        badgeText: '#065F46',
        headerGradient: 'linear-gradient(135deg, #059669 0%, #0D9488 65%, #34D399 100%)',
        motifLabel: 'Khoa học Lớp 4',
      };
    case 'lich_su_dia_li':
      return {
        id: 'lich_su_dia_li',
        primary: '#D97706',
        secondary: '#15803D',
        accent: '#EA580C',
        softBg: '#FFFBEB',
        softAccentBg: '#F0FDF4',
        border: '#FCD34D',
        badgeText: '#92400E',
        headerGradient: 'linear-gradient(135deg, #D97706 0%, #EA580C 55%, #16A34A 100%)',
        motifLabel: 'Lịch sử & Địa lí 4',
      };
    case 'cong_nghe':
      return {
        id: 'cong_nghe',
        primary: '#EA580C',
        secondary: '#0284C7',
        accent: '#0EA5E9',
        softBg: '#FFF7ED',
        softAccentBg: '#F0F9FF',
        border: '#FDBA74',
        badgeText: '#9A3412',
        headerGradient: 'linear-gradient(135deg, #EA580C 0%, #F97316 55%, #0284C7 100%)',
        motifLabel: 'Công nghệ Lớp 4',
      };
    case 'toan_violympic':
      return {
        id: 'toan_violympic',
        primary: '#7C3AED',
        secondary: '#D97706',
        accent: '#F59E0B',
        softBg: '#F5F3FF',
        softAccentBg: '#FFFBEB',
        border: '#C4B5FD',
        badgeText: '#5B21B6',
        headerGradient: 'linear-gradient(135deg, #7C3AED 0%, #6366F1 58%, #F59E0B 100%)',
        motifLabel: 'Đấu trường Toán Violympic 4',
      };
    default:
      return {
        id: 'default',
        primary: '#0284C7',
        secondary: '#4F46E5',
        accent: '#F59E0B',
        softBg: '#F0F9FF',
        softAccentBg: '#FFFBEB',
        border: '#7DD3FC',
        badgeText: '#075985',
        headerGradient: 'linear-gradient(135deg, #0284C7 0%, #4F46E5 100%)',
        motifLabel: 'Học tập Lớp 4',
      };
  }
}

/** Deterministic Mulberry32 PRNG so shuffled worksheets & answer keys always match 100%. */
function createSeededRng(seed: number): () => number {
  let state = (Math.floor(seed) || 101) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(arr: readonly T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isObjectiveQuestion(q: Question): boolean {
  return (
    q.type === 'multiple_choice' ||
    q.type === 'multi_part_choice' ||
    q.type === 'matching_pairs'
  );
}

export function computeMcColumns(options: MultipleChoiceOption[]): 1 | 2 | 4 {
  if (options.some((o) => Boolean(o.imageUrl))) {
    return 2;
  }
  const cleanTexts = options.map((o) => stripInlineFormatting(o.text).trim());
  const maxLen = Math.max(...cleanTexts.map((t) => t.length), 0);
  const hasLineBreak = cleanTexts.some((t) => t.includes('\n'));
  if (hasLineBreak) return 1;
  const hasMultiWord = cleanTexts.some((t) => t.includes(' '));
  if (options.length === 4 && (maxLen <= 8 || (!hasMultiWord && maxLen <= 10))) return 4;
  if (maxLen <= 38) return 2;
  return 1;
}

export function buildListeningQrUrl(questionId: string, baseOrigin?: string): string {
  const origin =
    baseOrigin ??
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://trithuc4.app');
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `${cleanOrigin}/?listen=${encodeURIComponent(questionId)}`;
}

function formatPointsVi(pts: number): string {
  const rounded = Math.round(pts * 100) / 100;
  return Number.isInteger(rounded)
    ? String(rounded)
    : rounded.toString().replace('.', ',');
}

function buildMatchingDisplay(
  pairs: MatchingPairItem[],
  explicitRightOrder: string[] | undefined,
  rng: () => number,
  forceShuffle: boolean,
): PrintableMatchingDisplay {
  const leftItems = pairs.map((p, idx) => ({
    num: idx + 1,
    id: p.id,
    text: p.leftText,
    imageUrl: p.leftImageUrl,
  }));

  let orderedRightPairs: MatchingPairItem[];
  if (!forceShuffle && explicitRightOrder && explicitRightOrder.length === pairs.length) {
    const byId = new Map(pairs.map((p) => [p.id, p]));
    const resolved = explicitRightOrder
      .map((id) => byId.get(id))
      .filter((p): p is MatchingPairItem => Boolean(p));
    orderedRightPairs = resolved.length === pairs.length ? resolved : [...pairs];
  } else {
    orderedRightPairs = seededShuffle(pairs, rng);
    // Avoid identity order (which would spoil answers line-by-line) when length >= 2
    if (
      orderedRightPairs.length >= 2 &&
      orderedRightPairs.every((p, idx) => p.id === pairs[idx].id)
    ) {
      orderedRightPairs = [...orderedRightPairs.slice(1), orderedRightPairs[0]];
    }
  }

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const rightItems = orderedRightPairs.map((p, idx) => ({
    letter: letters[idx] ?? String(idx + 1),
    id: p.id,
    text: p.rightText,
    imageUrl: p.rightImageUrl,
  }));

  const letterById = new Map(rightItems.map((r) => [r.id, r.letter]));
  const answerPairsText = leftItems
    .map((l) => `${l.num} – ${letterById.get(l.id) ?? '?'}`)
    .join('; ');

  return { leftItems, rightItems, answerPairsText };
}

function buildSolutionText(
  q: Question,
  mcOptions?: PrintableMcOption[],
  matchingDisplay?: PrintableMatchingDisplay,
  inlinePromptBlankSpec?: InlinePromptBlankSpec,
): { quick: string; detailed: string } {
  switch (q.type) {
    case 'multiple_choice': {
      const correctOpt = mcOptions?.find((o) => o.isCorrect);
      const letter = correctOpt?.letter ?? q.correctOptionId.toUpperCase();
      const optText = correctOpt?.text?.trim() ? ` (${correctOpt.text.trim()})` : '';
      return {
        quick: `${letter}${optText}`,
        detailed: q.explanation?.trim() || q.rubricGuide?.trim() || `Chọn đáp án ${letter}.`,
      };
    }
    case 'multi_part_choice': {
      const trueLbl = q.trueLabel ?? 'Đ';
      const falseLbl = q.falseLabel ?? 'S';
      const quick = q.statements
        .map((st) => `${st.label} ${st.isTrue ? trueLbl : falseLbl}`)
        .join(' · ');
      const detailed = q.statements
        .map(
          (st) =>
            `${st.label} ${st.isTrue ? trueLbl : falseLbl}${st.explanation ? ` — ${st.explanation}` : ''}`,
        )
        .join('\n');
      return { quick, detailed };
    }
    case 'vertical_math': {
      const dispOp = q.operator === '-' ? '−' : q.operator;
      const unitStr = q.finalResult.unit ? ` ${q.finalResult.unit}` : '';
      const quick = `${q.operandA} ${dispOp} ${q.operandB} = ${q.finalResult.displayAnswer}${unitStr}`;
      const detailed =
        q.verticalStepsDisplay?.length > 0
          ? `${quick}\n${q.verticalStepsDisplay.join(' | ')}`
          : q.rubricGuide?.trim() || quick;
      return { quick, detailed };
    }
    case 'convenient_calc': {
      const quick = q.steps
        .map((st, idx) =>
          q.steps.length === 1
            ? st.displayAnswer
            : `${idx + 1}) ${st.displayAnswer}`,
        )
        .join(' ; ');
      const detailed = q.rubricGuide?.trim() || q.hints?.step3?.trim() || quick;
      return { quick, detailed };
    }
    case 'word_problem': {
      const finalStr = `${q.displayFinalAnswer}${q.finalAnswerUnit ? ` ${q.finalAnswerUnit}` : ''}`;
      const stepsLines = q.steps.map(
        (st, idx) =>
          `Bước ${idx + 1}: ${st.statementOptions[st.correctStatementIndex] ?? st.stepTitle}: ${st.displayExpression} = ${st.displayResult}${st.unit ? ` (${st.unit})` : ''}`,
      );
      stepsLines.push(`${q.finalAnswerLabel || 'Đáp số'}: ${finalStr}`);
      return {
        quick: `Đáp số: ${finalStr}`,
        detailed: stepsLines.join('\n'),
      };
    }
    case 'essay': {
      if (inlinePromptBlankSpec && q.modelAnswer?.trim()) {
        const shortAns = q.modelAnswer.trim();
        const guide = q.rubricGuide?.trim();
        return {
          quick: shortAns,
          detailed:
            guide && guide.toLowerCase() !== shortAns.toLowerCase()
              ? `${shortAns}\n${guide}`
              : shortAns,
        };
      }
      return {
        quick: 'Xem bài mẫu / hướng dẫn chấm',
        detailed: q.modelAnswer?.trim() || q.rubricGuide?.trim() || q.hints?.step3?.trim() || '',
      };
    }
    case 'sentence_order': {
      const trans = q.translationHint ? `\n(Nghĩa: ${q.translationHint})` : '';
      return {
        quick: q.correctSentence,
        detailed: `${q.correctSentence}${trans}`,
      };
    }
    case 'matching_pairs': {
      const quick = matchingDisplay?.answerPairsText || '';
      const detailed = q.pairs
        .map((p, idx) => `${idx + 1}. ${p.leftText} ⟶ ${p.rightText}`)
        .join('\n');
      return { quick, detailed };
    }
    case 'drag_drop': {
      const itemMap = new Map(q.items.map((it) => [it.id, it.label]));
      const zoneLines = q.zones.map((z) => {
        const labels = z.acceptedItemIds
          .map((id) => itemMap.get(id))
          .filter(Boolean)
          .join(', ');
        return `${z.label}: ${labels}`;
      });
      return {
        quick: zoneLines.join(' | '),
        detailed: zoneLines.join('\n'),
      };
    }
  }
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

/**
 * Estimates handwritten Grade-4 A4 lines required for a text block (~7 words per line
 * to accommodate larger primary-school handwriting comfortably).
 */
function estimateHandwrittenLinesFromText(text: string, wordsPerLine = 7): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const paragraphs = trimmed.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  let total = 0;
  for (const para of paragraphs) {
    const wc = countWords(para);
    total += Math.max(1, Math.ceil(wc / wordsPerLine));
  }
  return total;
}

function splitModelAnswerBySubpart(modelAnswer: string, keys: string[]): Map<string, string> {
  const map = new Map<string, string>();
  if (!modelAnswer.trim() || keys.length === 0) return map;
  const pattern = new RegExp(`(?:^|\\n|\\s)(${keys.join('|')})[).:]\\s*`, 'gi');
  const matches = Array.from(modelAnswer.matchAll(pattern));
  if (matches.length === 0) return map;

  for (let i = 0; i < matches.length; i += 1) {
    const m = matches[i];
    const key = (m[1] || '').toLowerCase();
    const start = (m.index ?? 0) + m[0].length;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? modelAnswer.length) : modelAnswer.length;
    const slice = modelAnswer.slice(start, end).trim();
    if (key && slice && !map.has(key)) {
      map.set(key, slice);
    }
  }
  return map;
}

/**
 * Detects single-part short fill-in-the-blank essay prompts (such as Công nghệ
 * "Điền từ thích hợp vào chỗ trống (...): ... và ...") and splits them into inline
 * text + generous Grade-4 handwriting blank segments so students write directly
 * inside the sentence without wasting space on a separate essay box below.
 */
export function extractInlinePromptBlankSpec(
  q: Question,
  cleanPrompt: string,
): InlinePromptBlankSpec | undefined {
  if (q.type !== 'essay') return undefined;
  if (extractEssaySubparts(q.prompt).length >= 2) return undefined;

  const modelAns = (q.modelAnswer ?? '').trim();
  if (!modelAns || modelAns.length > 55 || modelAns.includes('\n')) return undefined;

  const prompt = cleanPrompt.trim();
  const isFillBlankInstruction =
    /điền\s+(?:từ|cụm\s+từ|số|chữ|từ\s+ngữ)\s+thích\s+hợp\s+vào\s+chỗ\s+trống/i.test(prompt) ||
    (q.subjectId === 'cong_nghe' && /chỗ\s+trống/i.test(prompt));
  if (!isFillBlankInstruction) return undefined;

  const colonIdx = prompt.indexOf(':');
  if (colonIdx < 0) return undefined;

  const headerPrefix = prompt.slice(0, colonIdx + 1);
  const body = prompt.slice(colonIdx + 1);
  if (!body.trim()) return undefined;

  // Match fill blanks (`...`, `…`, `___`) in the sentence body only (never `(...)` in header)
  const blankRegex = /(?:\.{3,}|…|_{3,})/g;
  const matches: Array<{ start: number; end: number }> = [];
  let m: RegExpExecArray | null;
  while ((m = blankRegex.exec(body)) !== null) {
    const prevChar = m.index > 0 ? body[m.index - 1] : '';
    const nextChar = body[m.index + m[0].length] ?? '';
    if (prevChar === '(' && nextChar === ')') continue;
    matches.push({ start: m.index, end: m.index + m[0].length });
  }

  if (matches.length === 0 || matches.length > 4) return undefined;

  const blankCount = matches.length;
  const widthMm =
    blankCount === 1
      ? Math.max(40, Math.min(72, Math.round(modelAns.length * 3.1 + 18)))
      : Math.max(30, Math.min(54, Math.round((modelAns.length / blankCount) * 3.2 + 16)));

  const segments: InlinePromptBlankSegment[] = [];
  const pushText = (text: string) => {
    if (!text) return;
    const last = segments[segments.length - 1];
    if (last && last.type === 'text') {
      last.text += text;
    } else {
      segments.push({ type: 'text', text });
    }
  };

  pushText(headerPrefix);
  let cursor = 0;
  for (const match of matches) {
    if (match.start > cursor) {
      pushText(body.slice(cursor, match.start));
    }
    segments.push({ type: 'blank', widthMm });
    cursor = match.end;
  }
  if (cursor < body.length) {
    pushText(body.slice(cursor));
  }

  return { segments, blankCount };
}

/**
 * Pure, zero-Firestore helper that computes each question's latest learning status
 * ('wrong' | 'correct') from in-memory SavedSession history and WrongQuestionBankMap.
 * Questions absent from the returned map are considered 'unanswered'.
 */
export function buildQuestionStatusMap(
  sessions: readonly SavedSession[],
  wrongBank: WrongQuestionBankMap,
): Record<string, WorksheetQuestionStatus> {
  const latestByQid = new Map<
    string,
    { status: 'wrong' | 'correct'; updatedAtIso: string }
  >();

  const orderedSessions = [...sessions].sort((a, b) =>
    (a.updatedAtIso || '').localeCompare(b.updatedAtIso || ''),
  );

  for (const sess of orderedSessions) {
    const wrongSet = new Set(sess.wrongQuestionIds ?? []);
    const stamp = sess.updatedAtIso || sess.createdAtIso || '';

    if (sess.status === 'completed') {
      for (const qId of sess.questionIds ?? []) {
        latestByQid.set(qId, {
          status: wrongSet.has(qId) ? 'wrong' : 'correct',
          updatedAtIso: stamp,
        });
      }
    } else if (sess.status === 'in_progress') {
      const checked = sess.checkedMap ?? {};
      for (const qId of sess.questionIds ?? []) {
        if (!checked[qId]) continue;
        latestByQid.set(qId, {
          status: wrongSet.has(qId) ? 'wrong' : 'correct',
          updatedAtIso: stamp,
        });
      }
    }
  }

  for (const [qId, record] of Object.entries(wrongBank ?? {})) {
    if (!record) continue;
    const existing = latestByQid.get(qId);
    if (record.status === 'needs_review') {
      if (!existing || existing.updatedAtIso <= (record.lastWrongAtIso || '')) {
        latestByQid.set(qId, {
          status: 'wrong',
          updatedAtIso: record.lastWrongAtIso || existing?.updatedAtIso || '',
        });
      }
    } else if (record.status === 'mastered') {
      const masteredStamp = record.lastMasteredAtIso || record.lastReviewedAtIso || '';
      if (!existing || (masteredStamp && existing.updatedAtIso <= masteredStamp)) {
        latestByQid.set(qId, {
          status: 'correct',
          updatedAtIso: masteredStamp || existing?.updatedAtIso || '',
        });
      }
    }
  }

  const result: Record<string, WorksheetQuestionStatus> = {};
  for (const [qId, entry] of latestByQid.entries()) {
    result[qId] = entry.status;
  }
  return result;
}

export function filterQuestionsByStatus(
  questions: readonly Question[],
  statusFilter: WorksheetQuestionStatusFilter,
  statusMap?: Record<string, WorksheetQuestionStatus>,
): { filtered: Question[]; counts: WorksheetQuestionStatusCounts } {
  const counts: WorksheetQuestionStatusCounts = {
    all: questions.length,
    unanswered: 0,
    wrong: 0,
    unmastered: 0,
    correct: 0,
  };

  const filtered: Question[] = [];
  for (const q of questions) {
    const status: WorksheetQuestionStatus = statusMap?.[q.id] ?? 'unanswered';
    if (status === 'unanswered') {
      counts.unanswered += 1;
      counts.unmastered += 1;
    } else if (status === 'wrong') {
      counts.wrong += 1;
      counts.unmastered += 1;
    } else {
      counts.correct += 1;
    }

    const matches =
      statusFilter === 'all' ||
      (statusFilter === 'unanswered' && status === 'unanswered') ||
      (statusFilter === 'wrong' && status === 'wrong') ||
      (statusFilter === 'unmastered' && (status === 'unanswered' || status === 'wrong')) ||
      (statusFilter === 'correct' && status === 'correct');

    if (matches) {
      filtered.push(q);
    }
  }

  return { filtered, counts };
}

function estimateWritingLines(
  q: Question,
  inlinePromptBlankSpec?: InlinePromptBlankSpec,
): {
  lines: number;
  essaySubparts?: Array<{ key: string; label: string; text: string; lines: number }>;
  convenientCalcExtraLines?: number;
  dragDropZoneLines?: number[];
} {
  if (inlinePromptBlankSpec) {
    return { lines: 0 };
  }
  if (q.type === 'word_problem') {
    // Generous Grade-4 space: ~3 lines per step (lời giải + phép tính) + đáp số + spare buffer
    const longStatementsBonus = q.steps.some(
      (st) => (st.statementOptions[st.correctStatementIndex] ?? '').length > 52,
    )
      ? 2
      : 0;
    return {
      lines: Math.max(8, Math.min(18, q.steps.length * 3 + 4 + longStatementsBonus)),
    };
  }

  if (q.type === 'sentence_order') {
    // Always at least 2 comfortable lines for primary-school handwriting
    return { lines: q.correctSentence.length > 48 ? 3 : 2 };
  }

  if (q.type === 'drag_drop') {
    return {
      lines: 0,
      dragDropZoneLines: q.zones.map((zone) =>
        Math.max(4, Math.min(8, Math.ceil(zone.acceptedItemIds.length / 2) + 2)),
      ),
    };
  }

  if (q.type === 'convenient_calc') {
    // Give extra scratch/calculation lines for Math multi-step expressions
    const promptLower = q.prompt.toLowerCase();
    const isMathCalcWork =
      (q.subjectId === 'toan' || q.subjectId === 'toan_violympic') &&
      Boolean(q.expression?.trim()) &&
      !q.inlineLetterBlanks &&
      (/thuận tiện|giá trị biểu thức|tính nhanh|tìm x|tìm y|trình bày/i.test(promptLower) ||
        q.steps.some((st) => st.displayAnswer.length >= 12));
    return {
      lines: 0,
      convenientCalcExtraLines: isMathCalcWork ? Math.max(3, Math.min(6, q.steps.length + 2)) : 0,
    };
  }

  if (q.type === 'essay') {
    const subs = extractEssaySubparts(q.prompt);
    const modelText = (q.modelAnswer ?? '').trim();

    if (subs.length >= 2) {
      const subpartAnswerMap = splitModelAnswerBySubpart(
        modelText,
        subs.map((s) => s.key.toLowerCase()),
      );
      const fallbackPerSubpart = Math.ceil(
        estimateHandwrittenLinesFromText(modelText, 7) / subs.length,
      );

      return {
        lines: 0,
        essaySubparts: subs.map((s) => {
          const matchedAns = subpartAnswerMap.get(s.key.toLowerCase());
          const ansLines = matchedAns
            ? estimateHandwrittenLinesFromText(matchedAns, 7)
            : fallbackPerSubpart;
          const subLower = s.text.toLowerCase();
          const isExtendedSubpart =
            /đoạn văn|bài văn|giải thích|trình bày|nêu cảm nghĩ|vì sao|tại sao|so sánh|viết lại|lập dàn ý/i.test(
              subLower,
            );
          const floor = isExtendedSubpart ? 6 : s.text.length > 85 ? 5 : 4;
          // Always add +2 spare buffer lines so students never run out of space
          const computed = Math.max(floor, ansLines + 2);
          return {
            key: s.key,
            label: s.label,
            text: s.text,
            lines: Math.min(12, computed),
          };
        }),
      };
    }

    // Single-part essay: factor in modelAnswer length, minWords, and composition type with generous surplus
    const promptLower = q.prompt.toLowerCase();
    const fromModel = estimateHandwrittenLinesFromText(modelText, 7) + 3;
    const fromMinWords = Math.ceil(Math.max(32, q.minWords || 40) / 6.5) + 2;

    let floor = 6;
    if (/viết bài văn|tả một|tả cây|tả con vật|kể lại câu chuyện|viết thư|lập dàn ý/i.test(promptLower)) {
      floor = 15;
    } else if (/viết đoạn văn|đoạn văn|từ \d+\s*[-–đến]+\s*\d+\s*câu|nêu cảm nghĩ/i.test(promptLower)) {
      floor = 10;
    } else if (q.subjectId === 'toan' || q.subjectId === 'toan_violympic') {
      floor = 7;
    }

    const generousLines = Math.max(floor, fromModel, fromMinWords);
    return { lines: Math.min(24, generousLines) };
  }

  return { lines: 0 };
}

function isWideVisualImage(q: Question): boolean {
  const url = q.imageUrl ?? '';
  if (!url) return false;
  return /timetable_chart|clothes_catalogue|park_scene|road_signs|bieu_do|bar_chart|o_chu|chuoi|hang_rao|dat_tinh|so_sanh|que_tinh|bang_kiem|strip|toan_vbt_nc|p31_b1|p36_b6|p62_b1|ban_do|so_do|route|fungi|regions|trong_dong|coc_nuoc|parallel_lines|plant_care|lsdl_b15|lsdl_b16|lsdl_b17|lsdl_b18|lsdl_b19|lsdl_b20|lsdl_b21|lsdl_b22|lsdl_b23|lsdl_b24|lsdl_b25|lsdl_b26|cn_b7|cn_b8|cn_b9|cn_b10|cn_b11|cn_b12/i.test(
    url,
  );
}

/**
 * Picks a balanced editorial image placement for A4 worksheets and PDFs:
 * - `'side_left'`: compact illustration on the left paired beside short answers / letter boxes / short MC options
 * - `'left'`: compact illustration aligned left above a full-width medium answer block (no passage)
 * - `'center'`: large/wide diagrams, charts, maps, passage illustrations, tables, essays, or word problems
 */
export function computePrintableImageLayout(params: {
  question: Question;
  isWideImage: boolean;
  showImageCaptionOnSheet: boolean;
  normalizedInlineBlankExpr?: string;
  vietnameseInlinePassage?: ReturnType<typeof getVietnameseInlineBlankSpec>;
  convenientCalcExtraLines?: number;
  mcOptions?: PrintableMcOption[];
}): PrintableImageLayout {
  const {
    question: q,
    isWideImage,
    showImageCaptionOnSheet,
    normalizedInlineBlankExpr,
    vietnameseInlinePassage,
    convenientCalcExtraLines,
    mcOptions,
  } = params;

  if (!q.imageUrl?.trim()) return 'center';

  // Wide visuals, reading-passage illustrations, geometry pairs, long captions, and full-width structures stay centered
  if (
    isWideImage ||
    Boolean(q.contextPassage?.trim()) ||
    Boolean(q.angleDiagram) ||
    (showImageCaptionOnSheet && (q.imageCaption?.trim().length ?? 0) > 65)
  ) {
    return 'center';
  }

  if (
    q.type === 'word_problem' ||
    q.type === 'essay' ||
    q.type === 'matching_pairs' ||
    q.type === 'drag_drop' ||
    q.type === 'multi_part_choice' ||
    q.type === 'vertical_math'
  ) {
    return 'center';
  }

  if (q.type === 'convenient_calc') {
    if (vietnameseInlinePassage || (convenientCalcExtraLines && convenientCalcExtraLines > 0)) {
      return 'center';
    }
    if (normalizedInlineBlankExpr) {
      const tokenCount = parseInlineLetterBlankTokens(normalizedInlineBlankExpr).length;
      return tokenCount <= 14 ? 'side_left' : 'left';
    }
    if (q.underlineSentence || parseWordBoxExpression(q.expression)) {
      return 'left';
    }
    if (q.steps.length >= 4) {
      return 'center';
    }
    const maxStepLen = Math.max(...q.steps.map((s) => stripInlineFormatting(s.label).trim().length), 0);
    if (q.steps.length <= 3 && !q.expression?.trim() && maxStepLen <= 52) {
      return 'side_left';
    }
    return 'left';
  }

  if (q.type === 'multiple_choice') {
    const opts = mcOptions ?? [];
    if (opts.some((o) => Boolean(o.imageUrl))) {
      return 'center';
    }
    const maxOptLen = Math.max(...opts.map((o) => stripInlineFormatting(o.text).trim().length), 0);
    const hasMultiline = opts.some((o) => o.text.includes('\n'));
    if (!hasMultiline && opts.length <= 4 && maxOptLen <= 32) {
      return 'side_left';
    }
    return 'left';
  }

  if (q.type === 'sentence_order') {
    const wordCount = q.words?.length || q.correctSentence.trim().split(/\s+/).length;
    return wordCount <= 10 ? 'side_left' : 'left';
  }

  return 'center';
}

function estimateItemHeightMm(item: PrintableQuestionItem, isLargeFont: boolean): number {
  const scale = isLargeFont ? 1.15 : 1;
  const lineH = isLargeFont ? 10.2 : 9.4;
  let mm = 18 * scale;
  mm += Math.ceil(item.cleanPrompt.length / 72) * (item.inlinePromptBlankSpec ? 9.2 : 6.2) * scale;
  if (item.question.contextPassage) {
    mm += Math.min(95, Math.ceil(item.question.contextPassage.length / 68) * 5.8 * scale + 10);
  }
  const hasSideImage = Boolean(item.question.imageUrl && item.imageLayout === 'side_left');
  if ((item.question.imageUrl || item.question.angleDiagram) && !hasSideImage) {
    mm += item.isWideImage ? 48 : item.imageLayout === 'left' ? 32 : 38;
  }
  if (item.audioQr?.showQrCard) {
    mm += 28;
  }
  let bodyMm = 0;
  if (item.question.type === 'multiple_choice') {
    const cols = hasSideImage ? Math.min(item.mcColumns ?? 2, 2) : (item.mcColumns ?? 2);
    const rows = Math.ceil((item.mcOptions?.length ?? 4) / cols);
    bodyMm = rows * (item.mcOptions?.some((o) => o.imageUrl) ? 26 : 8.5 * scale);
  } else if (item.question.type === 'multi_part_choice') {
    bodyMm = item.question.statements.length * 9 * scale + 8;
  } else if (item.question.type === 'vertical_math') {
    bodyMm = 48;
  } else if (item.question.type === 'convenient_calc') {
    if (item.normalizedInlineBlankExpr) {
      bodyMm = 14 * scale;
    } else {
      const cols =
        !hasSideImage &&
        item.question.steps.every(
          (s) => s.label.length <= 28 && s.displayAnswer.length <= 16 && !s.label.includes('\n'),
        )
          ? 2
          : 1;
      bodyMm =
        Math.ceil(item.question.steps.length / cols) * 12 * scale +
        (item.question.expression ? 10 : 0) +
        (item.convenientCalcExtraLines ? item.convenientCalcExtraLines * lineH + 6 : 0);
    }
  } else if (item.question.type === 'matching_pairs') {
    bodyMm = item.question.pairs.length * 11 * scale + 10;
  } else if (item.question.type === 'drag_drop') {
    const zoneLinesTotal = item.dragDropZoneLines
      ? Math.max(...item.dragDropZoneLines, 4) * Math.ceil(item.question.zones.length / 2)
      : item.question.zones.length * 4;
    bodyMm = 18 + zoneLinesTotal * lineH;
  } else if (item.essaySubparts && item.essaySubparts.length > 0) {
    bodyMm = item.essaySubparts.reduce((sum, s) => sum + 11 + s.lines * lineH, 0);
  } else if (item.writingLinesCount > 0) {
    bodyMm = item.writingLinesCount * lineH + 8;
  }
  mm += hasSideImage ? Math.max(34, bodyMm) : bodyMm;
  return mm;
}

/**
 * Pure, zero-Firestore transformation from raw curriculum questions into a print-ready
 * colorful A4 worksheet / exam model with smart layout hints, anti-spoiler guarantees,
 * QR listening blocks, and synchronized answer keys.
 */
export function buildPrintableWorksheet(
  request: WorksheetPrintRequest,
  options: WorksheetPrintOptions,
  baseOrigin?: string,
): PrintableWorksheetModel {
  const theme = getSubjectPrintTheme(request.subjectId);
  const rng = createSeededRng(options.shuffleSeed);

  // 1. Apply question-status filter, ordering & count limit cleanly
  const sourceQuestionsCount = request.questions.length;
  const activeStatusFilter: WorksheetQuestionStatusFilter = options.questionStatusFilter ?? 'all';
  const { filtered: statusFilteredQuestions, counts: questionStatusCounts } =
    filterQuestionsByStatus(request.questions, activeStatusFilter, request.questionStatusMap);

  const availableQuestionsCount = statusFilteredQuestions.length;
  const effectiveLimit =
    availableQuestionsCount === 0
      ? 0
      : options.questionLimit !== null && Number.isFinite(options.questionLimit)
        ? Math.max(1, Math.min(availableQuestionsCount, Math.floor(options.questionLimit)))
        : availableQuestionsCount;

  const baseOrdered = options.shuffleQuestions
    ? seededShuffle(statusFilteredQuestions, rng)
    : [...statusFilteredQuestions];
  const selectedQuestions = baseOrdered.slice(0, effectiveLimit);

  let rawBuckets: Array<{ id: string; title: string; subtitle?: string; questions: Question[] }>;

  if (selectedQuestions.length === 0) {
    rawBuckets = [];
  } else if (options.sectionGrouping === 'by_type') {
    const obj = selectedQuestions.filter(isObjectiveQuestion);
    const sub = selectedQuestions.filter((q) => !isObjectiveQuestion(q));
    rawBuckets = [];
    if (obj.length > 0) {
      rawBuckets.push({
        id: 'sec_objective',
        title: 'PHẦN I. TRẮC NGHIỆM',
        subtitle: 'Khoanh tròn chữ cái đặt trước câu trả lời đúng, đánh dấu Đ/S hoặc nối cặp tương ứng.',
        questions: obj,
      });
    }
    if (sub.length > 0) {
      rawBuckets.push({
        id: 'sec_constructed',
        title: obj.length > 0 ? 'PHẦN II. TỰ LUẬN' : 'PHẦN BÀI TẬP TỰ LUẬN',
        subtitle: 'Trình bày cẩn thận, rõ ràng vào phần dòng kẻ hoặc ô trống bên dưới mỗi câu.',
        questions: sub,
      });
    }
  } else {
    rawBuckets = [
      {
        id: 'sec_all',
        title:
          options.template === 'exam'
            ? 'NỘI DUNG ĐỀ KIỂM TRA'
            : 'NỘI DUNG PHIẾU LUYỆN TẬP',
        questions: selectedQuestions,
      },
    ];
  }

  // 2. Transform each question cleanly
  let runningNumber = 0;
  const allItems: PrintableQuestionItem[] = [];
  const quickMcKeyItems: Array<{ displayNumber: number; letter: string; points: number }> = [];
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  const sections: PrintableSection[] = rawBuckets.map((bucket) => {
    const items: PrintableQuestionItem[] = bucket.questions.map((q) => {
      runningNumber += 1;
      const displayNumber = runningNumber;
      const { sectionTag, cleanPrompt } = parsePromptDisplay(q.prompt);
      const showImageCaptionOnSheet = shouldShowImageCaption(q, false);
      const isWideImage = isWideVisualImage(q);

      let mcOptions: PrintableMcOption[] | undefined;
      let mcColumns: 1 | 2 | 4 | undefined;
      if (q.type === 'multiple_choice') {
        const orderedOpts = options.shuffleOptions
          ? seededShuffle(q.options, rng)
          : [...q.options];
        mcOptions = orderedOpts.map((opt, idx) => ({
          letter: letters[idx] ?? String(idx + 1),
          originalId: opt.id,
          text: opt.text,
          imageUrl: opt.imageUrl,
          isCorrect: opt.id === q.correctOptionId,
        }));
        mcColumns = computeMcColumns(orderedOpts);
        const correctOpt = mcOptions.find((o) => o.isCorrect);
        if (correctOpt) {
          quickMcKeyItems.push({
            displayNumber,
            letter: correctOpt.letter,
            points: q.points,
          });
        }
      }

      let matchingDisplay: PrintableMatchingDisplay | undefined;
      if (q.type === 'matching_pairs') {
        matchingDisplay = buildMatchingDisplay(
          q.pairs,
          q.rightOrder,
          rng,
          options.shuffleOptions,
        );
      }

      const inlinePromptBlankSpec = extractInlinePromptBlankSpec(q, cleanPrompt);

      const {
        lines: writingLinesCount,
        essaySubparts,
        convenientCalcExtraLines,
        dragDropZoneLines,
      } = estimateWritingLines(q, inlinePromptBlankSpec);
      const vietnameseInlinePassage =
        q.type === 'convenient_calc' ? getVietnameseInlineBlankSpec(q) : null;
      const normalizedInlineBlankExpr =
        q.type === 'convenient_calc' &&
        Boolean(q.inlineLetterBlanks) &&
        Boolean(q.expression?.trim())
          ? normalizeInlineBlankExpression(q.expression)
          : undefined;

      const { quick: quickAnswerSummary, detailed: detailedSolution } = buildSolutionText(
        q,
        mcOptions,
        matchingDisplay,
        inlinePromptBlankSpec,
      );
      const imageLayout = computePrintableImageLayout({
        question: q,
        isWideImage,
        showImageCaptionOnSheet,
        normalizedInlineBlankExpr,
        vietnameseInlinePassage,
        convenientCalcExtraLines,
        mcOptions,
      });

      const item: PrintableQuestionItem = {
        displayNumber,
        question: q,
        sectionTag,
        cleanPrompt,
        showImageCaptionOnSheet,
        isWideImage,
        imageLayout,
        mcOptions,
        mcColumns,
        matchingDisplay,
        writingLinesCount,
        inlinePromptBlankSpec,
        essaySubparts,
        convenientCalcExtraLines,
        dragDropZoneLines,
        vietnameseInlinePassage,
        normalizedInlineBlankExpr,
        quickAnswerSummary,
        detailedSolution,
      };
      allItems.push(item);
      return item;
    });

    const totalPoints = Number(
      items.reduce((sum, it) => sum + (it.question.points || 0), 0).toFixed(2),
    );
    return {
      id: bucket.id,
      title: bucket.title,
      subtitle: bucket.subtitle,
      totalPoints,
      items,
    };
  });

  // 3. Attach smart deduplicated QR Listening blocks for English / audio questions
  let audioQuestionCount = 0;
  let i = 0;
  while (i < allItems.length) {
    const q = allItems[i].question;
    const hasAudio = Boolean(q.audioUrl?.trim() || q.audioScript?.trim());
    if (!hasAudio) {
      i += 1;
      continue;
    }

    audioQuestionCount += 1;
    const getAudioGroupKey = (question: Question): string => {
      if (question.audioUrl?.trim()) return `url:${question.audioUrl.trim()}`;
      if (question.examIds?.[0]) return `exam:${question.examIds[0]}`;
      return `script:${question.audioScript?.trim() ?? ''}`;
    };
    const trackKey = getAudioGroupKey(q);

    // Group consecutive questions sharing the same audio track or exam listening section
    let j = i + 1;
    while (j < allItems.length) {
      const nextQ = allItems[j].question;
      const nextHasAudio = Boolean(nextQ.audioUrl?.trim() || nextQ.audioScript?.trim());
      if (!nextHasAudio) break;
      if (getAudioGroupKey(nextQ) !== trackKey) break;
      audioQuestionCount += 1;
      j += 1;
    }

    const firstItem = allItems[i];
    const lastItem = allItems[j - 1];
    const qrUrl = buildListeningQrUrl(firstItem.question.id, baseOrigin);
    const rangeText =
      j - i > 1
        ? `Câu ${firstItem.displayNumber} – Câu ${lastItem.displayNumber}`
        : `Câu ${firstItem.displayNumber}`;

    // Combine unique scripts across the grouped listening questions for the Answer Key tapescript
    const uniqueScripts: string[] = [];
    for (let k = i; k < j; k += 1) {
      const sc = allItems[k].question.audioScript?.trim();
      if (sc && !uniqueScripts.includes(sc)) {
        uniqueScripts.push(sc);
      }
    }

    firstItem.audioQr = {
      hasAudio: true,
      qrUrl,
      showQrCard: true,
      sharedQuestionRange: rangeText,
      trackLabel: q.audioUrl?.trim()
        ? `File nghe · ${rangeText}`
        : `Bài nghe đọc mẫu · ${rangeText}`,
      hasAudioFile: Boolean(q.audioUrl?.trim()),
      audioScript: uniqueScripts.length > 0 ? uniqueScripts.join('\n\n') : undefined,
    };

    for (let k = i + 1; k < j; k += 1) {
      allItems[k].audioQr = {
        hasAudio: true,
        qrUrl,
        showQrCard: false,
        sharedRefNumber: firstItem.displayNumber,
        trackLabel: `Dùng chung bài nghe ở Câu ${firstItem.displayNumber}`,
        hasAudioFile: Boolean(q.audioUrl?.trim()),
        audioScript: undefined,
      };
    }

    i = j;
  }

  // 4. Compute totals & page budget estimate (A4 usable height ~ 256mm per page)
  const totalPoints = Number(
    allItems.reduce((sum, it) => sum + (it.question.points || 0), 0).toFixed(2),
  );
  const isLargeFont = options.fontScale === 'large';
  const usablePageMm = 256;
  const headerMm = options.template === 'exam' ? 62 : 48;
  const totalStudentMm =
    headerMm +
    sections.length * 14 +
    allItems.reduce((sum, it) => sum + estimateItemHeightMm(it, isLargeFont), 0);
  const estimatedStudentPages = Math.max(1, Math.ceil(totalStudentMm / usablePageMm));

  let estimatedAnswerKeyPages = 0;
  if (options.includeAnswerKey) {
    const keyMm =
      36 +
      (quickMcKeyItems.length > 0 ? Math.ceil(quickMcKeyItems.length / 10) * 14 + 14 : 0) +
      allItems.reduce((sum, it) => {
        if (!options.includeGradingGuide) {
          return sum + Math.max(9, Math.ceil(it.quickAnswerSummary.length / 72) * 5.5 + 5);
        }
        return (
          sum +
          Math.max(12, Math.ceil(it.detailedSolution.length / 80) * 6 + 8)
        );
      }, 0);
    estimatedAnswerKeyPages = Math.max(1, Math.ceil(keyMm / usablePageMm));
  }

  const examCode =
    options.shuffleQuestions || options.shuffleOptions
      ? String(options.shuffleSeed).padStart(3, '0')
      : null;

  return {
    title: (options.customTitle || request.title).trim(),
    subtitle: request.subtitle?.trim() || `${request.subjectName} · Lớp 4`,
    subjectId: request.subjectId,
    subjectName: request.subjectName,
    theme,
    options,
    examCode,
    sourceQuestionsCount,
    availableQuestionsCount,
    questionStatusCounts,
    totalQuestions: allItems.length,
    totalPoints,
    audioQuestionCount,
    sections,
    allItems,
    quickMcKeyItems,
    estimatedStudentPages: allItems.length === 0 ? 0 : estimatedStudentPages,
    estimatedAnswerKeyPages: allItems.length === 0 ? 0 : estimatedAnswerKeyPages,
  };
}

export function formatWorksheetPointsLabel(points: number): string {
  return `${formatPointsVi(points)} điểm`;
}
