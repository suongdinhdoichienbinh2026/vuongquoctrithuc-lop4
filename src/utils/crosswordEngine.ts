/**
 * Interactive Crossword Engine for Grade 4 Vietnamese & English classroom puzzles.
 * Supports horizontal word rows intersecting an optional highlighted vertical keyword column,
 * diacritic-friendly Vietnamese grading, automatic letter alignment, and quick text import.
 */

export interface CrosswordRowItem {
  id: string;
  clue: string;
  /** Canonical display answer (may include Vietnamese accents and spaces, e.g. "SỐ CHẴN") */
  answer: string;
  /** 0-based letter index (after stripping spaces/punctuation) aligned to the vertical keyword column */
  keywordIndex: number;
}

export interface CrosswordPayload {
  /** Whether the crossword highlights a vertical keyword column */
  hasVerticalKeyword: boolean;
  /** Optional vertical keyword display text (e.g. "TOÁN HỌC") */
  verticalKeyword?: string;
  /** Optional hint for the vertical keyword */
  keywordHint?: string;
  /** When false (default), ignores Vietnamese tone/diacritic marks during grading so Grade 4 students can type smoothly */
  strictAccents?: boolean;
  rows: CrosswordRowItem[];
}

export interface ComputedCrosswordRow {
  rowIndex: number;
  id: string;
  clue: string;
  displayAnswer: string;
  /** Uppercase display characters without spaces/punctuation (preserving Vietnamese accents for display) */
  displayLetters: string[];
  /** Accent-stripped uppercase comparison characters */
  baseLetters: string[];
  /** 0-based index in displayLetters aligned to the vertical keyword column (-1 if no keyword) */
  keywordIndex: number;
  /** Starting grid column (0-based) for this row */
  startCol: number;
}

export interface ComputedCrosswordGrid {
  rows: ComputedCrosswordRow[];
  totalCols: number;
  /** Column index of the vertical keyword (-1 when hasVerticalKeyword is false) */
  keywordCol: number;
  /** Vertical keyword string extracted from aligned cells */
  extractedKeywordDisplay: string;
  extractedKeywordBase: string;
}

/**
 * Strips redundant prefixes like "Ô chữ Công nghệ 4 - ", "Ô chữ Khoa học: ",
 * or "English Crossword: " when crosswords are shown inside a subject's Game Ô chữ section.
 */
export function cleanCrosswordDisplayTitle(rawTitle: string): string {
  const trimmed = rawTitle.trim();
  if (!trimmed) return '';
  const cleaned = trimmed
    .replace(
      /^(?:(?:game|trò\s+chơi)\s+)?(?:ô\s*chữ|english\s+crossword|crossword)(?:\s+(?:môn\s+)?(?:công\s*nghệ|khoa\s*học|toán\s*học|toán|tiếng\s*việt|tiếng\s*anh|lịch\s*sử\s*(?:&|và)\s*địa\s*l[íý]|lịch\s*sử|địa\s*l[íý]|tự\s*nhiên))?(?:\s*(?:lớp\s*)?\d+)?\s*[:\-–—]\s*/iu,
      '',
    )
    .trim();
  return cleaned || trimmed;
}

/**
 * Strips spaces and punctuation, keeping only Unicode letters and digits in uppercase.
 */
export function extractCrosswordLetters(rawAnswer: string): string[] {
  const normalized = rawAnswer.normalize('NFC').trim().toUpperCase();
  return Array.from(normalized).filter((ch) => /[\p{L}\p{N}]/u.test(ch));
}

/**
 * Strips Vietnamese diacritics/tones and converts Đ -> D for forgiving letter comparison.
 */
export function stripVietnameseAccents(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toUpperCase();
}

/**
 * Normalizes a single user-typed character for comparison against a target crossword cell.
 * When stripAccents is true (default crossword mode), outputs clean unaccented uppercase (A-Z, 0-9).
 */
export function normalizeSingleCellInput(raw: string, stripAccents = false): string {
  const letters = extractCrosswordLetters(raw);
  if (letters.length === 0) return '';
  const ch = letters[letters.length - 1];
  return stripAccents ? stripVietnameseAccents(ch) : ch;
}

/**
 * Compares a student's cell value against the expected cell letter.
 */
export function isCellLetterMatch(
  inputChar: string,
  expectedDisplayChar: string,
  strictAccents = false,
): boolean {
  const normIn = normalizeSingleCellInput(inputChar);
  if (!normIn) return false;
  if (strictAccents) {
    return normIn.toUpperCase() === expectedDisplayChar.toUpperCase();
  }
  return stripVietnameseAccents(normIn) === stripVietnameseAccents(expectedDisplayChar);
}

/**
 * Checks whether an entire row has been correctly filled by the student.
 */
export function isRowSolved(
  userLetters: string[],
  row: ComputedCrosswordRow,
  strictAccents = false,
): boolean {
  if (row.displayLetters.length === 0) return false;
  for (let i = 0; i < row.displayLetters.length; i++) {
    if (!isCellLetterMatch(userLetters[i] ?? '', row.displayLetters[i], strictAccents)) {
      return false;
    }
  }
  return true;
}

/**
 * Computes aligned 2D grid coordinates for all rows so the vertical keyword forms a straight column.
 */
