import React from 'react';
import {
  buildVerticalMathLayout,
  formatViInt,
  parseViInt,
  VerticalOperator,
} from '../../utils/verticalMathFormat';

interface VerticalMathDisplayProps {
  operandA: string;
  operandB: string;
  operator: VerticalOperator;
  /**
   * "preview": shows the problem setup with live user answer (or "?") — used while answering
   * "solution": shows the complete verified vertical calculation steps — used after checking
   */
  mode: 'preview' | 'solution';
  /** Student's live input text when mode === "preview" */
  liveInput?: string;
  /** Dark theme for the "Bài đặt tính mẫu" card */
  theme?: 'light' | 'dark';
}

/**
 * Helper to render one right-aligned row of digits inside a fixed-column place-value grid.
 * Applies a consistent class-separator right margin after every 3rd digit from the right
 * (hàng nghìn / hàng triệu) across EVERY row so all digits align strictly column-for-column!
 */
function renderDigitCells(
  digits: string,
  totalCols: number,
  shiftLeft = 0,
  keyPrefix = 'r',
  colorClass = ''
) {
  const cells: (string | null)[] = Array(totalCols).fill(null);
  // Rightmost digit sits at column (totalCols - 1 - shiftLeft)
  for (let i = 0; i < digits.length; i++) {
    const col = totalCols - 1 - shiftLeft - (digits.length - 1 - i);
    if (col >= 0 && col < totalCols) {
      cells[col] = digits[i];
    }
  }

  return cells.map((ch, colIdx) => {
    const placeFromRight = totalCols - 1 - colIdx;
    const hasClassGap = placeFromRight > 0 && placeFromRight % 3 === 0;
    return (
      <span
        key={`${keyPrefix}_${colIdx}`}
        className={`inline-flex items-center justify-center w-[1.15ch] ${
          hasClassGap ? 'mr-[0.38ch]' : ''
        } ${colorClass}`}
      >
        {ch ?? '\u00A0'}
      </span>
    );
  });
}

/**
 * Helper for division left-side grid (0-indexed from left, column-locked to dividend digits).
 */
function renderDivisionLeftRow(
  digits: string,
  endCol: number,
  totalCols: number,
  keyPrefix: string,
  colorClass = ''
) {
  const cells: (string | null)[] = Array(totalCols).fill(null);
  const startCol = endCol - digits.length + 1;
  for (let i = 0; i < digits.length; i++) {
    const col = startCol + i;
    if (col >= 0 && col < totalCols) {
      cells[col] = digits[i];
    }
  }

  return cells.map((ch, colIdx) => {
    const placeFromRight = totalCols - 1 - colIdx;
    const hasClassGap = placeFromRight > 0 && placeFromRight % 3 === 0;
    return (
      <span
        key={`${keyPrefix}_${colIdx}`}
        className={`inline-flex items-center justify-center w-[1.15ch] ${
          hasClassGap ? 'mr-[0.32ch]' : ''
        } ${colorClass}`}
      >
        {ch ?? '\u00A0'}
      </span>
    );
  });
}

