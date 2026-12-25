import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import {
  Question,
  QuestionGradeResult,
  UserAnswer,
} from '../../../types/curriculum';
import { hasAttemptedQuestion } from '../../../utils/gradingEngine';
import { ImageZoomModal } from '../../../components/practice/ImageZoomModal';
import { MathGeometryDiagram } from '../../../components/practice/MathGeometryDiagram';
import { MathPromptDisplay } from '../../../components/practice/MathPromptDisplay';
import { MathText } from '../../../components/practice/MathText';
import { QuestionRenderer } from '../../../components/practice/QuestionRenderer';
import { hasMathFraction, isMathSubject } from '../../../utils/mathFormat';
import {
  parsePromptDisplay,
  shouldShowImageCaption,
} from '../../../utils/questionDisplay';
import { shouldUseMultiPartEssay } from '../../../utils/essaySubparts';
import { shouldHideExternalContextPassage } from '../../../utils/inlinePassageBlanks';

interface MiniGameQuestionPadProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  lockedOptionOrder?: string[];
  /** Previously submitted answer (preserves UI state cleanly on run resume) */
  savedAnswer?: UserAnswer;
  /** Already graded result if this question has been answered */
  grade?: QuestionGradeResult;
  /** Optional eliminated option IDs (e.g. Game 03 50:50 lifeline) */
  eliminatedOptionIds?: string[];
  /** Optional Robot Poll percentages by optionId (Game 03 lifeline) */
  robotPollByOptionId?: Record<string, number>;
  /** Optional Warrior Hint text unlocked via Game 03 lifeline (never leaks direct answer) */
  lifelineHintText?: string;
  /** Surface theme: light (default) or dark stage (Game 02/03) */
  surfaceVariant?: 'light' | 'dark';
  onSubmitAnswer: (answer: UserAnswer) => void;
  onNextQuestion: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export const MiniGameQuestionPad: React.FC<MiniGameQuestionPadProps> = ({
  question,
  questionIndex,
  totalQuestions,
  lockedOptionOrder,
  savedAnswer,
  grade,
  eliminatedOptionIds = [],
  robotPollByOptionId,
  lifelineHintText,
  surfaceVariant = 'light',
  onSubmitAnswer,
  onNextQuestion,
}) => {
  const [selectedMcId, setSelectedMcId] = useState<string>(() =>
    savedAnswer?.kind === 'multiple_choice' ? savedAnswer.selectedOptionId : '',
  );
  const [multiPartSelections, setMultiPartSelections] = useState<Record<string, boolean>>(() =>
    savedAnswer?.kind === 'multi_part_choice' ? savedAnswer.selections : {},
  );
  const [numericInput, setNumericInput] = useState<string>(() =>
    savedAnswer?.kind === 'vertical_math' ? savedAnswer.resultText : '',
  );
  const [richAnswer, setRichAnswer] = useState<UserAnswer | undefined>(() =>
    savedAnswer &&
    (savedAnswer.kind === 'convenient_calc' ||
      savedAnswer.kind === 'sentence_order' ||
      savedAnswer.kind === 'matching_pairs')
      ? savedAnswer
      : undefined,
  );
  const [zoomedImage, setZoomedImage] = useState<{ url: string; caption?: string } | null>(
    null,
  );

  // Reset or hydrate local input state whenever question changes
  useEffect(() => {
    setSelectedMcId(
      savedAnswer?.kind === 'multiple_choice' ? savedAnswer.selectedOptionId : '',
    );
    setMultiPartSelections(
      savedAnswer?.kind === 'multi_part_choice' ? savedAnswer.selections : {},
    );
    setNumericInput(
      savedAnswer?.kind === 'vertical_math' ? savedAnswer.resultText : '',
    );
    setRichAnswer(
      savedAnswer &&
        (savedAnswer.kind === 'convenient_calc' ||
          savedAnswer.kind === 'sentence_order' ||
          savedAnswer.kind === 'matching_pairs')
        ? savedAnswer
        : undefined,
    );
    setZoomedImage(null);
  }, [question.id, savedAnswer]);

  const isAnswered = Boolean(grade);
  const isLast = questionIndex + 1 >= totalQuestions;
  const isDark = surfaceVariant === 'dark';

  const orderedMcOptions = useMemo(() => {
    if (question.type !== 'multiple_choice') return [];
    if (lockedOptionOrder && lockedOptionOrder.length > 0) {
      const optMap = new Map(question.options.map((o) => [o.id, o]));
      const ordered = lockedOptionOrder
        .map((id) => optMap.get(id))
        .filter((o): o is NonNullable<typeof o> => Boolean(o));
      if (ordered.length === question.options.length) return ordered;
    }
    return question.options;
  }, [lockedOptionOrder, question]);

  const orderedStatements = useMemo(() => {
    if (question.type !== 'multi_part_choice') return [];
    if (lockedOptionOrder && lockedOptionOrder.length === question.statements.length) {
      const stmtMap = new Map(question.statements.map((s) => [s.id, s]));
      const ordered = lockedOptionOrder
        .map((id) => stmtMap.get(id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s));
      if (ordered.length === question.statements.length) return ordered;
    }
    return question.statements;
  }, [lockedOptionOrder, question]);

  const isStatementsShuffled = useMemo(() => {
    if (question.type !== 'multi_part_choice') return false;
    return orderedStatements.some((s, idx) => s.id !== question.statements[idx]?.id);
  }, [orderedStatements, question]);

  const hasMcOptionImages = useMemo(
    () => orderedMcOptions.some((o) => Boolean(o.imageUrl)),
    [orderedMcOptions],
  );

  const isRichInteractiveType =
    question.type === 'convenient_calc' ||
    question.type === 'sentence_order' ||
    question.type === 'matching_pairs';

  const canSubmitRichAnswer =
    isRichInteractiveType && !isAnswered && hasAttemptedQuestion(question, richAnswer);

  const handleConfirmMc = (optionId: string) => {
    if (isAnswered) return;
    if (eliminatedOptionIds.includes(optionId)) return;
    setSelectedMcId(optionId);
    onSubmitAnswer({ kind: 'multiple_choice', selectedOptionId: optionId });
  };

  const handleSubmitMultiPart = () => {
    if (isAnswered || question.type !== 'multi_part_choice') return;
    onSubmitAnswer({ kind: 'multi_part_choice', selections: multiPartSelections });
  };

  const handleSubmitVerticalMath = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isAnswered || question.type !== 'vertical_math') return;
    if (!numericInput.trim()) return;
    onSubmitAnswer({ kind: 'vertical_math', alignmentIndex: null, resultText: numericInput.trim() });
  };

  const handleSubmitRichAnswer = () => {
    if (!canSubmitRichAnswer || !richAnswer) return;
    onSubmitAnswer(richAnswer);
  };

  // Keyboard shortcuts: 1-6 / A-F for multiple_choice; Enter for Next after answering
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (zoomedImage) return;
      const tag = (ev.target as HTMLElement | null)?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea';

      if (isAnswered && (ev.key === 'Enter' || ev.key === ' ')) {
        if (!isTyping) {
          ev.preventDefault();
          onNextQuestion();
        }
        return;
      }

      if (!isAnswered && question.type === 'multiple_choice' && !isTyping) {
        const key = ev.key.toUpperCase();
        let idx = -1;
        if (key >= '1' && key <= '6') idx = Number(key) - 1;
        else idx = OPTION_LETTERS.indexOf(key);

        if (idx >= 0 && idx < orderedMcOptions.length) {
          const opt = orderedMcOptions[idx];
          if (opt && !eliminatedOptionIds.includes(opt.id)) {
            ev.preventDefault();
            handleConfirmMc(opt.id);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const panelClass = isDark
    ? 'bg-slate-900/95 border-2 border-indigo-400/40 text-white'
    : 'bg-white border-2 border-slate-200 text-slate-900';

  const trueLabel =
    question.type === 'multi_part_choice'
      ? (question.trueLabel ?? (question.subjectId === 'tieng_anh' ? 'True' : 'Đúng'))
      : 'Đúng';
  const falseLabel =
    question.type === 'multi_part_choice'
      ? (question.falseLabel ?? (question.subjectId === 'tieng_anh' ? 'False' : 'Sai'))
      : 'Sai';

  const headerInstruction = (() => {
    if (question.type === 'multiple_choice') {
      const count = orderedMcOptions.length;
      const lastLetter = OPTION_LETTERS[count - 1] ?? String(count);
      return `Chọn đáp án đúng (phím 1–${count} hoặc A–${lastLetter})`;
    }
    if (question.type === 'multi_part_choice') {
      return `Chọn ${trueLabel} / ${falseLabel} cho từng ý`;
    }
    if (question.type === 'sentence_order') {
      return 'Bấm chọn các thẻ từ theo đúng thứ tự thành câu hoàn chỉnh';
    }
    if (question.type === 'matching_pairs') {
      return 'Chọn cặp tương ứng giữa hai cột rồi chốt đáp án';
    }
    if (question.type === 'convenient_calc') {
      return question.underlineSentence
        ? 'Bấm chọn từ bị sai để gạch chân và viết lại câu đúng'
        : question.inlineLetterBlanks
          ? 'Điền trực tiếp các chữ cái còn thiếu vào ô trống'
          : question.subjectId === 'tieng_anh'
            ? 'Điền đáp án tiếng Anh vào chỗ trống'
            : 'Điền trực tiếp vào các ô trống trong bài';
    }
    return 'Nhập đáp số chính xác';
  })();

  return (
    <div className={`rounded-3xl p-5 sm:p-6 shadow-sm space-y-5 ${panelClass}`}>
      {/* Question Header Metadata (unboxed clean typography) */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <div
          className={`flex items-center gap-2 font-bold ${
            isDark ? 'text-sky-200' : 'text-slate-700'
          }`}
        >
          <span>
            Câu {questionIndex + 1} / {totalQuestions}
          </span>
          <span aria-hidden="true">·</span>
          <span>{headerInstruction}</span>
        </div>
        <span
          className={`font-bold ${isDark ? 'text-amber-200' : 'text-slate-700'}`}
        >
          {question.difficulty === 'co_ban'
            ? 'Mức cơ bản'
            : question.difficulty === 'van_dung'
              ? 'Mức vận dụng'
              : 'Mức nâng cao'}
        </span>
      </div>

      {/* Optional Reading Passage / Word Bank */}
      {question.contextPassage && !shouldHideExternalContextPassage(question) && (
        <div
          className={`rounded-2xl p-4 sm:p-5 text-base sm:text-lg whitespace-pre-line ${
            isMathSubject(question.subjectId) && hasMathFraction(question.contextPassage)
              ? 'leading-[2.1]'
              : 'leading-loose'
          } ${
            isDark
              ? 'bg-slate-800/85 border border-slate-700 text-slate-100'
              : 'reading-paper-surface'
          }`}
        >
          {isMathSubject(question.subjectId) ? (
            <MathText text={question.contextPassage} />
          ) : (
            question.contextPassage
          )}
        </div>
      )}

      {/* Main Prompt & Zoomable Illustration */}
      {(() => {
        const { cleanPrompt } = parsePromptDisplay(question.prompt);
        const showCaption = shouldShowImageCaption(question, isAnswered);
        return (
          <div className="space-y-3">
            <MathPromptDisplay
              prompt={cleanPrompt}
              subjectId={question.subjectId}
              dark={isDark}
              hideSubparts={shouldUseMultiPartEssay(question)}
            />

            {question.imageUrl && (
              <figure className="rounded-2xl overflow-hidden border border-slate-200 bg-white max-w-2xl mx-auto shadow-xs">
                <div className="flex items-start sm:items-center justify-between gap-2 px-3.5 py-2 bg-slate-50 border-b border-slate-200/80">
                  <figcaption className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                    {showCaption && question.imageCaption ? (
                      isMathSubject(question.subjectId) ? (
                        <MathText text={question.imageCaption} />
                      ) : (
                        question.imageCaption
                      )
                    ) : (
                      'Hình minh họa'
                    )}
                  </figcaption>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        url: question.imageUrl!,
                        caption: showCaption ? question.imageCaption : undefined,
                      })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:border-sky-500 hover:bg-sky-50 text-sky-800 text-xs font-bold shrink-0 cursor-pointer transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Phóng to</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setZoomedImage({
                      url: question.imageUrl!,
                      caption: showCaption ? question.imageCaption : undefined,
                    })
                  }
                  title="Bấm để phóng to hình"
                  className="group w-full bg-white p-4 flex items-center justify-center cursor-zoom-in focus:outline-none"
                >
                  <img
                    src={question.imageUrl}
                    alt={showCaption && question.imageCaption ? question.imageCaption : 'Hình minh họa câu hỏi'}
                    referrerPolicy="no-referrer"
                    className="w-auto max-w-full min-h-[160px] max-h-[360px] object-contain transition-transform duration-200 group-hover:scale-[1.015]"
                  />
                </button>
              </figure>
            )}

            {question.angleDiagram && (
              <div className="rounded-2xl border border-slate-200 bg-white p-3 max-w-xs">
                <MathGeometryDiagram spec={question.angleDiagram} compact />
              </div>
            )}
          </div>
        );
      })()}

      {/* Optional Warrior Hint unlocked by Game 03 lifeline */}
      {lifelineHintText && !isAnswered && (
        <div
          className={`rounded-2xl px-4 py-3 text-sm font-medium flex items-start gap-2.5 ${
            isDark
              ? 'bg-amber-500/15 border border-amber-300/40 text-amber-100'
              : 'bg-amber-50 border border-amber-200 text-amber-950'
          }`}
        >
          <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
          <div>
            <p className="font-bold text-xs mb-0.5">Gợi ý định hướng (Chiến binh):</p>
            <p className={isMathSubject(question.subjectId) && hasMathFraction(lifelineHintText) ? 'leading-[2]' : ''}>
              {isMathSubject(question.subjectId) ? (
                <MathText text={lifelineHintText} />
              ) : (
                lifelineHintText
              )}
            </p>
          </div>
        </div>
      )}

      {/* 1. Multiple Choice (Supports 4 or 6 options + option.imageUrl clocks with zoom!) */}
      {question.type === 'multiple_choice' && (
        <div
          className={`grid grid-cols-1 gap-3 ${
            orderedMcOptions.length > 4 && !hasMcOptionImages
              ? 'sm:grid-cols-2 lg:grid-cols-3'
              : 'sm:grid-cols-2'
          }`}
        >
          {orderedMcOptions.map((opt, idx) => {
            const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
            const isEliminated = eliminatedOptionIds.includes(opt.id);
            const isPicked = selectedMcId === opt.id;
            const isCorrectOpt = opt.id === question.correctOptionId;
            const pollPct = robotPollByOptionId?.[opt.id];

            let btnStyle = isDark
              ? 'bg-slate-800/90 hover:bg-indigo-900/70 border-slate-700 hover:border-sky-400 text-white'
              : 'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-400 text-slate-900';

            if (isEliminated && !isAnswered) {
              btnStyle = isDark
                ? 'bg-slate-900/40 border-slate-800 text-slate-600 opacity-40 cursor-not-allowed line-through'
                : 'bg-slate-100 border-slate-200 text-slate-400 opacity-45 cursor-not-allowed line-through';
            } else if (isAnswered) {
              if (isCorrectOpt) {
                btnStyle =
                  'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-300';
              } else if (isPicked && !isCorrectOpt) {
                btnStyle =
                  'bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-200';
              } else {
                btnStyle = isDark
                  ? 'bg-slate-800/50 border-slate-700/60 text-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-500';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered || isEliminated}
                onClick={() => handleConfirmMc(opt.id)}
                className={`min-h-[54px] w-full text-left rounded-2xl border-2 px-4 py-3 transition-all flex flex-col gap-2 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-sky-500 ${btnStyle}`}
              >
                {opt.imageUrl && (
                  <div className="relative w-full rounded-xl bg-white border border-slate-200 p-2.5 flex items-center justify-center">
                    <img
                      src={opt.imageUrl}
                      alt={opt.text || `Phương án ${letter}`}
                      referrerPolicy="no-referrer"
                      className="h-32 sm:h-40 w-full object-contain"
                    />
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        setZoomedImage({
                          url: opt.imageUrl!,
                          caption: `${letter}. ${opt.text}`,
                        });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          setZoomedImage({
                            url: opt.imageUrl!,
                            caption: `${letter}. ${opt.text}`,
                          });
                        }
                      }}
                      title="Phóng to hình"
                      className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-sky-700 text-white text-xs font-bold cursor-zoom-in transition-colors"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Phóng to</span>
                    </span>
                  </div>
                )}

                <div className="flex items-start gap-3 w-full">
                  <span
                    className={`w-8 h-8 rounded-lg font-mono text-sm sm:text-base font-extrabold flex items-center justify-center shrink-0 ${
                      isAnswered && isCorrectOpt
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && isPicked
                          ? 'bg-rose-600 text-white'
                          : isDark
                            ? 'bg-indigo-500/40 text-sky-100'
                            : 'bg-white border border-slate-300 text-slate-900'
                    }`}
                  >
                    {letter}
                  </span>
                  <span
                    className={`font-semibold text-base sm:text-lg flex-1 ${
                      isMathSubject(question.subjectId) && hasMathFraction(opt.text)
                        ? 'leading-[1.95]'
                        : 'leading-relaxed'
                    }`}
                  >
                    {isMathSubject(question.subjectId) ? (
                      <MathText text={opt.text} allowInlineHtml />
                    ) : (
                      opt.text
                    )}
                  </span>
                  {isAnswered && isCorrectOpt && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isPicked && !isCorrectOpt && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </div>

                {typeof pollPct === 'number' && !isEliminated && (
                  <div className="w-full pl-10">
                    <div className="flex items-center justify-between text-[11px] font-bold opacity-85 mb-0.5">
                      <span>Robot dự đoán</span>
                      <span className="tabular-nums">{pollPct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-300/40 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{ width: `${pollPct}%` }}
                      />
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* 2. Multi-Part Choice (Respects True/False labels + locked shuffled order + per-row feedback!) */}
      {question.type === 'multi_part_choice' && (
        <div className="space-y-3">
          {orderedStatements.map((stmt, idx) => {
            const val = multiPartSelections[stmt.id];
            const isStmtCorrect = val === stmt.isTrue;
            const displayLabel = isStatementsShuffled
              ? String.fromCharCode(97 + idx)
              : stmt.label;
            const expectedText = stmt.isTrue ? trueLabel : falseLabel;

            const rowStyle = isAnswered
              ? isStmtCorrect
                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                : 'bg-rose-50 border-rose-400 text-rose-950'
              : isDark
                ? 'bg-slate-800/80 border-slate-700 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-900';

            return (
              <div
                key={stmt.id}
                className={`rounded-2xl border-2 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${rowStyle}`}
              >
                <div className="space-y-1 flex-1">
                  <p
                    className={`text-base sm:text-lg font-semibold ${
                      isMathSubject(question.subjectId) && hasMathFraction(stmt.text)
                        ? 'leading-[2]'
                        : 'leading-relaxed'
                    }`}
                  >
                    <span className="font-extrabold mr-1.5">{displayLabel})</span>
                    {isMathSubject(question.subjectId) ? (
                      <MathText text={stmt.text} />
                    ) : (
                      stmt.text
                    )}
                  </p>
                  {isAnswered && (
                    <p
                      className={`text-sm font-bold ${
                        isStmtCorrect ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {isStmtCorrect
                        ? `✓ Chính xác (${expectedText})`
                        : `✗ Đáp án đúng: ${expectedText}`}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {[
                    { label: trueLabel, boolVal: true },
                    { label: falseLabel, boolVal: false },
                  ].map((choice) => {
                    const active = val === choice.boolVal;
                    return (
                      <button
                        key={choice.label}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setMultiPartSelections((prev) => ({
                            ...prev,
                            [stmt.id]: choice.boolVal,
                          }))
                        }
                        className={`min-h-[40px] min-w-[76px] px-4 py-2 rounded-xl text-sm font-bold border-2 transition-colors cursor-pointer disabled:cursor-default whitespace-nowrap ${
                          active
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : isAnswered
                              ? 'bg-white border-slate-300 text-slate-600'
                              : isDark
                                ? 'bg-slate-900 border-slate-600 text-slate-200 hover:border-sky-400'
                                : 'bg-white border-slate-300 text-slate-700 hover:border-sky-400'
                        }`}
                      >
                        {choice.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {!isAnswered && (
            <button
              type="button"
              disabled={Object.keys(multiPartSelections).length < question.statements.length}
              onClick={handleSubmitMultiPart}
              className="min-h-[48px] px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 disabled:opacity-45 text-white font-bold text-sm sm:text-base cursor-pointer transition-colors"
            >
              Chốt câu trả lời ({Object.keys(multiPartSelections).length}/{question.statements.length} ý)
            </button>
          )}
        </div>
      )}

      {/* 3. Vertical Math (Numeric quick answer) */}
      {question.type === 'vertical_math' && (
        <form onSubmit={handleSubmitVerticalMath} className="space-y-3">
          <div
            className={`inline-flex items-center gap-3 rounded-2xl px-5 py-3 font-mono text-xl sm:text-2xl font-extrabold tabular-nums ${
              isDark
                ? 'bg-slate-800 border border-slate-700 text-amber-200'
                : 'bg-sky-50 border border-sky-200 text-slate-900'
            }`}
          >
            <span>{question.operandA}</span>
            <span>{question.operator === '-' ? '−' : question.operator}</span>
            <span>{question.operandB}</span>
            <span>=</span>
            <span>?</span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="text"
              inputMode="decimal"
              disabled={isAnswered}
              value={numericInput}
              onChange={(e) => setNumericInput(e.target.value)}
              placeholder="Nhập đáp số của con..."
              className={`min-h-[48px] flex-1 rounded-2xl border-2 px-4 py-2.5 text-base font-bold font-mono focus:outline-none ${
                isDark
                  ? 'bg-slate-800 border-slate-600 text-white focus:border-sky-400'
                  : 'bg-white border-slate-300 text-slate-950 focus:border-sky-600'
              }`}
            />
            {!isAnswered && (
              <button
                type="submit"
                disabled={!numericInput.trim()}
                className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 disabled:opacity-45 text-white font-bold text-sm sm:text-base whitespace-nowrap cursor-pointer transition-colors"
              >
                Gửi đáp số
              </button>
            )}
          </div>
        </form>
      )}

      {/* 4. Rich Interactive Types (Inline Missing Letters, Fill-in, Underline Mistake, Sentence Order, Matching Pairs) */}
      {isRichInteractiveType && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white text-slate-900 p-4 sm:p-5 border-2 border-slate-200">
            <QuestionRenderer
              question={question}
              answer={richAnswer}
              optionOrder={lockedOptionOrder}
              isChecked={isAnswered}
              gradeResult={grade}
              onChangeAnswer={setRichAnswer}
              onZoomImage={(url, caption) => setZoomedImage({ url, caption })}
            />
          </div>

          {!isAnswered && (
            <button
              type="button"
              disabled={!canSubmitRichAnswer}
              onClick={handleSubmitRichAnswer}
              className="min-h-[48px] px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 disabled:opacity-45 text-white font-bold text-sm sm:text-base cursor-pointer transition-colors"
            >
              Chốt câu trả lời
            </button>
          )}
        </div>
      )}

      {/* Post-Answer Feedback & Explanation (ONLY shown AFTER answering!) */}
      {grade && (
        <div
          role="status"
          className={`rounded-2xl p-4 sm:p-5 border-2 space-y-3 ${
            grade.status === 'correct'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              {grade.status === 'correct' ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-display font-extrabold text-base sm:text-lg">
                  {grade.status === 'correct'
                    ? 'Chính xác tuyệt đối!'
                    : 'Chưa đúng lần này — cùng xem giải thích rồi đi tiếp nhé!'}
                </p>
                {grade.items.map((item) => {
                  const isMath = isMathSubject(question.subjectId);
                  return (
                    <p key={item.id} className="text-sm sm:text-base mt-1 leading-relaxed">
                      <span className="font-bold">Đáp án chuẩn:</span>{' '}
                      {isMath ? <MathText text={item.expectedDisplay} /> : item.expectedDisplay}
                      {item.note ? (
                        <>
                          {' — '}
                          {isMath ? <MathText text={item.note} /> : item.note}
                        </>
                      ) : null}
                    </p>
                  );
                })}
                {question.hints?.step3 && (
                  <p
                    className={`text-sm sm:text-base text-slate-800 mt-1.5 ${
                      isMathSubject(question.subjectId) && hasMathFraction(question.hints.step3)
                        ? 'leading-[2]'
                        : 'leading-relaxed'
                    }`}
                  >
                    <span className="font-bold">Giải thích:</span>{' '}
                    {isMathSubject(question.subjectId) ? (
                      <MathText text={question.hints.step3} />
                    ) : (
                      question.hints.step3
                    )}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onNextQuestion}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-950 hover:bg-sky-700 text-white font-bold text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <span>{isLast ? 'Xem kết quả lượt chơi' : 'Câu tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {zoomedImage && (
        <ImageZoomModal
          imageUrl={zoomedImage.url}
          caption={zoomedImage.caption}
          onClose={() => setZoomedImage(null)}
        />
      )}
    </div>
  );
};
