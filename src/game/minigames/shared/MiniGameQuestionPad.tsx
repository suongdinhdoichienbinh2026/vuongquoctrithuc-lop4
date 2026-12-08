import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import {
  Question,
  QuestionGradeResult,
  UserAnswer,
} from '../../../types/curriculum';
import { MathGeometryDiagram } from '../../../components/practice/MathGeometryDiagram';

interface MiniGameQuestionPadProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  lockedOptionOrder?: string[];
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
  grade,
  eliminatedOptionIds = [],
  robotPollByOptionId,
  lifelineHintText,
  surfaceVariant = 'light',
  onSubmitAnswer,
  onNextQuestion,
}) => {
  const [selectedMcId, setSelectedMcId] = useState<string>('');
  const [multiPartSelections, setMultiPartSelections] = useState<Record<string, boolean>>({});
  const [numericInput, setNumericInput] = useState<string>('');

  // Reset local input state whenever question changes
  useEffect(() => {
    setSelectedMcId('');
    setMultiPartSelections({});
    setNumericInput('');
  }, [question.id]);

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

  // Keyboard shortcuts: 1-4 / A-D for multiple_choice; Enter for Next after answering
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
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

  return (
    <div className={`rounded-3xl p-5 sm:p-6 shadow-sm space-y-5 ${panelClass}`}>
      {/* Question Header Metadata (unboxed clean typography) */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
        <div
          className={`flex items-center gap-2 font-bold ${
            isDark ? 'text-sky-200' : 'text-slate-600'
          }`}
        >
          <span>
            Câu {questionIndex + 1} / {totalQuestions}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {question.type === 'multiple_choice'
              ? 'Chọn đáp án đúng (phím 1–4 hoặc A–D)'
              : question.type === 'multi_part_choice'
                ? 'Chọn Đúng / Sai cho từng ý'
                : 'Nhập đáp số chính xác'}
          </span>
        </div>
        <span
          className={`font-semibold ${isDark ? 'text-amber-200' : 'text-slate-500'}`}
        >
          {question.difficulty === 'co_ban'
            ? 'Mức cơ bản'
            : question.difficulty === 'van_dung'
              ? 'Mức vận dụng'
              : 'Mức nâng cao'}
        </span>
      </div>

      {/* Optional Reading Passage */}
      {question.contextPassage && (
        <div
          className={`rounded-2xl p-4 text-sm sm:text-base leading-relaxed whitespace-pre-line ${
            isDark
              ? 'bg-slate-800/80 border border-slate-700 text-slate-100'
              : 'bg-amber-50/70 border border-amber-200 text-slate-800'
          }`}
        >
          {question.contextPassage}
        </div>
      )}

      {/* Main Prompt */}
      <div className="space-y-3">
        <h3
          className={`font-display text-lg sm:text-xl font-extrabold leading-snug ${
            isDark ? 'text-white' : 'text-slate-950'
          }`}
        >
          {question.prompt}
        </h3>

        {question.imageUrl && (
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white max-w-md">
            <img
              src={question.imageUrl}
              alt={question.imageCaption || 'Hình minh họa câu hỏi'}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-56 object-contain"
            />
            {question.imageCaption && (
              <p className="px-3 py-1.5 text-xs text-slate-600 bg-slate-50 border-t border-slate-200">
                {question.imageCaption}
              </p>
            )}
          </div>
        )}

        {question.angleDiagram && (
          <div className="rounded-2xl border border-slate-200 bg-white p-3 max-w-xs">
            <MathGeometryDiagram spec={question.angleDiagram} compact />
          </div>
        )}
      </div>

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
            <p>{lifelineHintText}</p>
          </div>
        </div>
      )}

      {/* Interactive Input Zone by QuestionType */}
      {question.type === 'multiple_choice' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                className={`min-h-[54px] w-full text-left rounded-2xl border-2 px-4 py-3 transition-all flex flex-col gap-1.5 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-sky-500 ${btnStyle}`}
              >
                <div className="flex items-start gap-3 w-full">
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-sm font-extrabold flex items-center justify-center shrink-0 ${
                      isAnswered && isCorrectOpt
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && isPicked
                          ? 'bg-rose-600 text-white'
                          : isDark
                            ? 'bg-indigo-500/40 text-sky-100'
                            : 'bg-white border border-slate-300 text-slate-800'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="font-semibold text-sm sm:text-base leading-snug flex-1">
                    {opt.text}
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

      {question.type === 'multi_part_choice' && (
        <div className="space-y-3">
          {question.statements.map((stmt) => {
            const val = multiPartSelections[stmt.id];
            return (
              <div
                key={stmt.id}
                className={`rounded-2xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isDark
                    ? 'bg-slate-800/80 border-slate-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              >
                <p className="text-sm sm:text-base font-medium leading-snug">
                  <span className="font-extrabold mr-1.5">{stmt.label})</span>
                  {stmt.text}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  {[
                    { label: 'Đúng', boolVal: true },
                    { label: 'Sai', boolVal: false },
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
                        className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-bold border-2 transition-colors cursor-pointer disabled:cursor-default whitespace-nowrap ${
                          active
                            ? 'bg-sky-600 border-sky-600 text-white'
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
            <span>{question.operator}</span>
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
                {grade.items.map((item) => (
                  <p key={item.id} className="text-sm mt-1 leading-relaxed">
                    <span className="font-bold">Đáp án chuẩn:</span> {item.expectedDisplay}
                    {item.note ? ` — ${item.note}` : ''}
                  </p>
                ))}
                {question.hints?.step3 && (
                  <p className="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                    <span className="font-bold">Giải thích:</span> {question.hints.step3}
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
    </div>
  );
};
