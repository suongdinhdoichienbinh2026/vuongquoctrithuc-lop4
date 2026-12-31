import { Question } from '../types/curriculum';

const SAFE_ENGLISH_STIMULUS_PATTERNS = [
  'u08_timetable_chart',
  'u18_clothes_catalogue',
  'u20_park_scene',
  'u17_road_signs',
  'clock_8_15',
  'clock_8_45',
];

/**
 * Prevents Vietnamese vocabulary captions from leaking English answers while answering.
 * Data-reading charts/tables keep their neutral title, while vocabulary/phonetics captions
 * only reveal after the student checks their answer.
 */
export function shouldShowImageCaption(
  question: Question,
  isRevealed: boolean,
): boolean {
  if (!question.imageCaption?.trim()) return false;
  if (question.subjectId !== 'tieng_anh') return true;
  if (isRevealed) return true;
  const imgUrl = question.imageUrl ?? '';
  return SAFE_ENGLISH_STIMULUS_PATTERNS.some((slug) => imgUrl.includes(slug));
}

/**
 * Extracts redundant leading metadata prefix (e.g. "Unit 10 — Phonetics Ex 1 (2/10):",
 * "Unit 1 · Phonetics Ex 1 (1):", "Part 4 – Câu 3:", "Part A – Listening (Task 1, Q1):")
 * into a quiet inline section tag so the main question heading reads cleanly.
 */
export function parsePromptDisplay(prompt: string): {
  sectionTag?: string;
  cleanPrompt: string;
} {
  const trimmed = prompt.trim();
  const match =
    trimmed.match(
      /^((?:Starter|Unit\s+\d+|Review\s+\d+)\s*[—–\-·]\s*[^:\n]+):\s*(?:\n+)?([\s\S]+)$/i,
    ) ??
    trimmed.match(
      /^(Part\s+(?:[A-D]|\d+)(?:\s*[—–\-·]\s*[^:\n]+)?):\s*(?:\n+)?([\s\S]+)$/i,
    ) ??
    trimmed.match(
      /^(Trạm\s+\d+\s*[—–\-·]\s*[^:\n]+):\s*(?:\n+)?([\s\S]+)$/i,
    );
  if (!match) {
    return { cleanPrompt: prompt };
  }
  const rawTag = match[1].replace(/\s*[—–·]\s*/g, ' · ').replace(/\s{2,}/g, ' ').trim();
  const body = match[2].trim();
  if (!body) {
    return { cleanPrompt: prompt };
  }
  return {
    sectionTag: rawTag,
    cleanPrompt: body,
  };
}

/**
 * Detects whether an expression contains inline missing-letter blanks
 * using either double underscores ("F __ I R Y") or spaced single underscores ("SH _ _ P"),
 * while rejecting full-word sentence blanks ("Ben's birthday is in ________.").
 */
export function hasInlineLetterBlanks(expression: string): boolean {
  if (!expression) return false;
  const trimmed = expression.trim();
  if (!trimmed) return false;
  if (/_{3,}/.test(trimmed)) return false;
  if (trimmed.includes('__')) return true;
  return /(?:^|[\sA-Za-z])_(?:$|[\sA-Za-z])/.test(trimmed);
}

/**
 * Normalizes inline-letter-blank expressions so single-underscore HK2 patterns
 * (e.g. "SH _ _ P", "S _ _ _ _ _ _ _   P _ _ _") use the same "__" blank token
 * as HK1 patterns without losing multi-word boundaries.
 */
export function normalizeInlineBlankExpression(expression: string): string {
  const trimmed = expression.trim();
  if (!trimmed) return '';
  if (trimmed.includes('__')) return trimmed;
  if (!trimmed.includes('_')) return trimmed;
  return trimmed
    .split(/\s{2,}/)
    .map((word) => word.replace(/\s+/g, '').replace(/_/g, '__'))
    .join('  ');
}

