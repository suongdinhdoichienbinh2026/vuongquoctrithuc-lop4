import React, { useEffect, useState } from 'react';
import {
  Lock,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ClipboardCheck,
  Sparkles,
  Loader2,
  MessageSquareText,
  AlertCircle,
} from 'lucide-react';
import { Question, QuestionGradeResult } from '../../types/curriculum';
import {
  AiEssayFeedback,
  requestAiEssayFeedback,
  requestAiTutorExplanation,
} from '../../services/studentAiClient';
import { MathText } from './MathText';
import { hasMathFraction, isMathSubject } from '../../utils/mathFormat';
import { hasInlineRichFormatting } from '../../utils/questionDisplay';

interface HintAndRubricDeckProps {
  question: Question;
  subjectName?: string;
  studentEssayText?: string;
  canUnlockHint: boolean;
  unlockedHintLevel: number; // 0, 1, 2, 3
  isChecked: boolean;
  gradeResult?: QuestionGradeResult;
  onUnlockNextHint: () => void;
  showRubric?: boolean;
  showPoints?: boolean;
  aiTutorAllowed?: boolean;
}

export const HintAndRubricDeck: React.FC<HintAndRubricDeckProps> = ({
  question,
  subjectName = 'Lớp 4',
  studentEssayText = '',
  canUnlockHint,
  unlockedHintLevel,
  isChecked,
  gradeResult,
  onUnlockNextHint,
  showRubric = true,
  showPoints = false,
  aiTutorAllowed = false,
}) => {
  const [tutorQuestion, setTutorQuestion] = useState('');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorResponse, setTutorResponse] = useState<string | null>(null);
  const [tutorError, setTutorError] = useState<string | null>(null);

  const [essayLoading, setEssayLoading] = useState(false);
  const [essayFeedback, setEssayFeedback] = useState<AiEssayFeedback | null>(null);
  const [essayError, setEssayError] = useState<string | null>(null);

  // Reset AI panels when switching to a different question
  useEffect(() => {
    setTutorQuestion('');
    setTutorResponse(null);
    setTutorError(null);
    setEssayFeedback(null);
    setEssayError(null);
  }, [question.id]);

  const isMath = isMathSubject(question.subjectId);
  const renderMath = (text: string) =>
    isMath || hasInlineRichFormatting(text) ? <MathText text={text} /> : text;

  const hintItems = [
    { level: 1, title: 'Bước 1: Định hướng & nhận diện', text: question.hints.step1 },
    { level: 2, title: 'Bước 2: Phương pháp & công thức', text: question.hints.step2 },
    { level: 3, title: 'Bước 3: Lời giải chi tiết', text: question.hints.step3 },
  ];

  const handleAskAiTutor = async () => {
    if (!aiTutorAllowed || tutorLoading) return;
    setTutorLoading(true);
    setTutorError(null);
    try {
      const revealedHints = hintItems
        .filter((h) => unlockedHintLevel >= h.level)
        .map((h) => `${h.title}: ${h.text}`);
      const explanation = await requestAiTutorExplanation({
        prompt: question.prompt,
        subjectName,
        contextPassage: question.contextPassage,
        unlockedHints: revealedHints,
        allowFinalAnswer: isChecked || unlockedHintLevel >= 3,
        studentQuestion: tutorQuestion.trim() || undefined,
      });
      setTutorResponse(explanation);
    } catch (err) {
      setTutorError(err instanceof Error ? err.message : 'Chưa thể kết nối Gia sư AI lúc này.');
    } finally {
      setTutorLoading(false);
    }
  };

  const handleAiGradeEssay = async () => {
    if (!aiTutorAllowed || essayLoading || question.type !== 'essay') return;
    const trimmed = studentEssayText.trim();
    if (!trimmed) {
      setEssayError('Con hãy viết câu trả lời tự luận vào khung bài làm trước khi nhờ AI nhận xét nhé.');
      return;
    }
    setEssayLoading(true);
    setEssayError(null);
    try {
      const feedback = await requestAiEssayFeedback({
        prompt: question.prompt,
        studentAnswer: trimmed,
        rubricGuide: question.rubricGuide,
        modelAnswer: question.modelAnswer,
        subjectName,
        maxPoints: question.points,
        criteria: question.criteria?.map((c) => ({
          label: c.label,
          points: c.points,
          sampleDetail: c.sampleDetail,
        })),
      });
      setEssayFeedback(feedback);
    } catch (err) {
      setEssayError(err instanceof Error ? err.message : 'Chưa thể chấm gợi ý bài tự luận lúc này.');
    } finally {
      setEssayLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. 3-Step Locked Hint Engine + AI Socratic Tutor */}
      <div className="rounded-2xl bg-amber-50/50 border-2 border-amber-200 p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {canUnlockHint ? (
              <Lightbulb className="w-4 h-4 text-amber-600" />
            ) : (
              <Lock className="w-4 h-4 text-slate-600" />
            )}
            <h3 className="font-display font-bold text-slate-900 text-base">
              Hướng dẫn giải 3 bước
            </h3>
          </div>
          <span className="text-xs sm:text-sm font-mono font-bold text-amber-900 tabular-nums">
            {unlockedHintLevel}/3
          </span>
        </div>

        {!canUnlockHint ? (
          <p className="text-sm text-slate-700 leading-relaxed">
            {aiTutorAllowed
              ? 'Con hãy thử chọn hoặc nhập câu trả lời trước để rèn tư duy độc lập. Sau khi bắt đầu làm bài, hệ thống sẽ mở khóa từng bước gợi ý và Gia sư AI!'
              : 'Con hãy thử chọn hoặc nhập câu trả lời trước để rèn tư duy độc lập. Sau khi bắt đầu làm bài, hệ thống sẽ mở khóa từng bước gợi ý!'}
          </p>
        ) : (
          <div className="space-y-2.5">
            {hintItems.map((h) => {
              const isRevealed = unlockedHintLevel >= h.level;
              if (!isRevealed) return null;
              return (
                <div
                  key={h.level}
                  className="reading-paper-surface rounded-xl p-3.5 text-sm sm:text-base leading-relaxed"
                >
                  <p className="font-bold text-amber-950 mb-0.5">{h.title}</p>
                  <p className={`text-slate-800 ${isMath && hasMathFraction(h.text) ? 'leading-[2]' : ''}`}>
                    {renderMath(h.text)}
                  </p>
                </div>
              );
            })}

            {unlockedHintLevel < 3 ? (
              <button
                type="button"
                onClick={onUnlockNextHint}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm sm:text-base font-bold game-btn-amber cursor-pointer"
              >
                {unlockedHintLevel === 0
                  ? 'Mở gợi ý Bước 1 (Định hướng)'
                  : unlockedHintLevel === 1
                    ? 'Mở gợi ý Bước 2 (Phương pháp)'
                    : 'Mở gợi ý Bước 3 (Lời giải chi tiết)'}
              </button>
            ) : (
              <p className="text-xs sm:text-sm font-semibold text-slate-600 text-center">
                Đã hiển thị đầy đủ cả 3 bước hướng dẫn giải.
              </p>
            )}

            {/* Socratic AI Tutor — "Giải thích dễ hiểu hơn" (only shown when enabled by teacher) */}
            {aiTutorAllowed && (
              <div className="pt-3 border-t border-amber-200/80 space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={tutorQuestion}
                    onChange={(e) => setTutorQuestion(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        void handleAskAiTutor();
                      }
                    }}
                    placeholder="Chỗ nào con chưa rõ? (Để trống nếu muốn giải thích dễ hiểu hơn)"
                    className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl border border-amber-300 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <button
                    type="button"
                    disabled={tutorLoading}
                    onClick={() => void handleAskAiTutor()}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold whitespace-nowrap cursor-pointer disabled:opacity-60 transition-colors"
                  >
                    {tutorLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    <span>{tutorLoading ? 'Đang giải thích...' : 'Giải thích dễ hiểu hơn'}</span>
                  </button>
                </div>

                {tutorError && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-sm text-rose-800 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                    <span>{tutorError}</span>
                  </div>
                )}

                {tutorResponse && (
                  <div className="rounded-xl bg-sky-50/90 border border-sky-200 p-3.5 text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-sky-800 uppercase tracking-wide mb-1.5">
                      <MessageSquareText className="w-3.5 h-3.5" />
                      <span>
                        Gia sư AI{' '}
                        {isChecked || unlockedHintLevel >= 3
                          ? '· Giải thích chi tiết'
                          : '· Gợi mở tư duy (chưa lộ đáp án)'}
                      </span>
                    </div>
                    <p>{renderMath(tutorResponse)}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 1B. Instant AI Essay Rubric Feedback (only when AI Tutor is enabled by teacher) */}
      {aiTutorAllowed && question.type === 'essay' && (
        <div className="rounded-2xl bg-indigo-50/60 border-2 border-indigo-200 p-4 sm:p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>
                  {showPoints ? 'Chấm gợi ý tự luận theo thang điểm (AI)' : 'Nhận xét bài tự luận (AI)'}
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {showPoints
                  ? 'Nhận xét điểm làm tốt, ý còn thiếu và ước lượng điểm theo đúng tiêu chí bài tập lớp 4.'
                  : 'Nhận xét điểm làm tốt và các ý cần bổ sung theo đúng tiêu chí bài tập lớp 4.'}
              </p>
            </div>
            <button
              type="button"
              disabled={essayLoading || !studentEssayText.trim()}
              onClick={() => void handleAiGradeEssay()}
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold whitespace-nowrap cursor-pointer disabled:opacity-50 transition-colors shrink-0"
            >
              {essayLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>{essayLoading ? 'Đang nhận xét...' : 'AI nhận xét bài viết'}</span>
            </button>
          </div>

          {essayError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-sm text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{essayError}</span>
            </div>
          )}

          {essayFeedback && (
            <div className="rounded-xl bg-white border border-indigo-200 p-4 space-y-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                <p className="font-bold text-slate-900">{essayFeedback.summary}</p>
                {showPoints && (
                  <span className="font-mono text-base font-extrabold text-indigo-700 tabular-nums shrink-0">
                    Gợi ý: {essayFeedback.suggestedScore}/{essayFeedback.maxPoints} đ
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {essayFeedback.strengths.length > 0 && (
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 space-y-1">
                    <p className="font-bold text-emerald-900 text-xs uppercase tracking-wide">
                      Điểm con làm tốt
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-slate-800">
                      {essayFeedback.strengths.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {essayFeedback.improvements.length > 0 && (
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3 space-y-1">
                    <p className="font-bold text-amber-900 text-xs uppercase tracking-wide">
                      Gợi ý viết hay hơn
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-slate-800">
                      {essayFeedback.improvements.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {essayFeedback.criteriaChecklist.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <p className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                    {showPoints ? 'Đối chiếu tiêu chí thang điểm' : 'Đối chiếu tiêu chí bài viết'}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {essayFeedback.criteriaChecklist.map((c, idx) => (
                      <div
                        key={idx}
                        className={`rounded-xl px-3 py-2 border flex items-start gap-2 ${
                          c.met
                            ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                            : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        {c.met ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-xs sm:text-sm">{c.label}</p>
                          <p className="text-xs text-slate-600 mt-0.5">{c.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. Per-Item Rubric & Grading Breakdown — CHỈ HIỂN THỊ SAU KHI NHẤN KIỂM TRA */}
      {showRubric && isChecked && gradeResult && (
        <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-sky-700" />
              <h3 className="font-display font-bold text-slate-900 text-base">
                {showPoints ? 'Hướng dẫn chấm điểm' : 'Chi tiết đáp án'}
              </h3>
            </div>
            {showPoints && (
              <span className="font-mono text-sm font-bold text-sky-800 tabular-nums">
                {gradeResult.earnedPoints}/{gradeResult.maxPoints} đ
              </span>
            )}
          </div>

          {(() => {
            const detailText = showPoints
              ? question.rubricGuide
              : question.type === 'multiple_choice'
                ? question.explanation
                : question.hints.step3;
            if (!detailText) return null;
            return (
              <p
                className={`text-sm sm:text-base text-slate-800 mb-3 whitespace-pre-line ${
                  isMath && hasMathFraction(detailText) ? 'leading-[2]' : 'leading-relaxed'
                }`}
              >
                {renderMath(detailText)}
              </p>
            );
          })()}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2.5 border-t border-slate-200">
            {gradeResult.items.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl p-3 border text-sm ${
                  item.isCorrect
                    ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                    : 'bg-rose-50/80 border-rose-300 text-rose-950'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-bold flex items-center gap-1.5">
                    {item.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-700 shrink-0" />
                    )}
                    <span>{renderMath(item.label)}</span>
                  </span>
                  <span className="font-mono font-bold tabular-nums shrink-0">
                    {showPoints ? `${item.earned}/${item.max}đ` : item.isCorrect ? 'Đúng' : 'Chưa đúng'}
                  </span>
                </div>
                <p className="text-slate-800 leading-relaxed">
                  Bài làm: <span className="font-semibold">{renderMath(item.userDisplay)}</span>
                </p>
                {!item.isCorrect && (
                  <p className="text-emerald-900 mt-0.5 leading-relaxed">
                    Đáp án đúng: <span className="font-bold">{renderMath(item.expectedDisplay)}</span>
                  </p>
                )}
                {item.note && (
                  <p className="text-slate-700 mt-0.5 italic leading-relaxed">{renderMath(item.note)}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
