import React from 'react';
import { tokenizeMathText } from '../../utils/mathFormat';

interface MathTextProps {
  text: string;
  className?: string;
  /** Render slightly larger fractions for centerpiece expression boxes */
  displaySize?: 'inline' | 'display';
  /** Also parse lightweight inline HTML emphasis tags (<u>, <b>, <strong>) if present */
  allowInlineHtml?: boolean;
}

function renderFormattedMathChunk(
  chunk: string,
  keyPrefix: string,
  displaySize: 'inline' | 'display'
): React.ReactNode {
  const tokens = tokenizeMathText(chunk);
  if (tokens.length === 1 && tokens[0].type === 'text') {
    return tokens[0].value;
  }

  const isDisplay = displaySize === 'display';

  return tokens.map((tok, idx) => {
    if (tok.type === 'text') {
      return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{tok.value}</React.Fragment>;
    }

    const numClass = tok.numBlank
      ? 'inline-flex items-center justify-center min-w-[1.25em] px-[0.22em] py-[0.04em] rounded-[4px] border border-dashed border-sky-500/80 dark:border-sky-400/80 bg-sky-50/90 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 font-bold leading-none'
      : 'block leading-[1.12] px-[0.22em] tabular-nums whitespace-nowrap';

    const denClass = tok.denBlank
      ? 'inline-flex items-center justify-center min-w-[1.25em] px-[0.22em] py-[0.04em] rounded-[4px] border border-dashed border-sky-500/80 dark:border-sky-400/80 bg-sky-50/90 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 font-bold leading-none'
      : 'block leading-[1.12] px-[0.22em] tabular-nums whitespace-nowrap';

    return (
      <span
        key={`${keyPrefix}-f-${idx}`}
        className={`inline-flex flex-col items-center justify-center align-middle text-center select-text ${
          isDisplay
            ? 'mx-[0.18em] my-[0.08em] text-[0.9em] leading-none'
            : 'mx-[0.14em] my-[0.06em] text-[0.84em] leading-none'
        }`}
        aria-label={`${tok.numerator} phần ${tok.denominator}`}
      >
        <span className={numClass}>{tok.numerator}</span>
        <span
          aria-hidden="true"
          className={`block w-full bg-current rounded-full ${
            isDisplay ? 'h-[2px] my-[2.5px]' : 'h-[1.5px] my-[1.5px]'
          }`}
        />
        <span className={denClass}>{tok.denominator}</span>
      </span>
    );
  });
}

/**
 * Renders Vietnamese Math text with crisp textbook stacked fractions,
 * clean placeholder boxes for missing numerators/denominators, and
 * proper mathematical minus signs.
 */
export const MathText: React.FC<MathTextProps> = ({
  text,
  className,
  displaySize = 'inline',
  allowInlineHtml = true,
}) => {
  if (!text) return null;

  let content: React.ReactNode;

  if (allowInlineHtml && /<(?:u|b|strong)>|\*\*[^*\n]+\*\*/i.test(text)) {
    const parts = text.split(/(<u>.*?<\/u>|<b>.*?<\/b>|<strong>.*?<\/strong>|\*\*[^*\n]+\*\*)/gi);
    content = parts.map((part, idx) => {
      const uMatch = part.match(/^<u>(.*?)<\/u>$/i);
      if (uMatch) {
        return (
          <span
            key={`u-${idx}`}
            className="underline decoration-2 underline-offset-[3px] font-bold"
          >
            {renderFormattedMathChunk(uMatch[1], `u-${idx}`, displaySize)}
          </span>
        );
      }
      const bMatch = part.match(/^<(?:b|strong)>(.*?)<\/(?:b|strong)>$/i);
      if (bMatch) {
        return (
          <strong key={`b-${idx}`} className="font-extrabold">
            {renderFormattedMathChunk(bMatch[1], `b-${idx}`, displaySize)}
          </strong>
        );
      }
      const mdBoldMatch = part.match(/^\*\*([^*\n]+)\*\*$/);
      if (mdBoldMatch) {
        return (
          <strong key={`md-${idx}`} className="font-extrabold">
            {renderFormattedMathChunk(mdBoldMatch[1], `md-${idx}`, displaySize)}
          </strong>
        );
      }
      return (
        <React.Fragment key={`p-${idx}`}>
          {renderFormattedMathChunk(part, `p-${idx}`, displaySize)}
        </React.Fragment>
      );
    });
  } else {
    content = renderFormattedMathChunk(text, 'm', displaySize);
  }

  if (className) {
    return <span className={className}>{content}</span>;
  }

  return <>{content}</>;
};
