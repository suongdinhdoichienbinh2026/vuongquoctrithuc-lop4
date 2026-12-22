import React, { useEffect, useRef, useState } from 'react';
import {
  EssaySubpart,
  parseEssaySubparts,
  serializeEssaySubparts,
} from '../../utils/essaySubparts';

interface MultiPartEssayWorkspaceProps {
  questionId: string;
  subjectId: string;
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
 */
export const MultiPartEssayWorkspace: React.FC<MultiPartEssayWorkspaceProps> = ({
  questionId,
  subjectId,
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
  const lastQuestionIdRef = useRef<string>(questionId);

  // Re-hydrate local per-part boxes when switching questions or when valueText changes externally
  useEffect(() => {
    const questionChanged = lastQuestionIdRef.current !== questionId;
    const externalTextChange = valueText !== lastSerializedRef.current;
    if (questionChanged || externalTextChange) {
      lastQuestionIdRef.current = questionId;
      lastSerializedRef.current = valueText;
      setLocalValues(parseEssaySubparts(valueText, subparts));
    }
  }, [questionId, subparts, valueText]);

  const handlePartChange = (key: string, nextPartValue: string) => {
    const nextValues = { ...localValues, [key]: nextPartValue };
    setLocalValues(nextValues);
    const serialized = serializeEssaySubparts(subparts, nextValues);
    lastSerializedRef.current = serialized;
    onChangeText(serialized);
  };

  const isMath = subjectId === 'toan' || subjectId === 'toan_violympic';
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

  return (
    <div className="space-y-4">
      {/* Quiet metadata line — zero pills, plain inline typography */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-700">
        <p className="font-bold text-slate-900">
          Trình bày bài làm vào từng ô tự luận dưới đây:
        </p>
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
          <span>
            Đã làm{' '}
            <strong className="text-slate-900">
              {filledCount}/{subparts.length}
            </strong>{' '}
            ý
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            Tổng <strong className="text-slate-900">{totalWords}</strong> từ
            {minWords ? ` (gợi ý tối thiểu ${minWords} từ)` : ''}
          </span>
        </div>
      </div>

      {/* Individual sub-part writing workspaces */}
      <div
        className={
          isCompactCalcGrid
            ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
            : 'space-y-4'
        }
      >
        {subparts.map((part) => {
          const partValue = localValues[part.key] ?? '';
          const partWords = countWords(partValue);
          const inputId = `essay_${questionId}_${part.key}`;

          return (
            <div
              key={part.key}
              className="rounded-2xl border border-slate-200 bg-slate-50/65 p-4 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-3">
                <label
                  htmlFor={inputId}
                  className="flex items-baseline gap-2 text-base sm:text-[17px] leading-snug text-slate-900 cursor-pointer flex-1"
                >
                  <span className="font-display font-extrabold text-sky-700 shrink-0">
                    {part.label}
                  </span>
                  <span
                    className={`font-bold tabular-nums ${
                      isCompactCalcGrid ? 'font-mono text-base sm:text-lg tracking-tight' : ''
                    }`}
                  >
                    {part.text}
                  </span>
                </label>

                <span className="text-xs font-semibold text-slate-500 tabular-nums shrink-0 pt-0.5">
                  {partWords} từ
                </span>
              </div>

              <textarea
                id={inputId}
                rows={isCompactCalcGrid ? 3 : 4}
                disabled={isChecked}
                value={partValue}
                onChange={(e) => handlePartChange(part.key, e.target.value)}
                placeholder={
                  isCompactCalcGrid
                    ? `Trình bày các bước tính và kết quả câu ${part.label} vào đây...`
                    : isMath
                      ? `Viết lời giải, phép tính và đáp số câu ${part.label} vào đây...`
                      : `Viết câu trả lời ý ${part.label} vào đây...`
                }
                className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base leading-relaxed text-slate-950 placeholder:text-slate-400 resize-y tabular-nums transition-colors focus-visible:outline-none focus-visible:border-sky-600 focus-visible:ring-2 focus-visible:ring-sky-200 disabled:bg-slate-100/80 disabled:text-slate-800 ${
                  isCompactCalcGrid
                    ? 'min-h-[96px] font-mono text-[15px] sm:text-base'
                    : 'min-h-[112px]'
                } border-slate-300`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