export type InlineLetterBlankToken =
  | { kind: 'letter'; value: string }
  | { kind: 'blank' }
  | { kind: 'space' };

/**
 * Tokenizes an inline missing-letter expression into exact single-letter, single-blank,
 * and word-space tokens so printed square boxes and PDF exports never double-count "__".
 */
export function parseInlineLetterBlankTokens(expression: string): InlineLetterBlankToken[] {
  const trimmed = expression.trim();
  if (!trimmed) return [];

  let rawWords: string[];
  if (/\s{2,}/.test(trimmed)) {
    rawWords = trimmed.split(/\s{2,}/).filter(Boolean);
  } else {
    const singleParts = trimmed.split(/\s+/).filter(Boolean);
    const hasStandaloneBlankToken =
      singleParts.length > 1 && singleParts.some((p) => p === '_' || p === '__');
    rawWords = hasStandaloneBlankToken ? [trimmed] : singleParts;
  }

  const tokens: InlineLetterBlankToken[] = [];
  rawWords.forEach((rawWord, wordIdx) => {
    if (wordIdx > 0) {
      tokens.push({ kind: 'space' });
    }
    const hasDouble = rawWord.includes('__');
    const compact = rawWord.replace(/\s+/g, '');
    if (hasDouble) {
      for (const seg of compact.split(/(__)/g)) {
        if (!seg) continue;
        if (seg === '__') {
          tokens.push({ kind: 'blank' });
        } else {
          for (const ch of Array.from(seg)) {
            tokens.push({ kind: 'letter', value: ch });
          }
        }
      }
    } else {
      for (const ch of Array.from(compact)) {
        if (ch === '_') {
          tokens.push({ kind: 'blank' });
        } else {
          tokens.push({ kind: 'letter', value: ch });
        }
      }
    }
  });

  return tokens;
}

/**
 * Returns true if a matching pair's leftText is just a generic placeholder like "Tranh 1"
 * when an image is already displayed alongside the numbered item badge.
 */
export function isGenericImagePairLabel(text: string): boolean {
  const normalized = text.trim();
  return /^(?:tranh|hình|ảnh|picture|image|pic)\s*\d+\.?$/i.test(normalized) ||
    /^\d+\.?$/.test(normalized);
}

/**
 * Strips lightweight inline emphasis markup (`<u>`, `<b>`, `<strong>`, `**...**`)
 * so layout width estimators measure actual visible characters rather than raw tags.
 */
export function stripInlineFormatting(text: string): string {
  if (!text) return '';
  return text
    .replace(/<\/?(?:u|b|strong)>/gi, '')
    .replace(/\*\*([^*\n]+)\*\*/g, '$1');
}

/** Returns true if text contains safe inline emphasis markup (`<u>`, `<b>`, `<strong>`, `**...**`). */
export function hasInlineRichFormatting(text?: string | null): boolean {
  if (!text) return false;
  return /<(?:u|b|strong)>|\*\*[^*\n]+\*\*/i.test(text);
}

/**
 * Parses a single-line English Word Box / Word Bank expression such as
 * `"Word box: in | busy | quiet | at | big"` into a structured chip list so
 * practice screens and A4 worksheets render crisp horizontal chips instead of stacked lines.
 */
export function parseWordBoxExpression(
  text?: string | null,
): { label: string; words: string[] } | null {
  if (!text) return null;
  const trimmed = text.trim();
  if (!trimmed || trimmed.includes('\n')) return null;
  const match = trimmed.match(/^(Word\s+(?:box|bank))\s*:\s*(.+)$/i);
  if (!match) return null;
  const rawBody = match[2].trim();
  if (!rawBody.includes('|')) return null;
  const words = rawBody
    .split('|')
    .map((w) => w.trim())
    .filter(Boolean);
  if (words.length < 2) return null;
  return {
    label: match[1].trim(),
    words,
  };
}

