import React from 'react';
import { Sparkles, Sprout } from 'lucide-react';
import { MiniGameStageRenderProps } from '../shared/MiniGameArenaShell';
import { MiniGameQuestionPad } from '../shared/MiniGameQuestionPad';

interface CarrotRabbitGameProps {
  stage: MiniGameStageRenderProps;
}

/**
 * GAME 04 – THỎ ĐÀO CÀ RỐT
 * Animated cartoon garden scene with soil beds, hopping rabbit, and harvest basket.
 * - Answering correctly harvests a carrot into the basket (Golden Carrot bonus on 3+ streak).
 * - Carrots are strictly game points, completely separate from academic test scores.
 * - Wrong answers gently advance the rabbit to the next garden bed without restarting.
 */
const CarrotRabbitGame: React.FC<CarrotRabbitGameProps> = ({ stage }) => {
  const {
    run,
    currentQuestion,
    currentGrade,
    questionIndex,
    totalQuestions,
    lastOutcomePulse,
    reduceMotion,
    onSubmitAnswer,
    onNextQuestion,
  } = stage;

  const isHarvestPop = lastOutcomePulse === 'correct' && !reduceMotion;

  return (
    <div className="space-y-4">
      {/* Animated Sunlit Garden Stage */}
      <div className="rounded-3xl overflow-hidden border-2 border-emerald-200 bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 shadow-sm">
        {/* Top Garden Info Strip */}
        <div className="px-5 py-3 bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 text-white flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold">
          <div className="flex items-center gap-2">
            <Sprout className="w-4 h-4 text-amber-200" />
            <span>Khu vườn Thỏ đào cà rốt · Cà rốt là điểm trò chơi riêng</span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <span>
              Giỏ thu hoạch: <strong className="text-amber-200">{run.gameScore} củ cà rốt</strong>
            </span>
            {run.streak >= 3 && (
              <span className="inline-flex items-center gap-1 text-amber-200">
                <Sparkles className="w-3.5 h-3.5" />
                Cà rốt Vàng (+2)
              </span>
            )}
          </div>
        </div>

        {/* Illustrated SVG Rabbit & Garden Beds */}
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Cute Cartoon Rabbit Mascot SVG */}
            <div className="flex items-center gap-3.5">
              <div
                className={`w-20 h-20 rounded-3xl bg-white/90 border-2 border-emerald-200 flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 ${
                  isHarvestPop ? '-translate-y-2 scale-105' : ''
                }`}
              >
                <svg
                  viewBox="0 0 96 96"
                  className="w-16 h-16"
                  role="img"
                  aria-label="Chú Thỏ đào cà rốt"
                >
                  {/* Ears */}
                  <ellipse cx="36" cy="24" rx="8" ry="20" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
                  <ellipse cx="36" cy="25" rx="4" ry="13" fill="#FDA4AF" />
                  <ellipse cx="60" cy="24" rx="8" ry="20" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
                  <ellipse cx="60" cy="25" rx="4" ry="13" fill="#FDA4AF" />
                  {/* Head */}
                  <circle cx="48" cy="54" r="24" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
                  {/* Cheeks */}
                  <circle cx="34" cy="59" r="4.5" fill="#FBCFE8" />
                  <circle cx="62" cy="59" r="4.5" fill="#FBCFE8" />
                  {/* Eyes */}
                  <circle cx="39" cy="50" r="3.5" fill="#0F172A" />
                  <circle cx="40" cy="49" r="1.2" fill="#FFFFFF" />
                  <circle cx="57" cy="50" r="3.5" fill="#0F172A" />
                  <circle cx="58" cy="49" r="1.2" fill="#FFFFFF" />
                  {/* Nose & happy smile */}
                  <polygon points="48,57 44,53 52,53" fill="#FB7185" />
                  <path
                    d="M42 61 Q48 66 54 61"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {/* Tiny carrot held in paw when harvested */}
                  {isHarvestPop && (
                    <g transform="translate(65, 58) rotate(22)">
                      <path d="M0 0 L12 4 L4 18 Z" fill="#F97316" />
                      <path d="M4 0 L6 -6 M7 1 L11 -4" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
                    </g>
                  )}
                </svg>
              </div>

              <div>
                <p className="font-display text-base sm:text-lg font-extrabold text-emerald-950">
                  {lastOutcomePulse === 'correct'
                    ? 'Tuyệt vời! Chú Thỏ vừa nhổ được cà rốt tươi ngon!'
                    : lastOutcomePulse === 'wrong'
                      ? 'Luống này hơi cứng một chút — cùng sang luống tiếp theo nào!'
                      : `Chú Thỏ đang đứng tại luống số ${questionIndex + 1} / ${totalQuestions}`}
                </p>
                <p className="text-xs sm:text-sm text-emerald-900/80">
                  Trả lời đúng để thu hoạch cà rốt vào giỏ · Đạt chuỗi 3 câu đúng nhận Cà rốt Vàng!
                </p>
              </div>
            </div>

            {/* Woven Harvest Basket Counter */}
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-4 py-2.5 flex items-center gap-3 shrink-0">
              <svg viewBox="0 0 56 48" className="w-11 h-9" aria-hidden="true">
                {/* Carrots peeking out */}
                {run.gameScore > 0 && (
                  <>
                    <path d="M16 18 L24 18 L20 4 Z" fill="#16A34A" />
                    <path d="M14 20 L26 20 L22 32 L18 32 Z" fill="#F97316" />
                  </>
                )}
                {run.gameScore >= 2 && (
                  <>
                    <path d="M32 18 L40 18 L36 4 Z" fill="#15803D" />
                    <path d="M30 20 L42 20 L38 32 L34 32 Z" fill="#FB923C" />
                  </>
                )}
                {/* Basket body */}
                <path
                  d="M6 20 L50 20 L44 43 C43 45 41 46 39 46 L17 46 C15 46 13 45 12 43 Z"
                  fill="#D97706"
                  stroke="#92400E"
                  strokeWidth="2"
                />
                <line x1="9" y1="28" x2="47" y2="28" stroke="#92400E" strokeWidth="2" />
                <line x1="11" y1="36" x2="45" y2="36" stroke="#92400E" strokeWidth="2" />
              </svg>
              <div className="tabular-nums">
                <p className="text-[11px] font-bold text-amber-800">Giỏ cà rốt</p>
                <p className="font-display text-2xl font-extrabold text-amber-950 leading-none">
                  {run.gameScore}
                </p>
              </div>
            </div>
          </div>

          {/* Soil Garden Beds Row */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-1">
            {run.questionIds.map((qId, idx) => {
              const g = run.grades[qId];
              const isCurrent = idx === questionIndex;
              const isHarvested = g?.status === 'correct';
              const isPassedWrong = Boolean(g && g.status !== 'correct');

              return (
                <div
                  key={qId}
                  className={`rounded-2xl border-2 px-2 py-2.5 flex flex-col items-center justify-center gap-1 text-center transition-all ${
                    isCurrent
                      ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-300'
                      : isHarvested
                        ? 'bg-emerald-50 border-emerald-400'
                        : isPassedWrong
                          ? 'bg-slate-100 border-slate-300'
                          : 'bg-[#F5E6D3] border-[#C8A47E]'
                  }`}
                >
                  {/* Carrot icon state */}
                  <svg viewBox="0 0 36 32" className="w-8 h-7" aria-hidden="true">
                    {/* Soil mound */}
                    <ellipse cx="18" cy="26" rx="14" ry="5" fill="#92400E" opacity="0.65" />
                    {isHarvested ? (
                      <>
                        {/* Harvested sparkling carrot */}
                        <path d="M15 11 L21 11 L18 25 Z" fill="#F97316" />
                        <path d="M18 11 L14 5 M18 11 L18 4 M18 11 L22 5" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
                      </>
                    ) : isPassedWrong ? (
                      <circle cx="18" cy="21" r="3.5" fill="#94A3B8" />
                    ) : (
                      <>
                        {/* Leafy carrot top waiting in soil */}
                        <path d="M18 23 L13 13 M18 23 L18 11 M18 23 L23 13" stroke="#16A34A" strokeWidth="2.6" strokeLinecap="round" />
                        <ellipse cx="18" cy="23" rx="4" ry="2.2" fill="#FB923C" />
                      </>
                    )}
                  </svg>
                  <span className="text-[11px] font-bold text-slate-800 tabular-nums">
                    Luống {idx + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reusable Interactive Question Pad */}
      <MiniGameQuestionPad
        question={currentQuestion}
        questionIndex={questionIndex}
        totalQuestions={totalQuestions}
        lockedOptionOrder={run.optionOrderMap[currentQuestion.id]}
        savedAnswer={run.answers[currentQuestion.id]}
        grade={currentGrade}
        onSubmitAnswer={onSubmitAnswer}
        onNextQuestion={onNextQuestion}
      />
    </div>
  );
};

export default CarrotRabbitGame;
