/**
 * Pure tokenizer & formatter for Grade 4 Math formulas and fractions.
 *
 * Converts textbook ASCII math strings (e.g. "18/24", "(3 × 8)/(4 × 9)",
 * "? / 9", "8 / [ ? ]", ".../28", "a/b", "n/1", "857 642 - 324 315")
 * into structured tokens so <MathText /> can render true stacked fractions
 * and crisp mathematical operators without breaking dates, unit rates,
 * parallel line notation ("AB // DC"), or keyboard-input typing hints
 * like "(viết dạng a/b, ví dụ: 1/2)".
 */

export type MathToken =
  | { type: 'text'; value: string }
  | {
      type: 'fraction';
      numerator: string;
      denominator: string;
      numBlank?: boolean;
      denBlank?: boolean;
    };

/** Returns true if a subjectId belongs to Math. */
export function isMathSubject(subjectId?: string | null): boolean {
  return subjectId === 'toan' || subjectId === 'toan_violympic';
}

/** Quick check for whether a text string will produce at least one stacked fraction. */
export function hasMathFraction(text?: string | null): boolean {
  if (!text || !text.includes('/')) return false;
  return tokenizeMathText(text).some((t) => t.type === 'fraction');
}

const BLANK_PATTERN = '(?:\\[\\s*\\?\\s*\\]|\\(\\s*(?:\\.{2,3}|…)\\s*\\)|\\.{3}|…|\\?|□)';
const BLANK_EXACT_RE = new RegExp(`^${BLANK_PATTERN}$`);

function isBlankAtom(s: string): boolean {
  return BLANK_EXACT_RE.test(s.trim());
}

function normalizeBlankSymbol(s: string): string {
  const trimmed = s.trim();
  if (/^\[\s*\?\s*\]$/.test(trimmed) || trimmed === '?') return '?';
  if (trimmed === '□') return '□';
  return '…';
}

/**
 * Normalize binary math minus (" - " between numbers/fractions/brackets/unknowns)
 * to proper Unicode minus U+2212 (" − "), and normalize accidental "m^2"/"cm^2"
 * exponents if ever present, without altering text outside math contexts.
 */
export function normalizeMathOperators(input: string): string {
  if (!input) return input;
  let out = input;

  // Normalize superscripts m^2, cm^2, dm^2, mm^2, km^2 -> m², cm², ...
  out = out.replace(/\b(k?m|cm|dm|mm)\^2\b/g, '$1²');
  out = out.replace(/\b(k?m|cm|dm|mm)\^3\b/g, '$1³');

  // Normalize binary ASCII hyphen between math operands to true minus "−" (U+2212)
  // Avoids touching title separators like "Bài 2 - Tiết 3" because right side must start
  // with a math operand (digit, '(', '[', '?', '…', '□') AND left side must not be a
  // structural label like "Bài 2", "Câu 2", "Tuần 2", "Đề 2", "Tiết 2", "Phiếu 2", "Trang 2", "Hình 2".
  out = out.replace(
    /([\d\)\]\?…□])(\s+)-(\s+)(?=[\d\(\[\?…□])/g,
    (match, leftChar, sp1, sp2, offset: number, full: string) => {
      const prefix = full.slice(Math.max(0, offset - 14), offset + 1);
      if (/(?:bài|câu|tuần|tiết|đề|phiếu|phần|mục|hình|trang|bước|cách|lớp|tập|ý)\s+\d+$/i.test(prefix)) {
        return match;
      }
      return `${leftChar}${sp1}−${sp2}`;
    }
  );

  // Also handle tight minus inside parenthesized math expressions like (15-5)
  out = out.replace(/(\d)-(\d)/g, (match, d1, d2, offset: number, full: string) => {
    // Only convert when inside parentheses with math context, not in ranges like "1-2 câu" or "2024-2025"
    const before = full.slice(Math.max(0, offset - 12), offset);
    const after = full.slice(offset + match.length, offset + match.length + 12);
    if (/[(=×:+−]\s*$/.test(before) || /^\s*[)=×:+−/]/.test(after)) {
      return `${d1} − ${d2}`;
    }
    return match;
  });

  return out;
}

