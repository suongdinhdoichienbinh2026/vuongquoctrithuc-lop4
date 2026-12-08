import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  GripVertical,
  RotateCcw,
  Link2,
  Unlink,
  ZoomIn,
} from 'lucide-react';
import { ImageZoomModal } from './ImageZoomModal';
import {
  ConvenientCalcAnswer,
  DragDropAnswer,
  EssayAnswer,
  MatchingPairsAnswer,
  MultiPartChoiceAnswer,
  MultipleChoiceAnswer,
  Question,
  QuestionGradeResult,
  SentenceOrderAnswer,
  UserAnswer,
  VerticalMathAnswer,
  WordProblemAnswer,
} from '../../types/curriculum';
import {
  buildSentenceFromIndices,
  isFreeFormConvenientCalc,
} from '../../utils/gradingEngine';
import { VerticalMathDisplay } from './VerticalMathDisplay';

/**
 * Splits multi-part expressions (e.g. "a) ... | b) ..." or "a) ...\nb) ...")
 * into separate lines so sub-questions a), b), c), d) never share the same row.
 */
function splitSubPartLines(raw: string): string[] {
  const normalized = raw
    .replace(/\s*\|\s*(?=[a-d]\))/gi, '\n')
    .replace(/\s+(?=[b-d]\)\s)/g, (match, offset, full) => {
      // Only break before b)/c)/d) when an earlier a) exists in the string
      return /\ba\)\s/.test(full.slice(0, offset)) ? '\n' : match;
    });
  return normalized
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

