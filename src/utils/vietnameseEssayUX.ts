import { ConvenientCalcQuestion, EssayQuestion, Question } from '../types/curriculum';
import { EssaySubpart, extractEssaySubparts } from './essaySubparts';

export interface SentenceUnitSpec {
  /** Stable identifier within the subpart (0 for single sentence, 0..N-1 for pairs or paragraphs). */
  unitIndex: number;
  /** Exact source sentence to display and split. */
  sentence: string;
  /** Whitespace-delimited display tokens of `sentence`. */
  tokens: string[];
  /** Candidate token indices ending with a comma that may close a leading Trạng ngữ (TN). */
  commaEndIndices: number[];
  /** True when this sentence may be an inverted sentence (VN before CN). */
  allowInvertedToggle: boolean;
  /** True when the prompt explicitly calls this sentence a "câu đảo ngữ" so first click defaults to VN / CN. */
  defaultInverted?: boolean;
}

export interface SentenceSplitSubpartSpec {
  key: string;
  label: string;
  /** Whether this subpart uses interactive click-to-split or a compact text answer box (in hybrid questions). */
  kind: 'split' | 'text';
  rawText: string;
  /** Optional concise heading shown above the split units (e.g., "Câu (1)", "Đoạn văn của Ngô Tất Tố"). */
  heading?: string;
  /** Optional parenthetical instruction stripped from the end of rawText (e.g. "(Nêu rõ câu đảo ngữ...)"). */
  note?: string;
  /** Whether this individual subpart supports marking Trạng ngữ (TN) by clicking words. */
  supportsTrangNgu: boolean;
  units: SentenceUnitSpec[];
}

export interface VietnameseSentenceSplitSpec {
  /** Whether the prompt specifically focuses on Vị ngữ, CN–VN, or TN + CN–VN. */
  focus: 'vi_ngu' | 'cn_vn' | 'tn_cn_vn';
  /** Whether students can click individual words to underline Trạng ngữ (TN). */
  supportsTrangNgu: boolean;
  /** True when the question is a single sentence directly in the prompt (no a)/b) prefixes). */
  isSingleSentence: boolean;
  /** Always null when external contextPassage is preserved visibly above the workspace. */
  sourceCitation: string | null;
  subparts: SentenceSplitSubpartSpec[];
}

export interface SentenceUnitSelection {
  /** Index of the last token BEFORE `/` (so `/` goes right after `tokens[slashAfterIndex]`). Null = unsplit. */
  slashAfterIndex: number | null;
  /**
   * Optional explicit sorted token indices clicked by the student as Trạng ngữ (TN).
   * Omitted when TN is empty or a clean leading prefix `0..tnEndIndex` so canonical state stays compact.
   */
  tnTokenIndices?: number[];
  /**
   * Prefix-based TN end index when TN forms a contiguous prefix `0..k` (and `< slashAfterIndex` if split).
   * Null when no TN is marked or when TN contains non-leading/scattered words stored in `tnTokenIndices`.
   */
  tnEndIndex: number | null;
  /** True when the student marks this sentence as Câu đảo ngữ (Vị ngữ đứng trước Chủ ngữ). */
  isInverted: boolean;
}

export interface TrangNguSelectStepSpec {
  stepId: string;
  labelPrefix: string;
  sentence: string;
  tokens: string[];
  displayAnswer: string;
  acceptedAnswers: string[];
  placeholder: string;
}

export interface VietnameseTrangNguSelectSpec {
  steps: TrangNguSelectStepSpec[];
}

export type MultiPartEssayMode =
  | 'math'
  | 'rewrite_short'
  | 'short_analysis'
  | 'outline'
  | 'reading_comprehension';

export interface MultiPartEssayPresentation {
  mode: MultiPartEssayMode;
  headerTitle: string;
  /** Whether to show per-card & total word count hints (only meaningful for longer prose). */
  showWordCount: boolean;
  /** Preferred textarea rows for each subpart. */
  rows: number;
  /** Optional compact source citation (null when full contextPassage is shown visibly). */
  sourceCitation: string | null;
  /** True when students benefit from a quick "Chép câu mẫu để sửa" action inside each subpart. */
  allowCopyStem: boolean;
  /** Returns a contextual placeholder for a specific subpart. */
  getPlaceholder: (part: EssaySubpart) => string;
  /** Extracts the clean copyable sentence from a subpart stem when allowCopyStem is true. */
  getCopyableSentence: (part: EssaySubpart) => string | null;
}

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^a-z0-9\u00c0-\u1ef9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extracts a concise single-line title/source header from a contextPassage.
 */
export function extractCompactPassageCitation(contextPassage?: string): string | null {
  if (!contextPassage) return null;
  const lines = contextPassage
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return null;

  const firstLine = lines[0];
  if (firstLine.length <= 110 && !/[.?!…]$/.test(firstLine)) {
    const cleaned = firstLine.replace(/:\s*$/, '').trim();
    if (/^(?:bốn|ba|hai|năm|các)\s+câu\s+văn/i.test(cleaned)) {
      return null;
    }
    return cleaned;
  }
  return null;
}

/**
 * Detects when a Tiếng Việt multi-part essay's `contextPassage` repeats the exact
 * sentences listed in `a)/b)/c)` subparts. Retained as a pure helper for analytics/tests;
 * PracticeArena now preserves all Tiếng Việt passages visibly in a full-width top reading bar.
 */
export function isRedundantEssayContextPassage(question: Question): boolean {
  if (question.type !== 'essay' || question.subjectId !== 'tieng_viet') {
    return false;
  }
  const passage = (question.contextPassage ?? '').trim();
  if (!passage) return false;

  const subparts = extractEssaySubparts(question.prompt);
  if (subparts.length < 2) return false;

  const lines = passage
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const bodyLines =
    lines.length >= 2 && lines[0].length <= 110 && !/[.?!…]$/.test(lines[0])
      ? lines.slice(1)
      : lines;
  const bodyNorm = normalizeForMatch(bodyLines.join(' '));
  if (!bodyNorm) return false;

  let matchedCount = 0;
  let matchedChars = 0;
  for (const part of subparts) {
    const subNorm = normalizeForMatch(part.text);
    if (subNorm.length >= 10 && bodyNorm.includes(subNorm)) {
      matchedCount += 1;
      matchedChars += subNorm.length;
    }
  }

  const allSubpartsCovered = matchedCount >= subparts.length;
  const bodyMostlyCovered = matchedChars / bodyNorm.length >= 0.78;
  return allSubpartsCovered && bodyMostlyCovered;
}

