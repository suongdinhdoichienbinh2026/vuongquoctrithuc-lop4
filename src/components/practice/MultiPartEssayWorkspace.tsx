import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Copy } from 'lucide-react';
import { EssayQuestion } from '../../types/curriculum';
import {
  EssaySubpart,
  parseEssaySubparts,
  serializeEssaySubparts,
} from '../../utils/essaySubparts';
import { getMultiPartEssayPresentation } from '../../utils/vietnameseEssayUX';
import { MathText } from './MathText';
import { hasMathFraction } from '../../utils/mathFormat';

interface MultiPartEssayWorkspaceProps {
  question: EssayQuestion;
  subparts: EssaySubpart[];
  valueText: string;
  minWords?: number;
  isChecked: boolean;
  onChangeText: (nextText: string) => void;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/**
 * Renders individual, well-spaced essay writing boxes for each sub-part (a, b, c, d...)
 * while keeping the persisted EssayAnswer.text format 100% compatible with the grading engine
 * and saved progress views.
 *
 * Adapts density, input height, placeholders, and quick copy-to-edit helpers to the exact
 * Vietnamese or Math exercise type so students can scan all items cleanly without clutter.
 */
export const MultiPartEssayWorkspace: React.FC<MultiPartEssayWorkspaceProps> = ({
  question,
  subparts,
  valueText,
  minWords,
  isChecked,
  onChangeText,
}) => {
  const [localValues, setLocalValues] = useState<Record<string, string>>(() =>
    parseEssaySubparts(valueText, subparts),
  );
  const lastSerializedRef = useRef<string>(valueText);
  const lastQuestionIdRef = useRef<string>(question.id);

  // Re-hydrate local per-part boxes when switching questions or when valueText changes externally
  useEffect(() => {
    const questionChanged = lastQuestionIdRef.current !== question.id;
    const externalTextChange = valueText !== lastSerializedRef.current;
    if (questionChanged || externalTextChange) {
      lastQuestionIdRef.current = question.id;
      lastSerializedRef.current = valueText;
      setLocalValues(parseEssaySubparts(valueText, subparts));
    }
  }, [question.id, subparts, valueText]);

  const handlePartChange = (key: string, nextPartValue: string) => {
    const nextValues = { ...localValues, [key]: nextPartValue };
    setLocalValues(nextValues);
    const serialized = serializeEssaySubparts(subparts, nextValues);
    lastSerializedRef.current = serialized;
    onChangeText(serialized);
  };

  const presentation = useMemo(
    () => getMultiPartEssayPresentation(question, subparts),
    [question, subparts],
  );

  const isMath = presentation.mode === 'math';
  const isCompactCalcGrid =
    isMath &&
    subparts.length >= 2 &&
    subparts.every((part) => part.text.length <= 56 && !part.text.includes('?'));

  const filledCount = subparts.filter(
    (part) => (localValues[part.key] ?? '').trim().length > 0,
  ).length;
  const totalWords = subparts.reduce(
    (sum, part) => sum + countWords(localValues[part.key] ?? ''),
    0,
  );

  const textareaHeightClass = isCompactCalcGrid
    ? 'min-h-[96px] font-mono text-[15px] sm:text-base'
    : isMath
      ? 'min-h-[112px]'
      : presentation.rows <= 2
        ? 'min-h-[64px]'
        : 'min-h-[86px]';

  return (
    <div className="space-y-3.5">
      {/* Optional quiet source caption if a redundant passage box was folded */}
      {presentation.sourceCitation && (
        <div className="flex items-center gap-2 text-sm text-amber-950 bg-amber-50/70 border border-amber-200/80 rounded-xl px-3.5 py-2">
          <BookOpen className="w-4 h-4 text-amber-700 shrink-0" />
          <span className="font-semibold">
            {presentation.sourceCitation.replace(/^ĐOẠN VĂN\s+/, 'Đoạn văn ')}
          </span>
        </div>
      )}

      {/* Quiet metadata line — zero pills, plain inline typography */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-700">
        <p className="font-bold text-slate-900">{presentation.headerTitle}</p>
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
          <span>
            Đã làm{' '}
            <strong className="text-slate-900">
              {filledCount}/{subparts.length}
            </strong>{' '}
            ý
          </span>
          {presentation.showWordCount && (
            <>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>
                Tổng <strong className="text-slate-900">{totalWords}</strong> từ
                {minWords ? ` (gợi ý tối thiểu ${minWords} từ)` : ''}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Individual sub-part writing workspaces */}
      <div
        className={
          isCompactCalcGrid
            ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
            : 'space-y-3'
        }
      >
        {subparts.map((part) => {
          const partValue = localValues[part.key] ?? '';
          const partWords = countWords(partValue);
          const inputId = `essay_${question.id}_${part.key}`;
          const copyableSentence = presentation.allowCopyStem
            ? presentation.getCopyableSentence(part)
            : null;
          const canCopyNow =
            !isChecked && Boolean(copyableSentence) && partValue.trim().length === 0;

          return (
            <div
              key={part.key}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 sm:px-4.5 sm:py-4 space-y-2.5 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-3">
                <label
                  htmlFor={inputId}
                  className={`flex items-center gap-2 text-base sm:text-[17px] ${
                    isMath && hasMathFraction(part.text) ? 'leading-[1.95]' : 'leading-snug'
                  } text-slate-900 cursor-pointer flex-1`}
                >
                  <span className="font-display font-extrabold text-sky-700 shrink-0">
                    {part.label}
                  </span>
                  <span
                    className={`font-semibold tabular-nums ${
                      isCompactCalcGrid
                        ? 'font-mono font-bold text-base sm:text-lg tracking-tight'
                        : isMath
                          ? 'font-bold'
                          : ''
                    }`}
                  >
                    {isMath ? <MathText text={part.text} /> : part.text}
                  </span>
                </label>

                <div className="flex items-center gap-2 shrink-0 pt-0.5">
                  {canCopyNow && copyableSentence && (
                    <button
                      type="button"
                      onClick={() => handlePartChange(part.key, copyableSentence)}
                      title="Chép câu gốc vào ô để đặt dấu hoặc chỉnh sửa nhanh"
                      className="inline-flex items-center gap-1 min-h-[30px] px-2.5 py-1 rounded-lg border border-sky-200 bg-sky-50/80 hover:bg-sky-100 text-xs font-bold text-sky-800 transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Chép câu để sửa</span>
                    </button>
                  )}

                  {presentation.showWordCount && (
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {partWords} từ
                    </span>
                  )}
                </div>
              </div>

              <textarea
                id={inputId}
                rows={presentation.rows}
                disabled={isChecked}
                value={partValue}
                onChange={(e) => handlePartChange(part.key, e.target.value)}
                placeholder={presentation.getPlaceholder(part)}
                className={`w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-base leading-relaxed text-slate-950 placeholder:text-slate-400 resize-y tabular-nums transition-colors focus-visible:outline-none focus-visible:bg-white focus-visible:border-sky-600 focus-visible:ring-2 focus-visible:ring-sky-200 disabled:bg-slate-100/80 disabled:text-slate-800 ${textareaHeightClass}`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
