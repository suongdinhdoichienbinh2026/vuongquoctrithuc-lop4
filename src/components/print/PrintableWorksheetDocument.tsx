import React from 'react';
import { Headphones, Star } from 'lucide-react';
import {
  PrintableQuestionItem,
  PrintableWorksheetModel,
} from '../../utils/worksheetPrintBuilder';
import { getSafeMediaUrl } from '../../utils/safeUrl';
import {
  parseInlineLetterBlankTokens,
  parseWordBoxExpression,
  stripInlineFormatting,
} from '../../utils/questionDisplay';
import { MathText } from '../practice/MathText';
import { MathGeometryDiagram } from '../practice/MathGeometryDiagram';
import { QrCodeBadge } from './QrCodeBadge';

interface PrintableWorksheetDocumentProps {
  model: PrintableWorksheetModel;
}

const WritingLines: React.FC<{
  count: number;
  lineHeightMm: number;
  accentBorder: string;
}> = ({ count, lineHeightMm, accentBorder }) => {
  if (count <= 0) return null;
  return (
    <div className="mt-2 space-y-0">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="w-full border-b border-dashed"
          style={{
            height: `${lineHeightMm}mm`,
            borderColor: accentBorder,
          }}
        />
      ))}
    </div>
  );
};

const InlineLetterBlankBoxes: React.FC<{ expression: string; borderColor: string }> = ({
  expression,
  borderColor,
}) => {
  const tokens = parseInlineLetterBlankTokens(expression);
  return (
    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
      {tokens.map((tok, idx) => {
        if (tok.kind === 'space') {
          return <span key={idx} className="inline-block w-4" />;
        }
        if (tok.kind === 'blank') {
          return (
            <span
              key={idx}
              className="inline-flex items-center justify-center rounded-md border-[1.6px] bg-white font-bold"
              style={{
                width: '30px',
                height: '34px',
                borderColor,
              }}
            />
          );
        }
        return (
          <span
            key={idx}
            className="inline-flex items-center justify-center rounded-md bg-slate-50 border border-slate-300 font-extrabold text-slate-900"
            style={{
              minWidth: '30px',
              height: '34px',
              padding: '0 6px',
            }}
          >
            {tok.value}
          </span>
        );
      })}
    </div>
  );
};

