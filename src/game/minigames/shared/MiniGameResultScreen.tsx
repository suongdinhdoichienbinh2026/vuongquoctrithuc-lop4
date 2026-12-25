import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Gamepad2,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Star,
  Trophy,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import { ImageZoomModal } from '../../../components/practice/ImageZoomModal';
import { MathText } from '../../../components/practice/MathText';
import { Question, QuestionGradeResult } from '../../../types/curriculum';
import { hasMathFraction, isMathSubject } from '../../../utils/mathFormat';
import { getMiniGameTemplateById } from '../miniGameRegistry';
import { MiniGameResultSummary, MiniGameRunSnapshot } from '../miniGameTypes';

interface MiniGameResultScreenProps {
  result: MiniGameResultSummary;
  completedRun: MiniGameRunSnapshot;
  questionMap: Record<string, Question>;
  onRetryWrongQuestions: (wrongIds: string[]) => void;
  onPlayAgain: () => void;
  onBackToHub: () => void;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m} phút ${s} giây` : `${s} giây`;
}

/**
 * Unified Section 17 Mini Game Result Screen:
 * - Places WRONG QUESTIONS LIST AT THE VERY TOP with explanations & "Luyện lại câu sai" CTA
 * - Explicitly separates Game Score from Academic Knowledge Result
 * - Displays XP, Stars, Badge, Completion Time, and Admin Preview isolation status
 */
export const MiniGameResultScreen: React.FC<MiniGameResultScreenProps> = ({
  result,
  completedRun,
  questionMap,
  onRetryWrongQuestions,
  onPlayAgain,
  onBackToHub,
}) => {
  const [zoomedImage, setZoomedImage] = useState<{ url: string; caption?: string } | null>(
    null,
  );
  const tpl = getMiniGameTemplateById(result.gameTemplateId);
  const wrongQuestions = result.wrongQuestionIds
    .map((id) => ({
      question: questionMap[id],
      grade: completedRun.grades[id] as QuestionGradeResult | undefined,
    }))
    .filter((entry): entry is { question: Question; grade: QuestionGradeResult | undefined } =>
      Boolean(entry.question),
    );

  return (
    <div className="space-y-6 animate-page-reveal">
      {/* Admin Preview Notice */}
      {result.isAdminPreview && (
        <div
          role="status"
          className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-5 py-3.5 text-sm font-bold text-amber-950 flex items-center gap-2.5"
        >
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" />
          <span>
            Kết quả Xem trước Quản trị — Không lưu lịch sử học sinh, không cộng XP, Sao hoặc Huy hiệu.
          </span>
        </div>
      )}

      {/* 1. TOP PRIORITY (Section 17): WRONG QUESTIONS LIST + EXPLANATIONS + RETRY CTA */}
      {wrongQuestions.length > 0 && (
        <section className="game-surface rounded-3xl border-amber-300 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-amber-200">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                  Các câu cần xem kỹ lại ({wrongQuestions.length} câu)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Mỗi câu chưa đúng đã được ghi vào Thung lũng Rèn luyện để con ôn chắc hơn.
                </p>
              </div>
            </div>

            {!result.isAdminPreview && (
              <button
                type="button"
                onClick={() => onRetryWrongQuestions(result.wrongQuestionIds)}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm whitespace-nowrap cursor-pointer game-btn-amber"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Luyện lại {wrongQuestions.length} câu sai</span>
              </button>
            )}
          </div>

          <div className="space-y-3">
            {wrongQuestions.map(({ question, grade }, idx) => (
              <div
                key={question.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2"
              >
                <p
                  className={`font-bold text-sm sm:text-base text-slate-950 whitespace-pre-line ${
                    isMathSubject(question.subjectId) && hasMathFraction(question.prompt)
                      ? 'leading-[2]'
                      : 'leading-snug'
                  }`}
                >
                  {idx + 1}.{' '}
                  {isMathSubject(question.subjectId) ? (
                    <MathText text={question.prompt} />
                  ) : (
                    question.prompt
                  )}
                </p>

                {question.imageUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        url: question.imageUrl!,
                        caption: question.imageCaption || question.prompt.split('\n')[0],
                      })
                    }
                    className="group relative inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 cursor-zoom-in"
                  >
                    <img
                      src={question.imageUrl}
                      alt={question.imageCaption || 'Hình minh họa câu hỏi'}
                      referrerPolicy="no-referrer"
                      className="max-h-36 w-auto object-contain"
                    />
                    <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-900/75 group-hover:bg-sky-700 text-white text-[11px] font-bold">
                      <ZoomIn className="w-3 h-3" />
                      <span>Phóng to</span>
                    </span>
                  </button>
                )}

                {grade &&
                  grade.items.map((item) => {
                    const isMath = isMathSubject(question.subjectId);
                    return (
                      <div
                        key={item.id}
                        className="text-xs sm:text-sm space-y-1 text-slate-700 leading-relaxed"
                      >
                        <p>
                          <span className="font-semibold text-rose-700">Con đã chọn:</span>{' '}
                          {isMath ? <MathText text={item.userDisplay} /> : item.userDisplay}
                        </p>
                        <p>
                          <span className="font-semibold text-emerald-700">Đáp án chuẩn:</span>{' '}
                          {isMath ? <MathText text={item.expectedDisplay} /> : item.expectedDisplay}
                        </p>
                        {item.note && (
                          <p className="text-slate-600">
                            <span className="font-semibold">Giải thích:</span>{' '}
                            {isMath ? <MathText text={item.note} /> : item.note}
                          </p>
                        )}
                      </div>
                    );
                  })}

                {question.hints?.step3 && (
                  <p
                    className={`text-xs sm:text-sm text-slate-700 bg-white rounded-xl px-3 py-2 border border-slate-200 ${
                      isMathSubject(question.subjectId) && hasMathFraction(question.hints.step3)
                        ? 'leading-[2]'
                        : 'leading-relaxed'
                    }`}
                  >
                    <span className="font-bold text-sky-800">Hướng dẫn chi tiết:</span>{' '}
                    {isMathSubject(question.subjectId) ? (
                      <MathText text={question.hints.step3} />
                    ) : (
                      question.hints.step3
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. VICTORY / COMPLETION SUMMARY CARD */}
      <section className="game-surface rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className={`w-16 h-16 rounded-3xl flex items-center justify-center shrink-0 ${
                result.achievedVictory
                  ? 'bg-amber-100 text-amber-700 border-2 border-amber-300'
                  : 'bg-sky-100 text-sky-700 border-2 border-sky-200'
              }`}
            >
              {result.achievedVictory ? (
                <Trophy className="w-8 h-8" />
              ) : (
                <Gamepad2 className="w-8 h-8" />
              )}
            </div>

            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-bold text-slate-600">
                {tpl?.name} · {result.targetTitle}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 leading-tight">
                {result.achievedVictory
                  ? 'Chúc mừng con đã chinh phục thử thách!'
                  : 'Hoàn thành lượt chơi — Con đã cố gắng rất tốt!'}
              </h1>
              <p className="text-sm text-slate-600">{result.victoryConditionLabel}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 shrink-0 tabular-nums">
            <Clock className="w-4 h-4 text-sky-600" />
            <span>Thời gian: {formatDuration(result.elapsedSeconds)}</span>
          </div>
        </div>

        {/* Separated Metrics Grid: Game Score vs Academic Knowledge vs Rewards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card A: Game Score (Strictly Separate from Academic Score) */}
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-1">
            <p className="text-xs font-bold text-sky-800">
              Điểm trò chơi (riêng biệt)
            </p>
            <p className="font-display text-3xl font-extrabold text-sky-950 tabular-nums">
              {result.gameScore.toLocaleString('vi-VN')}
            </p>
            <p className="text-xs text-sky-900/80">
              {result.gameScoreUnit} · Không thay đổi điểm kiểm tra
            </p>
          </div>

          {/* Card B: Knowledge Result */}
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1">
            <p className="text-xs font-bold text-emerald-800">Kết quả kiến thức</p>
            <p className="font-display text-3xl font-extrabold text-emerald-950 tabular-nums">
              {result.knowledgeAccuracyPercent}%
            </p>
            <div className="flex items-center gap-3 text-xs font-bold tabular-nums">
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Đúng {result.correctCount}
              </span>
              <span className="inline-flex items-center gap-1 text-amber-700">
                <XCircle className="w-3.5 h-3.5" />
                Sai {result.wrongCount}
              </span>
            </div>
          </div>

          {/* Card C: XP & Stars Reward */}
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 space-y-1">
            <p className="text-xs font-bold text-amber-800">Phần thưởng XP & Sao</p>
            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="font-display text-2xl font-extrabold text-amber-950 inline-flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-amber-600" />
                +{result.xpAwarded} XP
              </span>
              <span className="font-display text-xl font-extrabold text-amber-800 inline-flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500" />
                +{result.starsAwarded}
              </span>
            </div>
            <p className="text-xs text-amber-900/80">
              {result.isAdminPreview
                ? 'Chế độ Xem trước không cộng thưởng'
                : result.rewardAlreadyClaimed
                  ? 'Đã ghi nhận phần thưởng cho lượt này'
                  : 'Đã đồng bộ với XP Engine & Thành tích'}
            </p>
          </div>

          {/* Card D: Badge / Best Streak */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 space-y-1">
            <p className="text-xs font-bold text-indigo-800">Danh hiệu & Chuỗi đúng</p>
            <p className="font-display text-lg font-extrabold text-indigo-950 leading-snug inline-flex items-center gap-1.5">
              <Award className="w-5 h-5 text-indigo-600 shrink-0" />
              <span>{result.badgeLabel || `Chuỗi đúng cao nhất: ${result.bestStreak}`}</span>
            </p>
            <p className="text-xs text-indigo-900/80 tabular-nums">
              Chuỗi đúng liên tiếp tốt nhất: {result.bestStreak} câu
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onPlayAgain}
            className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm sm:text-base cursor-pointer game-btn-primary"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Chơi lượt mới (trộn đề mới)</span>
          </button>

          {wrongQuestions.length > 0 && !result.isAdminPreview && (
            <button
              type="button"
              onClick={() => onRetryWrongQuestions(result.wrongQuestionIds)}
              className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm sm:text-base cursor-pointer game-btn-amber"
            >
              <span>Luyện lại câu sai trong Phòng luyện tập</span>
            </button>
          )}

          <button
            type="button"
            onClick={onBackToHub}
            className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-300 font-bold text-sm sm:text-base cursor-pointer game-btn-secondary"
          >
            <span>Về Thế giới Mini Game</span>
          </button>
        </div>
      </section>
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