/** Check whether a numeric d/m match sits in a calendar date context. */
function isDateContext(fullText: string, start: number, end: number): boolean {
  const before = fullText.slice(Math.max(0, start - 36), start);
  const after = fullText.slice(end, Math.min(fullText.length, end + 28));

  // Part of a 3-part date like 31/12/2000, 1/4/2024, or 31/12/...
  if (after.startsWith('/') || before.endsWith('/')) {
    return true;
  }

  // Preceded directly by Vietnamese date keywords (e.g., "ngày 20/10", "Ngày Phụ nữ Việt Nam 20/10", "ngày 15/5")
  if (
    /(?:ngày(?:\s+(?:nhà giáo|phụ nữ|quốc tế|quốc khánh|giải phóng|lễ|tết|sinh|kỉ niệm|kỷ niệm|việt nam))*\s*(?:việt nam\s*)?|tháng\s+|mùng\s+|lễ\s+)$/i.test(
      before
    )
  ) {
    return true;
  }

  // Date range start: "từ 2/5 đến 14/5" or "từ 20/10 đến 20/11"
  // Note: does NOT block "Muốn lấy 3/6 m từ 4/6 m" because "m" is not "đến d/m"!
  if (/\btừ\s+$/i.test(before) && /^\s*(?:đến|tới|–|-)\s*\d{1,2}\/\d{1,2}\b/i.test(after)) {
    return true;
  }

  // Date range end: "từ 2/5 đến 14/5" or "từ 20/10 đến 20/11" or "ngày 2/5 – 14/5"
  // Does NOT block fraction matching pairs like "1/2 – 4/8; 2/3 – 6/9".
  if (
    /(?:từ|ngày)\s+\d{1,2}\/\d{1,2}\s+(?:đến|tới|–|-)\s+$/i.test(before) ||
    /\d{1,2}\/\d{1,2}\s+(?:đến|tới)\s+$/i.test(before)
  ) {
    return true;
  }

  return false;
}