const SENTENCE_SPLIT_PROMPT_RE =
  /(?:dùng\s+dấu\s*(?:gạch\s+chéo\s*)?(?:\(\s*\/\s*\)|\/)|xác\s+định\s+(?:bộ\s+phận\s+)?(?:vị\s+ngữ|chủ\s+ngữ|trạng\s+ngữ)|tách\s+(?:mỗi\s+câu|bộ\s+phận\s+|trạng\s+ngữ|chủ\s+ngữ|cn)|phân\s+tách\s+chủ\s+ngữ)/i;

const OPEN_ENDED_WRITING_EXCLUDE_RE =
  /(?:đặt\s+\d+\s+câu|đặt\s+dấu\s+(?:phẩy|ngoặc\s+kép)|tìm\s+trong\s+(?:câu\s+chuyện|đoạn\s+văn|bài\s+đọc)|chép\s+lại|viết\s+\d+\s+câu|từ\s+thành\s+phần\s+cho\s+trước|từ\s+bộ\s+phận|sửa\s+lại|sửa\s+lỗi|đặt\s+câu\s+hỏi|lập\s+dàn\s+ý|hoàn\s+thành\s+\d*\s*câu|thêm\s+(?:chủ\s+ngữ|vị\s+ngữ|trạng\s+ngữ)|tách\s+đoạn\s+văn)/i;

const SUBPART_OPEN_ENDED_EXCLUDE_RE =
  /^(?:ghi\s+lại|tìm\s+|đặt\s+|viết\s+|chép\s+|sửa\s+|một\s+câu\s+|câu\s+có\s+)/i;

function splitTrailingParenNote(raw: string): { body: string; note?: string } {
  const match = raw.match(/^(.*?\S)\s*\(([^()]{8,})\)\s*$/);
  if (!match) return { body: raw.trim() };
  const candidateNote = match[2].trim();
  if (/(?:nêu\s+rõ|câu\s+đảo\s+ngữ|chú\s+ý|lưu\s+ý|thành\s+phần|gợi\s+ý)/i.test(candidateNote)) {
    return { body: match[1].trim(), note: candidateNote };
  }
  return { body: raw.trim() };
}

function buildSentenceUnit(
  sentence: string,
  unitIndex: number,
  promptMentionsInverted: boolean,
  noteMentionsInverted: boolean,
  defaultInverted = false,
): SentenceUnitSpec {
  const cleaned = sentence.trim();
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const commaEndIndices: number[] = [];

  // Identify comma-ended tokens in the first ~68% of the sentence that could end a leading Trạng ngữ
  const maxTnTokenIdx = Math.max(0, Math.min(tokens.length - 3, Math.floor(tokens.length * 0.68)));
  for (let i = 0; i <= maxTnTokenIdx; i += 1) {
    if (/,$/.test(tokens[i])) {
      commaEndIndices.push(i);
    }
  }

  const allowInvertedToggle =
    defaultInverted || noteMentionsInverted || (promptMentionsInverted && commaEndIndices.length > 0);

  return {
    unitIndex,
    sentence: cleaned,
    tokens,
    commaEndIndices,
    allowInvertedToggle,
    defaultInverted,
  };
}

/**
 * Extracts numbered sentences `(1) ... (2) ... (3) ...` from a `contextPassage`
 * (e.g., historical passage about Ngô Quyền in tv_t24_t3_b3).
 */
