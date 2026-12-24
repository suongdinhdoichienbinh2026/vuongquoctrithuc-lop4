import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Keyboard, MousePointerClick, RotateCcw, XCircle } from 'lucide-react';
import { GradedRubricItem } from '../../types/curriculum';
import {
  VietnameseTrangNguSelectSpec,
  extractTrangNguFromSelectedTokens,
  findPhraseTokenIndices,
} from '../../utils/vietnameseEssayUX';

interface VietnameseTrangNguSelectWorkspaceProps {
  questionId: string;
  spec: VietnameseTrangNguSelectSpec;
  stepValues: Record<string, string>;
  isChecked: boolean;
  gradedItems?: GradedRubricItem[];
  onChangeStep: (stepId: string, nextValue: string) => void;
}

/**
 * Interactive full-width word-underline workspace for Tiếng Việt "Tìm bộ phận Trạng ngữ"
 * questions (`convenient_calc`, e.g. `tv_t24_t2_b1b`).
 *
 * - Students tap directly on the words belonging to the Trạng ngữ in each sentence.
 * - Clicked words immediately display the classroom dashed amber Trạng ngữ underline.
 * - Automatically serializes the selected phrase into `stepValues[stepId]` so existing
 *   automated grading, Firestore persistence, and Admin Progress views work identically.
 */
export const VietnameseTrangNguSelectWorkspace: React.FC<
  VietnameseTrangNguSelectWorkspaceProps
