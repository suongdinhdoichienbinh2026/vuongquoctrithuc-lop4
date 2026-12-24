import React, { useEffect, useRef, useState } from 'react';
import { Check, GripVertical, RotateCcw, X } from 'lucide-react';
import {
  ConvenientCalcAnswer,
  ConvenientCalcQuestion,
  QuestionGradeResult,
} from '../../types/curriculum';
import {
  InlinePassageToken,
  VietnameseInlineBlankSpec,
} from '../../utils/inlinePassageBlanks';

interface VietnameseInlineBlankFieldProps {
  question: ConvenientCalcQuestion;
  spec: VietnameseInlineBlankSpec;
  current: ConvenientCalcAnswer;
  isChecked: boolean;
  gradeResult?: QuestionGradeResult;
  onChangeAnswer: (answer: ConvenientCalcAnswer) => void;
}

function normalizeChoiceCompare(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function getInlineInputStyle(
  expectedText: string,
  currentValue: string,
  isCompact: boolean,
): React.CSSProperties | undefined {
  if (isCompact) return undefined;
  const baseChars = Math.max(expectedText.trim().length, currentValue.trim().length, 8);
  const targetCh = Math.min(Math.max(baseChars + 3, 10), 34);
  return {
    width: `${targetCh}ch`,
    maxWidth: '100%',
  };
}

export const VietnameseInlineBlankField: React.FC<VietnameseInlineBlankFieldProps> = ({
  question,
  spec,
  current,
  isChecked,
  gradeResult,
  onChangeAnswer,
}) => {
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [activeStepId, setActiveStepId] = useState<string>(question.steps[0]?.id ?? '');
  const [draggedChoiceValue, setDraggedChoiceValue] = useState<string | null>(null);
  const [dragOverStepId, setDragOverStepId] = useState<string | null>(null);

  useEffect(() => {
    setActiveStepId(question.steps[0]?.id ?? '');
    setDraggedChoiceValue(null);
    setDragOverStepId(null);
  }, [question.id, question.steps]);

  const updateStepValue = (stepId: string, nextValue: string) => {
    onChangeAnswer({
      kind: 'convenient_calc',
      stepValues: { ...current.stepValues, [stepId]: nextValue },
      freeText: current.freeText,
    });
  };

  const focusStep = (stepId: string) => {
    setActiveStepId(stepId);
    const el = inputRefs.current[stepId];
    if (el) {
      el.focus();
      const len = el.value.length;
      try {
        el.setSelectionRange(len, len);
      } catch {
        // Ignore selection errors on unsupported input states
      }
    }
  };

  const findNextStepId = (fromStepId: string, nextValues: Record<string, string>): string | null => {
    const idx = question.steps.findIndex((s) => s.id === fromStepId);
    if (idx === -1) return question.steps[0]?.id ?? null;

    // Prefer next empty blank after current
    for (let i = idx + 1; i < question.steps.length; i++) {
      const candidate = question.steps[i];
      if (!(nextValues[candidate.id] ?? '').trim()) {
        return candidate.id;
      }
    }
    // Wrap around to any earlier empty blank
    for (let i = 0; i < idx; i++) {
      const candidate = question.steps[i];
      if (!(nextValues[candidate.id] ?? '').trim()) {
        return candidate.id;
      }
    }
    // Fallback: sequential next blank
    if (idx + 1 < question.steps.length) {
      return question.steps[idx + 1].id;
    }
    return null;
  };

  const handleQuickPick = (choiceValue: string) => {
    if (isChecked) return;

    // Choose currently active blank if valid; otherwise first empty blank
    const activeExists = question.steps.some((s) => s.id === activeStepId);
    let targetId = activeExists ? activeStepId : '';
    if (!targetId) {
      const firstEmpty = question.steps.find((s) => !(current.stepValues[s.id] ?? '').trim());
      targetId = firstEmpty?.id ?? question.steps[0]?.id ?? '';
    }
    if (!targetId) return;

    const nextStepValues = { ...current.stepValues, [targetId]: choiceValue };
    onChangeAnswer({
      kind: 'convenient_calc',
      stepValues: nextStepValues,
      freeText: current.freeText,
    });

    const nextId = findNextStepId(targetId, nextStepValues);
    if (nextId) {
      requestAnimationFrame(() => focusStep(nextId));
    } else {
      requestAnimationFrame(() => focusStep(targetId));
    }
  };

  const handleDropIntoBlank = (
    e: React.DragEvent<HTMLElement>,
    stepId: string,
  ) => {
    if (isChecked) return;
    e.preventDefault();
    e.stopPropagation();
    const droppedValue =
      e.dataTransfer.getData('application/x-tv-inline-blank') ||
      draggedChoiceValue ||
      e.dataTransfer.getData('text/plain');
    setDragOverStepId(null);
    setDraggedChoiceValue(null);
    if (!droppedValue) return;

    const nextStepValues = { ...current.stepValues, [stepId]: droppedValue };
    onChangeAnswer({
      kind: 'convenient_calc',
      stepValues: nextStepValues,
      freeText: current.freeText,
    });

    const nextId = findNextStepId(stepId, nextStepValues);
    if (nextId) {
      requestAnimationFrame(() => focusStep(nextId));
    } else {
      requestAnimationFrame(() => focusStep(stepId));
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    stepIndex: number,
  ) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const nextStep = question.steps[stepIndex + 1];
      if (nextStep) {
        focusStep(nextStep.id);
      }
    }
  };

  const handleClearAll = () => {
    if (isChecked) return;
    onChangeAnswer({
      kind: 'convenient_calc',
      stepValues: {},
      freeText: current.freeText,
    });
    if (question.steps[0]) {
      requestAnimationFrame(() => focusStep(question.steps[0].id));
    }
  };

  const filledCount = question.steps.filter(
    (s) => (current.stepValues[s.id] ?? '').trim().length > 0,
  ).length;

  const usedNormalizedValues = new Set(
    Object.values(current.stepValues)
      .map(normalizeChoiceCompare)
      .filter(Boolean),
  );

  const renderInlineBlank = (
    token: Extract<InlinePassageToken, { type: 'blank' }>,
    key: string,
  ) => {
    const step = question.steps[token.stepIndex];
    if (!step) return null;

    const val = current.stepValues[step.id] ?? '';
    const gradedItem = gradeResult?.items.find((it) => it.id === step.id);
    const isActive = !isChecked && activeStepId === step.id;
    const isDragOver = !isChecked && dragOverStepId === step.id;
    const isCorrect = Boolean(isChecked && gradedItem?.isCorrect);
    const isWrong = Boolean(isChecked && gradedItem && !gradedItem.isCorrect);

    const stateClasses = isCorrect
      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
      : isWrong
        ? 'bg-rose-50 border-rose-500 text-rose-950'
        : isDragOver
          ? 'bg-sky-100 border-sky-600 text-sky-950 ring-2 ring-sky-300 shadow-xs'
          : isActive
            ? 'bg-white border-sky-600 text-slate-950 ring-2 ring-sky-200 shadow-xs'
            : val.trim()
              ? 'bg-sky-50/70 border-sky-400 text-slate-950 hover:border-sky-500'
              : 'bg-white border-slate-400/90 text-slate-950 hover:border-sky-500';

    const spacingClasses = token.attachedToNextWord
      ? 'ml-1 mr-0.5'
      : spec.isPunctuationMode
        ? 'mx-1'
        : 'mx-1.5';

    const sizeClasses = spec.isCompactInput
      ? 'w-11 sm:w-12 h-9 sm:h-10 px-1 text-center text-lg sm:text-xl font-extrabold'
      : 'min-h-[38px] px-2.5 py-1 text-base sm:text-[17px] font-bold';

    return (
      <span
        key={key}
        onDragOver={(e) => {
          if (isChecked) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'copy';
          if (dragOverStepId !== step.id) setDragOverStepId(step.id);
        }}
        onDragLeave={() => {
          if (dragOverStepId === step.id) setDragOverStepId(null);
        }}
        onDrop={(e) => handleDropIntoBlank(e, step.id)}
        className={`inline-flex items-baseline flex-wrap gap-1 align-baseline ${spacingClasses} my-0.5`}
      >
        <span className="relative inline-flex items-center">
          <input
            ref={(el) => {
              inputRefs.current[step.id] = el;
            }}
            id={`cc_${step.id}`}
            type="text"
            aria-label={step.label || `Ô trống ${token.stepIndex + 1}`}
            disabled={isChecked}
            value={val}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={spec.isPunctuationMode ? 4 : 80}
            placeholder={token.slotLabel}
            style={getInlineInputStyle(step.displayAnswer, val, spec.isCompactInput)}
            onFocus={() => setActiveStepId(step.id)}
            onChange={(e) => updateStepValue(step.id, e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, token.stepIndex)}
            onDragOver={(e) => {
              if (isChecked) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = 'copy';
              if (dragOverStepId !== step.id) setDragOverStepId(step.id);
            }}
            onDrop={(e) => handleDropIntoBlank(e, step.id)}
            className={`rounded-lg border-2 font-sans transition-all focus:outline-none placeholder:text-slate-400 placeholder:font-semibold placeholder:text-xs sm:placeholder:text-sm disabled:cursor-default ${sizeClasses} ${stateClasses}`}
          />
          {isCorrect && (
            <span
              aria-label="Đúng"
              className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-600 text-white shrink-0"
            >
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
            </span>
          )}
          {isWrong && (
            <span
              aria-label="Chưa đúng"
              className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-rose-600 text-white shrink-0"
            >
              <X className="w-3.5 h-3.5" strokeWidth={3} />
            </span>
          )}
        </span>

        {isWrong && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 border border-emerald-300 text-emerald-950 text-xs sm:text-sm font-bold leading-tight">
            <span aria-hidden="true">→</span>
            <span>{step.displayAnswer}</span>
          </span>
        )}
      </span>
    );
  };

  const renderTokenStream = (tokens: InlinePassageToken[], keyPrefix: string) =>
    tokens.map((token, idx) =>
      token.type === 'text' ? (
        <React.Fragment key={`${keyPrefix}_t_${idx}`}>{token.text}</React.Fragment>
      ) : (
        renderInlineBlank(token, `${keyPrefix}_b_${token.stepId}_${idx}`)
      ),
    );

  const quickBarHeading = spec.isPunctuationMode
    ? 'Kéo thả dấu câu vào ô trống, bấm chọn nhanh hoặc gõ trực tiếp:'
    : spec.isCompactInput
      ? 'Kéo thả âm đầu vào ô trống, bấm chọn nhanh hoặc gõ trực tiếp:'
      : 'Kho từ gợi ý — kéo thả vào ô trống, bấm chọn hoặc gõ trực tiếp:';

  return (
    <div className="space-y-4">
      {/* Quick-Pick Bar (Punctuation / Consonants / Word Bank) */}
      {spec.quickChoices.length > 0 && (
        <div className="rounded-2xl bg-slate-50 border border-slate-200/90 px-4 py-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-bold text-slate-700">
              {quickBarHeading}
            </p>
            <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
              <span className="tabular-nums">
                Đã điền {filledCount}/{question.steps.length} ô
              </span>
              {!isChecked && filledCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-rose-700 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Xoá hết</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {spec.quickChoices.map((choice) => {
              const isUsed =
                spec.uniqueQuickChoices &&
                usedNormalizedValues.has(normalizeChoiceCompare(choice.value));

              return (
                <button
                  key={`${choice.value}_${choice.label}`}
                  type="button"
                  disabled={isChecked}
                  draggable={!isChecked}
                  onDragStart={(e) => {
                    if (isChecked) return;
                    e.dataTransfer.setData('application/x-tv-inline-blank', choice.value);
                    e.dataTransfer.setData('text/plain', choice.value);
                    e.dataTransfer.effectAllowed = 'copy';
                    setDraggedChoiceValue(choice.value);
                  }}
                  onDragEnd={() => {
                    setDraggedChoiceValue(null);
                    setDragOverStepId(null);
                  }}
                  onClick={() => handleQuickPick(choice.value)}
                  className={`min-h-[40px] rounded-xl border-2 font-sans font-bold transition-all select-none cursor-grab active:cursor-grabbing disabled:cursor-default disabled:opacity-60 inline-flex items-center justify-center gap-1.5 ${
                    draggedChoiceValue === choice.value ? 'opacity-60 scale-[0.98]' : ''
                  } ${
                    spec.isPunctuationMode
                      ? 'px-3.5 py-1.5 bg-white border-slate-300 hover:border-sky-600 hover:bg-sky-50 text-slate-950 shadow-2xs'
                      : spec.isCompactInput
                        ? 'min-w-[46px] px-3.5 py-1.5 text-lg bg-white border-slate-300 hover:border-sky-600 hover:bg-sky-50 text-slate-950 shadow-2xs'
                        : isUsed
                          ? 'px-3 py-1.5 text-sm sm:text-base bg-slate-100 border-slate-200 text-slate-500 line-through decoration-slate-400 hover:border-sky-400 hover:text-slate-800'
                          : 'px-3.5 py-1.5 text-sm sm:text-base bg-white border-slate-300 hover:border-sky-600 hover:bg-sky-50 text-slate-900 shadow-2xs'
                  }`}
                >
                  {!isChecked && !spec.isCompactInput && (
                    <GripVertical className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                  <span className={spec.isPunctuationMode ? 'text-xl leading-none font-extrabold text-sky-900' : ''}>
                    {choice.label}
                  </span>
                  {choice.hint && (
                    <span className="text-xs font-semibold text-slate-600">
                      {choice.hint}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode A: Interactive Flowing Vietnamese Passage */}
      {spec.mode === 'passage' && (
        <div className="reading-paper-surface rounded-2xl p-5 sm:p-6 space-y-3.5">
          {spec.headingLines.length > 0 && (
            <div className="pb-2 border-b border-amber-200/80 space-y-1">
              {spec.headingLines.map((heading, idx) => (
                <p
                  key={idx}
                  className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-amber-950/85"
                >
                  {heading}
                </p>
              ))}
            </div>
          )}

          <div className="space-y-3 text-base sm:text-[18px] leading-[2.45] sm:leading-[2.55] text-slate-900 font-medium">
            {spec.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="m-0">
                {renderTokenStream(para.tokens, `p${pIdx}`)}
              </p>
            ))}
          </div>

          {!isChecked && spec.quickChoices.length === 0 && (
            <div className="pt-2 border-t border-amber-200/70 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>Nhấn trực tiếp vào từng ô trống trong đoạn văn để điền (nhấn Enter để sang ô kế tiếp).</span>
              <span className="tabular-nums shrink-0 ml-2">
                {filledCount}/{question.steps.length} ô
              </span>
            </div>
          )}
        </div>
      )}

      {/* Mode B: Individual Vietnamese Sentences with Inline Blanks */}
      {spec.mode === 'step_sentences' && (
        <div className="space-y-3">
          {spec.sentenceRows.map((row) => {
            const gradedItem = gradeResult?.items.find((it) => it.id === row.stepId);
            const rowState = isChecked
              ? gradedItem?.isCorrect
                ? 'bg-emerald-50/60 border-emerald-300'
                : 'bg-rose-50/60 border-rose-300'
              : activeStepId === row.stepId
                ? 'bg-white border-sky-400 shadow-xs'
                : 'bg-white border-slate-200/90 hover:border-sky-300';

            return (
              <div
                key={row.stepId}
                className={`rounded-2xl border-2 px-4 py-3.5 sm:px-5 sm:py-4 text-base sm:text-[18px] leading-[2.35] text-slate-900 font-medium transition-colors ${rowState}`}
              >
                {renderTokenStream(row.tokens, `row_${row.stepId}`)}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