function extractNumberedSentencesFromPassage(passage?: string): Map<number, string> {
  const map = new Map<number, string>();
  if (!passage) return map;

  const cleaned = passage.replace(/[“”"]/g, ' ');
  const markerRe = /\((\d+)\)\s*/g;
  const matches: Array<{ num: number; start: number; end: number }> = [];
  let m: RegExpExecArray | null;
  while ((m = markerRe.exec(cleaned)) !== null) {
    matches.push({
      num: Number(m[1]),
      start: m.index,
      end: m.index + m[0].length,
    });
  }

  for (let i = 0; i < matches.length; i += 1) {
    const start = matches[i].end;
    const end = i + 1 < matches.length ? matches[i + 1].start : cleaned.length;
    const sentence = cleaned
      .slice(start, end)
      .replace(/\s+/g, ' ')
      .trim();
    if (sentence.split(/\s+/).length >= 3) {
      map.set(matches[i].num, sentence);
    }
  }

  return map;
}

/**
 * Extracts lettered paragraphs (`a) ...`, `b) ...`) from a `contextPassage`
 * and splits each paragraph into clean individual sentences (stripping `[...]`
 * ellipses and trailing author credits like `(An-phông-xơ Đô-đê)`).
 */
function extractLetteredParagraphSentencesFromPassage(
  passage?: string,
): Map<string, string[]> {
  const map = new Map<string, string[]>();
  if (!passage) return map;

  for (const rawLine of passage.split(/\r?\n/)) {
    const line = rawLine.trim();
    const match = line.match(/^([a-zđ])\)\s+(.+)$/i);
    if (!match) continue;
    const key = match[1].toLowerCase();
    const body = match[2]
      // Strip trailing author credit like "(An-phông-xơ Đô-đê)" or "(Theo Ngô Tất Tố)"
      .replace(/\s*\([^()]{3,45}\)\s*$/, '')
      // Strip bracketed omission markers like "[...]"
      .replace(/\[\s*\.{2,3}\s*\]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const sentences = body
      .split(/(?<=[.?!…])\s+(?=[A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ“"])/)
      .map((s) => s.trim())
      .filter((s) => s.split(/\s+/).length >= 2);

    if (sentences.length > 0) {
      map.set(key, sentences);
    }
  }

  return map;
}

/**
 * Extracts a quoted Vietnamese sentence (`“...”` or `"..."`) from an instruction string.
 */
function extractQuotedSentence(text: string): { heading: string; sentence: string } | null {
  const match = text.match(/^(.*?)\s*[“"]([^“”"]{10,})[”"]\s*\.?\s*$/);
  if (!match) return null;
  const sentence = match[2].trim();
  const words = sentence.split(/\s+/).filter(Boolean);
  if (words.length < 3 || /\?$/.test(sentence) || /_{3,}/.test(sentence)) {
    return null;
  }
  const heading = match[1].replace(/:\s*$/, '').trim();
  return { heading, sentence };
}

/**
 * Detects ALL Tiếng Việt essay questions involving CN / VN / TN / Câu đảo ngữ sentence splitting:
 * 1) Multi-part sentence lists (`a) ...`, `b) ...`, including `|` sentence pairs)
 * 2) Passage-referenced numbered sentences (`Câu (1)`, `Câu (2)`, `Câu (3)` + optional text subpart like `d)`)
 * 3) Passage-referenced paragraph splitting (`a) Đoạn văn của ...`, `b) Đoạn văn của ...`)
 * 4) Single-sentence split prompts (`... của câu sau: “...”`) and mixed multi-part essays where
 *    one subpart splits a quoted sentence while sibling subparts remain compact text inputs.
 */
export function getVietnameseSentenceSplitSpec(
  question: Question,
): VietnameseSentenceSplitSpec | null {
  if (question.type !== 'essay' || question.subjectId !== 'tieng_viet') {
    return null;
  }

  const subparts = extractEssaySubparts(question.prompt);
  const leadLine = question.prompt.split(/\r?\n/)[0]?.trim() ?? '';

  // -------------------------------------------------------------------------
  // Case A: Single-sentence prompt with quoted sentence (e.g. tv_t29_t4_b2a)
  // -------------------------------------------------------------------------
  if (subparts.length === 0) {
    if (!SENTENCE_SPLIT_PROMPT_RE.test(question.prompt)) return null;
    if (OPEN_ENDED_WRITING_EXCLUDE_RE.test(question.prompt)) return null;
    const extracted = extractQuotedSentence(question.prompt.trim());
    if (!extracted) return null;

    const supportsTrangNgu = /trạng\s+ngữ|\(tn\)|\btn\b/i.test(question.prompt);
    const mentionsInverted = /đảo\s+ngữ/i.test(question.prompt);
    const focus: VietnameseSentenceSplitSpec['focus'] = supportsTrangNgu
      ? 'tn_cn_vn'
      : /xác\s+định\s+bộ\s+phận\s+vị\s+ngữ/i.test(question.prompt)
        ? 'vi_ngu'
        : 'cn_vn';

    return {
      focus,
      supportsTrangNgu,
      isSingleSentence: true,
      sourceCitation: null,
      subparts: [
        {
          key: 'single',
          label: '',
          kind: 'split',
          rawText: extracted.sentence,
          supportsTrangNgu,
          units: [
            buildSentenceUnit(
              extracted.sentence,
              0,
              mentionsInverted,
              mentionsInverted,
              mentionsInverted,
            ),
          ],
        },
      ],
    };
  }

  if (subparts.length < 2) return null;

  // -------------------------------------------------------------------------
  // Case B: Multi-part questions
  // -------------------------------------------------------------------------
  const leadIsSplit =
    SENTENCE_SPLIT_PROMPT_RE.test(leadLine) && !OPEN_ENDED_WRITING_EXCLUDE_RE.test(leadLine);
  const numberedInPassage = extractNumberedSentencesFromPassage(question.contextPassage);
  const letteredParagraphs = extractLetteredParagraphSentencesFromPassage(question.contextPassage);

  const promptMentionsInverted = /đảo\s+ngữ/i.test(leadLine);
  const leadSupportsTrangNgu = /trạng\s+ngữ|\(tn\)|\btn\b/i.test(leadLine);

  const parsedSubparts: SentenceSplitSubpartSpec[] = [];
  let splitSubpartCount = 0;
  let anySupportsTn = leadSupportsTrangNgu;

  for (const part of subparts) {
    const partText = part.text.trim();
    const partMentionsSplit = SENTENCE_SPLIT_PROMPT_RE.test(partText);
    const partMentionsTn = /trạng\s+ngữ|\(tn\)|\btn\b/i.test(partText);
    const partMentionsInverted = /đảo\s+ngữ/i.test(partText);

    // B1. Subpart references numbered sentence in contextPassage: e.g. "... của Câu (1)."
    const sentenceRefMatch = partText.match(/câu\s*\(?\s*(\d+)\s*\)?/i);
    if (
      sentenceRefMatch &&
      (partMentionsSplit || leadIsSplit) &&
      !SUBPART_OPEN_ENDED_EXCLUDE_RE.test(partText)
    ) {
      const refNum = Number(sentenceRefMatch[1]);
      const targetSentence = numberedInPassage.get(refNum);
      if (targetSentence) {
        const supportsTn = leadSupportsTrangNgu || partMentionsTn;
        if (supportsTn) anySupportsTn = true;
        splitSubpartCount += 1;
        parsedSubparts.push({
          key: part.key,
          label: part.label,
          kind: 'split',
          rawText: partText,
          heading: `Câu (${refNum})`,
          supportsTrangNgu: supportsTn,
          units: [
            buildSentenceUnit(
              targetSentence,
              0,
              promptMentionsInverted || partMentionsInverted,
              partMentionsInverted,
              partMentionsInverted,
            ),
          ],
        });
        continue;
      }
    }

    // B2. Subpart references paragraph in contextPassage: e.g. "a) Đoạn văn của An-phông-xơ Đô-đê."
    if (leadIsSplit && /^đoạn\s+văn\b/i.test(partText) && letteredParagraphs.has(part.key)) {
      const paraSentences = letteredParagraphs.get(part.key)!;
      const supportsTn = leadSupportsTrangNgu || partMentionsTn;
      if (supportsTn) anySupportsTn = true;
      splitSubpartCount += 1;
      parsedSubparts.push({
        key: part.key,
        label: part.label,
        kind: 'split',
        rawText: partText,
        heading: partText.replace(/\.\s*$/, ''),
        supportsTrangNgu: supportsTn,
        units: paraSentences.map((sent, idx) =>
          buildSentenceUnit(
            sent,
            idx,
            promptMentionsInverted || partMentionsInverted,
            partMentionsInverted,
            false,
          ),
        ),
      });
      continue;
    }

    // B3. Subpart explicitly asks to split a quoted sentence inside itself (e.g. tv_t27_t4_b2 ý b, tv_t28_t4_b2a ý b)
    if (
      partMentionsSplit &&
      !SUBPART_OPEN_ENDED_EXCLUDE_RE.test(partText) &&
      !OPEN_ENDED_WRITING_EXCLUDE_RE.test(partText)
    ) {
      const extracted = extractQuotedSentence(partText);
      if (extracted) {
        const supportsTn = leadSupportsTrangNgu || partMentionsTn;
        if (supportsTn) anySupportsTn = true;
        splitSubpartCount += 1;
        parsedSubparts.push({
          key: part.key,
          label: part.label,
          kind: 'split',
          rawText: partText,
          heading: extracted.heading,
          supportsTrangNgu: supportsTn,
          units: [
            buildSentenceUnit(
              extracted.sentence,
              0,
              promptMentionsInverted || partMentionsInverted,
              partMentionsInverted,
              partMentionsInverted,
            ),
          ],
        });
        continue;
      }
    }

    // B4. Standard verbatim sentence (or `|` pair) when lead prompt is a sentence-split instruction
    if (leadIsSplit && !SUBPART_OPEN_ENDED_EXCLUDE_RE.test(partText) && !/^tách\s+/i.test(partText)) {
      const { body, note } = splitTrailingParenNote(partText);
      const segments = body
        .split(/\s*\|\s*/)
        .map((seg) => seg.trim())
        .filter(Boolean);

      const allValidSentences =
        segments.length >= 1 &&
        segments.length <= 2 &&
        segments.every((seg) => {
          const wordList = seg.split(/\s+/).filter(Boolean);
          return (
            wordList.length >= 2 &&
            !/\?$/.test(seg) &&
            !seg.includes('... ') &&
            !/_{3,}/.test(seg)
          );
        });

      if (allValidSentences) {
        const noteMentionsInverted = Boolean(note && /đảo\s+ngữ/i.test(note));
        const supportsTn = leadSupportsTrangNgu || partMentionsTn;
        if (supportsTn) anySupportsTn = true;
        splitSubpartCount += 1;
        parsedSubparts.push({
          key: part.key,
          label: part.label,
          kind: 'split',
          rawText: partText,
          note,
          supportsTrangNgu: supportsTn,
          units: segments.map((seg, uIdx) =>
            buildSentenceUnit(
              seg,
              uIdx,
              promptMentionsInverted,
              noteMentionsInverted,
              false,
            ),
          ),
        });
        continue;
      }
    }

    // Otherwise treat as a regular compact text subpart (only kept if the question has at least one split subpart)
    parsedSubparts.push({
      key: part.key,
      label: part.label,
      kind: 'text',
      rawText: partText,
      supportsTrangNgu: false,
      units: [],
    });
  }

  if (splitSubpartCount === 0) return null;

  // If the lead line wasn't a pure sentence-split prompt, ensure every split subpart came from an explicit split match
  const focus: VietnameseSentenceSplitSpec['focus'] = anySupportsTn
    ? 'tn_cn_vn'
    : /xác\s+định\s+bộ\s+phận\s+vị\s+ngữ/i.test(leadLine)
      ? 'vi_ngu'
      : 'cn_vn';

  return {
    focus,
    supportsTrangNgu: anySupportsTn,
    isSingleSentence: false,
    sourceCitation: null,
    subparts: parsedSubparts,
  };
}

/**
 * Returns the sorted, deduplicated list of token indices marked as Trạng ngữ (TN)
 * for a sentence unit (supporting both direct word clicks `tnTokenIndices` and
 * compact leading-prefix `tnEndIndex`).
 */
export function getSelectedTnTokenIndices(
  unit: SentenceUnitSpec,
  sel: SentenceUnitSelection,
): number[] {
  const maxIdx = unit.tokens.length - 1;
  if (Array.isArray(sel.tnTokenIndices)) {
    return Array.from(
      new Set(
        sel.tnTokenIndices.filter(
          (i) => Number.isInteger(i) && i >= 0 && i <= maxIdx,
        ),
      ),
    ).sort((a, b) => a - b);
  }
  if (sel.tnEndIndex !== null && sel.tnEndIndex >= 0) {
    const end = Math.min(sel.tnEndIndex, maxIdx);
    const out: number[] = [];
    for (let i = 0; i <= end; i += 1) {
      out.push(i);
    }
    return out;
  }
  return [];
}

/**
 * Normalizes a SentenceUnitSelection so clean contiguous leading TN prefixes
 * stay stored in compact `tnEndIndex` form while non-leading/scattered selections
 * stay stored in `tnTokenIndices`.
 */
export function normalizeUnitSelection(
  unit: SentenceUnitSpec,
  sel: SentenceUnitSelection,
): SentenceUnitSelection {
  const validSlash =
    sel.slashAfterIndex !== null &&
    sel.slashAfterIndex >= 0 &&
    sel.slashAfterIndex < unit.tokens.length - 1
      ? sel.slashAfterIndex
      : null;

  const indices = getSelectedTnTokenIndices(unit, sel);
  if (indices.length === 0) {
    return {
      slashAfterIndex: validSlash,
      tnEndIndex: null,
      isInverted: validSlash !== null ? sel.isInverted : false,
    };
  }

  const isContiguousPrefix = indices.every((val, idx) => val === idx);
  const lastIdx = indices[indices.length - 1];
  const fitsBeforeSlash = validSlash === null || lastIdx < validSlash;

  if (isContiguousPrefix && fitsBeforeSlash) {
    return {
      slashAfterIndex: validSlash,
      tnEndIndex: lastIdx,
      isInverted: validSlash !== null ? sel.isInverted : false,
    };
  }

  return {
    slashAfterIndex: validSlash,
    tnEndIndex: null,
    tnTokenIndices: indices,
    isInverted: validSlash !== null ? sel.isInverted : false,
  };
}

/**
 * Toggles a single word token as Trạng ngữ (TN) when the student clicks that word.
 */
export function toggleTnTokenIndex(
  unit: SentenceUnitSpec,
  prev: SentenceUnitSelection,
  tokIdx: number,
): SentenceUnitSelection {
  if (tokIdx < 0 || tokIdx >= unit.tokens.length) return prev;
  const current = new Set(getSelectedTnTokenIndices(unit, prev));
  if (current.has(tokIdx)) {
    current.delete(tokIdx);
  } else {
    current.add(tokIdx);
  }
  const nextIndices = Array.from(current).sort((a, b) => a - b);
  return normalizeUnitSelection(unit, {
    ...prev,
    tnTokenIndices: nextIndices,
    tnEndIndex: null,
  });
}

function getContiguousRuns(indices: number[]): Array<{ start: number; end: number }> {
  if (indices.length === 0) return [];
  const runs: Array<{ start: number; end: number }> = [];
  let start = indices[0];
  let end = indices[0];
  for (let i = 1; i < indices.length; i += 1) {
    if (indices[i] === end + 1) {
      end = indices[i];
    } else {
      runs.push({ start, end });
      start = indices[i];
      end = indices[i];
    }
  }
  runs.push({ start, end });
  return runs;
}

function stripEdgePunctuation(phrase: string): string {
  return phrase
    .replace(/^[“”"'.,;:!?()\s]+/, '')
    .replace(/[,.;:!?]+$/, '')
    .trim();
}

/**
 * Extracts clean human-readable Trạng ngữ phrase(s) from the words clicked by the student.
 */
export function extractTnPhrases(
  unit: SentenceUnitSpec,
  sel: SentenceUnitSelection,
): string[] {
  const indices = getSelectedTnTokenIndices(unit, sel);
  if (indices.length === 0) return [];
  return getContiguousRuns(indices)
    .map(({ start, end }) =>
      stripEdgePunctuation(unit.tokens.slice(start, end + 1).join(' ')),
    )
    .filter(Boolean);
}

/**
 * Formats a single split/underlined sentence unit into canonical Vietnamese text
 * that matches both human reading and `gradingEngine.ts` criteria keywords.
 */
export function formatSplitSentenceUnit(
  unit: SentenceUnitSpec,
  sel: SentenceUnitSelection,
): string {
  const normalized = normalizeUnitSelection(unit, sel);
  const slashIdx = normalized.slashAfterIndex;
  const tnIndices = getSelectedTnTokenIndices(unit, normalized);

  if (slashIdx === null && tnIndices.length === 0) {
    return '';
  }

  // Split any TN run that crosses slashIdx so markers stay balanced on each side of `/`
  const rawRuns = getContiguousRuns(tnIndices);
  const runs: Array<{ start: number; end: number }> = [];
  for (const run of rawRuns) {
    if (slashIdx !== null && run.start <= slashIdx && run.end > slashIdx) {
      runs.push({ start: run.start, end: slashIdx });
      runs.push({ start: slashIdx + 1, end: run.end });
    } else {
      runs.push(run);
    }
  }

  const runByStart = new Map<number, { start: number; end: number }>();
  for (const run of runs) {
    runByStart.set(run.start, run);
  }

  const renderRange = (rangeStart: number, rangeEnd: number): string => {
    const out: string[] = [];
    let i = rangeStart;
    while (i <= rangeEnd) {
      const run = runByStart.get(i);
      if (run && run.end <= rangeEnd) {
        const isCanonicalLeading =
          run.start === 0 && (slashIdx === null || run.end < slashIdx);
        const sliceTokens = unit.tokens.slice(run.start, run.end + 1);
        const lastTok = sliceTokens[sliceTokens.length - 1];
        const punctMatch = lastTok.match(/([,.;:!?]+)$/);
        const trailingPunct = punctMatch ? punctMatch[1] : '';
        const phraseBody = trailingPunct
          ? [...sliceTokens.slice(0, -1), lastTok.slice(0, -trailingPunct.length)].join(' ')
          : sliceTokens.join(' ');
        if (isCanonicalLeading) {
          out.push(`${phraseBody} (TN)${trailingPunct}`);
        } else {
          out.push(`«${phraseBody}» (TN)${trailingPunct}`);
        }
        i = run.end + 1;
      } else {
        out.push(unit.tokens[i]);
        i += 1;
      }
    }
    return out.join(' ').trim();
  };

  if (slashIdx === null) {
    return renderRange(0, unit.tokens.length - 1);
  }

  const leftText = renderRange(0, slashIdx);
  const rightText = renderRange(slashIdx + 1, unit.tokens.length - 1);

  if (normalized.isInverted) {
    return `${leftText} (VN) / ${rightText} (CN) — Câu đảo ngữ: Vị ngữ đứng trước Chủ ngữ`.trim();
  }
  return `${leftText} / ${rightText}`.trim();
}

/**
 * Serializes all interactive sentence-split selections (and any sibling free-text
 * subparts in hybrid questions) into the standard `EssayAnswer.text` format so
 * gradingEngine, Firestore persistence, and Admin Progress views remain 100% compatible.
 */
export function serializeSentenceSplitState(
  spec: VietnameseSentenceSplitSpec,
  selections: Record<string, SentenceUnitSelection[]>,
  textValues: Record<string, string> = {},
): string {
  if (spec.isSingleSentence && spec.subparts.length === 1) {
    const part = spec.subparts[0];
    const sel = selections[part.key]?.[0] ?? {
      slashAfterIndex: null,
      tnEndIndex: null,
      isInverted: false,
    };
    return formatSplitSentenceUnit(part.units[0], sel);
  }

  const lines: string[] = [];
  for (const part of spec.subparts) {
    if (part.kind === 'text') {
      const val = (textValues[part.key] ?? '').trim();
      if (val) {
        lines.push(`${part.label} ${val}`);
      }
      continue;
    }

    const unitSels = selections[part.key] ?? [];
    const renderedUnits = part.units
      .map((unit, idx) =>
        formatSplitSentenceUnit(
          unit,
          unitSels[idx] ?? { slashAfterIndex: null, tnEndIndex: null, isInverted: false },
        ),
      )
      .filter(Boolean);

    if (renderedUnits.length === 0) continue;
    lines.push(`${part.label} ${renderedUnits.join(' | ')}`);
  }
  return lines.join('\n');
}

function parseSingleUnitFromSerialized(
  unit: SentenceUnitSpec,
  serializedSegment: string,
): SentenceUnitSelection {
  const empty: SentenceUnitSelection = {
    slashAfterIndex: null,
    tnEndIndex: null,
    isInverted: false,
  };
  const trimmed = serializedSegment.trim();
  if (!trimmed) return empty;

  const hasSlash = trimmed.includes('/');
  const hasTnTag = /\(\s*(?:tn|trạng\s+ngữ)\s*\)/i.test(trimmed);
  if (!hasSlash && !hasTnTag) return empty;

  const isInverted = /đảo\s+ngữ|\(vn\)\s*\/|\bvị\s+ngữ\b.*\bchủ\s+ngữ\b/i.test(trimmed);
  const bodyWithoutNote = trimmed.replace(/\s*[—–-]\s*câu\s+đảo\s+ngữ.*$/i, '').trim();

  // 1. Parse `/` position if present
  let slashAfterIndex: number | null = null;
  if (hasSlash) {
    const slashParts = bodyWithoutNote.split('/');
    if (slashParts.length < 2) return empty;
    const cleanLeft = slashParts[0]
      .replace(/[«»]/g, '')
      .replace(/\(\s*(?:tn|cn|vn|trạng\s+ngữ|chủ\s+ngữ|vị\s+ngữ)\s*\)/gi, '')
      .replace(/\s+([,.;:!?])/g, '$1')
      .trim();
    const leftTokens = cleanLeft.split(/\s+/).filter(Boolean);
    if (leftTokens.length === 0 || leftTokens.length >= unit.tokens.length) {
      return empty;
    }
    const expectedPrefix = normalizeForMatch(unit.tokens.slice(0, leftTokens.length).join(' '));
    const actualPrefix = normalizeForMatch(leftTokens.join(' '));
    if (expectedPrefix !== actualPrefix) {
      return empty;
    }
    slashAfterIndex = leftTokens.length - 1;
  }

  // 2. Parse `(TN)` runs (both canonical leading prefixes and `«...» (TN)` spans)
  const tnIndicesSet = new Set<number>();
  if (hasTnTag) {
    const tokenized = bodyWithoutNote
      .replace(/\s*\/\s*/g, ' ')
      .replace(/\(\s*(?:cn|vn|chủ\s+ngữ|vị\s+ngữ)\s*\)/gi, ' ')
      .replace(/\(\s*(?:tn|trạng\s+ngữ)\s*\)([,.;:!?]*)/gi, ' __TN__ ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    let cursor = 0;
    let guillemetStart = -1;
    let lastGuillemet: { start: number; end: number } | null = null;
    const reconstructedWords: string[] = [];

    for (const rawTok of tokenized) {
      if (rawTok === '__TN__') {
        if (lastGuillemet && lastGuillemet.end === cursor - 1) {
          for (let k = lastGuillemet.start; k <= lastGuillemet.end; k += 1) {
            if (k >= 0 && k < unit.tokens.length) tnIndicesSet.add(k);
          }
          lastGuillemet = null;
        } else if (cursor > 0) {
          const end = Math.min(cursor - 1, unit.tokens.length - 1);
          for (let k = 0; k <= end; k += 1) {
            tnIndicesSet.add(k);
          }
        }
        continue;
      }

      let word = rawTok;
      if (word.startsWith('«')) {
        guillemetStart = cursor;
        word = word.slice(1);
      }
      const closesGuillemet = word.includes('»');
      if (closesGuillemet) {
        word = word.replace(/»/g, '');
      }

      // Skip standalone punctuation fragments (e.g. `,` left after `(TN)`)
      if (!/[a-z0-9\u00c0-\u1ef9]/i.test(word)) {
        if (closesGuillemet && guillemetStart >= 0 && cursor > 0) {
          lastGuillemet = { start: guillemetStart, end: cursor - 1 };
          guillemetStart = -1;
        }
        continue;
      }

      reconstructedWords.push(word);
      if (closesGuillemet) {
        lastGuillemet = {
          start: guillemetStart >= 0 ? guillemetStart : cursor,
          end: cursor,
        };
        guillemetStart = -1;
      }
      cursor += 1;
    }

    // If unsplit (TN-only), verify the serialized sentence matches unit.sentence
    if (slashAfterIndex === null) {
      if (normalizeForMatch(reconstructedWords.join(' ')) !== normalizeForMatch(unit.sentence)) {
        return empty;
      }
    }
  }

  const tnTokenIndices = Array.from(tnIndicesSet).sort((a, b) => a - b);
  return normalizeUnitSelection(unit, {
    slashAfterIndex,
    tnEndIndex: null,
    tnTokenIndices,
    isInverted,
  });
}

/**
 * Re-hydrates interactive sentence-split selections from a persisted `EssayAnswer.text`.
 */
export function parseSentenceSplitState(
  spec: VietnameseSentenceSplitSpec,
  valueText: string,
): Record<string, SentenceUnitSelection[]> {
  const result: Record<string, SentenceUnitSelection[]> = {};
  for (const part of spec.subparts) {
    if (part.kind === 'split') {
      result[part.key] = part.units.map(() => ({
        slashAfterIndex: null,
        tnEndIndex: null,
        isInverted: false,
      }));
    }
  }

  if (!valueText || !valueText.trim()) return result;

  if (spec.isSingleSentence && spec.subparts.length === 1) {
    const part = spec.subparts[0];
    result[part.key] = [parseSingleUnitFromSerialized(part.units[0], valueText.trim())];
    return result;
  }

  const lineByKey = new Map<string, string>();
  let activeKey: string | null = null;
  for (const rawLine of valueText.split(/\r?\n/)) {
    const match = rawLine.match(/^\s*([a-zđ])\)\s*(.*)$/i);
    if (match) {
      activeKey = match[1].toLowerCase();
      lineByKey.set(activeKey, match[2].trim());
    } else if (activeKey && rawLine.trim()) {
      const prev = lineByKey.get(activeKey) ?? '';
      lineByKey.set(activeKey, prev ? `${prev}\n${rawLine.trim()}` : rawLine.trim());
    }
  }

  for (const part of spec.subparts) {
    if (part.kind !== 'split') continue;
    const savedLine = lineByKey.get(part.key);
    if (!savedLine) continue;
    const segments = part.units.length > 1 ? savedLine.split(/\s*\|\s*/) : [savedLine];
    result[part.key] = part.units.map((unit, idx) =>
      parseSingleUnitFromSerialized(unit, segments[idx] ?? ''),
    );
  }

  return result;
}

/**
 * Joins clicked word tokens from a sentence into a clean Trạng ngữ answer phrase
 * (removing trailing/leading comma or period so it matches `acceptedAnswers`).
 */
export function extractTrangNguFromSelectedTokens(
  tokens: string[],
  selectedIndices: number[],
): string {
  const sorted = Array.from(
    new Set(selectedIndices.filter((i) => Number.isInteger(i) && i >= 0 && i < tokens.length)),
  ).sort((a, b) => a - b);
  if (sorted.length === 0) return '';
  return stripEdgePunctuation(sorted.map((i) => tokens[i]).join(' '));
}

/**
 * Finds the exact contiguous token indices inside `tokens` that match a target phrase
 * (used both to re-hydrate saved answers and to highlight ground-truth Trạng ngữ on review).
 */
export function findPhraseTokenIndices(tokens: string[], phrase: string): number[] {
  const targetNorm = normalizeForMatch(phrase);
  if (!targetNorm) return [];
  const targetWords = targetNorm.split(' ').filter(Boolean);
  if (targetWords.length === 0 || targetWords.length > tokens.length) return [];

  const normTokens = tokens.map((tok) => normalizeForMatch(tok));

  // 1. Exact contiguous span match
  for (let start = 0; start <= normTokens.length - targetWords.length; start += 1) {
    let ok = true;
    for (let offset = 0; offset < targetWords.length; offset += 1) {
      if (normTokens[start + offset] !== targetWords[offset]) {
        ok = false;
        break;
      }
    }
    if (ok) {
      return Array.from({ length: targetWords.length }, (_, k) => start + k);
    }
  }

  // 2. Fallback: subsequence match in order (e.g. if student selected scattered words)
  const matched: number[] = [];
  let cursor = 0;
  for (let i = 0; i < normTokens.length && cursor < targetWords.length; i += 1) {
    if (normTokens[i] === targetWords[cursor]) {
      matched.push(i);
      cursor += 1;
    }
  }
  return cursor === targetWords.length ? matched : [];
}

/**
 * Detects pure Tiếng Việt "Tìm / Chép lại bộ phận Trạng ngữ" questions structured as
 * `convenient_calc` (e.g. `tv_t24_t2_b1b`), allowing students to click words directly
 * to underline the Trạng ngữ instead of manually re-typing the whole phrase.
 */
export function getVietnameseTrangNguSelectSpec(
  question: Question,
): VietnameseTrangNguSelectSpec | null {
  if (question.type !== 'convenient_calc' || question.subjectId !== 'tieng_viet') {
    return null;
  }

  const q = question as ConvenientCalcQuestion;
  const prompt = q.prompt || '';
  if (!/(?:trạng\s+ngữ|\(tn\))/i.test(prompt)) return null;
  if (/(?:chỗ\s+trống|ô\s+trống|điền\s+|ngữ\s+cảnh|câu\s+hỏi)/i.test(prompt)) {
    return null;
  }
  if (!q.steps || q.steps.length === 0) return null;

  const parsedSteps: TrangNguSelectStepSpec[] = [];
  for (const step of q.steps) {
    const rawLabel = (step.label || '').trim();
    if (/_{3,}|\[\s*\d*\s*\]|\.\.\./.test(rawLabel)) return null;

    const prefixMatch = rawLabel.match(/^([a-zđ]\)|\d+[.)])\s+(.+)$/i);
    const labelPrefix = prefixMatch ? prefixMatch[1] : '';
    const sentence = (prefixMatch ? prefixMatch[2] : rawLabel).trim();
    const tokens = sentence.split(/\s+/).filter(Boolean);
    if (tokens.length < 4) return null;

    // Verify at least one accepted answer is a verbatim phrase inside this sentence
    const candidateAnswers = [
      ...(step.acceptedAnswers ?? []),
      step.displayAnswer,
    ].filter(Boolean);
    const matchesInSentence = candidateAnswers.some(
      (ans) => findPhraseTokenIndices(tokens, ans).length > 0,
    );
    if (!matchesInSentence) return null;

    parsedSteps.push({
      stepId: step.id,
      labelPrefix,
      sentence,
      tokens,
      displayAnswer: step.displayAnswer,
      acceptedAnswers: step.acceptedAnswers,
      placeholder: step.placeholder,
    });
  }

  return { steps: parsedSteps };
}

/**
 * Re-hydrates free-text subpart values for hybrid sentence-split questions
 * (e.g., subpart d) of tv_t24_t3_b3 or a)/c) of tv_t27_t4_b2).
 */
export function parseSentenceSplitTextValues(
  spec: VietnameseSentenceSplitSpec,
  valueText: string,
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const part of spec.subparts) {
    if (part.kind === 'text') {
      result[part.key] = '';
    }
  }
  if (!valueText || !valueText.trim() || spec.isSingleSentence) return result;

  let activeKey: string | null = null;
  for (const rawLine of valueText.split(/\r?\n/)) {
    const match = rawLine.match(/^\s*([a-zđ])\)\s*(.*)$/i);
    if (match) {
      const key = match[1].toLowerCase();
      activeKey = key in result ? key : null;
      if (activeKey) {
        result[activeKey] = match[2].trim();
      }
    } else if (activeKey) {
      result[activeKey] = result[activeKey]
        ? `${result[activeKey]}\n${rawLine}`
        : rawLine;
    }
  }
  return result;
}

/**
 * Determines clean, right-sized presentation metadata for non-sentence-split
 * multi-part essay questions (rewrite, question-formation, outlines, reading comp).
 */
export function getMultiPartEssayPresentation(
  question: EssayQuestion,
  subparts: EssaySubpart[],
): MultiPartEssayPresentation {
  const isMath =
    question.subjectId === 'toan' || question.subjectId === 'toan_violympic';

  if (isMath) {
    const isCompactCalcGrid =
      subparts.length >= 2 &&
      subparts.every((part) => part.text.length <= 56 && !part.text.includes('?'));
    return {
      mode: 'math',
      headerTitle: 'Trình bày bài làm vào từng ô tự luận dưới đây:',
      showWordCount: true,
      rows: isCompactCalcGrid ? 3 : 4,
      sourceCitation: null,
      allowCopyStem: false,
      getPlaceholder: (part) =>
        isCompactCalcGrid
          ? `Trình bày các bước tính và kết quả câu ${part.label} vào đây...`
          : `Viết lời giải, phép tính và đáp số câu ${part.label} vào đây...`,
      getCopyableSentence: () => null,
    };
  }

  const leadLine = question.prompt.split(/\r?\n/)[0]?.trim() ?? '';
  const sourceCitation = null;

  // 1. Punctuation insertion / sentence error-fix / sentence rewrite tasks
  const isPunctuationOrFix =
    /(?:(?:đặt|dùng)\s+dấu\s+(?:phẩy|ngoặc\s+kép|ngoặc\s+đơn)|sửa\s+(?:lại|lỗi)|viết\s+lại\s+(?:các\s+)?(?:\d+\s+)?câu|phát\s+hiện\s+lỗi\s+và\s+viết\s+lại|viết\s+lại\s+cho\s+sinh\s+động)/i.test(
      leadLine,
    );
  if (isPunctuationOrFix) {
    const isComma = /dấu\s+phẩy/i.test(leadLine);
    const isQuote = /dấu\s+ngoặc\s+kép/i.test(leadLine);
    const isParen = /dấu\s+ngoặc\s+đơn/i.test(leadLine);
    const isFix = /sửa\s+(?:lại|lỗi)|phát\s+hiện\s+lỗi|viết\s+lại\s+cho\s+sinh\s+động/i.test(leadLine);

    return {
      mode: 'rewrite_short',
      headerTitle: isComma
        ? 'Viết lại từng câu có đặt đúng dấu phẩy (,):'
        : isQuote && isParen
          ? 'Viết lại từng đoạn có đặt đúng dấu ngoặc kép (“...”) và dấu ngoặc đơn (...):'
          : isQuote
            ? 'Viết lại từng câu có đặt đúng dấu ngoặc kép (“...”):'
            : isParen
              ? 'Viết lại từng đoạn có đặt đúng dấu ngoặc đơn (...):'
              : isFix
                ? 'Sửa lại từng câu văn cho đúng và hay hơn:'
                : 'Viết lại từng câu văn theo yêu cầu:',
      showWordCount: false,
      rows: 2,
      sourceCitation,
      allowCopyStem: true,
      getPlaceholder: (part) =>
        isComma
          ? `Viết lại câu ${part.label} đã đặt dấu phẩy...`
          : isQuote && isParen
            ? `Viết lại đoạn ${part.label} đã đặt dấu ngoặc kép / ngoặc đơn...`
            : isQuote
              ? `Viết lại câu ${part.label} đã đặt dấu ngoặc kép...`
              : isParen
                ? `Viết lại đoạn ${part.label} đã đặt dấu ngoặc đơn...`
                : `Viết lại câu ${part.label} hoàn chỉnh...`,
      getCopyableSentence: (part) => {
        const quoted = part.text.match(/[“"]([^“”"]{8,})[”"]/);
        if (quoted) return quoted[1].trim();
        if (part.text.includes(':')) {
          const afterColon = part.text.split(':').slice(1).join(':').trim();
          if (afterColon.length >= 10) return afterColon;
        }
        return part.text.trim();
      },
    };
  }

  // 2. Outlines, Reading Cards ("Phiếu đọc sách"), Observation notes (excluding full reading-comp stories)
  const isReadingCompWithQuestions =
    /(?:trả\s+lời\s+(?:các\s+)?câu\s+hỏi\s+đọc\s+hiểu)/i.test(leadLine);
  const isOutlineOrCard =
    !isReadingCompWithQuestions &&
    /(?:lập\s+dàn\s+ý|tìm\s+ý\s+nhanh|lập\s+ý\s+nhanh|phiếu\s+đọc\s+sách|quan\s+sát\s+cây\s+cối)/i.test(
      leadLine,
    );
  if (isOutlineOrCard) {
    return {
      mode: 'outline',
      headerTitle: 'Ghi nhanh các ý vào từng mục dưới đây:',
      showWordCount: false,
      rows: 2,
      sourceCitation,
      allowCopyStem: false,
      getPlaceholder: (part) => `Ghi ngắn gọn nội dung mục ${part.label}...`,
      getCopyableSentence: () => null,
    };
  }

  // 3. Question-formation / short grammar analysis / sentence completion
  const isShortGrammar =
    /(?:đặt\s+câu\s+hỏi|thêm\s+(?:trạng\s+ngữ|chủ\s+ngữ|vị\s+ngữ)|tìm\s+chủ\s+ngữ\s+hoặc\s+vị\s+ngữ|viết\s+tiếp\s+vế\s+câu|phân\s+biệt\s+từ\s+loại|biến\s+đổi|đặt\s+\d*\s*(?:cặp\s+)?câu)/i.test(
      leadLine,
    );
  if (isShortGrammar) {
    const isAskQuestion = /đặt\s+câu\s+hỏi/i.test(leadLine);
    return {
      mode: 'short_analysis',
      headerTitle: isAskQuestion
        ? 'Đặt câu hỏi tương ứng cho từng câu dưới đây:'
        : 'Hoàn thành từng ý ngắn gọn dưới đây:',
      showWordCount: false,
      rows: 2,
      sourceCitation,
      allowCopyStem: false,
      getPlaceholder: (part) =>
        isAskQuestion
          ? `Viết câu hỏi cho ý ${part.label} (nhớ dấu ? cuối câu)...`
          : `Nhập câu trả lời cho ý ${part.label}...`,
      getCopyableSentence: () => null,
    };
  }

  // 4. Reading comprehension & multi-part paragraph writing
  const hasLongWritingTarget = (question.minWords ?? 0) >= 40;
  return {
    mode: 'reading_comprehension',
    headerTitle: 'Trả lời từng câu hỏi dưới đây:',
    showWordCount: hasLongWritingTarget,
    rows: hasLongWritingTarget ? 3 : 2,
    sourceCitation,
    allowCopyStem: false,
    getPlaceholder: (part) => `Viết câu trả lời ý ${part.label}...`,
    getCopyableSentence: () => null,
  };
}
