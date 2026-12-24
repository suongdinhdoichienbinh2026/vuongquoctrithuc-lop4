import {
  ConvenientCalcQuestion,
  Question,
} from '../types/curriculum';

export type InlinePassageToken =
  | { type: 'text'; text: string }
  | {
      type: 'blank';
      stepIndex: number;
      stepId: string;
      slotLabel: string;
      /** True when the blank attaches directly to the following word fragment (e.g. `(1).....óng`). */
      attachedToNextWord: boolean;
    };

export interface InlinePassageParagraph {
  tokens: InlinePassageToken[];
}

export interface InlineQuickChoice {
  value: string;
  label: string;
  hint?: string;
}

export interface VietnameseInlineBlankSpec {
  mode: 'passage' | 'step_sentences';
  /** Whether the external static contextPassage box should be hidden (already rendered inline). */
  suppressExternalPassage: boolean;
  /** Optional title/header lines extracted from contextPassage (e.g., "ĐOẠN VĂN CẦN ĐIỀN DẤU CÂU"). */
  headingLines: string[];
  /** Optional clickable quick-insert chips (punctuation marks, consonants, or word bank). */
  quickChoices: InlineQuickChoice[];
  /** True when each quick choice is typically used once (allows dimming already-used chips). */
  uniqueQuickChoices: boolean;
  /** Compact mode for punctuation or single-letter/consonant inputs. */
  isCompactInput: boolean;
  /** True when all blanks expect punctuation marks. */
  isPunctuationMode: boolean;
  /** Parsed paragraphs for mode === 'passage'. */
  paragraphs: InlinePassageParagraph[];
  /** Parsed per-step sentence tokens for mode === 'step_sentences'. */
  sentenceRows: {
    stepIndex: number;
    stepId: string;
    tokens: InlinePassageToken[];
  }[];
}

export type InlineMatchToken =
  | { type: 'text'; text: string }
  | {
      type: 'slot';
      pairIndex: number;
      pairId: string;
      slotLabel: string;
      hintText?: string;
    };

export interface InlineMatchParagraph {
  tokens: InlineMatchToken[];
}

export interface VietnamesePassageMatchBlankSpec {
  /** Heading lines extracted from contextPassage (cleaned of redundant choice list). */
  headingLines: string[];
  /** Bank section title (e.g. "Các vị ngữ cho sẵn" or "Các câu văn cho sẵn"). */
  bankTitle: string;
  /** Parsed passage paragraphs with inline drop/click slots. */
  paragraphs: InlineMatchParagraph[];
  /** True when choice texts are full sentences (influences grid & inline flow styling). */
  isSentenceLevel: boolean;
}