export const VerticalMathDisplay: React.FC<VerticalMathDisplayProps> = ({
  operandA,
  operandB,
  operator,
  mode,
  liveInput = '',
  theme = 'light',
}) => {
  const layout = buildVerticalMathLayout(operandA, operandB, operator);

  const isDark = theme === 'dark';
  const mainText = isDark ? 'text-slate-50' : 'text-slate-900';
  const opColor = isDark ? 'text-sky-300' : 'text-sky-700';
  const resultColor = isDark ? 'text-emerald-300' : 'text-sky-800';
  const mutedColor = isDark ? 'text-slate-300' : 'text-slate-600';
  const lineBorder = isDark ? 'border-slate-400' : 'border-slate-900';
  const divBorder = isDark ? 'border-slate-400' : 'border-slate-800';

  // Fallback if operands are non-integer strings
  if (!layout) {
    return (
      <div className={`font-mono font-bold tabular-nums ${mainText}`}>
        {operandA} {operator === '-' ? '−' : operator} {operandB}
      </div>
    );
  }

  // =========================================================================
  // 1. ADDITION, SUBTRACTION, MULTIPLICATION — Strict place-value digit columns
  // =========================================================================
  if (layout.kind === 'add_sub_mul') {
    const parsedLive = liveInput.trim() ? parseViInt(liveInput.trim()) : null;
    const liveDigits =
      parsedLive !== null ? String(parsedLive) : liveInput.replace(/\s+/g, '');

    const totalCols =
      mode === 'preview'
        ? Math.max(layout.digitsA.length, layout.digitsB.length, liveDigits.length || 1)
        : layout.totalCols;

    return (
      <div
        className={`inline-flex flex-col font-mono font-bold tabular-nums leading-snug select-none ${
          mode === 'preview' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
        } ${mainText}`}
      >
        {/* Row 1: operand A + operator positioned cleanly between Row 1 and Row 2 */}
        <div className="relative flex items-center">
          {/* Operator column */}
          <span
            className={`inline-flex items-center justify-center w-[1.8ch] pr-[0.4ch] font-extrabold ${opColor} translate-y-[0.55em]`}
          >
            {layout.operator === '-' ? '−' : layout.operator}
          </span>
          {/* Operand A digits */}
          <div className="inline-flex">
            {renderDigitCells(layout.digitsA, totalCols, 0, 'a')}
          </div>
        </div>

        {/* Row 2: operand B (strictly right-aligned by place value!) */}
        <div className="flex items-center">
          <span className="inline-flex w-[1.8ch] pr-[0.4ch]" aria-hidden="true">
            {'\u00A0'}
          </span>
          <div className={`inline-flex pb-1.5 border-b-2 ${lineBorder}`}>
            {renderDigitCells(layout.digitsB, totalCols, 0, 'b')}
          </div>
        </div>

        {/* Optional partial products for multi-digit multiplication (solution mode only) */}
        {mode === 'solution' && layout.partialProducts.length > 0 && (
          <div className="flex flex-col pt-1">
            {layout.partialProducts.map((p, idx) => (
              <div key={`pp_${idx}`} className="flex items-center">
                <span
                  className={`inline-flex items-center justify-center w-[1.8ch] pr-[0.4ch] text-base ${opColor}`}
                >
                  {idx === layout.partialProducts.length - 1 ? '+' : '\u00A0'}
                </span>
                <div
                  className={`inline-flex ${
                    idx === layout.partialProducts.length - 1
                      ? `pb-1.5 border-b-2 ${lineBorder}`
                      : ''
                  }`}
                >
                  {renderDigitCells(p.digits, totalCols, p.shift, `pp_${idx}`, mutedColor)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Result row */}
        <div className="flex items-center pt-1.5 min-h-[1.5em]">
          <span className="inline-flex w-[1.8ch] pr-[0.4ch]" aria-hidden="true">
            {'\u00A0'}
          </span>
          {mode === 'solution' ? (
            <div className="inline-flex">
              {renderDigitCells(layout.digitsResult, totalCols, 0, 'res', resultColor)}
            </div>
          ) : liveInput.trim().length === 0 ? (
            <div className="inline-flex">
              {renderDigitCells('?', totalCols, 0, 'qmark', resultColor)}
            </div>
          ) : parsedLive !== null ? (
            <div className="inline-flex">
              {renderDigitCells(liveDigits, totalCols, 0, 'live', resultColor)}
            </div>
          ) : (
            <div className={`inline-flex justify-end w-full ${resultColor}`}>
              {liveInput.trim()}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. DIVISION (:) — Authentic Vietnamese elementary T-frame (chia cột dọc)
  // =========================================================================
  const { dividendDigits, divisorDigits, quotientDigits, remainder, steps } = layout;
  const totalCols = dividendDigits.length;

  const formattedDivisor = formatViInt(Number(divisorDigits));
  const formattedQuotient = formatViInt(Number(quotientDigits));

  const parsedLive = liveInput.trim() ? parseViInt(liveInput.trim()) : null;
  const liveQuotientText =
    liveInput.trim().length === 0
      ? '?'
      : parsedLive !== null
      ? formatViInt(parsedLive)
      : liveInput.trim();

  return (
    <div
      className={`inline-flex items-stretch font-mono font-bold tabular-nums leading-snug select-none ${
        mode === 'preview' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
      } ${mainText}`}
    >
      {/* Left side: Dividend + exact column-aligned step remainders */}
      <div className="flex flex-col pr-3 sm:pr-4">
        <div className="inline-flex pb-1">
          {renderDivisionLeftRow(dividendDigits, totalCols - 1, totalCols, 'div_a')}
        </div>

        {mode === 'solution' &&
          steps.map((st, idx) => {
            const isFinal = idx === steps.length - 1;
            return (
              <div key={`div_step_${idx}`} className="inline-flex">
                {renderDivisionLeftRow(
                  st.digits,
                  st.endCol,
                  totalCols,
                  `step_${idx}`,
                  isFinal ? (remainder === 0 ? resultColor : opColor) : mutedColor
                )}
              </div>
            );
          })}
      </div>

      {/* Right side: Divisor on top of horizontal bar, Quotient directly underneath */}
      <div className={`flex flex-col border-l-2 ${divBorder} pl-3 sm:pl-4 min-w-[4.5ch]`}>
        <div className={`pb-1 border-b-2 ${divBorder} ${opColor}`}>
          {formattedDivisor}
        </div>
        <div className={`pt-1.5 ${resultColor}`}>
          {mode === 'solution' ? formattedQuotient : liveQuotientText}
        </div>
        {mode === 'solution' && remainder > 0 && (
          <div className="pt-1 text-xs sm:text-sm font-sans font-semibold text-amber-300">
            (dư {formatViInt(remainder)})
          </div>
        )}
      </div>
    </div>
  );
};
