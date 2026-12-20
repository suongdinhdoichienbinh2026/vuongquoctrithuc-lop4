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
 * Extracts redundant leading metadata prefix (e.g. "Unit 10 — Phonetics Ex 1 (2/10):")
 * into a quiet inline section tag so the main question heading reads cleanly.
 */
export function parsePromptDisplay(prompt: string): {
  sectionTag?: string;
  cleanPrompt: string;
} {
  const trimmed = prompt.trim();
  const match = trimmed.match(
    /^((?:Starter|Unit\s+\d+|Review\s+\d+)\s*[—–-]\s*[^:\n]+):\s*(?:\n+)?([\s\S]+)$/i,
  );
  if (!match) {
    return { cleanPrompt: prompt };
  }
  const rawTag = match[1].replace(/\s*[—–]\s*/g, ' · ').trim();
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
 * Returns true if a matching pair's leftText is just a generic placeholder like "Tranh 1"
 * when an image is already displayed alongside the numbered item badge.
 */
export function isGenericImagePairLabel(text: string): boolean {
  const normalized = text.trim();
  return /^(?:tranh|hình|ảnh|picture|image|pic)\s*\d+\.?$/i.test(normalized) ||
    /^\d+\.?$/.test(normalized);
}