interface QuestionRendererProps {
  question: Question;
  answer?: UserAnswer;
  optionOrder?: string[];
  isChecked: boolean;
  gradeResult?: QuestionGradeResult;
  onChangeAnswer: (next: UserAnswer) => void;
  onZoomImage?: (imageUrl: string, caption?: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

const PAIR_BADGE_COLORS = [
  'bg-indigo-600 text-white border-indigo-700',
  'bg-emerald-600 text-white border-emerald-700',
  'bg-amber-500 text-white border-amber-600',
  'bg-rose-600 text-white border-rose-700',
  'bg-sky-600 text-white border-sky-700',
  'bg-violet-600 text-white border-violet-700',
];

function deterministicShuffleIds(ids: string[], seedStr: string): string[] {
  const arr = [...ids];
  let seed = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed ^= seedStr.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Avoid identical order when there are at least 2 items
  if (arr.length > 1 && arr.every((id, i) => id === ids[i])) {
    const first = arr.shift();
    if (first !== undefined) arr.push(first);
  }
  return arr;
}

export const QuestionRenderer: React.FC<QuestionRendererProps> = ({
  question,
  answer,
  optionOrder,
  isChecked,
  gradeResult,
  onChangeAnswer,
  onZoomImage,
}) => {
  const [selectedDragItemId, setSelectedDragItemId] = useState<string | null>(null);
  const [selectedMatchLeftId, setSelectedMatchLeftId] = useState<string | null>(null);
  const [localZoom, setLocalZoom] = useState<{ url: string; caption?: string } | null>(null);

  const openZoom = (url: string, caption?: string) => {
    if (onZoomImage) {
      onZoomImage(url, caption);
    } else {
      setLocalZoom({ url, caption });
    }
  };

  const orderedRightPairIds = useMemo(() => {
    if (question.type !== 'matching_pairs') return [];
    if (optionOrder && optionOrder.length === question.pairs.length) {
      return optionOrder;
    }
    if (question.rightOrder && question.rightOrder.length === question.pairs.length) {
      return question.rightOrder;
    }
    return deterministicShuffleIds(
      question.pairs.map((p) => p.id),
      question.id,
    );
  }, [optionOrder, question]);

  // =========================================================================
  // 1. Multiple Choice (supports both text options and picture-choice grids)
  // =========================================================================
  if (question.type === 'multiple_choice') {
    const selectedId =
      answer?.kind === 'multiple_choice' ? answer.selectedOptionId : '';
    const orderedOptions = optionOrder
      ? optionOrder
          .map((id) => question.options.find((o) => o.id === id))
          .filter((o): o is NonNullable<typeof o> => Boolean(o))
      : question.options;
    const hasOptionImages = orderedOptions.some((o) => Boolean(o.imageUrl));

    return (
      <div
        className={
          hasOptionImages
            ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
            : 'space-y-3.5'
        }
      >
        {orderedOptions.map((opt, idx) => {
          const isSelected = selectedId === opt.id;
          const isCorrectOption = opt.id === question.correctOptionId;

          let containerStyle =
            'bg-white border-slate-300 hover:border-sky-500 hover:bg-sky-50/60 text-slate-900';
          if (isChecked) {
            if (isCorrectOption) {
              containerStyle =
                'bg-emerald-50 border-emerald-600 text-emerald-950';
            } else if (isSelected && !isCorrectOption) {
              containerStyle = 'bg-rose-50 border-rose-500 text-rose-950';
            } else {
              containerStyle = 'bg-slate-50 border-slate-200 text-slate-600';
            }
          } else if (isSelected) {
            containerStyle = 'bg-sky-50 border-sky-600 text-sky-950 shadow-sm';
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isChecked}
              onClick={() =>
                onChangeAnswer({
                  kind: 'multiple_choice',
                  selectedOptionId: opt.id,
                } as MultipleChoiceAnswer)
              }
              className={`w-full rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default ${
                hasOptionImages
                  ? 'p-4 flex flex-col gap-3'
                  : 'min-h-[60px] px-4 sm:px-5 py-4 flex items-center gap-4'
              } ${containerStyle}`}
            >
              {opt.imageUrl && (
                <div className="relative w-full h-44 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden p-2">
                  <img
                    src={opt.imageUrl}
                    alt={opt.text || `Phương án ${OPTION_LETTERS[idx] ?? idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain rounded-lg"
                  />
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      openZoom(
                        opt.imageUrl!,
                        opt.text || `Phương án ${OPTION_LETTERS[idx] ?? idx + 1}`,
                      );
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        openZoom(
                          opt.imageUrl!,
                          opt.text || `Phương án ${OPTION_LETTERS[idx] ?? idx + 1}`,
                        );
                      }
                    }}
                    title="Phóng to hình"
                    className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/75 hover:bg-sky-700 text-white text-xs font-bold cursor-zoom-in transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Phóng to</span>
                  </span>
                </div>
              )}
              <div className="w-full flex items-center gap-3.5">
                <span
                  className={`w-10 h-10 rounded-xl font-mono text-base font-bold flex items-center justify-center shrink-0 ${
                    isChecked && isCorrectOption
                      ? 'bg-emerald-600 text-white'
                      : isChecked && isSelected && !isCorrectOption
                        ? 'bg-rose-600 text-white'
                        : isSelected
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-800 border border-slate-200'
                  }`}
                >
                  {OPTION_LETTERS[idx] ?? idx + 1}
                </span>
                <span className="flex-1 text-base sm:text-lg font-medium leading-relaxed">
                  {opt.text}
                </span>
                {isChecked && isCorrectOption && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Đúng</span>
                  </span>
                )}
                {isChecked && isSelected && !isCorrectOption && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-700 shrink-0">
                    <XCircle className="w-5 h-5" />
                    <span>Chưa đúng</span>
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  // =========================================================================
  // 2. Multi-Part True/False Statements
  // =========================================================================
  if (question.type === 'multi_part_choice') {
    const selections =
      answer?.kind === 'multi_part_choice' ? answer.selections : {};
    const trueLabel =
      question.trueLabel ?? (question.subjectId === 'tieng_anh' ? 'True' : 'Đúng');
    const falseLabel =
      question.falseLabel ?? (question.subjectId === 'tieng_anh' ? 'False' : 'Sai');

    const handlePick = (stmtId: string, val: boolean) => {
      onChangeAnswer({
        kind: 'multi_part_choice',
        selections: { ...selections, [stmtId]: val },
      } as MultiPartChoiceAnswer);
    };

    return (
      <div className="space-y-3.5">
        {question.statements.map((stmt) => {
          const picked = selections[stmt.id];
          const isCorrect = picked === stmt.isTrue;
          return (
            <div
              key={stmt.id}
              className={`rounded-2xl border-2 p-4 sm:p-5 transition-colors ${
                isChecked
                  ? isCorrect
                    ? 'bg-emerald-50/80 border-emerald-400'
                    : 'bg-rose-50/80 border-rose-400'
                  : 'bg-white border-slate-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-base sm:text-lg text-slate-900 leading-relaxed flex-1 font-medium">
                  <span className="font-mono font-bold text-sky-800 mr-2">
                    {stmt.label})
                  </span>
                  {stmt.text}
                </p>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    disabled={isChecked}
                    onClick={() => handlePick(stmt.id, true)}
                    className={`min-w-[88px] min-h-[44px] px-4 py-2.5 rounded-xl border-2 text-sm sm:text-base font-bold transition-colors cursor-pointer disabled:cursor-default ${
                      picked === true
                        ? 'bg-sky-600 border-sky-700 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-800 hover:border-sky-500'
                    }`}
                  >
                    {trueLabel}
                  </button>
                  <button
                    type="button"
                    disabled={isChecked}
                    onClick={() => handlePick(stmt.id, false)}
                    className={`min-w-[88px] min-h-[44px] px-4 py-2.5 rounded-xl border-2 text-sm sm:text-base font-bold transition-colors cursor-pointer disabled:cursor-default ${
                      picked === false
                        ? 'bg-sky-600 border-sky-700 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-800 hover:border-sky-500'
                    }`}
                  >
                    {falseLabel}
                  </button>
                </div>
              </div>

              {isChecked && (
                <div className="mt-3.5 pt-3 border-t border-slate-200 flex items-start gap-2.5 text-sm sm:text-base">
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="text-slate-800 leading-relaxed">
                    <span className="font-bold">
                      Đáp án: {stmt.isTrue ? trueLabel : falseLabel} ({isCorrect ? `+${stmt.points}` : '0'}/{stmt.points} điểm)
                    </span>{' '}
                    — {stmt.explanation}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // =========================================================================
  // 3. Vertical Math (Đặt tính rồi tính — chỉ hiển thị ô nhập nhanh kết quả)
  // =========================================================================
  if (question.type === 'vertical_math') {
    const current: VerticalMathAnswer =
      answer?.kind === 'vertical_math'
        ? answer
        : { kind: 'vertical_math', alignmentIndex: null, resultText: '' };

    return (
      <div className="space-y-5">
        <div className="rounded-2xl bg-sky-50/70 border-2 border-sky-200 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
          <div className="bg-white border-2 border-slate-300 rounded-2xl px-7 py-5 min-w-[230px] flex items-center justify-center shadow-xs">
            <VerticalMathDisplay
              operandA={question.operandA}
              operandB={question.operandB}
              operator={question.operator}
              mode="preview"
              liveInput={current.resultText}
              theme="light"
            />
          </div>

          <div className="w-full sm:max-w-xs space-y-2.5">
            <label
              htmlFor={`vm_res_${question.id}`}
              className="block text-base sm:text-lg font-bold text-slate-900"
            >
              Nhập nhanh kết quả:
            </label>
            <input
              id={`vm_res_${question.id}`}
              type="text"
              inputMode="decimal"
              disabled={isChecked}
              value={current.resultText}
              onChange={(e) =>
                onChangeAnswer({
                  kind: 'vertical_math',
                  alignmentIndex: null,
                  resultText: e.target.value,
                })
              }
              placeholder="Nhập kết quả..."
              className="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-400 bg-white font-mono text-xl sm:text-2xl font-bold text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100"
            />
          </div>
        </div>

        {/* Verified Vertical Working Steps after checking */}
        {isChecked && (
          <div className="rounded-2xl bg-slate-900 text-slate-50 p-5 sm:p-6 overflow-x-auto">
            <p className="text-sm font-sans font-bold text-sky-300 mb-3">
              Bài đặt tính mẫu:
            </p>
            <div className="pl-2">
              <VerticalMathDisplay
                operandA={question.operandA}
                operandB={question.operandB}
                operator={question.operator}
                mode="solution"
                theme="dark"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 4. Convenient Calculation / Unit Conversion & Sort-Round
  // =========================================================================
  if (question.type === 'convenient_calc') {
    const current: ConvenientCalcAnswer =
      answer?.kind === 'convenient_calc'
        ? answer
        : { kind: 'convenient_calc', stepValues: {}, freeText: '' };

    const isFreeForm = isFreeFormConvenientCalc(question);

    if (isFreeForm) {
      return (
        <div className="space-y-4">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 px-5 py-5 text-center">
            <p className="text-sm font-bold text-sky-800 mb-1.5">Biểu thức cần tính</p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              {question.expression}
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor={`cc_free_${question.id}`}
              className="block text-base font-bold text-slate-900"
            >
              Khung làm bài của con:
            </label>
            <textarea
              id={`cc_free_${question.id}`}
              rows={5}
              disabled={isChecked}
              value={current.freeText ?? ''}
              onChange={(e) =>
                onChangeAnswer({
                  kind: 'convenient_calc',
                  stepValues: current.stepValues,
                  freeText: e.target.value,
                })
              }
              placeholder="Trình bày cách làm và kết quả vào đây..."
              className="w-full rounded-2xl border-2 border-slate-400 bg-white px-4 py-3.5 font-mono text-base sm:text-lg leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100 resize-y"
            />
          </div>

          {isChecked && (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 sm:p-5 space-y-2">
              <p className="text-sm sm:text-base font-bold text-emerald-900">
                Bài giải tham khảo:
              </p>
              <div className="font-mono text-base sm:text-lg font-semibold text-emerald-950 space-y-1">
                <div>{question.expression}</div>
                {question.steps.map((st) => (
                  <div key={st.id}>= {st.displayAnswer}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    // Multi-part fill-in items (Ý a / Ý b: đổi đơn vị đo, sắp xếp & làm tròn, hoặc Tiếng Anh tự luận điền từ / gạch chân lỗi sai)
    const updateStep = (stepId: string, val: string) => {
      onChangeAnswer({
        kind: 'convenient_calc',
        stepValues: { ...current.stepValues, [stepId]: val },
        freeText: current.freeText,
      });
    };

    const isEnglishFill = question.subjectId === 'tieng_anh';
    const hasExpression = question.expression.trim().length > 0;
    const expressionLines = hasExpression ? splitSubPartLines(question.expression) : [];
    const underlineTokens = question.underlineSentence
      ? question.underlineSentence.trim().split(/\s+/)
      : [];
    const mistakeStepId = question.steps[0]?.id;
    const currentMistakeVal = (mistakeStepId ? current.stepValues[mistakeStepId] : '') ?? '';
    const cleanTokenWord = (tok: string) => tok.replace(/^[.,!?;:"'()]+|[.,!?;:"'()]+$/g, '');

    return (
      <div className="space-y-4">
        {question.underlineSentence && underlineTokens.length > 0 && (
          <div className="rounded-2xl bg-rose-50/70 border-2 border-rose-200 p-4 sm:p-5 space-y-3">
            <p className="text-sm font-bold text-rose-900">
              Bấm trực tiếp vào từ bị sai trong câu dưới đây để gạch chân (Underline the mistake):
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {underlineTokens.map((tok, idx) => {
                const bare = cleanTokenWord(tok);
                const isSelectedWord =
                  currentMistakeVal.trim().length > 0 &&
                  cleanTokenWord(currentMistakeVal.trim()).toLowerCase() === bare.toLowerCase();
                return (
                  <button
                    key={`${tok}_${idx}`}
                    type="button"
                    disabled={isChecked}
                    onClick={() => {
                      if (!mistakeStepId || isChecked) return;
                      updateStep(mistakeStepId, bare);
                    }}
                    className={`px-3 py-2 rounded-xl border-2 text-lg sm:text-xl font-bold transition-all cursor-pointer disabled:cursor-default ${
                      isSelectedWord
                        ? 'bg-rose-100 border-rose-500 text-rose-800 underline decoration-rose-600 decoration-wavy decoration-2 underline-offset-4 shadow-xs'
                        : 'bg-white border-slate-300 text-slate-900 hover:border-rose-400 hover:bg-rose-50/60'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {hasExpression && !question.underlineSentence && (
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 px-5 py-4">
            {expressionLines.length > 1 ? (
              <div
                className={`flex flex-col items-start gap-2.5 w-fit mx-auto text-left text-lg sm:text-xl font-bold text-slate-900 leading-relaxed ${
                  isEnglishFill && !question.expression.includes('__')
                    ? 'font-sans'
                    : 'font-mono tabular-nums tracking-wider'
                }`}
              >
                {expressionLines.map((line, idx) => (
                  <p key={idx} className="m-0">
                    {line}
                  </p>
                ))}
              </div>
            ) : (
              <p
                className={`text-center text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed ${
                  isEnglishFill && !question.expression.includes('__')
                    ? 'font-sans'
                    : 'font-mono tabular-nums tracking-wider'
                }`}
              >
                {question.expression}
              </p>
            )}
          </div>
        )}

        <div className="space-y-3.5">
          {question.steps.map((step) => {
            const val = current.stepValues[step.id] ?? '';
            const gradedItem = gradeResult?.items.find((it) => it.id === step.id);
            return (
              <div
                key={step.id}
                className={`rounded-2xl border-2 p-4 sm:p-5 ${
                  isChecked
                    ? gradedItem?.isCorrect
                      ? 'bg-emerald-50/80 border-emerald-400'
                      : 'bg-rose-50/80 border-rose-400'
                    : 'bg-white border-slate-300'
                }`}
              >
                <label
                  htmlFor={`cc_${step.id}`}
                  className="block text-base font-bold text-slate-900 mb-2.5"
                >
                  {step.label}
                </label>
                <input
                  id={`cc_${step.id}`}
                  type="text"
                  disabled={isChecked}
                  value={val}
                  onChange={(e) => updateStep(step.id, e.target.value)}
                  placeholder={step.placeholder}
                  className={`w-full px-4 py-3 rounded-xl border-2 border-slate-400 bg-white text-base sm:text-lg font-semibold text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100 ${
                    isEnglishFill ? 'font-sans' : 'font-mono'
                  }`}
                />
                {isChecked && gradedItem && (
                  <p className="mt-2.5 text-sm sm:text-base font-medium text-slate-800">
                    Đáp án chuẩn:{' '}
                    <span
                      className={`font-bold text-emerald-800 ${
                        isEnglishFill ? 'font-sans' : 'font-mono'
                      }`}
                    >
                      {step.displayAnswer}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 5. Drag & Drop (Desktop Drag + Mobile/Tablet Tap-to-Place)
  // =========================================================================
  if (question.type === 'drag_drop') {
    const current: DragDropAnswer =
      answer?.kind === 'drag_drop'
        ? answer
        : { kind: 'drag_drop', placements: {} };

    const placeItemInZone = (itemId: string, zoneId: string) => {
      if (isChecked) return;
      onChangeAnswer({
        kind: 'drag_drop',
        placements: { ...current.placements, [itemId]: zoneId },
      });
      setSelectedDragItemId(null);
    };

    const removeItemFromZone = (itemId: string) => {
      if (isChecked) return;
      const next = { ...current.placements };
      delete next[itemId];
      onChangeAnswer({ kind: 'drag_drop', placements: next });
    };

    const unplacedItems = question.items.filter(
      (item) => !current.placements[item.id],
    );

    return (
      <div className="space-y-5">
        <p className="text-base text-slate-700 font-medium">{question.instruction}</p>

        {/* Source Bank */}
        <div className="rounded-2xl bg-slate-50 border-2 border-dashed border-slate-400 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-slate-800">
              Kho thẻ cần phân loại ({unplacedItems.length}/{question.items.length})
            </span>
            {!isChecked && Object.keys(current.placements).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onChangeAnswer({ kind: 'drag_drop', placements: {} });
                  setSelectedDragItemId(null);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Xếp lại</span>
              </button>
            )}
          </div>

          {unplacedItems.length === 0 ? (
            <p className="text-sm text-emerald-800 font-semibold py-2">
              Tất cả thẻ đã được xếp vào các nhóm bên dưới.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {unplacedItems.map((item) => {
                const isSelected = selectedDragItemId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable={!isChecked}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedDragItemId(item.id);
                    }}
                    onClick={() =>
                      setSelectedDragItemId(isSelected ? null : item.id)
                    }
                    className={`min-h-[46px] px-4 py-2.5 rounded-xl border-2 text-base font-semibold flex items-center gap-2 transition-all cursor-grab active:cursor-grabbing ${
                      isSelected
                        ? 'bg-sky-600 border-sky-700 text-white shadow-sm'
                        : 'bg-white border-slate-300 text-slate-900 hover:border-sky-500'
                    }`}
                  >
                    <GripVertical className="w-4 h-4 opacity-60 shrink-0" />
                    <span className="text-left">{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Target Drop Zones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.zones.map((zone) => {
            const placedHere = question.items.filter(
              (it) => current.placements[it.id] === zone.id,
            );
            return (
              <div
                key={zone.id}
                onDragOver={(e) => {
                  if (!isChecked) e.preventDefault();
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const itemId = e.dataTransfer.getData('text/plain');
                  if (itemId) placeItemInZone(itemId, zone.id);
                }}
                onClick={() => {
                  if (!isChecked && selectedDragItemId) {
                    placeItemInZone(selectedDragItemId, zone.id);
                  }
                }}
                className={`rounded-2xl border-2 p-4 sm:p-5 min-h-[164px] transition-colors ${
                  selectedDragItemId && !isChecked
                    ? 'border-sky-500 bg-sky-50/60 cursor-pointer'
                    : 'border-slate-300 bg-white'
                }`}
              >
                <div className="mb-3">
                  <h4 className="font-display font-bold text-slate-900 text-lg">
                    {zone.label}
                  </h4>
                  {zone.description && (
                    <p className="text-sm text-slate-600 mt-0.5">{zone.description}</p>
                  )}
                </div>

                {placedHere.length === 0 ? (
                  <div className="py-5 text-center text-sm text-slate-500 border border-dashed border-slate-300 rounded-xl">
                    {selectedDragItemId
                      ? 'Bấm vào đây để đặt thẻ đang chọn'
                      : 'Kéo thẻ thả vào đây hoặc bấm chọn thẻ phía trên'}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {placedHere.map((item) => {
                      const isCorrectHere = zone.acceptedItemIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className={`px-3.5 py-2.5 rounded-xl border-2 text-base font-medium flex items-center justify-between gap-2 ${
                            isChecked
                              ? isCorrectHere
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                                : 'bg-rose-50 border-rose-500 text-rose-950'
                              : 'bg-sky-50 border-sky-300 text-sky-950'
                          }`}
                        >
                          <span>{item.label}</span>
                          {!isChecked ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeItemFromZone(item.id);
                              }}
                              className="text-sm font-bold text-slate-600 hover:text-rose-700 shrink-0 cursor-pointer"
                            >
                              Bỏ ra
                            </button>
                          ) : isCorrectHere ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 6. Word Problem (Toán có lời văn — khung trống để học sinh tự làm bài)
  // =========================================================================
  if (question.type === 'word_problem') {
    const current: WordProblemAnswer =
      answer?.kind === 'word_problem'
        ? answer
        : { kind: 'word_problem', steps: {}, finalAnswerText: '', freeText: '' };

    return (
      <div className="space-y-5">
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 text-base sm:text-lg text-slate-900 leading-relaxed font-medium">
          {question.problemText}
        </div>

        <div className="space-y-2">
          <label
            htmlFor={`wp_free_${question.id}`}
            className="block text-base font-bold text-slate-900"
          >
            Bài giải của con:
          </label>
          <textarea
            id={`wp_free_${question.id}`}
            rows={7}
            disabled={isChecked}
            value={current.freeText ?? ''}
            onChange={(e) =>
              onChangeAnswer({
                kind: 'word_problem',
                steps: current.steps,
                finalAnswerText: current.finalAnswerText,
                freeText: e.target.value,
              })
            }
            placeholder="Trình bày lời giải, phép tính và đáp số vào khung này..."
            className="w-full rounded-2xl border-2 border-slate-400 bg-white px-4 py-3.5 text-base sm:text-lg leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100 resize-y"
          />
        </div>

        {isChecked && (
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 space-y-2.5">
            <p className="text-base font-bold text-emerald-900">
              Bài giải tham khảo:
            </p>
            <div className="space-y-2 text-base text-emerald-950 leading-relaxed">
              {question.steps.map((step) => (
                <div key={step.id}>
                  <p className="font-semibold">
                    {step.statementOptions[step.correctStatementIndex]}:
                  </p>
                  <p className="font-mono font-bold pl-4">
                    {step.displayExpression} = {step.displayResult} ({step.unit})
                  </p>
                </div>
              ))}
              <p className="font-bold pt-1">
                Đáp số: {question.displayFinalAnswer} {question.finalAnswerUnit}.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 7. Sentence Order (Sắp xếp từ thành câu hoàn chỉnh — Tiếng Anh)
  // =========================================================================
  if (question.type === 'sentence_order') {
    const current: SentenceOrderAnswer =
      answer?.kind === 'sentence_order'
        ? answer
        : { kind: 'sentence_order', selectedIndices: [] };

    const usedIndexSet = new Set(current.selectedIndices);
    const builtSentence = buildSentenceFromIndices(
      question.words,
      current.selectedIndices,
    );
    const isOrderCorrect = gradeResult?.status === 'correct';

    const handleAddWord = (wordIdx: number) => {
      if (isChecked || usedIndexSet.has(wordIdx)) return;
      onChangeAnswer({
        kind: 'sentence_order',
        selectedIndices: [...current.selectedIndices, wordIdx],
      });
    };

    const handleRemoveAtPosition = (pos: number) => {
      if (isChecked) return;
      const next = current.selectedIndices.filter((_, i) => i !== pos);
      onChangeAnswer({ kind: 'sentence_order', selectedIndices: next });
    };

    return (
      <div className="space-y-5">
        <p className="text-base text-slate-700 font-medium">
          {question.instruction ||
            'Bấm lần lượt vào các thẻ từ bên dưới để ghép thành câu hoàn chỉnh. Bấm lại vào từ đã ghép để bỏ ra.'}
        </p>

        {/* Assembled Sentence Bar */}
        <div
          className={`rounded-2xl border-2 p-4 sm:p-5 min-h-[104px] space-y-3 transition-colors ${
            isChecked
              ? isOrderCorrect
                ? 'bg-emerald-50 border-emerald-500'
                : 'bg-rose-50 border-rose-500'
              : 'bg-indigo-50/60 border-indigo-300'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-800">
              Câu con đã ghép ({current.selectedIndices.length}/{question.words.length} từ):
            </span>
            {!isChecked && current.selectedIndices.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onChangeAnswer({ kind: 'sentence_order', selectedIndices: [] })
                }
                className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Xếp lại</span>
              </button>
            )}
          </div>

          {current.selectedIndices.length === 0 ? (
            <p className="text-sm sm:text-base text-slate-500 italic py-2">
              Chưa chọn từ nào — hãy bấm vào các thẻ từ bên dưới theo đúng thứ tự.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {current.selectedIndices.map((wordIdx, pos) => (
                <button
                  key={`${wordIdx}_${pos}`}
                  type="button"
                  disabled={isChecked}
                  onClick={() => handleRemoveAtPosition(pos)}
                  className={`min-h-[46px] px-4 py-2 rounded-xl border-2 text-base sm:text-lg font-bold transition-all cursor-pointer disabled:cursor-default ${
                    isChecked
                      ? isOrderCorrect
                        ? 'bg-emerald-600 border-emerald-700 text-white'
                        : 'bg-rose-600 border-rose-700 text-white'
                      : 'bg-indigo-600 border-indigo-700 text-white hover:bg-indigo-700 shadow-xs'
                  }`}
                >
                  {question.words[wordIdx]}
                </button>
              ))}
            </div>
          )}

          {builtSentence && (
            <p className="text-sm font-semibold text-slate-700 pt-1">
              Xem trước: <span className="text-slate-950 font-bold">{builtSentence}</span>
            </p>
          )}
        </div>

        {/* Available Word Bank */}
        <div className="rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 p-4 sm:p-5 space-y-3">
          <p className="text-sm font-bold text-slate-700">Kho từ gợi ý:</p>
          <div className="flex flex-wrap gap-2.5">
            {question.words.map((word, wordIdx) => {
              const isUsed = usedIndexSet.has(wordIdx);
              return (
                <button
                  key={wordIdx}
                  type="button"
                  disabled={isChecked || isUsed}
                  onClick={() => handleAddWord(wordIdx)}
                  className={`min-h-[46px] px-4 py-2 rounded-xl border-2 text-base sm:text-lg font-bold transition-all ${
                    isUsed
                      ? 'bg-slate-200/70 border-slate-200 text-slate-400 cursor-default'
                      : 'bg-white border-slate-300 text-slate-900 hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer shadow-2xs'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>

        {/* Canonical Answer Reveal After Checking */}
        {isChecked && (
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 sm:p-5 space-y-1.5">
            <p className="text-sm font-bold text-emerald-900">Đáp án chuẩn:</p>
            <p className="text-lg font-extrabold text-emerald-950">
              {question.correctSentence}
            </p>
            {question.translationHint && (
              <p className="text-sm sm:text-base font-medium text-emerald-800">
                Nghĩa tiếng Việt: {question.translationHint}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 8. Matching Pairs (Nối từ với nghĩa / Nối từ với tranh)
  // =========================================================================
  if (question.type === 'matching_pairs') {
    const current: MatchingPairsAnswer =
      answer?.kind === 'matching_pairs'
        ? answer
        : { kind: 'matching_pairs', matches: {} };

    const rightPairs = orderedRightPairIds
      .map((id) => question.pairs.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

    // Build reverse map rightId -> leftId for quick lookup & badge numbering
    const rightToLeft: Record<string, string> = {};
    Object.entries(current.matches).forEach(([lId, rId]) => {
      rightToLeft[rId] = lId;
    });

    const leftIndexById: Record<string, number> = {};
    question.pairs.forEach((p, idx) => {
      leftIndexById[p.id] = idx;
    });

    const handleSelectLeft = (leftId: string) => {
      if (isChecked) return;
      if (selectedMatchLeftId === leftId) {
        setSelectedMatchLeftId(null);
      } else {
        setSelectedMatchLeftId(leftId);
      }
    };

    const handleSelectRight = (rightId: string) => {
      if (isChecked) return;
      // If clicking an already matched right item with no active left selection, unlink it
      if (!selectedMatchLeftId) {
        const ownerLeft = rightToLeft[rightId];
        if (ownerLeft) {
          const next = { ...current.matches };
          delete next[ownerLeft];
          onChangeAnswer({ kind: 'matching_pairs', matches: next });
        }
        return;
      }

      const next = { ...current.matches };
      // Ensure 1-to-1 matching: clear any previous left paired to this rightId
      Object.keys(next).forEach((k) => {
        if (next[k] === rightId) {
          delete next[k];
        }
      });
      next[selectedMatchLeftId] = rightId;
      onChangeAnswer({ kind: 'matching_pairs', matches: next });
      setSelectedMatchLeftId(null);
    };

    const handleUnlinkLeft = (leftId: string) => {
      if (isChecked) return;
      const next = { ...current.matches };
      delete next[leftId];
      onChangeAnswer({ kind: 'matching_pairs', matches: next });
      if (selectedMatchLeftId === leftId) setSelectedMatchLeftId(null);
    };

    const matchedCount = Object.keys(current.matches).length;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-base text-slate-700 font-medium">
            {question.instruction ||
              'Bấm chọn 1 ô ở Cột A, rồi bấm vào ô tương ứng ở Cột B để nối cặp.'}
          </p>
          {!isChecked && matchedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onChangeAnswer({ kind: 'matching_pairs', matches: {} });
                setSelectedMatchLeftId(null);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Nối lại ({matchedCount}/{question.pairs.length})</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Column A (Left) */}
          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-800 px-1">
              {question.leftColumnTitle || 'Cột A'}
            </p>
            {question.pairs.map((pair, idx) => {
              const chosenRightId = current.matches[pair.id];
              const isSelected = selectedMatchLeftId === pair.id;
              const badgeColor = PAIR_BADGE_COLORS[idx % PAIR_BADGE_COLORS.length];
              const isPairCorrect = chosenRightId === pair.id;

              let cardClass =
                'bg-white border-slate-300 hover:border-indigo-500 text-slate-900';
              if (isChecked) {
                cardClass = isPairCorrect
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : 'bg-rose-50 border-rose-500 text-rose-950';
              } else if (isSelected) {
                cardClass = 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-300';
              } else if (chosenRightId) {
                cardClass = 'bg-indigo-50/50 border-indigo-400 text-slate-950';
              }

              return (
                <div
                  key={pair.id}
                  className={`rounded-2xl border-2 p-3.5 sm:p-4 transition-all flex items-center gap-3 ${cardClass}`}
                >
                  <button
                    type="button"
                    disabled={isChecked}
                    onClick={() => handleSelectLeft(pair.id)}
                    className="flex-1 flex items-center gap-3 text-left cursor-pointer disabled:cursor-default"
                  >
                    <span
                      className={`w-8 h-8 rounded-lg border font-mono text-sm font-extrabold flex items-center justify-center shrink-0 ${
                        chosenRightId || isSelected
                          ? badgeColor
                          : 'bg-slate-100 border-slate-300 text-slate-800'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex-1 space-y-2.5">
                      {pair.leftImageUrl && (
                        <div className="relative inline-block">
                          <img
                            src={pair.leftImageUrl}
                            alt={pair.leftText}
                            referrerPolicy="no-referrer"
                            className="h-32 sm:h-40 w-auto max-w-full rounded-xl object-contain border border-slate-200 bg-white p-1"
                          />
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.stopPropagation();
                              openZoom(pair.leftImageUrl!, pair.leftText);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                e.stopPropagation();
                                openZoom(pair.leftImageUrl!, pair.leftText);
                              }
                            }}
                            title="Bấm để phóng to hình"
                            className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/80 hover:bg-sky-700 text-white text-xs font-bold cursor-zoom-in transition-colors shadow-xs"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Phóng to</span>
                          </span>
                        </div>
                      )}
                      <span className="block text-base sm:text-lg font-bold leading-snug">
                        {pair.leftText}
                      </span>
                    </div>
                  </button>

                  {!isChecked && chosenRightId && (
                    <button
                      type="button"
                      onClick={() => handleUnlinkLeft(pair.id)}
                      title="Hủy nối cặp này"
                      className="p-2 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer shrink-0"
                    >
                      <Unlink className="w-4 h-4" />
                    </button>
                  )}

                  {isChecked && (
                    isPairCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )
                  )}
                </div>
              );
            })}
          </div>

          {/* Column B (Right — Shuffled) */}
          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-800 px-1">
              {question.rightColumnTitle || 'Cột B'}
            </p>
            {rightPairs.map((pair) => {
              const matchedLeftId = rightToLeft[pair.id];
              const matchedLeftIdx =
                matchedLeftId !== undefined ? leftIndexById[matchedLeftId] : undefined;
              const badgeColor =
                matchedLeftIdx !== undefined
                  ? PAIR_BADGE_COLORS[matchedLeftIdx % PAIR_BADGE_COLORS.length]
                  : '';
              const isMatchedCorrectly = matchedLeftId === pair.id;

              let cardClass = selectedMatchLeftId
                ? 'bg-white border-indigo-400 hover:bg-indigo-50 text-slate-900'
                : 'bg-white border-slate-300 hover:border-slate-400 text-slate-900';
              if (isChecked) {
                cardClass = isMatchedCorrectly
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : 'bg-slate-50 border-slate-300 text-slate-800';
              } else if (matchedLeftId) {
                cardClass = 'bg-indigo-50/50 border-indigo-400 text-slate-950';
              }

              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isChecked}
                  onClick={() => handleSelectRight(pair.id)}
                  className={`w-full rounded-2xl border-2 p-3.5 sm:p-4 transition-all flex items-center gap-3 text-left cursor-pointer disabled:cursor-default ${cardClass}`}
                >
                  {matchedLeftIdx !== undefined ? (
                    <span
                      className={`w-8 h-8 rounded-lg border font-mono text-sm font-extrabold flex items-center justify-center shrink-0 ${badgeColor}`}
                    >
                      {matchedLeftIdx + 1}
                    </span>
                  ) : (
                    <span className="w-8 h-8 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-400 flex items-center justify-center shrink-0">
                      <Link2 className="w-4 h-4" />
                    </span>
                  )}

                  <div className="flex-1 space-y-2.5">
                    {pair.rightImageUrl && (
                      <div className="relative inline-block">
                        <img
                          src={pair.rightImageUrl}
                          alt={pair.rightText}
                          referrerPolicy="no-referrer"
                          className="h-32 sm:h-40 w-auto max-w-full rounded-xl object-contain border border-slate-200 bg-white p-1"
                        />
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            openZoom(pair.rightImageUrl!, pair.rightText);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              e.stopPropagation();
                              openZoom(pair.rightImageUrl!, pair.rightText);
                            }
                          }}
                          title="Bấm để phóng to hình"
                          className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/80 hover:bg-sky-700 text-white text-xs font-bold cursor-zoom-in transition-colors shadow-xs"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>Phóng to</span>
                        </span>
                      </div>
                    )}
                    <span className="block text-base sm:text-lg font-semibold leading-snug">
                      {pair.rightText}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Verified Pair Key After Checking */}
        {isChecked && (
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 sm:p-5 space-y-2">
            <p className="text-sm font-bold text-emerald-900">Các cặp nối đúng:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base text-emerald-950">
              {question.pairs.map((p, idx) => (
                <div key={p.id} className="font-medium">
                  <span className="font-mono font-bold mr-1.5">{idx + 1}.</span>
                  <span className="font-bold">{p.leftText}</span>
                  <span className="mx-1.5 text-emerald-700">→</span>
                  <span>{p.rightText}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 9. Essay (Khung tự luận trống — chỉ hiện đáp án/hướng dẫn chấm sau khi kiểm tra)
  // =========================================================================
  const essayAns: EssayAnswer =
    answer?.kind === 'essay' ? answer : { kind: 'essay', text: '' };
  const wordCount = essayAns.text.trim()
    ? essayAns.text.trim().split(/\s+/).length
    : 0;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-sm sm:text-base">
          <label htmlFor={`essay_${question.id}`} className="font-bold text-slate-900">
            Bài làm của con:
          </label>
          <span
            className={`tabular-nums text-sm font-semibold ${
              wordCount >= question.minWords ? 'text-emerald-700' : 'text-slate-600'
            }`}
          >
            {wordCount} từ
          </span>
        </div>
        <textarea
          id={`essay_${question.id}`}
          rows={6}
          disabled={isChecked}
          value={essayAns.text}
          onChange={(e) =>
            onChangeAnswer({ kind: 'essay', text: e.target.value })
          }
          placeholder={question.placeholder}
          className="w-full rounded-2xl border-2 border-slate-400 bg-white px-4 py-3.5 text-base sm:text-lg leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100 resize-y"
        />
      </div>

      {isChecked && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 space-y-2">
          <p className="text-base font-bold text-emerald-900">
            Câu trả lời / Bài tham khảo:
          </p>
          <p className="text-base text-emerald-950 leading-relaxed whitespace-pre-line">
            {question.modelAnswer}
          </p>
        </div>
      )}

      {!onZoomImage && (
        <ImageZoomModal
          imageUrl={localZoom?.url ?? null}
          caption={localZoom?.caption}
          onClose={() => setLocalZoom(null)}
        />
      )}
    </div>
  );
};