const PASSAGE_BLANK_REGEX = /\[\s*(\d+)\s*\]|\(\s*(\d+)\s*\)\s*(?:\.{3,}|…+|_+)/g;
const STEP_SENTENCE_BLANK_REGEX = /(?:\.{4,}|…{2,}|_{3,}|\[\s*\d*\s*\])/;
const PURE_PUNCTUATION_REGEX = /^[\s.,!?;:'"“”‘’«»()[\]{}–—\-:/]+$/;

const PUNCTUATION_HINTS: Record<string, string> = {
  ':': 'hai chấm',
  '“': 'mở ngoặc kép',
  '”': 'đóng ngoặc kép',
  '"': 'ngoặc kép',
  '(': 'mở ngoặc đơn',
  ')': 'đóng ngoặc đơn',
  '?': 'chấm hỏi',
  '!': 'chấm than',
  ',': 'dấu phẩy',
  '.': 'dấu chấm',
  ';': 'chấm phẩy',
  '–': 'gạch ngang',
  '-': 'gạch ngang',
};

const PUNCTUATION_CANONICAL_ORDER = [':', '“', '”', '"', '(', ')', '?', '!', ',', '.', ';', '–', '-'];

export function isPunctuationOnlyAnswer(text: string): boolean {
  const trimmed = text.trim();
  return trimmed.length > 0 && PURE_PUNCTUATION_REGEX.test(trimmed);
}

function isSingleLetterOrConsonantStep(step: ConvenientCalcQuestion['steps'][number]): boolean {
  const primary = step.acceptedAnswers[0]?.trim() || step.displayAnswer.trim();
  return primary.length > 0 && primary.length <= 2 && /^[a-zA-ZđĐ]+$/.test(primary);
}

function splitWordBankItems(rawList: string): string[] {
  const cleaned = rawList.trim().replace(/[.:]+$/, '');
  if (!cleaned) return [];
  const separator = cleaned.includes('•')
    ? /\s*•\s*/
    : cleaned.includes(';')
      ? /\s*;\s*/
      : /\s*,\s*/;
  return cleaned
    .split(separator)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

function stripSurroundingQuotesIfUniform(items: string[], expectedAnswers: string[]): string[] {
  const expectedHasQuotes = expectedAnswers.some((a) => /^[“"'].*[”"']$/.test(a.trim()));
  if (expectedHasQuotes) return items;
  return items.map((item) => item.replace(/^[“"'](.+)[”"']$/, '$1').trim());
}

function extractPromptWordBank(
  prompt: string,
  expectedAnswers: string[],
): string[] {
  // Pattern 1: "... trong ngoặc đơn (item1, item2, ...)" or "(“Trên trời”, “Chiều chiều”)"
  const parenMatch = prompt.match(
    /(?:ngoặc đơn|cho sẵn|thích hợp)\s*\(([^()]{3,})\)/i,
  );
  if (parenMatch) {
    const raw = parenMatch[1].trim();
    // Skip instructional parentheticals like "l hoặc n; s hoặc x" or "“ hoặc ”"
    if (!/\bhoặc\b/i.test(raw) && !/tên thành phố|cố đô/i.test(raw)) {
      const items = splitWordBankItems(raw);
      if (items.length >= 2) {
        return stripSurroundingQuotesIfUniform(items, expectedAnswers);
      }
    }
  }
  return [];
}

function extractInlineQuickChoices(
  question: ConvenientCalcQuestion,
  extractedBankItems: string[],
  isPunctuationMode: boolean,
  isSingleLetterMode: boolean,
): { quickChoices: InlineQuickChoice[]; uniqueQuickChoices: boolean } {
  const expectedList = question.steps.map((s) => s.displayAnswer.trim());

  // 1. Punctuation fill-in-the-blank: derive canonical quick-pick buttons from expected marks
  if (isPunctuationMode) {
    const uniqueMarks = Array.from(
      new Set(question.steps.map((s) => s.displayAnswer.trim()).filter(Boolean)),
    ).sort((a, b) => {
      const ia = PUNCTUATION_CANONICAL_ORDER.indexOf(a);
      const ib = PUNCTUATION_CANONICAL_ORDER.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });

    return {
      quickChoices: uniqueMarks.map((mark) => ({
        value: mark,
        label: mark,
        hint: PUNCTUATION_HINTS[mark],
      })),
      uniqueQuickChoices: false,
    };
  }

  // 2. Single-letter / initial-consonant fill-in (e.g., "l hoặc n; s hoặc x")
  if (isSingleLetterMode) {
    const sourceText = `${question.prompt} ${question.contextPassage ?? ''}`;
    const letters: string[] = [];
    const pairRegex = /(?:^|[\s(,;:])([a-zđ])\s*(?:\/|hoặc)\s*([a-zđ])(?=$|[\s),;:.])/gi;
    let m: RegExpExecArray | null;
    while ((m = pairRegex.exec(sourceText)) !== null) {
      const a = m[1].toLowerCase();
      const b = m[2].toLowerCase();
      if (!letters.includes(a)) letters.push(a);
      if (!letters.includes(b)) letters.push(b);
    }
    if (letters.length === 0) {
      for (const s of question.steps) {
        const ch = (s.acceptedAnswers[0] ?? '').trim().toLowerCase();
        if (ch && !letters.includes(ch)) letters.push(ch);
      }
    }
    return {
      quickChoices: letters.map((ch) => ({ value: ch, label: ch })),
      uniqueQuickChoices: false,
    };
  }

  // 3. Explicit word bank from passage or prompt
  let bank = extractedBankItems;
  if (bank.length === 0) {
    bank = extractPromptWordBank(question.prompt, expectedList);
  }
  // Pattern: “nhớ” hoặc “thương” in passage heading or prompt
  if (bank.length === 0) {
    const eitherMatch = `${question.contextPassage ?? ''} ${question.prompt}`.match(
      /[“"]([^“”"]{1,24})[”"]\s*hoặc\s*[“"]([^“”"]{1,24})[”"]/i,
    );
    if (eitherMatch) {
      bank = [eitherMatch[1].trim(), eitherMatch[2].trim()];
    }
  }

  if (bank.length > 0) {
    return {
      quickChoices: bank.map((phrase) => ({ value: phrase, label: phrase })),
      uniqueQuickChoices: bank.length >= question.steps.length,
    };
  }

  return { quickChoices: [], uniqueQuickChoices: false };
}

function parsePassageLines(
  passage: string,
  steps: ConvenientCalcQuestion['steps'],
): {
  headingLines: string[];
  bankItems: string[];
  paragraphs: InlinePassageParagraph[];
  matchedIndices: Set<number>;
} {
  const rawLines = passage.split('\n');
  const headingLines: string[] = [];
  let bankItems: string[] = [];
  const bodyLines: string[] = [];
  let seenBody = false;

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      if (seenBody) bodyLines.push('');
      continue;
    }

    const lineHasBlank = new RegExp(PASSAGE_BLANK_REGEX.source).test(trimmed);

    // Extract "Kho từ cho sẵn: ..." / "Kho trạng ngữ cho sẵn: ..."
    const khoMatch = !lineHasBlank
      ? trimmed.match(/^Kho\s+[^:]{1,40}:\s*(.+)$/i)
      : null;
    if (khoMatch) {
      const items = splitWordBankItems(khoMatch[1]);
      if (items.length >= 2) {
        bankItems = items;
        continue;
      }
    }

    // Leading header/title lines before the passage body begins
    if (
      !seenBody &&
      !lineHasBlank &&
      /^(ĐOẠN VĂN|VĂN BẢN|HAI CÂU CA DAO|BÀI CA DAO|BÀI THƠ|CÁC CÂU VĂN|CÂU VĂN|HƯỚNG DẪN|BỨC THƯ|THƯ ĐIỆN TỬ|GIẤY MỜI)\b/i.test(
        trimmed,
      )
    ) {
      // Avoid duplicating pure uppercase title if already added
      if (!headingLines.includes(trimmed)) {
        headingLines.push(trimmed);
      }
      continue;
    }

    seenBody = true;
    bodyLines.push(trimmed);
  }

  const matchedIndices = new Set<number>();
  const paragraphs: InlinePassageParagraph[] = [];

  for (const line of bodyLines) {
    if (!line) continue;
    const tokens: InlinePassageToken[] = [];
    const regex = new RegExp(PASSAGE_BLANK_REGEX.source, 'g');
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(line)) !== null) {
      const numStr = match[1] ?? match[2];
      const num = Number(numStr);
      const stepIndex = num - 1;
      const step = steps[stepIndex];

      if (!step || !Number.isFinite(num)) {
        continue;
      }

      if (match.index > lastIndex) {
        tokens.push({ type: 'text', text: line.slice(lastIndex, match.index) });
      }

      const endPos = match.index + match[0].length;
      const nextChar = line[endPos] ?? '';
      const attachedToNextWord = /[a-zA-ZÀ-ỹ]/.test(nextChar);
      const slotLabel = match[1] ? `[${num}]` : `(${num})`;

      tokens.push({
        type: 'blank',
        stepIndex,
        stepId: step.id,
        slotLabel,
        attachedToNextWord,
      });
      matchedIndices.add(stepIndex);
      lastIndex = endPos;
    }

    if (lastIndex < line.length) {
      tokens.push({ type: 'text', text: line.slice(lastIndex) });
    }

    if (tokens.length > 0) {
      paragraphs.push({ tokens });
    }
  }

  return { headingLines, bankItems, paragraphs, matchedIndices };
}

/**
 * Detects whether a Tiếng Việt `convenient_calc` question should render as
 * direct inline fill-in-the-blank inputs inside the passage or sentences.
 */
export function getVietnameseInlineBlankSpec(
  question: Question,
): VietnameseInlineBlankSpec | null {
  if (question.subjectId !== 'tieng_viet' || question.type !== 'convenient_calc') {
    return null;
  }
  if (question.steps.length === 0) {
    return null;
  }

  const isPunctuationMode = question.steps.every((s) =>
    isPunctuationOnlyAnswer(s.displayAnswer),
  );
  const isSingleLetterMode =
    !isPunctuationMode && question.steps.every((s) => isSingleLetterOrConsonantStep(s));
  const isCompactInput = isPunctuationMode || isSingleLetterMode;

  // Mode A: Numbered blanks directly inside contextPassage matching all steps 1-to-1
  if (question.contextPassage) {
    const parsed = parsePassageLines(question.contextPassage, question.steps);
    if (
      parsed.matchedIndices.size === question.steps.length &&
      parsed.paragraphs.length > 0
    ) {
      const { quickChoices, uniqueQuickChoices } = extractInlineQuickChoices(
        question,
        parsed.bankItems,
        isPunctuationMode,
        isSingleLetterMode,
      );

      return {
        mode: 'passage',
        suppressExternalPassage: true,
        headingLines: parsed.headingLines,
        quickChoices,
        uniqueQuickChoices,
        isCompactInput,
        isPunctuationMode,
        paragraphs: parsed.paragraphs,
        sentenceRows: [],
      };
    }
  }

  // Mode B: Individual sentences in question.steps where every step.label contains a blank placeholder
  const allStepsHaveSentenceBlank = question.steps.every((s) =>
    STEP_SENTENCE_BLANK_REGEX.test(s.label),
  );

  if (allStepsHaveSentenceBlank) {
    let bankItems: string[] = [];
    let suppressExternalPassage = false;

    // Check if contextPassage is purely a word bank (e.g., "KHO CHỦ NGỮ CHO SẴN:\n...")
    if (question.contextPassage) {
      const nonEmptyLines = question.contextPassage
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      if (
        nonEmptyLines.length === 2 &&
        /^KHO\s+/i.test(nonEmptyLines[0])
      ) {
        const items = splitWordBankItems(nonEmptyLines[1]);
        if (items.length >= 2) {
          bankItems = items;
          suppressExternalPassage = true;
        }
      } else if (
        nonEmptyLines.length === 1 &&
        /^KHO\s+[^:]+:\s*(.+)$/i.test(nonEmptyLines[0])
      ) {
        const m = nonEmptyLines[0].match(/^KHO\s+[^:]+:\s*(.+)$/i);
        if (m) {
          const items = splitWordBankItems(m[1]);
          if (items.length >= 2) {
            bankItems = items;
            suppressExternalPassage = true;
          }
        }
      }
    }

    const { quickChoices, uniqueQuickChoices } = extractInlineQuickChoices(
      question,
      bankItems,
      isPunctuationMode,
      isSingleLetterMode,
    );

    const sentenceRows = question.steps.map((step, idx) => {
      const match = step.label.match(STEP_SENTENCE_BLANK_REGEX);
      if (!match || match.index === undefined) {
        return {
          stepIndex: idx,
          stepId: step.id,
          tokens: [{ type: 'text' as const, text: step.label }],
        };
      }

      const before = step.label.slice(0, match.index);
      const after = step.label.slice(match.index + match[0].length);
      const nextChar = after[0] ?? '';
      const attachedToNextWord = /[a-zA-ZÀ-ỹ]/.test(nextChar);
      const tokens: InlinePassageToken[] = [];
      if (before) tokens.push({ type: 'text', text: before });
      tokens.push({
        type: 'blank',
        stepIndex: idx,
        stepId: step.id,
        slotLabel: `(${idx + 1})`,
        attachedToNextWord,
      });
      if (after) tokens.push({ type: 'text', text: after });

      return {
        stepIndex: idx,
        stepId: step.id,
        tokens,
      };
    });

    return {
      mode: 'step_sentences',
      suppressExternalPassage,
      headingLines: [],
      quickChoices,
      uniqueQuickChoices,
      isCompactInput,
      isPunctuationMode,
      paragraphs: [],
      sentenceRows,
    };
  }

  return null;
}

const MATCH_PASSAGE_SLOT_REGEX =
  /\[\s*Ô\s*([A-Z])\s*\](?:\s*(?:\.{3,}|…+|_+))?|\[\s*(\d+)\s*\](?:\s*(?:\.{3,}|…+|_+))?|\(\s*(\d+)\s*\)\s*(?:\.{3,}|…+|_+)/g;

/**
 * Splits an optional leading option marker like `(2)` or `(A)` from a choice card's text
 * so bank cards can show a clean index label while inline passage slots read like natural prose.
 */
export function splitLeadingChoiceLabel(rawText: string): {
  badge: string | null;
  body: string;
} {
  const trimmed = rawText.trim();
  const match = trimmed.match(/^(\([A-Za-z0-9]+\))\s+(.+)$/);
  if (!match) {
    return { badge: null, body: trimmed };
  }
  return { badge: match[1], body: match[2].trim() };
}

function extractSlotHintFromLeftText(leftText: string): string | undefined {
  // Useful concise cue when leftText has format "Vị trí (1) — Mở bài giới thiệu thời gian và sự việc"
  const m = leftText.match(/^Vị\s+trí\s*\([^)]+\)\s*[—–-]\s*(.+)$/i);
  if (m && m[1].trim() && !m[1].includes('...')) {
    return m[1].trim();
  }
  return undefined;
}

/**
 * Detects Tiếng Việt `matching_pairs` questions whose `contextPassage` is a passage
 * containing inline blanks (`[Ô A] ...`, `(1) ...`, `[1]`) matching `question.pairs` 1-to-1,
 * allowing students to drag-and-drop or click-to-place phrases/sentences directly into the passage.
 */
export function getVietnamesePassageMatchBlankSpec(
  question: Question,
): VietnamesePassageMatchBlankSpec | null {
  if (question.subjectId !== 'tieng_viet' || question.type !== 'matching_pairs') {
    return null;
  }
  const passage = (question.contextPassage ?? '').trim();
  if (!passage || question.pairs.length < 2) {
    return null;
  }
  // Skip visual image-matching pairs
  if (question.pairs.some((p) => Boolean(p.leftImageUrl || p.rightImageUrl))) {
    return null;
  }

  const rawLines = passage.split('\n');
  const headingLines: string[] = [];
  let bankTitle = question.rightColumnTitle || 'Các thẻ cần điền';
  const bodyLines: string[] = [];
  let seenBody = false;
  let skippingChoiceList = false;

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      if (seenBody) bodyLines.push('');
      skippingChoiceList = false;
      continue;
    }

    const lineHasSlot = new RegExp(MATCH_PASSAGE_SLOT_REGEX.source).test(trimmed);

    if (!seenBody && !lineHasSlot) {
      // Detect section header of embedded static choice list (already rendered as interactive cards)
      const choiceListHeader = trimmed.match(/^(Các\s+.{1,45}\s+cho\s+sẵn|Kho\s+.{1,45})\s*:?$/i);
      if (choiceListHeader) {
        bankTitle = choiceListHeader[1].trim();
        skippingChoiceList = true;
        continue;
      }

      // Skip static choice list entries like `(1) đậy nắp lại` or `(A) Quốc Toản...`
      if (skippingChoiceList && /^(?:\([A-Za-z0-9]+\)|[A-Za-z0-9]+[.)])\s+/.test(trimmed)) {
        continue;
      }

      // Leading passage heading line
      if (
        /^(ĐOẠN VĂN|BÀI VĂN|VĂN BẢN|BÀI THƠ|HƯỚNG DẪN|CÂU CHUYỆN)\b/i.test(trimmed)
      ) {
        const cleanedHeading = trimmed
          .replace(/\s*\(CHỌN\s+CÂU\s+ĐIỀN\s+VÀO\s+CHỖ\s+TRỐNG\)\s*$/i, '')
          .trim();
        if (cleanedHeading && !headingLines.includes(cleanedHeading)) {
          headingLines.push(cleanedHeading);
        }
        continue;
      }
    }

    skippingChoiceList = false;
    seenBody = true;
    bodyLines.push(trimmed);
  }

  const matchedPairIndices = new Set<number>();
  const paragraphs: InlineMatchParagraph[] = [];

  for (const line of bodyLines) {
    if (!line) continue;
    const tokens: InlineMatchToken[] = [];
    const regex = new RegExp(MATCH_PASSAGE_SLOT_REGEX.source, 'g');
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(line)) !== null) {
      let pairIndex = -1;
      let slotLabel = '';

      if (match[1]) {
        const letter = match[1].toUpperCase();
        pairIndex = letter.charCodeAt(0) - 65;
        slotLabel = `Ô ${letter}`;
      } else {
        const num = Number(match[2] ?? match[3]);
        if (Number.isFinite(num) && num >= 1) {
          pairIndex = num - 1;
          slotLabel = match[2] ? `[${num}]` : `(${num})`;
        }
      }

      const pair = question.pairs[pairIndex];
      if (!pair) continue;

      if (match.index > lastIndex) {
        tokens.push({ type: 'text', text: line.slice(lastIndex, match.index) });
      }

      tokens.push({
        type: 'slot',
        pairIndex,
        pairId: pair.id,
        slotLabel,
        hintText: extractSlotHintFromLeftText(pair.leftText),
      });
      matchedPairIndices.add(pairIndex);
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < line.length) {
      tokens.push({ type: 'text', text: line.slice(lastIndex) });
    }

    if (tokens.length > 0) {
      paragraphs.push({ tokens });
    }
  }

  if (matchedPairIndices.size !== question.pairs.length || paragraphs.length === 0) {
    return null;
  }

  const isSentenceLevel = question.pairs.some((p) => {
    const { body } = splitLeadingChoiceLabel(p.rightText);
    return body.length >= 48 && /[.?!…]$/.test(body);
  });

  return {
    headingLines,
    bankTitle,
    paragraphs,
    isSentenceLevel,
  };
}

/**
 * Returns true when PracticeArena / MiniGameQuestionPad should NOT render the
 * redundant static `contextPassage` box because QuestionRenderer embeds it
 * directly as an interactive inline fill-in-the-blank passage (or word bank).
 */
export function shouldHideExternalContextPassage(question: Question): boolean {
  if (getVietnamesePassageMatchBlankSpec(question)) {
    return true;
  }
  const spec = getVietnameseInlineBlankSpec(question);
  return Boolean(spec?.suppressExternalPassage);
}