/** Check whether a fraction match is inside a keyboard typing-format instruction like "(viết dạng a/b, ví dụ: 1/2)". */
function isKeyboardHintContext(fullText: string, start: number, tokenStr: string): boolean {
  const before = fullText.slice(Math.max(0, start - 36), start);

  // Explicit format hint directly before a/b or 1/2: "dạng a/b", "viết dạng a/b", "dạng phân số tối giản a/b", "nhập a/b"
  if (/(?:dạng|kiểu|nhập|gõ)(?:\s+phân số(?:\s+tối giản)?)?\s+$/i.test(before)) {
    return true;
  }

  // Inside "(viết dạng a/b, ví dụ: 1/2)" — keep the example "1/2" as keyboard syntax so students know to type "/"
  if (/dạng\s+a\/b\s*,\s*ví dụ\s*:\s*$/i.test(before) && /^\d+\/\d+$/.test(tokenStr)) {
    return true;
  }

  // Quoted slash or input instruction
  if (before.endsWith('"') || before.endsWith('“') || before.endsWith("'")) {
    const afterChar = fullText[start + tokenStr.length];
    if (afterChar === '"' || afterChar === '”' || afterChar === "'") {
      // Only treat single-char/var hints like "a/b" inside quotes if preceded by "dạng" or "nhập"
      if (/(?:nhập|gõ|viết|dạng)\s*["“']$/i.test(before)) {
        return true;
      }
    }
  }

  return false;
}

/** Clean spacing around operators inside a compound numerator/denominator. */
function cleanSubExpr(expr: string): string {
  return normalizeMathOperators(expr.trim())
    .replace(/\s*×\s*/g, ' × ')
    .replace(/\s*:\s*/g, ' : ')
    .replace(/\s*\+\s*/g, ' + ')
    .replace(/\s*−\s*/g, ' − ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Regex matching all supported mathematical fraction candidates in priority order:
 * 1. Parenthesized expr / Parenthesized expr:  (3 × 8)/(4 × 9), (2 × 3 × 5) / (3 × 5 × 7)
 * 2. Parenthesized expr / number-or-blank:     (3 × 4)/8, (15 − 5 + 4) / 6
 * 3. number-or-blank / Parenthesized expr:     6 / (2 × 3)
 * 4. Blank / number  OR  number / Blank:       ? / 9, [ ? ] / 90, 8 / [ ? ], .../28, (...)/28, 35/..., 3/(...), □/5
 * 5. Labeled word / number in equation:        = Xoài/20, = Cam/50
 * 6. Numeric fraction (tight or spaced):       18/24, 3/4, 8 / 18
 * 7. Variable fraction in math formulas:       a/b, b/a, n/1
 */
const PAREN_EXPR = '\\(([0-9a-zA-Z\\s+−\\-×:.,?…□]+)\\)';
const NUM_ATOM = '(\\d+)';
const BLANK_ATOM = `(${BLANK_PATTERN})`;
const LABEL_WORD = '([A-ZÀ-Ỹ][a-zà-ỹ]{1,10})';

const MASTER_FRAC_RE = new RegExp(
  [
    // 1. (expr) / (expr)
    `(?<p1>${PAREN_EXPR})\\s*\\/\\s*(?<p2>${PAREN_EXPR})`,
    // 2. (expr) / num
    `(?<p3>${PAREN_EXPR})\\s*\\/\\s*(?<n3>${NUM_ATOM})(?![\\d/])`,
    // 3. num / (expr)
    `(?<![\\d/])(?<n4>${NUM_ATOM})\\s*\\/\\s*(?<p4>${PAREN_EXPR})`,
    // 4a. blank / num
    `(?<!\\/)(?<b5>${BLANK_ATOM})\\s*\\/\\s*(?<n5>${NUM_ATOM})(?![\\d/])`,
    // 4b. num / blank
    `(?<![\\d/])(?<n6>${NUM_ATOM})\\s*\\/\\s*(?<b6>${BLANK_ATOM})(?!\\/)`,
    // 5. WordLabel/num in equation (e.g., "= Xoài/20 = Cam/50")
    `(?<w7>${LABEL_WORD})\\/(?<n7>${NUM_ATOM})(?![\\d/])`,
    // 6a. Tight numeric fraction: 18/24
    `(?<![\\d/\\p{L}])(?<n8>${NUM_ATOM})\\/(?<d8>${NUM_ATOM})(?![\\d/\\p{L}])`,
    // 6b. Spaced numeric fraction: 8 / 18 (only when digits on both sides, checked against dates/prose)
    `(?<![\\d/\\p{L}])(?<n9>${NUM_ATOM})\\s+\\/\\s+(?<d9>${NUM_ATOM})(?![\\d/\\p{L}])`,
    // 7. Variable fraction: a/b, b/a, n/1, X/4, y/20 (single Latin letters — skips Đ/S, T/F!)
    `(?<![\\p{L}\\d/])(?<v1>[a-zXY])\\/(?<v2>[a-zXY]|\\d+)(?![\\p{L}\\d/])`,
    // 8. Number over single variable: 1/n, 3/x, 5/X, 2/y
    `(?<![\\p{L}\\d/])(?<v3>\\d+)\\/(?<v4>[a-zXY])(?![\\p{L}\\d/])`,
  ].join('|'),
  'gu'
);

function hasMathOpOrDigit(s: string): boolean {
  return /[0-9+−\-×:]/.test(s);
}

/**
 * Checks whether the inside of parentheses is a valid arithmetic or algebraic
 * expression (e.g., "3 × 4", "15 − 5 + 4", "m × n", "a + b", "a × h")
 * rather than Vietnamese prose.
 */
function isParenthesizedMathExpr(inner: string): boolean {
  if (!/[+−\-×:]/.test(inner)) return false;
  // Every word-like sequence inside must be a single Latin variable letter or digits
  return /^(?:(?:\d+(?:[.,]\d+)?|[a-zA-Z]|[?…□])(?:\s*[+−\-×:]\s*(?:\d+(?:[.,]\d+)?|[a-zA-Z]|[?…□]))+)$/.test(
    inner.trim()
  );
}

/**
 * Tokenizes a math text string into plain text and stacked fraction tokens.
 */
export function tokenizeMathText(rawText: string): MathToken[] {
  if (!rawText) return [];
  const text = normalizeMathOperators(rawText);

  // Fast path: no slash at all
  if (!text.includes('/')) {
    return [{ type: 'text', value: text }];
  }

  const tokens: MathToken[] = [];
  let cursor = 0;

  MASTER_FRAC_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = MASTER_FRAC_RE.exec(text)) !== null) {
    const start = match.index;
    const end = start + match[0].length;
    const g = match.groups ?? {};

    // Skip parallel-line notation ("//") or double slashes
    if (text[start] === '/' || text[end] === '/' || match[0].includes('//')) {
      continue;
    }

    let fracToken: MathToken | null = null;

    if (g.p1 && g.p2) {
      const inner1 = g.p1.slice(1, -1).trim();
      const inner2 = g.p2.slice(1, -1).trim();
      if (hasMathOpOrDigit(inner1) && hasMathOpOrDigit(inner2)) {
        const b1 = isBlankAtom(inner1);
        const b2 = isBlankAtom(inner2);
        fracToken = {
          type: 'fraction',
          numerator: b1 ? normalizeBlankSymbol(inner1) : cleanSubExpr(inner1),
          denominator: b2 ? normalizeBlankSymbol(inner2) : cleanSubExpr(inner2),
          ...(b1 ? { numBlank: true } : {}),
          ...(b2 ? { denBlank: true } : {}),
        };
      }
    } else if (g.p3 && g.n3) {
      const inner = g.p3.slice(1, -1).trim();
      // Distinguish "(...)/28" (blank) vs "(3 × 4)/8" or "(m × n)/2" (compound math expr)
      if (isBlankAtom(g.p3) || isBlankAtom(inner)) {
        fracToken = {
          type: 'fraction',
          numerator: normalizeBlankSymbol(inner),
          denominator: g.n3,
          numBlank: true,
        };
      } else if (isParenthesizedMathExpr(inner)) {
        fracToken = {
          type: 'fraction',
          numerator: cleanSubExpr(inner),
          denominator: g.n3,
        };
      }
    } else if (g.n4 && g.p4) {
      const inner = g.p4.slice(1, -1).trim();
      if (isBlankAtom(g.p4) || isBlankAtom(inner)) {
        fracToken = {
          type: 'fraction',
          numerator: g.n4,
          denominator: normalizeBlankSymbol(inner),
          denBlank: true,
        };
      } else if (isParenthesizedMathExpr(inner)) {
        fracToken = {
          type: 'fraction',
          numerator: g.n4,
          denominator: cleanSubExpr(inner),
        };
      }
    } else if (g.b5 && g.n5) {
      // Ensure "..." isn't trailing sentence ellipsis before a date like ".../2024"
      if (g.n5.length <= 4 && !text.slice(end).startsWith('/')) {
        fracToken = {
          type: 'fraction',
          numerator: normalizeBlankSymbol(g.b5),
          denominator: g.n5,
          numBlank: true,
        };
      }
    } else if (g.n6 && g.b6) {
      // Skip date prompt blanks like "ngày 31/12/ ..." (already handled because trailing '/' is after 12,
      // and left of 12 has '/'), double-check before doesn't end with '/'
      if (!text.slice(0, start).endsWith('/')) {
        fracToken = {
          type: 'fraction',
          numerator: g.n6,
          denominator: normalizeBlankSymbol(g.b6),
          denBlank: true,
        };
      }
    } else if (g.w7 && g.n7) {
      // Only treat WordLabel/number (e.g. Xoài/20, Cam/50) as fraction when adjacent to "="
      const before = text.slice(Math.max(0, start - 6), start);
      const after = text.slice(end, Math.min(text.length, end + 6));
      if (/=\s*$/.test(before) || /^\s*=/.test(after)) {
        fracToken = {
          type: 'fraction',
          numerator: g.w7,
          denominator: g.n7,
        };
      }
    } else if (g.n8 && g.d8) {
      if (!isDateContext(text, start, end) && !isKeyboardHintContext(text, start, match[0])) {
        fracToken = {
          type: 'fraction',
          numerator: g.n8,
          denominator: g.d8,
        };
      }
    } else if (g.n9 && g.d9) {
      if (!isDateContext(text, start, end) && !isKeyboardHintContext(text, start, match[0])) {
        fracToken = {
          type: 'fraction',
          numerator: g.n9,
          denominator: g.d9,
        };
      }
    } else if (g.v1 && g.v2) {
      if (!isKeyboardHintContext(text, start, match[0])) {
        fracToken = {
          type: 'fraction',
          numerator: g.v1,
          denominator: g.v2,
        };
      }
    } else if (g.v3 && g.v4) {
      if (!isKeyboardHintContext(text, start, match[0])) {
        fracToken = {
          type: 'fraction',
          numerator: g.v3,
          denominator: g.v4,
        };
      }
    }

    if (!fracToken) {
      continue;
    }

    if (start > cursor) {
      tokens.push({ type: 'text', value: text.slice(cursor, start) });
    }
    tokens.push(fracToken);
    cursor = end;
  }

  if (cursor < text.length) {
    tokens.push({ type: 'text', value: text.slice(cursor) });
  }

  return tokens;
}