const QuestionBodyRenderer: React.FC<{
  item: PrintableQuestionItem;
  model: PrintableWorksheetModel;
  lineHeightMm: number;
  compactSideLayout?: boolean;
}> = ({ item, model, lineHeightMm, compactSideLayout = false }) => {
  const { question: q } = item;
  const { theme } = model;
  const isEnglish = q.subjectId === 'tieng_anh';

  switch (q.type) {
    case 'multiple_choice': {
      const opts = item.mcOptions ?? [];
      const maxVisibleLen = Math.max(
        ...opts.map((o) => stripInlineFormatting(o.text).trim().length),
        0,
      );
      const cols = compactSideLayout
        ? opts.length === 4 && maxVisibleLen <= 14
          ? 2
          : 1
        : (item.mcColumns ?? 2);
      const gridClass =
        cols === 4
          ? 'grid-cols-4 gap-x-4 gap-y-2.5'
          : cols === 2
            ? 'grid-cols-2 gap-x-5 gap-y-2.5'
            : 'grid-cols-1 gap-y-2';

      return (
        <div className={`${compactSideLayout ? 'mt-0' : 'mt-3 pl-1'} grid ${gridClass}`}>
          {opts.map((opt) => {
            const safeOptImg = getSafeMediaUrl(opt.imageUrl);
            return (
              <div
                key={opt.originalId}
                className="flex items-start gap-2.5 py-0.5"
              >
                <span
                  className="inline-flex items-center justify-center rounded-full border-[1.6px] font-extrabold shrink-0 mt-0.5"
                  style={{
                    width: '26px',
                    height: '26px',
                    borderColor: theme.primary,
                    color: theme.badgeText,
                    backgroundColor: theme.softBg,
                    fontSize: '0.9em',
                  }}
                >
                  {opt.letter}
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  {safeOptImg && (
                    <img
                      src={safeOptImg}
                      alt={`Hình đáp án ${opt.letter}`}
                      className="max-h-24 w-auto object-contain rounded-lg border border-slate-200 bg-white p-1 mb-1.5"
                    />
                  )}
                  {opt.text.trim() && (
                    <div className="text-slate-900 font-medium leading-snug">
                      <MathText text={opt.text} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    case 'multi_part_choice': {
      const trueLabel = q.trueLabel ?? (isEnglish ? 'T' : 'Đ');
      const falseLabel = q.falseLabel ?? (isEnglish ? 'F' : 'S');
      return (
        <div
          className="mt-3 overflow-hidden rounded-xl border"
          style={{ borderColor: theme.border }}
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr style={{ backgroundColor: theme.softBg }}>
                <th
                  className="px-3.5 py-2 font-extrabold border-b"
                  style={{ color: theme.badgeText, borderColor: theme.border }}
                >
                  {isEnglish ? 'Statement' : 'Nội dung phát biểu'}
                </th>
                <th
                  className="w-16 px-2 py-2 text-center font-extrabold border-b border-l"
                  style={{ color: '#047857', borderColor: theme.border }}
                >
                  {trueLabel}
                </th>
                <th
                  className="w-16 px-2 py-2 text-center font-extrabold border-b border-l"
                  style={{ color: '#BE123C', borderColor: theme.border }}
                >
                  {falseLabel}
                </th>
              </tr>
            </thead>
            <tbody>
              {q.statements.map((st, idx) => (
                <tr
                  key={st.id}
                  className={idx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'}
                >
                  <td
                    className="px-3.5 py-2 text-slate-900 font-medium border-t"
                    style={{ borderColor: '#E2E8F0' }}
                  >
                    <span className="font-extrabold mr-1.5" style={{ color: theme.primary }}>
                      {st.label}
                    </span>
                    <MathText text={st.text} />
                  </td>
                  <td
                    className="px-2 py-2 text-center border-t border-l"
                    style={{ borderColor: '#E2E8F0' }}
                  >
                    <span
                      className="inline-block rounded-md border-[1.6px] bg-white align-middle"
                      style={{ width: '20px', height: '20px', borderColor: '#10B981' }}
                    />
                  </td>
                  <td
                    className="px-2 py-2 text-center border-t border-l"
                    style={{ borderColor: '#E2E8F0' }}
                  >
                    <span
                      className="inline-block rounded-md border-[1.6px] bg-white align-middle"
                      style={{ width: '20px', height: '20px', borderColor: '#F43F5E' }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case 'vertical_math': {
      const dispOp = q.operator === '-' ? '−' : q.operator;
      return (
        <div className="mt-3 space-y-2.5">
          <div
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-1.5 font-extrabold text-slate-900"
            style={{
              backgroundColor: theme.softBg,
              borderColor: theme.border,
              fontSize: '1.08em',
            }}
          >
            <span>
              {q.operandA} {dispOp} {q.operandB} = ..............
            </span>
          </div>
          {/* Generous squared notebook grid box for primary-school vertical calculation */}
          <div
            className="rounded-xl border p-2.5"
            style={{
              borderColor: theme.border,
              backgroundColor: '#FFFFFF',
              backgroundImage:
                'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
              backgroundSize: '6mm 6mm',
              height: '46mm',
            }}
          >
            <span
              className="inline-block rounded-md px-2 py-0.5 text-[9.5pt] font-bold"
              style={{ backgroundColor: theme.softBg, color: theme.badgeText }}
            >
              Đặt tính rồi tính vào ô lưới:
            </span>
          </div>
        </div>
      );
    }

    case 'convenient_calc': {
      // Case 1: Vietnamese inline fill-in-the-blank passage or sentence list
      if (item.vietnameseInlinePassage) {
        const spec = item.vietnameseInlinePassage;
        return (
          <div className="mt-2.5 space-y-2.5">
            {spec.quickChoices.length > 0 && (
              <div
                className="rounded-xl border px-3.5 py-2 flex flex-wrap items-center gap-2"
                style={{ backgroundColor: theme.softAccentBg, borderColor: theme.border }}
              >
                <span className="font-extrabold text-[0.9em]" style={{ color: theme.badgeText }}>
                  Gợi ý từ/dấu điền:
                </span>
                {spec.quickChoices.map((ch, idx) => (
                  <span
                    key={`${ch.value}-${idx}`}
                    className="inline-flex items-center rounded-md border bg-white px-2.5 py-0.5 font-bold text-slate-900"
                    style={{ borderColor: theme.border }}
                  >
                    {ch.label}
                  </span>
                ))}
              </div>
            )}

            {spec.mode === 'passage' ? (
              <div
                className="rounded-xl border p-3.5 bg-white space-y-2"
                style={{ borderColor: theme.border }}
              >
                {spec.headingLines.map((h, i) => (
                  <p
                    key={i}
                    className="font-extrabold text-center"
                    style={{ color: theme.badgeText }}
                  >
                    {h}
                  </p>
                ))}
                {spec.paragraphs.map((para, pIdx) => (
                  <p key={pIdx} className="text-slate-900 leading-loose">
                    {para.tokens.map((tk, tIdx) =>
                      tk.type === 'text' ? (
                        <span key={tIdx}>{tk.text}</span>
                      ) : (
                        <span
                          key={tIdx}
                          className="inline-flex items-baseline mx-0.5 font-bold"
                          style={{ color: theme.primary }}
                        >
                          <span className="text-[0.82em] mr-0.5">{tk.slotLabel}</span>
                          <span
                            className="inline-block border-b-[1.5px] border-dashed"
                            style={{
                              width: spec.isCompactInput ? '11mm' : '24mm',
                              borderColor: theme.primary,
                            }}
                          >
                            &nbsp;
                          </span>
                        </span>
                      ),
                    )}
                  </p>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {spec.sentenceRows.map((row) => (
                  <p
                    key={row.stepId}
                    className="rounded-lg border border-slate-200 bg-slate-50/40 px-3.5 py-2 text-slate-900 leading-loose"
                  >
                    {row.tokens.map((tk, tIdx) =>
                      tk.type === 'text' ? (
                        <span key={tIdx}>{tk.text}</span>
                      ) : (
                        <span
                          key={tIdx}
                          className="inline-flex items-baseline mx-1 font-bold"
                          style={{ color: theme.primary }}
                        >
                          <span
                            className="inline-block border-b-[1.5px] border-dashed"
                            style={{
                              width: spec.isCompactInput ? '12mm' : '26mm',
                              borderColor: theme.primary,
                            }}
                          >
                            &nbsp;
                          </span>
                        </span>
                      ),
                    )}
                  </p>
                ))}
              </div>
            )}
          </div>
        );
      }

      // Case 2: Standard fill-in / calculation steps (supports English letter blanks, Word box & underline)
      const useTwoCols =
        !compactSideLayout &&
        q.steps.length >= 2 &&
        !(item.convenientCalcExtraLines && item.convenientCalcExtraLines > 0) &&
        q.steps.every(
          (st) => st.label.length <= 28 && st.displayAnswer.length <= 16 && !st.label.includes('\n'),
        );
      const wordBoxExpr = !item.normalizedInlineBlankExpr && !q.underlineSentence
        ? parseWordBoxExpression(q.expression)
        : null;

      return (
        <div className={`${compactSideLayout ? 'mt-0' : 'mt-2.5'} space-y-2.5`}>
          {item.normalizedInlineBlankExpr ? (
            <InlineLetterBlankBoxes
              expression={item.normalizedInlineBlankExpr}
              borderColor={theme.primary}
            />
          ) : q.underlineSentence ? (
            <div
              className="rounded-xl border px-3.5 py-2.5 bg-white font-semibold text-slate-900"
              style={{ borderColor: theme.border }}
            >
              {q.underlineSentence}
            </div>
          ) : wordBoxExpr ? (
            <div
              className="rounded-xl border px-3.5 py-2.5 flex flex-wrap items-center gap-2"
              style={{ backgroundColor: theme.softAccentBg, borderColor: theme.border }}
            >
              <span
                className="font-extrabold text-[0.9em] mr-0.5"
                style={{ color: theme.badgeText }}
              >
                {wordBoxExpr.label}:
              </span>
              {wordBoxExpr.words.map((word, wIdx) => (
                <span
                  key={`${word}-${wIdx}`}
                  className="inline-flex items-center rounded-lg border bg-white px-2.5 py-0.5 font-bold text-slate-900"
                  style={{ borderColor: theme.border }}
                >
                  <MathText text={word} />
                </span>
              ))}
            </div>
          ) : q.expression?.trim() ? (
            <div
              className="rounded-xl border px-3.5 py-2 font-bold text-slate-900"
              style={{ backgroundColor: theme.softBg, borderColor: theme.border }}
            >
              <MathText text={q.expression} />
            </div>
          ) : null}

          {!item.normalizedInlineBlankExpr && (
            <div
              className={`grid ${useTwoCols ? 'grid-cols-2 gap-x-6 gap-y-3' : 'grid-cols-1 gap-y-3'}`}
            >
              {q.steps.map((st, idx) => (
                <div key={st.id} className="flex flex-wrap items-baseline gap-2 text-slate-900">
                  <span className="font-semibold">
                    {q.steps.length > 1 && !/^[a-z0-9][).]/i.test(st.label.trim())
                      ? `${idx + 1}. `
                      : ''}
                    <MathText text={st.label} />
                  </span>
                  <span
                    className="flex-1 min-w-[34mm] border-b-[1.5px] border-dashed"
                    style={{ borderColor: theme.primary, height: '1.25em' }}
                  />
                </div>
              ))}
            </div>
          )}

          {item.convenientCalcExtraLines && item.convenientCalcExtraLines > 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2">
              <p
                className="text-[10pt] font-bold mb-0.5"
                style={{ color: theme.badgeText }}
              >
                Trình bày cách tính:
              </p>
              <WritingLines
                count={item.convenientCalcExtraLines}
                lineHeightMm={lineHeightMm}
                accentBorder="#CBD5E1"
              />
            </div>
          ) : null}
        </div>
      );
    }

    case 'word_problem': {
      const showSeparateProblemText =
        Boolean(q.problemText?.trim()) &&
        q.problemText.trim() !== item.cleanPrompt.trim();
      return (
        <div className="mt-2.5 space-y-2.5">
          {showSeparateProblemText && (
            <div
              className="rounded-xl border px-3.5 py-2.5 text-slate-900"
              style={{ backgroundColor: theme.softBg, borderColor: theme.border }}
            >
              <MathText text={q.problemText} />
            </div>
          )}
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5">
            <div className="flex items-center justify-center gap-3 mb-1">
              <span
                className="w-14 h-[1px]"
                style={{ backgroundColor: theme.border }}
              />
              <span
                className="font-display font-extrabold tracking-wide"
                style={{ color: theme.badgeText, fontSize: '1.02em' }}
              >
                Bài giải
              </span>
              <span
                className="w-14 h-[1px]"
                style={{ backgroundColor: theme.border }}
              />
            </div>
            <WritingLines
              count={item.writingLinesCount}
              lineHeightMm={lineHeightMm}
              accentBorder="#CBD5E1"
            />
          </div>
        </div>
      );
    }

    case 'essay': {
      if (item.inlinePromptBlankSpec) {
        return null;
      }
      if (item.essaySubparts && item.essaySubparts.length > 0) {
        return (
          <div className="mt-2.5 space-y-3">
            {item.essaySubparts.map((sub) => (
              <div
                key={sub.key}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
              >
                <p className="font-semibold text-slate-900">
                  <span className="font-extrabold mr-1" style={{ color: theme.primary }}>
                    {sub.label}
                  </span>
                  <MathText text={sub.text} />
                </p>
                <WritingLines
                  count={sub.lines}
                  lineHeightMm={lineHeightMm}
                  accentBorder="#CBD5E1"
                />
              </div>
            ))}
          </div>
        );
      }
      if (item.writingLinesCount <= 0) {
        return null;
      }
      return (
        <div className="mt-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2">
          <WritingLines
            count={item.writingLinesCount}
            lineHeightMm={lineHeightMm}
            accentBorder="#CBD5E1"
          />
        </div>
      );
    }

    case 'sentence_order': {
      const chips: string[] = q.words?.length ? q.words : q.correctSentence.split(' ');
      return (
        <div className={`${compactSideLayout ? 'mt-0' : 'mt-2.5'} space-y-2.5`}>
          <div
            className="rounded-xl border px-3 py-2.5 flex flex-wrap items-center gap-2"
            style={{ backgroundColor: theme.softAccentBg, borderColor: theme.border }}
          >
            {chips.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-flex items-center rounded-lg border bg-white px-2.5 py-1 font-bold text-slate-900"
                style={{ borderColor: theme.border }}
              >
                {word}
              </span>
            ))}
          </div>
          <div className="flex items-end gap-2">
            <span className="font-extrabold shrink-0 pb-1" style={{ color: theme.primary }}>
              ⟶
            </span>
            <div className="flex-1">
              <WritingLines
                count={Math.max(1, item.writingLinesCount)}
                lineHeightMm={lineHeightMm}
                accentBorder={theme.primary}
              />
            </div>
          </div>
        </div>
      );
    }

    case 'matching_pairs': {
      const display = item.matchingDisplay;
      if (!display) return null;
      return (
        <div className="mt-3">
          <div className="grid grid-cols-[1fr_24mm_1fr] items-stretch gap-y-2.5">
            <div
              className="rounded-lg px-3 py-1.5 font-extrabold text-center"
              style={{ backgroundColor: theme.softBg, color: theme.badgeText }}
            >
              {q.leftColumnTitle || (isEnglish ? 'Column A' : 'Cột A')}
            </div>
            <div className="flex items-center justify-center text-[0.82em] font-bold text-slate-400">
              {isEnglish ? 'Match' : 'Nối cột'}
            </div>
            <div
              className="rounded-lg px-3 py-1.5 font-extrabold text-center"
              style={{ backgroundColor: theme.softAccentBg, color: theme.badgeText }}
            >
              {q.rightColumnTitle || (isEnglish ? 'Column B' : 'Cột B')}
            </div>

            {display.leftItems.map((left, idx) => {
              const right = display.rightItems[idx];
              const leftImg = getSafeMediaUrl(left.imageUrl);
              const rightImg = getSafeMediaUrl(right?.imageUrl);
              return (
                <React.Fragment key={left.id}>
                  <div
                    className="relative flex items-center gap-2 rounded-xl border bg-white px-3 py-2"
                    style={{ borderColor: theme.border }}
                  >
                    <span
                      className="inline-flex items-center justify-center w-6 h-6 rounded-md font-extrabold text-white shrink-0"
                      style={{ backgroundColor: theme.primary, fontSize: '0.85em' }}
                    >
                      {left.num}
                    </span>
                    <div className="min-w-0 flex-1 text-slate-900 font-medium">
                      {leftImg && (
                        <img
                          src={leftImg}
                          alt={`Hình ${left.num}`}
                          className="max-h-16 w-auto object-contain mb-1 rounded-md"
                        />
                      )}
                      {left.text && <MathText text={left.text} />}
                    </div>
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: theme.primary }}
                    />
                  </div>

                  {/* Wide clean space for drawing lines */}
                  <div className="flex items-center justify-center" />

                  {right ? (
                    <div
                      className="relative flex items-center gap-2 rounded-xl border bg-white px-3 py-2"
                      style={{ borderColor: theme.accent }}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: theme.accent }}
                      />
                      <span
                        className="inline-flex items-center justify-center w-6 h-6 rounded-md font-extrabold text-white shrink-0"
                        style={{ backgroundColor: theme.accent, fontSize: '0.85em' }}
                      >
                        {right.letter}
                      </span>
                      <div className="min-w-0 flex-1 text-slate-900 font-medium">
                        {rightImg && (
                          <img
                            src={rightImg}
                            alt={`Hình ${right.letter}`}
                            className="max-h-16 w-auto object-contain mb-1 rounded-md"
                          />
                        )}
                        {right.text && <MathText text={right.text} />}
                      </div>
                    </div>
                  ) : (
                    <div />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      );
    }

    case 'drag_drop': {
      return (
        <div className="mt-3 space-y-3">
          <div
            className="rounded-xl border px-3.5 py-2.5"
            style={{ backgroundColor: theme.softAccentBg, borderColor: theme.border }}
          >
            <p className="font-extrabold mb-1.5" style={{ color: theme.badgeText, fontSize: '0.9em' }}>
              {isEnglish ? 'Word Bank:' : 'Kho từ / thẻ cần phân loại:'}
            </p>
            <div className="flex flex-wrap gap-2">
              {q.items.map((it) => (
                <span
                  key={it.id}
                  className="inline-flex items-center rounded-lg border bg-white px-2.5 py-1 font-bold text-slate-900"
                  style={{ borderColor: theme.border }}
                >
                  <MathText text={it.label} />
                </span>
              ))}
            </div>
          </div>

          <div
            className={`grid ${q.zones.length >= 2 ? 'grid-cols-2' : 'grid-cols-1'} gap-3`}
          >
            {q.zones.map((zone, zIdx) => (
              <div
                key={zone.id}
                className="rounded-xl border bg-white overflow-hidden"
                style={{ borderColor: theme.border }}
              >
                <div
                  className="px-3.5 py-1.5 font-extrabold border-b"
                  style={{
                    backgroundColor: theme.softBg,
                    color: theme.badgeText,
                    borderColor: theme.border,
                  }}
                >
                  {zone.label}
                </div>
                <div className="px-3.5 pb-2.5 pt-1">
                  <WritingLines
                    count={item.dragDropZoneLines?.[zIdx] ?? 4}
                    lineHeightMm={lineHeightMm - 0.4}
                    accentBorder="#CBD5E1"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  }
};

/**
 * Full-color, editorial-grade Grade-4 A4 Printable Worksheet & Exam Document.
 * Features a luminous stationery masthead (no heavy dark stripe cutting across),
 * crisp typography (`12.5pt` standard / `14pt` large), joyful color discipline,
 * generous surplus writing lines, and scannable QR codes for English audio.
 */
export const PrintableWorksheetDocument: React.FC<PrintableWorksheetDocumentProps> = ({
  model,
}) => {
  const { theme, options } = model;
  const isLarge = options.fontScale === 'large';
  const bodyFontPt = isLarge ? 14 : 12.5;
  const lineHeightMm = isLarge ? 10.2 : 9.4;

  const audioTranscriptItems = model.allItems.filter(
    (it) => it.audioQr?.showQrCard && it.audioQr.audioScript,
  );

  return (
    <div
      className="worksheet-a4-sheet font-sans text-slate-900 bg-white"
      style={{
        fontSize: `${bodyFontPt}pt`,
        lineHeight: isLarge ? 1.66 : 1.6,
      }}
    >
      {/* ===================== LUMINOUS EDITORIAL STATIONERY MASTHEAD ===================== */}
      <header
        className="rounded-2xl overflow-hidden border-[1.5px] bg-white mb-5"
        style={{ borderColor: theme.border }}
      >
        {/* Delicate 5px Multi-Tone Top Trim (lively color accent without a heavy horizontal slab) */}
        <div
          style={{
            height: '5px',
            background: `linear-gradient(90deg, ${theme.primary} 0%, ${theme.secondary} 55%, ${theme.accent} 100%)`,
          }}
        />

        {/* Open Airy Masthead Stage: Integrated Brand Identity + Centered Editorial Headline */}
        <div
          className="relative overflow-hidden px-6 pt-3.5 pb-4"
          style={{
            background: `linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 68%, ${theme.softBg} 100%)`,
          }}
        >
          {/* Subtle pastel geometric corner flourishes (airy editorial stationery feel) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 120"
            className="absolute right-0 top-0 h-32 w-48 pointer-events-none"
            style={{ color: theme.primary, opacity: 0.09 }}
          >
            <circle cx="145" cy="36" r="52" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle
              cx="145"
              cy="36"
              r="34"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <path
              fill="currentColor"
              d="M72 20l3 7.5 7.5 3-7.5 3-3 7.5-3-7.5-7.5-3 7.5-3 3-7.5z"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 120 100"
            className="absolute left-0 bottom-0 h-24 w-32 pointer-events-none"
            style={{ color: theme.accent, opacity: 0.14 }}
          >
            <circle cx="18" cy="84" r="34" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path
              fill="currentColor"
              d="M44 46l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5 2.5-6z"
            />
          </svg>

          {/* Row 1: Brand Lockup (Official Logo) & Unboxed Academic Classification */}
          {options.showBrandIdentity && (
            <div
              className="relative z-10 pb-3 mb-3.5 flex items-center justify-between gap-4 border-b"
              style={{ borderColor: '#E2E8F0' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/pwa-512x512.png"
                  alt="Logo chính thức Đội Chiến binh - Vương Quốc Tri Thức"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl object-cover shrink-0 border"
                  style={{ borderColor: theme.border }}
                />
                <div className="min-w-0">
                  <p
                    className="font-display font-extrabold uppercase tracking-[0.14em] text-[8.5pt] leading-tight"
                    style={{ color: theme.primary }}
                  >
                    ĐỘI CHIẾN BINH
                  </p>
                  <p className="font-display font-extrabold text-slate-900 text-[12.5pt] leading-tight truncate">
                    Vương Quốc Tri Thức
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p
                  className="font-display font-extrabold uppercase tracking-wider text-[10pt] leading-tight"
                  style={{ color: theme.primary }}
                >
                  {theme.motifLabel}
                </p>
                <p className="text-[9.5pt] font-semibold text-slate-500 mt-0.5">
                  {options.template === 'exam' ? 'Đề kiểm tra' : 'Phiếu luyện tập'} · Lớp 4
                </p>
              </div>
            </div>
          )}

          {/* Row 2: Luminous Centered Editorial Title & Structured Metadata Line */}
          <div className="relative z-10 text-center max-w-[92%] mx-auto">
            {!options.showBrandIdentity && (
              <p
                className="text-[9.5pt] font-display font-extrabold uppercase tracking-[0.14em] mb-1.5"
                style={{ color: theme.primary }}
              >
                {theme.motifLabel} · {options.template === 'exam' ? 'Đề kiểm tra' : 'Phiếu luyện tập'}
              </p>
            )}

            <h1
              className="font-display font-extrabold tracking-tight leading-snug"
              style={{
                color: theme.badgeText,
                fontSize: isLarge ? '20.5pt' : '19pt',
                textWrap: 'balance',
              }}
            >
              {model.title}
            </h1>

            {/* Graceful Golden/Subject Ornamental Divider */}
            <div className="flex items-center justify-center gap-2.5 my-2" aria-hidden="true">
              <span
                className="w-12 h-[1.5px] rounded-full"
                style={{ backgroundColor: theme.border }}
              />
              <span
                className="text-[9.5pt] leading-none font-bold"
                style={{ color: theme.accent }}
              >
                ✦
              </span>
              <span
                className="w-12 h-[1.5px] rounded-full"
                style={{ backgroundColor: theme.border }}
              />
            </div>

            {/* Clean Unboxed Academic Metadata Line (Zero Pill Clutter) */}
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[10.5pt] font-semibold text-slate-600 tabular-nums">
              <span>{model.subtitle}</span>
              <span className="text-slate-300" aria-hidden="true">
                |
              </span>
              <span className="font-bold text-slate-800">{model.totalQuestions} câu hỏi</span>
              {options.durationMinutes ? (
                <>
                  <span className="text-slate-300" aria-hidden="true">
                    |
                  </span>
                  <span>Thời gian: {options.durationMinutes} phút</span>
                </>
              ) : null}
              {model.examCode ? (
                <>
                  <span className="text-slate-300" aria-hidden="true">
                    |
                  </span>
                  <span className="font-extrabold" style={{ color: theme.primary }}>
                    Mã đề: {model.examCode}
                  </span>
                </>
              ) : null}
            </div>
          </div>
        </div>

        {/* Seamless Student Info & Evaluation Panel */}
        {options.template === 'exam' ? (
          <div
            className="border-t"
            style={{ borderColor: theme.border, backgroundColor: theme.softBg }}
          >
            {/* Top Sub-Row: Student Metadata + Dedicated Score Box */}
            <div className="grid grid-cols-[1fr_42mm]">
              <div className="px-5 py-3 space-y-2.5 text-[11pt]">
                <div className="flex items-baseline gap-2 font-semibold text-slate-800">
                  <span
                    className="font-extrabold whitespace-nowrap shrink-0"
                    style={{ color: theme.badgeText }}
                  >
                    Trường:
                  </span>
                  {options.schoolName?.trim() ? (
                    <span className="truncate font-semibold text-slate-900">
                      {options.schoolName}
                    </span>
                  ) : (
                    <span className="flex-1 border-b border-dashed border-slate-400 h-[1em]" />
                  )}
                </div>

                <div className="flex items-end gap-2 font-semibold text-slate-800">
                  <span
                    className="font-extrabold whitespace-nowrap shrink-0"
                    style={{ color: theme.badgeText }}
                  >
                    Họ và tên học sinh:
                  </span>
                  {options.studentName?.trim() ? (
                    <span className="truncate font-bold text-slate-900">
                      {options.studentName.trim()}
                    </span>
                  ) : (
                    <span className="flex-1 border-b border-dashed border-slate-400 mb-1" />
                  )}
                </div>

                <div className="flex items-center gap-6 font-semibold text-slate-800 whitespace-nowrap">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-extrabold" style={{ color: theme.badgeText }}>
                      Lớp:
                    </span>
                    <span className="font-bold text-slate-900">
                      {options.className?.trim() || '4......'}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-extrabold" style={{ color: theme.badgeText }}>
                      Ngày kiểm tra:
                    </span>
                    <span>.... / .... / 20....</span>
                  </div>
                </div>
              </div>

              <div
                className="border-l bg-white px-3 py-2.5 flex flex-col items-center justify-start"
                style={{ borderColor: theme.border }}
              >
                <span
                  className="font-display font-extrabold uppercase tracking-wider text-[10pt]"
                  style={{ color: theme.primary }}
                >
                  ĐIỂM SỐ
                </span>
                <div className="flex-1 w-full min-h-[16mm]" />
              </div>
            </div>

            {/* Bottom Sub-Row: Spacious Full-Width GV/ PH Comment Area */}
            <div
              className="border-t bg-white px-5 py-3"
              style={{ borderColor: theme.border }}
            >
              <div className="flex items-end gap-2 text-[10.5pt]">
                <span
                  className="font-extrabold whitespace-nowrap shrink-0"
                  style={{ color: theme.badgeText }}
                >
                  Nhận xét của GV/ PH:
                </span>
                <span className="flex-1 border-b border-dashed border-slate-300 mb-1" />
              </div>
              <div className="w-full border-b border-dashed border-slate-300 h-[9mm]" />
              <div className="w-full border-b border-dashed border-slate-300 h-[9mm]" />
            </div>
          </div>
        ) : (
          <div
            className="grid grid-cols-[1fr_42mm] border-t"
            style={{ borderColor: theme.border, backgroundColor: theme.softBg }}
          >
            {/* Clean 2-row flex-aligned form — zero line wrapping */}
            <div className="px-5 py-3 space-y-2.5 text-[11pt] min-w-0">
              <div className="flex items-end gap-2 font-semibold text-slate-800 whitespace-nowrap">
                <span className="font-extrabold shrink-0" style={{ color: theme.badgeText }}>
                  Họ và tên:
                </span>
                {options.studentName?.trim() ? (
                  <span className="flex-1 min-w-[28mm] truncate font-bold text-slate-900">
                    {options.studentName.trim()}
                  </span>
                ) : (
                  <span className="flex-1 min-w-[28mm] border-b border-dashed border-slate-400 mb-1" />
                )}
                <span className="font-extrabold shrink-0 ml-2" style={{ color: theme.badgeText }}>
                  Lớp:
                </span>
                <span className="font-bold text-slate-900 shrink-0 min-w-[12mm]">
                  {options.className?.trim() || '4......'}
                </span>
              </div>

              <div className="flex items-end gap-2 font-semibold text-slate-800 whitespace-nowrap">
                <span className="font-extrabold shrink-0" style={{ color: theme.badgeText }}>
                  Ngày làm bài:
                </span>
                <span className="shrink-0">.... / .... / 20....</span>
                <span className="font-extrabold shrink-0 ml-2" style={{ color: theme.badgeText }}>
                  Lời khen:
                </span>
                <span className="flex-1 min-w-[20mm] border-b border-dashed border-slate-400 mb-1" />
              </div>
            </div>

            <div
              className="border-l bg-white px-3 py-2.5 flex flex-col items-center justify-center text-center shrink-0"
              style={{ borderColor: theme.border }}
            >
              <span
                className="block font-display font-extrabold text-[9.5pt] uppercase tracking-wider mb-1.5 whitespace-nowrap"
                style={{ color: theme.badgeText }}
              >
                Tự đánh giá
              </span>
              <div className="flex items-center justify-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 stroke-[2.2]" />
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ===================== QUESTIONS BY SECTION ===================== */}
      <div className="space-y-4">
        {model.sections.map((section) => (
          <section key={section.id} className="space-y-3.5">
            {(model.sections.length > 1 || options.template === 'exam') && (
              <div className="worksheet-section-header pt-1 pb-0.5">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex items-center rounded-lg px-3 py-1 font-display font-extrabold tracking-tight text-white shrink-0"
                    style={{
                      backgroundColor: theme.primary,
                      fontSize: isLarge ? '12.5pt' : '11.5pt',
                    }}
                  >
                    {section.title}
                  </span>
                  <span
                    className="flex-1 h-[1.5px] rounded-full"
                    style={{ backgroundColor: theme.border }}
                  />
                </div>
                {section.subtitle && (
                  <p className="text-[10pt] text-slate-500 font-medium mt-1 pl-1">
                    {section.subtitle}
                  </p>
                )}
              </div>
            )}

            {section.items.map((item) => {
              const { question: q } = item;
              const safeImgUrl = getSafeMediaUrl(q.imageUrl);
              const hideExternalPassage = Boolean(
                item.vietnameseInlinePassage?.suppressExternalPassage,
              );
              const isLongCard =
                Boolean(q.contextPassage && q.contextPassage.length > 260) ||
                item.writingLinesCount >= 6 ||
                Boolean(item.essaySubparts && item.essaySubparts.length >= 2);

              return (
                <article
                  key={`${q.id}-${item.displayNumber}`}
                  className={`worksheet-q-card ${isLongCard ? 'worksheet-q-card--long' : ''} rounded-xl border border-slate-200/95 bg-white px-4 py-3.5`}
                >
                  {/* Audio Listening QR Block (clean Cambridge-style listening card) */}
                  {item.audioQr?.showQrCard && (
                    <div
                      className="mb-3 rounded-xl border px-3.5 py-2.5 flex items-center gap-3.5"
                      style={{
                        backgroundColor: '#F5F7FF',
                        borderColor: '#A5B4FC',
                      }}
                    >
                      <QrCodeBadge
                        url={item.audioQr.qrUrl}
                        sizePx={76}
                        fgColor="#1E1B4B"
                        label={`Mã QR nghe bài ${item.audioQr.sharedQuestionRange ?? ''}`}
                        className="shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[9.5pt] font-display font-extrabold uppercase tracking-wider text-indigo-700">
                          <Headphones className="w-3.5 h-3.5 shrink-0" />
                          <span>Bài nghe Tiếng Anh</span>
                          {item.audioQr.sharedQuestionRange && (
                            <>
                              <span className="text-indigo-300" aria-hidden="true">
                                ·
                              </span>
                              <span>{item.audioQr.sharedQuestionRange}</span>
                            </>
                          )}
                        </div>
                        <p className="font-extrabold text-indigo-950 text-[11.5pt] leading-snug">
                          Quét mã QR bằng điện thoại để mở file nghe
                        </p>
                        <p className="text-[9.8pt] text-indigo-800/90 font-medium leading-snug">
                          Mở Camera điện thoại → Đưa vào mã QR → Bấm{' '}
                          <strong>Nghe bài nghe</strong> (có nút chỉnh tốc độ chậm 0.8x).
                        </p>
                      </div>
                    </div>
                  )}

                  {item.audioQr && !item.audioQr.showQrCard && (
                    <div className="mb-2 inline-flex items-center gap-1.5 text-[10pt] font-bold text-indigo-700">
                      <Headphones className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.audioQr.trackLabel}</span>
                    </div>
                  )}

                  {/* Question Header Row */}
                  <div className="flex items-start gap-2.5">
                    <span
                      className="inline-flex items-center justify-center rounded-lg px-2.5 py-0.5 font-display font-extrabold text-white shrink-0 mt-0.5 tabular-nums"
                      style={{
                        backgroundColor: theme.primary,
                        fontSize: isLarge ? '12pt' : '11pt',
                      }}
                    >
                      Câu {item.displayNumber}
                    </span>

                    <div className="min-w-0 flex-1">
                      {item.inlinePromptBlankSpec ? (
                        <div className="font-bold text-slate-900 leading-[2.15]">
                          {item.inlinePromptBlankSpec.segments.map((seg, segIdx) =>
                            seg.type === 'blank' ? (
                              <span
                                key={segIdx}
                                className="inline-block align-baseline mx-1.5 border-b-[1.8px] border-dashed relative top-[0.08em]"
                                style={{
                                  width: `${seg.widthMm}mm`,
                                  borderColor: theme.primary,
                                }}
                                aria-label="Chỗ trống điền từ"
                              />
                            ) : (
                              <MathText key={segIdx} text={seg.text} />
                            ),
                          )}
                        </div>
                      ) : (
                        <div className="font-bold text-slate-900">
                          <MathText text={item.cleanPrompt} />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Optional Context Passage (clean symmetric reading box, no thick left stripe) */}
                  {q.contextPassage?.trim() && !hideExternalPassage && (
                    <div
                      className="mt-2.5 rounded-xl border px-4 py-2.5 text-slate-800 whitespace-pre-line"
                      style={{
                        backgroundColor: theme.softBg,
                        borderColor: theme.border,
                      }}
                    >
                      <MathText text={q.contextPassage} />
                    </div>
                  )}

                  {/* Smart Editorial Image + Question Body Layout */}
                  {safeImgUrl && !q.angleDiagram && item.imageLayout === 'side_left' ? (
                    <div className="mt-3 flex items-center gap-4">
                      <figure className="flex flex-col items-start shrink-0 w-[44mm]">
                        <img
                          src={safeImgUrl}
                          alt={`Hình minh họa câu ${item.displayNumber}`}
                          className="w-full max-h-[36mm] rounded-xl border border-slate-200 bg-white p-1.5 object-contain"
                        />
                        {item.showImageCaptionOnSheet && q.imageCaption?.trim() && (
                          <figcaption className="mt-1 text-[9.5pt] italic text-slate-600 text-left leading-snug">
                            <MathText text={q.imageCaption} />
                          </figcaption>
                        )}
                      </figure>
                      <div className="min-w-0 flex-1">
                        <QuestionBodyRenderer
                          item={item}
                          model={model}
                          lineHeightMm={lineHeightMm}
                          compactSideLayout
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      {(q.angleDiagram || safeImgUrl) && (
                        <div
                          className={`mt-3 flex flex-col ${
                            item.imageLayout === 'left' && !q.angleDiagram
                              ? 'items-start'
                              : 'items-center'
                          }`}
                        >
                          {q.angleDiagram && (
                            <div className="rounded-xl border border-slate-200 bg-white p-2 max-w-full">
                              <MathGeometryDiagram spec={q.angleDiagram} compact />
                            </div>
                          )}
                          {safeImgUrl && (
                            <figure
                              className={`flex flex-col max-w-full ${
                                item.imageLayout === 'left' && !q.angleDiagram
                                  ? 'items-start'
                                  : 'items-center'
                              }`}
                            >
                              <img
                                src={safeImgUrl}
                                alt={`Hình minh họa câu ${item.displayNumber}`}
                                className={`rounded-xl border border-slate-200 bg-white p-1.5 object-contain ${
                                  item.isWideImage
                                    ? 'w-full max-h-60'
                                    : item.imageLayout === 'left' && !q.angleDiagram
                                      ? 'max-w-[54%] max-h-40'
                                      : 'max-w-[78%] max-h-52'
                                }`}
                              />
                              {item.showImageCaptionOnSheet && q.imageCaption?.trim() && (
                                <figcaption
                                  className={`mt-1 text-[10.5pt] italic text-slate-600 ${
                                    item.imageLayout === 'left' && !q.angleDiagram
                                      ? 'text-left'
                                      : 'text-center'
                                  }`}
                                >
                                  <MathText text={q.imageCaption} />
                                </figcaption>
                              )}
                            </figure>
                          )}
                        </div>
                      )}

                      {/* Question Type Specific Body */}
                      <QuestionBodyRenderer
                        item={item}
                        model={model}
                        lineHeightMm={lineHeightMm}
                      />
                    </>
                  )}
                </article>
              );
            })}
          </section>
        ))}
      </div>

      {/* Editorial Closing Stationery Footer */}
      <footer
        className="mt-5 pt-3 pb-1 border-t flex flex-wrap items-center justify-between gap-2 text-[10.5pt] font-bold"
        style={{
          borderColor: theme.border,
          color: theme.badgeText,
        }}
      >
        <span className="inline-flex items-center gap-2">
          {options.showBrandIdentity && (
            <img
              src="/pwa-512x512.png"
              alt="Logo Đội Chiến binh"
              referrerPolicy="no-referrer"
              className="w-5 h-5 rounded-md object-cover shrink-0 border"
              style={{ borderColor: theme.border }}
            />
          )}
          <span>
            {options.showBrandIdentity
              ? 'Đội Chiến binh · Vương Quốc Tri Thức — Chúc con làm bài thật tốt!'
              : 'Chúc con làm bài thật tự tin và đạt kết quả thật cao nhé!'}
          </span>
        </span>
        <span className="font-display font-extrabold tracking-wide" style={{ color: theme.primary }}>
          ✦ Hết bài ✦
        </span>
      </footer>

      {/* ===================== LUMINOUS ANSWER KEY & SCORING GUIDE ===================== */}
      {options.includeAnswerKey && (
        <div className="worksheet-page-break pt-1">
          <div className="rounded-2xl overflow-hidden border-[1.5px] border-emerald-300 bg-white mb-4">
            <div
              style={{
                height: '5px',
                background: 'linear-gradient(90deg, #059669 0%, #0D9488 60%, #F59E0B 100%)',
              }}
            />
            <div
              className="px-6 py-4 text-center"
              style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, #ECFDF5 100%)',
              }}
            >
              <div className="inline-flex items-center justify-center gap-2 mb-1">
                {options.showBrandIdentity && (
                  <img
                    src="/pwa-512x512.png"
                    alt="Logo Đội Chiến binh"
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-md object-cover border border-emerald-200"
                  />
                )}
                <p className="text-[9.5pt] font-display font-extrabold uppercase tracking-[0.12em] text-emerald-700">
                  {options.showBrandIdentity
                    ? 'Đội Chiến binh · Tài liệu dành cho Phụ huynh & Giáo viên'
                    : 'Tài liệu dành cho Phụ huynh & Giáo viên'}
                </p>
              </div>
              <h2
                className="font-display font-extrabold text-emerald-950 leading-tight"
                style={{ fontSize: isLarge ? '18pt' : '16.5pt' }}
              >
                {options.includeGradingGuide ? 'ĐÁP ÁN & HƯỚNG DẪN CHẤM' : 'BẢNG ĐÁP ÁN NHANH'}
              </h2>
              <p className="text-[10.5pt] text-slate-600 font-semibold mt-1">
                {model.title}
                {model.examCode ? ` · Mã đề ${model.examCode}` : ''}
              </p>
            </div>
          </div>

          {/* Quick Multiple-Choice Answer Grid */}
          {model.quickMcKeyItems.length > 0 && (
            <div className="mb-4 rounded-xl border border-emerald-300 overflow-hidden">
              <div className="bg-emerald-50 px-3.5 py-1.5 font-extrabold text-emerald-900 text-[11pt] border-b border-emerald-200">
                Bảng đáp án nhanh Trắc nghiệm
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-10 bg-white tabular-nums">
                {model.quickMcKeyItems.map((entry) => (
                  <div
                    key={entry.displayNumber}
                    className="border-r border-b border-emerald-100 px-2 py-1.5 text-center"
                  >
                    <div className="text-[9.5pt] font-bold text-slate-500">
                      Câu {entry.displayNumber}
                    </div>
                    <div className="text-[12pt] font-extrabold text-emerald-700">
                      {entry.letter}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Per-Question Answers (with optional detailed grading guide) */}
          <div className="space-y-2.5">
            {model.allItems.map((item) => (
              <div
                key={`key-${item.question.id}-${item.displayNumber}`}
                className="worksheet-q-card rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5"
              >
                <div className="font-extrabold text-emerald-900">
                  <span className="inline-block rounded-md bg-emerald-600 text-white px-2 py-0.5 mr-2 text-[10pt] tabular-nums">
                    Câu {item.displayNumber}
                  </span>
                  <MathText text={item.quickAnswerSummary} />
                </div>
                {options.includeGradingGuide &&
                  item.detailedSolution &&
                  item.detailedSolution.trim() !== item.quickAnswerSummary.trim() && (
                    <div className="mt-2 rounded-lg bg-emerald-50/55 px-3 py-1.5 text-[11pt] text-slate-700 whitespace-pre-line leading-relaxed">
                      <MathText text={item.detailedSolution} />
                    </div>
                  )}
              </div>
            ))}
          </div>

          {/* Optional Audio Listening Transcripts */}
          {options.includeAudioTranscriptInKey && audioTranscriptItems.length > 0 && (
            <div className="mt-4 rounded-xl border border-indigo-200 overflow-hidden">
              <div className="bg-indigo-50 px-3.5 py-2 font-extrabold text-indigo-950 text-[11.5pt] border-b border-indigo-200">
                Lời thoại bài nghe Tiếng Anh (Tapescript)
              </div>
              <div className="p-3.5 space-y-3 bg-white">
                {audioTranscriptItems.map((item) => (
                  <div key={`script-${item.question.id}`} className="space-y-1">
                    <p className="font-extrabold text-indigo-800 text-[11pt]">
                      {item.audioQr?.sharedQuestionRange || `Câu ${item.displayNumber}`}
                    </p>
                    <p className="text-[11pt] text-slate-700 whitespace-pre-line leading-relaxed">
                      {item.audioQr?.audioScript}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
