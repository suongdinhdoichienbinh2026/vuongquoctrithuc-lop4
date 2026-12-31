import {
  MatchingPairItem,
  MultipleChoiceOption,
  Question,
  SubjectId,
} from '../types/curriculum';
import { extractEssaySubparts } from './essaySubparts';
import { getVietnameseInlineBlankSpec } from './inlinePassageBlanks';
import {
  hasInlineLetterBlanks,
  normalizeInlineBlankExpression,
  parsePromptDisplay,
  shouldShowImageCaption,
} from './questionDisplay';

export type WorksheetTemplate = 'worksheet' | 'exam';
export type WorksheetFontScale = 'standard' | 'large';
export type WorksheetSectionGrouping = 'original' | 'by_type';

export interface WorksheetPrintOptions {
  template: WorksheetTemplate;
  fontScale: WorksheetFontScale;
  sectionGrouping: WorksheetSectionGrouping;
  includeAnswerKey: boolean;
  includeGradingGuide: boolean;
  includeAudioTranscriptInKey: boolean;
  showBrandIdentity: boolean;
  questionLimit: number | null;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  shuffleSeed: number;
  schoolName: string;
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

export interface PrintableQuestionItem {
  displayNumber: number;
  question: Question;
  sectionTag?: string;
  cleanPrompt: string;
  showImageCaptionOnSheet: boolean;
  isWideImage: boolean;
  mcOptions?: PrintableMcOption[];
  mcColumns?: 1 | 2 | 4;
  matchingDisplay?: PrintableMatchingDisplay;
  writingLinesCount: number;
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
  availableQuestionsCount: number;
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
  questionLimit: null,
  shuffleQuestions: false,
  shuffleOptions: false,
  shuffleSeed: 101,
  schoolName: 'Trường Tiểu học ....................................',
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
    return {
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
      schoolName: typeof parsed.schoolName === 'string' ? parsed.schoolName : undefined,
      className: typeof parsed.className === 'string' ? parsed.className : undefined,
    };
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
  const maxLen = Math.max(...options.map((o) => o.text.trim().length), 0);
  const hasLineBreak = options.some((o) => o.text.includes('\n'));
  if (hasLineBreak) return 1;
  if (options.length === 4 && maxLen <= 14) return 4;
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

function estimateWritingLines(q: Question): {
  lines: number;
  essaySubparts?: Array<{ key: string; label: string; text: string; lines: number }>;
  convenientCalcExtraLines?: number;
  dragDropZoneLines?: number[];
} {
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
  return /timetable_chart|clothes_catalogue|park_scene|road_signs|bieu_do|bar_chart|o_chu|chuoi|hang_rao|dat_tinh|so_sanh|que_tinh|bang_kiem|strip|toan_vbt_nc|p31_b1|p36_b6|p62_b1/i.test(
    url,
  );
}

function estimateItemHeightMm(item: PrintableQuestionItem, isLargeFont: boolean): number {
  const scale = isLargeFont ? 1.15 : 1;
  const lineH = isLargeFont ? 10.2 : 9.4;
  let mm = 18 * scale;
  mm += Math.ceil(item.cleanPrompt.length / 72) * 6.2 * scale;
  if (item.question.contextPassage) {
    mm += Math.min(95, Math.ceil(item.question.contextPassage.length / 68) * 5.8 * scale + 10);
  }
  if (item.question.imageUrl || item.question.angleDiagram) {
    mm += item.isWideImage ? 48 : 36;
  }
  if (item.audioQr?.showQrCard) {
    mm += 28;
  }
  if (item.question.type === 'multiple_choice') {
    const cols = item.mcColumns ?? 2;
    const rows = Math.ceil((item.mcOptions?.length ?? 4) / cols);
    mm += rows * (item.mcOptions?.some((o) => o.imageUrl) ? 26 : 8.5 * scale);
  } else if (item.question.type === 'multi_part_choice') {
    mm += item.question.statements.length * 9 * scale + 8;
  } else if (item.question.type === 'vertical_math') {
    mm += 48;
  } else if (item.question.type === 'convenient_calc') {
    const cols = item.question.steps.every(
      (s) => s.label.length <= 28 && s.displayAnswer.length <= 16 && !s.label.includes('\n'),
    )
      ? 2
      : 1;
    mm +=
      Math.ceil(item.question.steps.length / cols) * 12 * scale +
      (item.question.expression ? 10 : 0) +
      (item.convenientCalcExtraLines ? item.convenientCalcExtraLines * lineH + 6 : 0);
  } else if (item.question.type === 'matching_pairs') {
    mm += item.question.pairs.length * 11 * scale + 10;
  } else if (item.question.type === 'drag_drop') {
    const zoneLinesTotal = item.dragDropZoneLines
      ? Math.max(...item.dragDropZoneLines, 4) * Math.ceil(item.question.zones.length / 2)
      : item.question.zones.length * 4;
    mm += 18 + zoneLinesTotal * lineH;
  } else if (item.essaySubparts && item.essaySubparts.length > 0) {
    mm += item.essaySubparts.reduce((sum, s) => sum + 11 + s.lines * lineH, 0);
  } else if (item.writingLinesCount > 0) {
    mm += item.writingLinesCount * lineH + 8;
  }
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

  // 1. Apply question count limit & ordering cleanly
  const availableQuestionsCount = request.questions.length;
  const effectiveLimit =
    options.questionLimit !== null && Number.isFinite(options.questionLimit)
      ? Math.max(1, Math.min(availableQuestionsCount, Math.floor(options.questionLimit)))
      : availableQuestionsCount;

  const baseOrdered = options.shuffleQuestions
    ? seededShuffle(request.questions, rng)
    : [...request.questions];
  const selectedQuestions = baseOrdered.slice(0, effectiveLimit);

  let rawBuckets: Array<{ id: string; title: string; subtitle?: string; questions: Question[] }>;

  if (options.sectionGrouping === 'by_type') {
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

      const {
        lines: writingLinesCount,
        essaySubparts,
        convenientCalcExtraLines,
        dragDropZoneLines,
      } = estimateWritingLines(q);
      const vietnameseInlinePassage =
        q.type === 'convenient_calc' ? getVietnameseInlineBlankSpec(q) : null;
      const normalizedInlineBlankExpr =
        q.type === 'convenient_calc' &&
        (q.inlineLetterBlanks || hasInlineLetterBlanks(q.expression))
          ? normalizeInlineBlankExpression(q.expression)
          : undefined;

      const { quick: quickAnswerSummary, detailed: detailedSolution } = buildSolutionText(
        q,
        mcOptions,
        matchingDisplay,
      );

      const item: PrintableQuestionItem = {
        displayNumber,
        question: q,
        sectionTag,
        cleanPrompt,
        showImageCaptionOnSheet,
        isWideImage,
        mcOptions,
        mcColumns,
        matchingDisplay,
        writingLinesCount,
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
    const trackKey = q.audioUrl?.trim()
      ? `url:${q.audioUrl.trim()}`
      : `script:${q.audioScript?.trim()}`;

    // Group consecutive questions sharing the exact same audio track/script
    let j = i + 1;
    while (j < allItems.length) {
      const nextQ = allItems[j].question;
      const nextHasAudio = Boolean(nextQ.audioUrl?.trim() || nextQ.audioScript?.trim());
      if (!nextHasAudio) break;
      const nextKey = nextQ.audioUrl?.trim()
        ? `url:${nextQ.audioUrl.trim()}`
        : `script:${nextQ.audioScript?.trim()}`;
      if (nextKey !== trackKey) break;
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

    firstItem.audioQr = {
      hasAudio: true,
      qrUrl,
      showQrCard: true,
      sharedQuestionRange: rangeText,
      trackLabel: q.audioUrl?.trim()
        ? `File nghe · ${rangeText}`
        : `Bài nghe đọc mẫu · ${rangeText}`,
      hasAudioFile: Boolean(q.audioUrl?.trim()),
      audioScript: q.audioScript?.trim() || undefined,
    };

    for (let k = i + 1; k < j; k += 1) {
      allItems[k].audioQr = {
        hasAudio: true,
        qrUrl,
        showQrCard: false,
        sharedRefNumber: firstItem.displayNumber,
        trackLabel: `Dùng chung file nghe ở Câu ${firstItem.displayNumber}`,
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
    availableQuestionsCount,
    totalQuestions: allItems.length,
    totalPoints,
    audioQuestionCount,
    sections,
    allItems,
    quickMcKeyItems,
    estimatedStudentPages,
    estimatedAnswerKeyPages,
  };
}

export function formatWorksheetPointsLabel(points: number): string {
  return `${formatPointsVi(points)} điểm`;
}
