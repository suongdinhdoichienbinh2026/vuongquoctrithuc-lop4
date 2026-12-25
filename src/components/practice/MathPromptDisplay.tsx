import React from 'react';
import { MathText } from './MathText';
import { hasMathFraction, isMathSubject } from '../../utils/mathFormat';

interface MathPromptDisplayProps {
  prompt: string;
  subjectId: string;
  dark?: boolean;
  hideSubparts?: boolean;
}

type PromptBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'subparts'; items: { label: string; body: string }[] }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'table'; headers: string[]; rows: string[][] };

function parsePipeRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((cell) => cell.trim());
}

function isSeparatorRow(line: string): boolean {
  const cells = parsePipeRow(line);
  return cells.length >= 2 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function isPipeTableLine(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.includes('|') && parsePipeRow(trimmed).length >= 2;
}

function parseMathPromptBlocks(prompt: string): PromptBlock[] {
  const rawLines = prompt.split('\n');
  const blocks: PromptBlock[] = [];
  let i = 0;
  let headingEmitted = false;

  while (i < rawLines.length) {
    const line = rawLines[i].trim();
    if (!line) {
      i += 1;
      continue;
    }

    // 1. Markdown-style data table (| col1 | col2 | ...)
    if (isPipeTableLine(line)) {
      const tableLines: string[] = [];
      while (i < rawLines.length && isPipeTableLine(rawLines[i])) {
        tableLines.push(rawLines[i].trim());
        i += 1;
      }
      if (tableLines.length >= 2) {
        const headers = parsePipeRow(tableLines[0]);
        const dataLines = tableLines.slice(1).filter((l) => !isSeparatorRow(l));
        const rows = dataLines.map((l) => parsePipeRow(l));
        if (rows.length > 0) {
          blocks.push({ kind: 'table', headers, rows });
          continue;
        }
      }
      // Fallback if single pipe line
      for (const tl of tableLines) {
        blocks.push({ kind: headingEmitted ? 'paragraph' : 'heading', text: tl });
        headingEmitted = true;
      }
      continue;
    }

    // 2. Sub-parts block: a) ..., b) ..., c) ..., d) ...
    const subMatch = line.match(/^([a-zđ]\))\s+(.+)$/i);
    if (subMatch && headingEmitted) {
      const items: { label: string; body: string }[] = [];
      while (i < rawLines.length) {
        const cur = rawLines[i].trim();
        const m = cur.match(/^([a-zđ]\))\s+(.+)$/i);
        if (!m) break;
        items.push({ label: m[1], body: m[2] });
        i += 1;
      }
      blocks.push({ kind: 'subparts', items });
      continue;
    }

    // 3. Bullet lines: • ... or - ...
    const bulletMatch = line.match(/^(?:•|-|–)\s+(.+)$/);
    if (bulletMatch && headingEmitted) {
      const items: string[] = [];
      while (i < rawLines.length) {
        const cur = rawLines[i].trim();
        const m = cur.match(/^(?:•|-|–)\s+(.+)$/);
        if (!m) break;
        items.push(m[1]);
        i += 1;
      }
      blocks.push({ kind: 'bullets', items });
      continue;
    }

    // 4. First line = main heading; subsequent lines = clean paragraphs
    if (!headingEmitted) {
      blocks.push({ kind: 'heading', text: line });
      headingEmitted = true;
    } else {
      blocks.push({ kind: 'paragraph', text: line });
    }
    i += 1;
  }

  return blocks;
}

/**
 * Renders Math question prompts with textbook-grade visual hierarchy:
 * - Main instruction heading in crisp display font with stacked fractions
 * - Sub-parts (a, b, c, d) in neat 1- or 2-column cards with tabular numerals
 * - Structured pipe tables as clean bordered HTML data tables
 * - Supporting context lines in comfortable body typography (never a wall of huge bold H2 text)
 */