export function computeCrosswordGrid(payload: CrosswordPayload): ComputedCrosswordGrid {
  const hasKeyword = Boolean(payload.hasVerticalKeyword);
  const keepAccents = Boolean(payload.strictAccents);

  const prepared = payload.rows
    .map((row, idx) => {
      const rawLetters = extractCrosswordLetters(row.answer);
      const baseLetters = rawLetters.map((ch) => stripVietnameseAccents(ch));
      const displayLetters = keepAccents ? rawLetters : baseLetters;
      const clampedKeywordIdx = hasKeyword
        ? Math.max(0, Math.min(Math.max(0, displayLetters.length - 1), Math.round(row.keywordIndex || 0)))
        : -1;
      const cleanAnswer = row.answer.trim().toUpperCase();
      return {
        rowIndex: idx,
        id: row.id || `row_${idx + 1}`,
        clue: row.clue.trim(),
        displayAnswer: keepAccents ? cleanAnswer : stripVietnameseAccents(cleanAnswer),
        displayLetters,
        baseLetters,
        keywordIndex: clampedKeywordIdx,
      };
    })
    .filter((r) => r.displayLetters.length > 0);

  if (prepared.length === 0) {
    return {
      rows: [],
      totalCols: 0,
      keywordCol: -1,
      extractedKeywordDisplay: '',
      extractedKeywordBase: '',
    };
  }

  const keywordCol = hasKeyword
    ? Math.max(...prepared.map((r) => Math.max(0, r.keywordIndex)))
    : -1;

  let totalCols = 0;
  const rows: ComputedCrosswordRow[] = prepared.map((r) => {
    const startCol = hasKeyword ? keywordCol - r.keywordIndex : 0;
    const endCol = startCol + r.displayLetters.length;
    if (endCol > totalCols) totalCols = endCol;
    return {
      ...r,
      startCol,
    };
  });

  const extractedKeywordDisplay = hasKeyword
    ? rows.map((r) => r.displayLetters[r.keywordIndex] ?? '').join('')
    : '';
  const extractedKeywordBase = stripVietnameseAccents(extractedKeywordDisplay);

  return {
    rows,
    totalCols,
    keywordCol,
    extractedKeywordDisplay,
    extractedKeywordBase,
  };
}

/**
 * Automatically finds the best keywordIndex in each row to align with the desired vertical keyword.
 * Returns updated rows plus an array of row indices where the target keyword letter was not found.
 */
export function autoAlignCrosswordRows(
  verticalKeyword: string,
  rows: CrosswordRowItem[],
): { rows: CrosswordRowItem[]; unmatchedRowIndices: number[] } {
  const targetLetters = extractCrosswordLetters(verticalKeyword).map((c) =>
    stripVietnameseAccents(c),
  );
  const unmatchedRowIndices: number[] = [];

  const nextRows = rows.map((row, idx) => {
    const letters = extractCrosswordLetters(row.answer).map((c) => stripVietnameseAccents(c));
    const targetChar = targetLetters[idx];
    if (!targetChar || letters.length === 0) {
      return { ...row, keywordIndex: Math.min(row.keywordIndex || 0, Math.max(0, letters.length - 1)) };
    }
    const foundIdx = letters.indexOf(targetChar);
    if (foundIdx === -1) {
      unmatchedRowIndices.push(idx);
      return { ...row, keywordIndex: Math.min(row.keywordIndex || 0, Math.max(0, letters.length - 1)) };
    }
    return { ...row, keywordIndex: foundIdx };
  });

  return { rows: nextRows, unmatchedRowIndices };
}

/**
 * Quick bulk text parser for teachers converting static crossword sheets into interactive rows.
 * Accepts lines like:
 *   "Câu hỏi gợi ý | ĐÁP ÁN"
 * or numbered lines:
 *   "1. Câu hỏi gợi ý | ĐÁP ÁN"
 */
export function parseBulkCrosswordLines(rawText: string): CrosswordRowItem[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const items: CrosswordRowItem[] = [];
  for (let i = 0; i < lines.length && items.length < 15; i++) {
    const line = lines[i].replace(/^(?:câu\s*|hàng\s*)?\d+\s*[.):-]\s*/i, '');
    const sepIndex = line.indexOf('|') >= 0 ? line.indexOf('|') : line.lastIndexOf('=>');
    if (sepIndex <= 0) continue;
    const sepLen = line.indexOf('|') >= 0 ? 1 : 2;
    const clue = line.slice(0, sepIndex).trim().slice(0, 260);
    const answer = line.slice(sepIndex + sepLen).trim().toUpperCase().slice(0, 40);
    if (!clue || extractCrosswordLetters(answer).length < 2) continue;
    items.push({
      id: `row_${items.length + 1}`,
      clue,
      answer,
      keywordIndex: 0,
    });
  }
  return items;
}

/**
 * Validates a CrosswordPayload before saving to Cloud Firestore.
 */
export function validateCrosswordPayload(payload: CrosswordPayload): {
  ok: boolean;
  error?: string;
} {
  if (!Array.isArray(payload.rows) || payload.rows.length < 2) {
    return { ok: false, error: 'Game Ô chữ cần có ít nhất 2 hàng ngang.' };
  }
  if (payload.rows.length > 15) {
    return { ok: false, error: 'Mỗi bảng Ô chữ tối đa 15 hàng ngang để hiển thị đẹp trên mọi màn hình.' };
  }
  for (let i = 0; i < payload.rows.length; i++) {
    const row = payload.rows[i];
    if (!row.clue.trim()) {
      return { ok: false, error: `Hàng ${i + 1} chưa có câu hỏi gợi ý.` };
    }
    const letters = extractCrosswordLetters(row.answer);
    if (letters.length < 2 || letters.length > 22) {
      return {
        ok: false,
        error: `Đáp án hàng ${i + 1} phải có từ 2 đến 22 chữ cái (không tính khoảng trắng).`,
      };
    }
  }
  return { ok: true };
}
