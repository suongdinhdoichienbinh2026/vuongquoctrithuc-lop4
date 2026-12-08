import React from 'react';
import { Bell, Clock, Sparkles, Trophy } from 'lucide-react';
import { MiniGameStageRenderProps } from '../shared/MiniGameArenaShell';
import { MiniGameQuestionPad } from '../shared/MiniGameQuestionPad';

interface GoldenBellGameProps {
  stage: MiniGameStageRenderProps;
}

/**
 * GAME 02 – RUNG CHUÔNG VÀNG
 * Theatrical spotlight stage + animated SVG Golden Bell.
 * - Supports MC, True/False (multi_part_choice), and numeric fill-in (vertical_math).
 * - Optional countdown timer (if enabled by teacher/student and no long passage).
 * - In practice mode, wrong answers never kick the learner out; learner continues to the end.
 * - Golden Bell crown is earned strictly when reaching the configured knowledge accuracy target.
 */
const GoldenBellGame: React.FC<GoldenBellGameProps> = ({ stage }) => {
  const {
    run,
    currentQuestion,
    currentGrade,
    questionIndex,
    totalQuestions,
    correctCountSoFar,
    timeRemainingSec,
    lastOutcomePulse,
    reduceMotion,
    onSubmitAnswer,
    onNextQuestion,
  } = stage;

  const targetCorrectNeeded = Math.max(
    1,
    Math.ceil((run.setup.winAccuracyPercent / 100) * totalQuestions),
  );
  const bellChargePct = Math.min(
    100,
    Math.round((correctCountSoFar / targetCorrectNeeded) * 100),
  );
  const isRinging = lastOutcomePulse === 'correct' && !reduceMotion;
  const bellUnlocked = correctCountSoFar >= targetCorrectNeeded;

  return (
    <div className="space-y-4">
      {/* Theatrical Golden Bell SVG Stage */}
      <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/50 bg-gradient-to-b from-[#1A1038] via-[#2B1754] to-[#130D2B] text-white p-5 sm:p-6 shadow-md">
        {/* Stage Spotlight Beams (subtle, clean SVG) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 220"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-45"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="gbSpotL" x1="0" y1="0" x2="0.6" y2="1">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="gbSpotR" x1="1" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="80,0 320,220 140,220" fill="url(#gbSpotL)" />
          <polygon points="720,0 660,220 480,220" fill="url(#gbSpotR)" />
        </svg>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Animated Golden Bell Centerpiece */}
          <div className="flex items-center gap-4">
            <div
              className={`w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-300/25 via-amber-500/20 to-amber-900/30 border-2 border-amber-300/60 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                isRinging ? 'scale-105 rotate-6' : ''
              }`}
            >
              <svg
                viewBox="0 0 96 96"
                className="w-18 h-18"
                role="img"
                aria-label="Chiếc Chuông Vàng sân khấu"
              >
                <defs>
                  <linearGradient id="goldBellBody" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="45%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                </defs>
                {/* Hanging arch */}
                <path
                  d="M20 16 Q48 4 76 16"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="18" r="5" fill="#FDE047" />
                {/* Bell dome */}
                <path
                  d="M48 22 C33 22 26 35 24 52 L17 65 C16 68 18 71 22 71 L74 71 C78 71 80 68 79 65 L72 52 C70 35 63 22 48 22 Z"
                  fill="url(#goldBellBody)"
                  stroke="#FEF3C7"
                  strokeWidth="2"
                />
                {/* Shine highlight */}
                <path
                  d="M36 32 C32 39 30 48 29 56"
                  fill="none"
                  stroke="#FFFBEB"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* Clapper */}
                <circle cx="48" cy="75" r="7" fill="#D97706" stroke="#FEF08A" strokeWidth="2" />
                {/* Sound waves when ringing */}
                {(isRinging || bellUnlocked) && (
                  <>
                    <path
                      d="M12 40 Q6 48 12 56"
                      fill="none"
                      stroke="#FDE047"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M84 40 Q90 48 84 56"
                      fill="none"
                      stroke="#FDE047"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </>
                )}
              </svg>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-200">
                <Bell className="w-3.5 h-3.5" />
                <span>Sân khấu Rung chuông vàng</span>
                {timeRemainingSec !== null && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-amber-100">
                      <Clock className="w-3.5 h-3.5" />
                      {timeRemainingSec}s
                    </span>
                  </>
                )}
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight">
                {bellUnlocked
                  ? 'Đã đủ điều kiện Rung Chuông Vàng!'
                  : `Cần đúng ${targetCorrectNeeded}/${totalQuestions} câu (${run.setup.winAccuracyPercent}%) để Rung Chuông Vàng`}
              </h2>
              <p className="text-xs sm:text-sm text-indigo-100/90">
                Chế độ luyện tập thân thiện: trả lời chưa đúng vẫn xem giải thích và đi tiếp đến hết chặng.
              </p>
            </div>
          </div>

          {/* Bell Energy Meter */}
          <div className="w-full md:w-64 shrink-0 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 text-amber-200">
                {bellUnlocked ? (
                  <Trophy className="w-4 h-4 text-amber-300" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-300" />
                )}
                <span>Năng lượng Chuông Vàng</span>
              </span>
              <span className="font-mono tabular-nums text-white">
                {correctCountSoFar}/{targetCorrectNeeded} ({bellChargePct}%)
              </span>
            </div>
            <div className="h-3 rounded-full bg-white/15 overflow-hidden border border-amber-300/30">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 transition-all duration-300"
                style={{ width: `${bellChargePct}%` }}
              />
            </div>

            {/* Question Step Dots */}
            <div className="flex items-center gap-1 flex-wrap pt-1">
              {run.questionIds.map((qId, idx) => {
                const g = run.grades[qId];
                const isCurrent = idx === questionIndex;
                let cls = 'bg-white/20 border-white/25';
                if (g?.status === 'correct') cls = 'bg-emerald-400 border-emerald-200';
                else if (g) cls = 'bg-amber-400/70 border-amber-200';
                else if (isCurrent) cls = 'bg-sky-400 border-white scale-110';
                return (
                  <span
                    key={qId}
                    title={`Câu ${idx + 1}`}
                    className={`w-3.5 h-3.5 rounded-full border transition-transform ${cls}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Reusable Question Pad (Dark Stage Mode) */}
      <MiniGameQuestionPad
        question={currentQuestion}
        questionIndex={questionIndex}
        totalQuestions={totalQuestions}
        lockedOptionOrder={run.optionOrderMap[currentQuestion.id]}
        savedAnswer={run.answers[currentQuestion.id]}
        grade={currentGrade}
        surfaceVariant="dark"
        onSubmitAnswer={onSubmitAnswer}
        onNextQuestion={onNextQuestion}
      />
    </div>
  );
};

export default GoldenBellGame;