export const MathPromptDisplay: React.FC<MathPromptDisplayProps> = ({
  prompt,
  subjectId,
  dark = false,
  hideSubparts = false,
}) => {
  const isMath = isMathSubject(subjectId);
  const isVietnamese = subjectId === 'tieng_viet';
  const hasRichStructure =
    prompt.includes('\n') && (isMath || prompt.includes('|') || hideSubparts);
  const headingSizeClass = isVietnamese
    ? 'text-lg sm:text-[21px]'
    : 'text-xl sm:text-2xl';
  const renderText = (value: string) =>
    isMath ? <MathText text={value} /> : value;

  if (!hasRichStructure) {
    const hasFrac = isMath && hasMathFraction(prompt);
    return (
      <h2
        className={`w-full font-display ${headingSizeClass} font-extrabold ${
          hasFrac ? 'leading-[1.7]' : 'leading-snug'
        } text-wrap whitespace-pre-line ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {renderText(prompt)}
      </h2>
    );
  }

  const blocks = parseMathPromptBlocks(prompt);

  return (
    <div className="space-y-3">
      {blocks.map((block, idx) => {
        if (block.kind === 'heading') {
          const hasFrac = isMath && hasMathFraction(block.text);
          return (
            <h2
              key={idx}
              className={`w-full font-display text-lg sm:text-[21px] font-extrabold ${
                hasFrac ? 'leading-[1.7]' : 'leading-snug'
              } text-wrap ${
                dark ? 'text-white' : 'text-slate-900'
              }`}
            >
              {renderText(block.text)}
            </h2>
          );
        }

        if (block.kind === 'paragraph') {
          const hasFrac = isMath && hasMathFraction(block.text);
          return (
            <p
              key={idx}
              className={`text-base sm:text-[17px] font-medium ${
                hasFrac ? 'leading-[2]' : 'leading-relaxed'
              } tabular-nums ${
                dark ? 'text-slate-100' : 'text-slate-800'
              }`}
            >
              {renderText(block.text)}
            </p>
          );
        }

        if (block.kind === 'subparts') {
          if (hideSubparts) {
            return null;
          }
          const allShort =
            block.items.length >= 2 &&
            block.items.every((it) => it.body.length <= 36);
          return (
            <div
              key={idx}
              className={
                allShort
                  ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5'
                  : 'space-y-2 pt-0.5'
              }
            >
              {block.items.map((item, sIdx) => {
                const hasFrac = isMath && hasMathFraction(item.body);
                return (
                  <div
                    key={sIdx}
                    className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 border ${
                      dark
                        ? 'bg-slate-800/80 border-slate-700 text-slate-100'
                        : 'bg-slate-50/90 border-slate-200/90 text-slate-900'
                    }`}
                  >
                    <span
                      className={`font-display font-extrabold text-sm sm:text-base shrink-0 ${
                        dark ? 'text-sky-300' : 'text-sky-700'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`text-base sm:text-[17px] font-semibold ${
                        hasFrac ? 'leading-[1.95]' : 'leading-snug'
                      } tabular-nums`}
                    >
                      {renderText(item.body)}
                    </span>
                  </div>
                );
              })}
            </div>
          );
        }

        if (block.kind === 'bullets') {
          return (
            <ul
              key={idx}
              className={`space-y-1.5 pl-1 text-base sm:text-[17px] font-medium leading-relaxed tabular-nums ${
                dark ? 'text-slate-100' : 'text-slate-800'
              }`}
            >
              {block.items.map((text, bIdx) => {
                const hasFrac = isMath && hasMathFraction(text);
                return (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                        dark ? 'bg-sky-400' : 'bg-sky-600'
                      }`}
                    />
                    <span className={hasFrac ? 'leading-[2]' : undefined}>
                      {renderText(text)}
                    </span>
                  </li>
                );
              })}
            </ul>
          );
        }

        // Data table block
        return (
          <div
            key={idx}
            className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs"
          >
            <table className="w-full text-sm sm:text-base border-collapse tabular-nums">
              <thead>
                <tr className="bg-sky-50/90 border-b border-slate-200">
                  {block.headers.map((h, hIdx) => (
                    <th
                      key={hIdx}
                      className={`px-3.5 py-2.5 font-extrabold text-slate-900 border-r last:border-r-0 border-slate-200 ${
                        hIdx === 0 ? 'text-left' : 'text-center'
                      }`}
                    >
                      {renderText(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b last:border-b-0 border-slate-200/80 odd:bg-white even:bg-slate-50/50"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 font-semibold text-slate-800 border-r last:border-r-0 border-slate-200/80 ${
                          cIdx === 0 ? 'text-left font-bold text-slate-900' : 'text-center'
                        }`}
                      >
                        {renderText(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
};
