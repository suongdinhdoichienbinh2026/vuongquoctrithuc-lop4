export type VerticalOperator = '+' | '-' | '×' | ':';

/**
 * Parse a formatted Vietnamese integer string (e.g. "246 135") into a non-negative integer.
 */
export function parseViInt(raw: string): number | null {
  const cleaned = raw.replace(/\s+/g, '').replace(/[.,]/g, '');
  if (!/^\d+$/.test(cleaned)) return null;
  const val = Number(cleaned);
  return Number.isSafeInteger(val) ? val : null;
}

/**
 * Format a non-negative integer using Vietnamese 3-digit space grouping (e.g. 246135 -> "246 135").
 */
export function formatViInt(n: number): string {
  const s = Math.trunc(Math.abs(n)).toString();
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export interface AddSubMulLayout {
  kind: 'add_sub_mul';
  operator: '+' | '-' | '×';
  /** Raw unspaced digit strings (e.g. "246135") */
  digitsA: string;
  digitsB: string;
  digitsResult: string;
  /** Optional partial products for multi-digit multiplication, each shifted left by `shift` digit columns */
  partialProducts: { digits: string; shift: number }[];
  /** Total number of digit columns (right-aligned) */
  totalCols: number;
}

export interface DivisionStepRow {
  /** Digit string to display on this working row (remainder + brought-down digit, or final remainder) */
  digits: string;
  /** 0-indexed column in the dividend where the LAST digit of `digits` aligns */
  endCol: number;
}

export interface DivisionLayout {
  kind: 'division';
  dividendDigits: string;
  divisorDigits: string;
  quotientDigits: string;
  remainder: number;
  steps: DivisionStepRow[];
}

export type VerticalMathLayout = AddSubMulLayout | DivisionLayout;

/**
 * Compute exact column-aligned vertical math structure matching Vietnamese elementary math (SGK Toán 4).
 */
export function buildVerticalMathLayout(
  operandA: string,
  operandB: string,
  operator: VerticalOperator
): VerticalMathLayout | null {
  const a = parseViInt(operandA);
  const b = parseViInt(operandB);
  if (a === null || b === null) return null;

  if (operator === '+' || operator === '-' || operator === '×') {
    let result = 0;
    const partialProducts: { digits: string; shift: number }[] = [];

    if (operator === '+') {
      result = a + b;
    } else if (operator === '-') {
      result = a - b;
      if (result < 0) return null;
    } else {
      result = a * b;
      const bStr = String(b);
      if (bStr.length > 1) {
        for (let i = 0; i < bStr.length; i++) {
          const digit = Number(bStr[bStr.length - 1 - i]);
          partialProducts.push({
            digits: String(a * digit),
            shift: i,
          });
        }
      }
    }

    const digitsA = String(a);
    const digitsB = String(b);
    const digitsResult = String(result);
    const maxPartialWidth = partialProducts.reduce(
      (max, p) => Math.max(max, p.digits.length + p.shift),
      0
    );
    const totalCols = Math.max(
      digitsA.length,
      digitsB.length,
      digitsResult.length,
      maxPartialWidth
    );

    return {
      kind: 'add_sub_mul',
      operator,
      digitsA,
      digitsB,
      digitsResult,
      partialProducts,
      totalCols,
    };
  }

  // Division (:) — Authentic Vietnamese elementary T-frame long division
  if (b === 0) return null;
  const dividendDigits = String(a);
  const divisorDigits = String(b);
  const quotient = Math.floor(a / b);
  const remainder = a % b;
  const quotientDigits = String(quotient);

  const steps: DivisionStepRow[] = [];

  if (a < b) {
    steps.push({
      digits: String(a),
      endCol: dividendDigits.length - 1,
    });
  } else {
    // Take initial leading prefix >= b
    let idx = 0;
    let current = 0;
    while (idx < dividendDigits.length) {
      current = current * 10 + Number(dividendDigits[idx]);
      if (current >= b) break;
      idx++;
    }

    // Perform each division step left-to-right
    while (idx < dividendDigits.length) {
      const rem = current % b;
      if (idx + 1 < dividendDigits.length) {
        const nextDigit = dividendDigits[idx + 1];
        steps.push({
          digits: `${rem}${nextDigit}`,
          endCol: idx + 1,
        });
        current = rem * 10 + Number(nextDigit);
      } else {
        steps.push({
          digits: String(rem),
          endCol: idx,
        });
      }
      idx++;
    }
  }

  return {
    kind: 'division',
    dividendDigits,
    divisorDigits,
    quotientDigits,
    remainder,
    steps,
  };
}

/**
 * Format a plain-text, strictly column-aligned monospace string array for `verticalStepsDisplay`
 * (used in plain-text exports, admin views, and fallback display).
 */
export function buildVerticalStepsText(
  operandA: string,
  operandB: string,
  operator: VerticalOperator
): string[] {
  const layout = buildVerticalMathLayout(operandA, operandB, operator);
  if (!layout) {
    return [`${operandA} ${operator} ${operandB}`];
  }

  if (layout.kind === 'add_sub_mul') {
    const fmtA = formatViInt(Number(layout.digitsA));
    const fmtB = formatViInt(Number(layout.digitsB));
    const fmtRes = formatViInt(Number(layout.digitsResult));
    const numWidth = Math.max(fmtA.length, fmtB.length, fmtRes.length);

    if (layout.partialProducts.length === 0) {
      return [
        `  ${fmtA.padStart(numWidth, ' ')}`,
        `${layout.operator} ${fmtB.padStart(numWidth, ' ')}`,
        '─'.repeat(numWidth + 2),
        `  ${fmtRes.padStart(numWidth, ' ')}`,
      ];
    }

    // Multi-digit multiplication: use unspaced exact columns so shifted partial products align cleanly
    const w = layout.totalCols;
    const lines = [
      `  ${layout.digitsA.padStart(w, ' ')}`,
      `× ${layout.digitsB.padStart(w, ' ')}`,
      '─'.repeat(w + 2),
    ];
    for (const p of layout.partialProducts) {
      const leftPad = w - p.digits.length - p.shift;
      lines.push(`  ${' '.repeat(Math.max(0, leftPad))}${p.digits}`);
    }
    lines.push('─'.repeat(w + 2));
    lines.push(`  ${layout.digitsResult.padStart(w, ' ')}`);
    return lines;
  }

  // Division T-frame plain-text lines (strict 1-char-per-digit columns on the left)
  const { dividendDigits, divisorDigits, quotientDigits, steps } = layout;
  const leftWidth = dividendDigits.length;
  const rightWidth = Math.max(divisorDigits.length, quotientDigits.length) + 1;
  const lines: string[] = [];

  lines.push(`${dividendDigits} │ ${divisorDigits}`);

  const totalWorkingRows = Math.max(steps.length, 1);
  for (let i = 0; i < totalWorkingRows; i++) {
    const step = steps[i];
    let leftPart = ' '.repeat(leftWidth);
    if (step) {
      const startCol = Math.max(0, step.endCol - step.digits.length + 1);
      leftPart =
        ' '.repeat(startCol) +
        step.digits +
        ' '.repeat(Math.max(0, leftWidth - startCol - step.digits.length));
    }

    if (i === 0) {
      lines.push(`${leftPart} ├${'─'.repeat(rightWidth)}`);
    } else if (i === 1) {
      lines.push(`${leftPart} │ ${quotientDigits}`);
    } else {
      lines.push(`${leftPart} │`);
    }
  }

  // Ensure quotient line always appears even for 1-step divisions
  if (totalWorkingRows === 1) {
    lines.push(`${' '.repeat(leftWidth)} │ ${quotientDigits}`);
  }

  return lines;
}