> = ({ questionId, spec, stepValues, isChecked, gradedItems, onChangeStep }) => {
  const buildInitialMap = () => {
    const map: Record<string, number[]> = {};
    for (const step of spec.steps) {
      map[step.stepId] = findPhraseTokenIndices(step.tokens, stepValues[step.stepId] ?? '');
    }
    return map;
  };

  const [selectedMap, setSelectedMap] = useState<Record<string, number[]>>(buildInitialMap);
  const [manualMode, setManualMode] = useState(false);

  const lastQuestionIdRef = useRef<string>(questionId);
  const lastEmittedRef = useRef<Record<string, string>>({ ...stepValues });

  useEffect(() => {
    const questionChanged = lastQuestionIdRef.current !== questionId;
    const externalChanged = spec.steps.some(
      (st) => (stepValues[st.stepId] ?? '') !== (lastEmittedRef.current[st.stepId] ?? ''),
    );
    if (questionChanged || externalChanged) {
      lastQuestionIdRef.current = questionId;
      lastEmittedRef.current = { ...stepValues };
      setSelectedMap(buildInitialMap());
      if (questionChanged) {
        setManualMode(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId, spec, stepValues]);

  const completedCount = useMemo(
    () =>
      spec.steps.filter((st) => (stepValues[st.stepId] ?? '').trim().length > 0).length,
    [spec.steps, stepValues],
  );

  const handleToggleWord = (stepId: string, tokens: string[], tokIdx: number) => {
    if (isChecked) return;
    const current = new Set(selectedMap[stepId] ?? []);
    if (current.has(tokIdx)) {
      current.delete(tokIdx);
    } else {
      current.add(tokIdx);
    }
    const nextIndices = Array.from(current).sort((a, b) => a - b);
    const nextPhrase = extractTrangNguFromSelectedTokens(tokens, nextIndices);
    setSelectedMap((prev) => ({ ...prev, [stepId]: nextIndices }));
    lastEmittedRef.current[stepId] = nextPhrase;
    onChangeStep(stepId, nextPhrase);
  };

  const handleClearStep = (stepId: string) => {
    if (isChecked) return;
    setSelectedMap((prev) => ({ ...prev, [stepId]: [] }));
    lastEmittedRef.current[stepId] = '';
    onChangeStep(stepId, '');
  };

  const handleManualInputChange = (stepId: string, tokens: string[], nextVal: string) => {
    if (isChecked) return;
    lastEmittedRef.current[stepId] = nextVal;
    setSelectedMap((prev) => ({
      ...prev,
      [stepId]: findPhraseTokenIndices(tokens, nextVal),
    }));
    onChangeStep(stepId, nextVal);
  };

  return (
    <div className="space-y-3.5">
      {/* Calm instruction & progress bar + mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <p className="text-sm font-semibold text-slate-700 leading-snug">
          {manualMode
            ? 'Nhập trực tiếp bộ phận Trạng ngữ của từng câu vào ô bên dưới:'
            : 'Bấm trực tiếp vào từng từ thuộc bộ phận Trạng ngữ để gạch chân (bấm lại để bỏ chọn).'}
        </p>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums whitespace-nowrap">
            Đã chọn{' '}
            <strong className="text-slate-900">
              {completedCount}/{spec.steps.length}
            </strong>{' '}
            câu
          </span>

          {!isChecked && (
            <button
              type="button"
              onClick={() => setManualMode((prev) => !prev)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:border-sky-500 hover:text-sky-800 text-xs sm:text-sm font-bold text-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {manualMode ? (
                <>
                  <MousePointerClick className="w-3.5 h-3.5" />
                  <span>Bấm chọn gạch chân</span>
                </>
              ) : (
                <>
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>Tự gõ tay</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Classroom underline legend (zero static pills) */}
      {!manualMode && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm font-semibold text-slate-600">
          <span className="text-amber-950 underline decoration-amber-600 decoration-dashed decoration-2 underline-offset-[5px]">
            Trạng ngữ (từ đã bấm chọn)
          </span>
        </div>
      )}

      {/* Sentence cards */}
      <div className="space-y-3">
        {spec.steps.map((step) => {
          const val = stepValues[step.stepId] ?? '';
          const selectedIndices = selectedMap[step.stepId] ?? [];
          const selectedSet = new Set(selectedIndices);
          const gradedItem = gradedItems?.find((it) => it.id === step.stepId);
          const correctSet = new Set(
            isChecked ? findPhraseTokenIndices(step.tokens, step.displayAnswer) : [],
          );

          const cardTone = isChecked
            ? gradedItem?.isCorrect
              ? 'border-emerald-400 bg-emerald-50/50'
              : 'border-rose-400 bg-rose-50/50'
            : selectedIndices.length > 0
              ? 'border-amber-300/95 bg-white shadow-2xs'
              : 'border-slate-200 bg-white';

          return (
            <div
              key={step.stepId}
              className={`rounded-2xl border px-4 py-3.5 sm:px-5 sm:py-4 transition-colors ${cardTone}`}
            >
              {manualMode ? (
                <div className="space-y-2.5">
                  <label
                    htmlFor={`tn_manual_${step.stepId}`}
                    className="flex items-baseline gap-2.5 text-base font-bold text-slate-900 leading-relaxed"
                  >
                    {step.labelPrefix && (
                      <span className="font-display font-extrabold text-sky-700 shrink-0 min-w-[24px]">
                        {step.labelPrefix}
                      </span>
                    )}
                    <span>{step.sentence}</span>
                  </label>
                  <input
                    id={`tn_manual_${step.stepId}`}
                    type="text"
                    disabled={isChecked}
                    value={val}
                    onChange={(e) =>
                      handleManualInputChange(step.stepId, step.tokens, e.target.value)
                    }
                    placeholder={step.placeholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-300 bg-slate-50/40 text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-600 focus:outline-none disabled:bg-slate-100"
                  />
                </div>
              ) : (
                <div className="flex items-start gap-2.5 sm:gap-3">
                  {step.labelPrefix && (
                    <span className="font-display font-extrabold text-base sm:text-[17px] text-sky-700 pt-1.5 shrink-0 min-w-[24px]">
                      {step.labelPrefix}
                    </span>
                  )}

                  <div className="flex-1 min-w-0 space-y-2">
                    <div
                      className="flex flex-wrap items-center gap-x-1 gap-y-2 text-[17px] sm:text-[19px] leading-snug font-medium text-slate-900"
                      role="group"
                      aria-label={`Chọn Trạng ngữ câu ${step.labelPrefix || step.stepId}`}
                    >
                      {step.tokens.map((tok, tokIdx) => {
                        const isSelected = selectedSet.has(tokIdx);
                        const isGroundTruth = isChecked && correctSet.has(tokIdx);

                        let wordStyle = 'text-slate-900';
                        if (isChecked) {
                          if (isSelected && isGroundTruth) {
                            wordStyle =
                              'bg-emerald-100/90 text-emerald-950 underline decoration-emerald-600 decoration-dashed decoration-2 underline-offset-[5px]';
                          } else if (isSelected && !isGroundTruth) {
                            wordStyle =
                              'bg-rose-100/90 text-rose-900 underline decoration-rose-500 decoration-wavy decoration-2 underline-offset-[5px]';
                          } else if (!isSelected && isGroundTruth) {
                            wordStyle =
                              'bg-emerald-50/80 text-emerald-900 underline decoration-emerald-600 decoration-dashed decoration-2 underline-offset-[5px]';
                          }
                        } else if (isSelected) {
                          wordStyle =
                            'bg-amber-50/95 text-amber-950 underline decoration-amber-600 decoration-dashed decoration-2 underline-offset-[5px]';
                        }

                        return (
                          <button
                            key={`${step.stepId}_t_${tokIdx}`}
                            type="button"
                            disabled={isChecked}
                            aria-pressed={isSelected}
                            onClick={() => handleToggleWord(step.stepId, step.tokens, tokIdx)}
                            title={
                              isSelected
                                ? `Bỏ gạch chân Trạng ngữ cho từ "${tok}"`
                                : `Bấm để gạch chân Trạng ngữ cho từ "${tok}"`
                            }
                            className={`inline-flex items-center min-h-[38px] px-1.5 rounded-md transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                              !isChecked
                                ? isSelected
                                  ? 'hover:bg-amber-100/90'
                                  : 'hover:bg-amber-50/80 hover:underline hover:decoration-amber-400 hover:decoration-dashed hover:decoration-2 hover:underline-offset-[5px]'
                                : ''
                            } ${wordStyle}`}
                          >
                            {tok}
                          </button>
                        );
                      })}
                    </div>

                    {/* Live Readout & Controls */}
                    {val.trim().length > 0 || isChecked ? (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs sm:text-sm">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-800">
                          {isChecked && gradedItem && (
                            <span
                              className={`inline-flex items-center gap-1 font-bold ${
                                gradedItem.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {gradedItem.isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                              ) : (
                                <XCircle className="w-4 h-4 shrink-0" />
                              )}
                              <span>{gradedItem.isCorrect ? 'Chính xác' : 'Chưa đúng'}</span>
                            </span>
                          )}
                          <span>
                            <strong className="text-amber-800">Trạng ngữ đã chọn:</strong>{' '}
                            <span>{val.trim() || 'Chưa chọn'}</span>
                          </span>
                        </div>

                        {!isChecked && selectedIndices.length > 0 && (
                          <button
                            type="button"
                            onClick={() => handleClearStep(step.stepId)}
                            className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold text-slate-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Bỏ chọn</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500">
                        Bấm chọn các từ thuộc bộ phận{' '}
                        <span className="font-bold text-amber-800">Trạng ngữ</span> trong câu trên
                      </p>
                    )}
                  </div>
                </div>
              )}

              {isChecked && gradedItem && (
                <p className="mt-2 pt-2 border-t border-slate-200/70 text-sm font-medium text-slate-800">
                  Đáp án chuẩn:{' '}
                  <span className="font-bold text-emerald-800">{step.displayAnswer}</span>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
