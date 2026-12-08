import React from 'react';
import {
  BarChart3,
  Crown,
  Lightbulb,
  Lock,
  Percent,
  ShieldCheck,
} from 'lucide-react';
import { audioManager } from '../../audioManager';
import {
  computeFiftyFiftyEliminatedIds,
  computeRobotAssistantPoll,
} from '../miniGameEngine';
import { MiniGameStageRenderProps } from '../shared/MiniGameArenaShell';
import { MiniGameQuestionPad } from '../shared/MiniGameQuestionPad';

interface JuniorMillionaireGameProps {
  stage: MiniGameStageRenderProps;
}

const MILESTONE_POINTS = [
  100, 200, 300, 500, 1000,
  1500, 2000, 3000, 4000, 5000,
  6500, 8000, 10000, 12500, 15000,
];

/**
 * GAME 03 – AI LÀ TRIỆU PHÚ NHÍ
 * Original educational game show stage:
 * - Configurable milestone ladder (up to 15 milestones) using XP/Star/Knowledge Points — NEVER real money.
 * - 3 safe educational lifelines (50:50, Gợi ý Chiến binh using step1 hint, Khảo sát Robot) disabled in strict exam mode.
 * - Wrong answer shows explanation and continues to next milestone (no punitive game-over reset).
 */
const JuniorMillionaireGame: React.FC<JuniorMillionaireGameProps> = ({ stage }) => {
  const {
    run,
    currentQuestion,
    currentGrade,
    questionIndex,
    totalQuestions,
    correctCountSoFar,
    onSubmitAnswer,
    onNextQuestion,
    onUpdateRun,
  } = stage;

  const isAnswered = Boolean(currentGrade);
  const strictMode = Boolean(run.setup.strictNoLifelines);
  const lockedOptions = run.optionOrderMap[currentQuestion.id];
  const eliminatedIds = run.lifelines.eliminatedOptionIdsByQuestion[currentQuestion.id] ?? [];
  const hintUnlocked = Boolean(run.lifelines.hintShownByQuestion[currentQuestion.id]);
  const robotPoll = run.lifelines.robotPollByQuestion[currentQuestion.id];

  const handleUseFiftyFifty = () => {
    if (strictMode || isAnswered || run.lifelines.usedFiftyFifty) return;
    if (currentQuestion.type !== 'multiple_choice') return;
    const toEliminate = computeFiftyFiftyEliminatedIds(currentQuestion, lockedOptions);
    if (toEliminate.length === 0) return;
    audioManager.play('star', true);
    onUpdateRun((prev) => ({
      ...prev,
      lifelines: {
        ...prev.lifelines,
        usedFiftyFifty: true,
        eliminatedOptionIdsByQuestion: {
          ...prev.lifelines.eliminatedOptionIdsByQuestion,
          [currentQuestion.id]: toEliminate,
        },
      },
    }));
  };

  const handleUseWarriorHint = () => {
    if (strictMode || isAnswered || run.lifelines.usedWarriorHint) return;
    audioManager.play('click');
    onUpdateRun((prev) => ({
      ...prev,
      lifelines: {
        ...prev.lifelines,
        usedWarriorHint: true,
        hintShownByQuestion: {
          ...prev.lifelines.hintShownByQuestion,
          [currentQuestion.id]: true,
        },
      },
    }));
  };

  const handleUseRobotPoll = () => {
    if (strictMode || isAnswered || run.lifelines.usedRobotPoll) return;
    if (currentQuestion.type !== 'multiple_choice') return;
    const optionIds = lockedOptions ?? currentQuestion.options.map((o) => o.id);
    const poll = computeRobotAssistantPoll(currentQuestion, optionIds, eliminatedIds);
    audioManager.play('portal', true);
    onUpdateRun((prev) => ({
      ...prev,
      lifelines: {
        ...prev.lifelines,
        usedRobotPoll: true,
        robotPollByQuestion: {
          ...prev.lifelines.robotPollByQuestion,
          [currentQuestion.id]: poll,
        },
      },
    }));
  };

  const milestones = Array.from({ length: totalQuestions }, (_, i) => ({
    index: i,
    label: `Mốc ${i + 1}`,
    points: MILESTONE_POINTS[Math.min(i, MILESTONE_POINTS.length - 1)] ?? 1000,
    isSafeMilestone: (i + 1) % 5 === 0 || i + 1 === totalQuestions,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Left/Main Game Show Arena (8 cols on desktop) */}
      <div className="lg:col-span-8 space-y-4">
        {/* Stage Header & Lifelines Bar */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#312E81] border-2 border-indigo-400/50 text-white p-5 space-y-4 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/30 border border-indigo-300/50 flex items-center justify-center shrink-0">
                <Crown className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <p className="text-xs font-bold text-indigo-200">
                  Sân khấu Ai là triệu phú nhí · Thưởng XP, Sao & Huy hiệu
                </p>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-white">
                  Mốc {questionIndex + 1} / {totalQuestions} ·{' '}
                  <span className="text-amber-300 tabular-nums">
                    {(MILESTONE_POINTS[Math.min(questionIndex, MILESTONE_POINTS.length - 1)] ?? 1000).toLocaleString('vi-VN')}{' '}
                    điểm mốc
                  </span>
                </h2>
              </div>
            </div>

            <div className="text-right text-xs text-indigo-100 tabular-nums">
              <p className="font-bold text-emerald-300">
                Đã vượt {correctCountSoFar} mốc
              </p>
              <p className="opacity-85">Mục tiêu: ≥ {run.setup.winAccuracyPercent}%</p>
            </div>
          </div>

          {/* 3 Safe Educational Lifelines */}
          <div className="pt-2 border-t border-white/15">
            {strictMode ? (
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-200">
                <Lock className="w-4 h-4 shrink-0" />
                <span>
                  Chế độ Kiểm tra nghiêm ngặt đang bật — quyền hỗ trợ tạm khóa để đảm bảo bảo vệ đáp án.
                </span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold text-indigo-200 mr-1">
                  Quyền hỗ trợ học tập:
                </span>

                <button
                  type="button"
                  disabled={run.lifelines.usedFiftyFifty || isAnswered}
                  onClick={handleUseFiftyFifty}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    run.lifelines.usedFiftyFifty
                      ? 'bg-slate-800 border-slate-700 text-slate-400 line-through'
                      : 'bg-indigo-600/80 hover:bg-indigo-500 border-indigo-300/60 text-white'
                  }`}
                >
                  <Percent className="w-3.5 h-3.5" />
                  <span>50 : 50</span>
                </button>

                <button
                  type="button"
                  disabled={run.lifelines.usedWarriorHint || isAnswered}
                  onClick={handleUseWarriorHint}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    run.lifelines.usedWarriorHint
                      ? 'bg-slate-800 border-slate-700 text-slate-400 line-through'
                      : 'bg-amber-600/80 hover:bg-amber-500 border-amber-300/60 text-white'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Gợi ý Chiến binh</span>
                </button>

                <button
                  type="button"
                  disabled={run.lifelines.usedRobotPoll || isAnswered}
                  onClick={handleUseRobotPoll}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    run.lifelines.usedRobotPoll
                      ? 'bg-slate-800 border-slate-700 text-slate-400 line-through'
                      : 'bg-sky-600/80 hover:bg-sky-500 border-sky-300/60 text-white'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Khảo sát Robot</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Reusable Question Pad (Dark Game Show Mode) */}
        <MiniGameQuestionPad
          question={currentQuestion}
          questionIndex={questionIndex}
          totalQuestions={totalQuestions}
          lockedOptionOrder={lockedOptions}
          savedAnswer={run.answers[currentQuestion.id]}
          grade={currentGrade}
          eliminatedOptionIds={eliminatedIds}
          robotPollByOptionId={robotPoll}
          lifelineHintText={
            hintUnlocked
              ? currentQuestion.hints?.step1 ||
                'Con hãy đọc thật kỹ từ khóa quan trọng trong đề bài và loại trừ phương án chưa hợp lý nhé!'
              : undefined
          }
          surfaceVariant="dark"
          onSubmitAnswer={onSubmitAnswer}
          onNextQuestion={onNextQuestion}
        />
      </div>

      {/* Right Sidebar: Configurable Knowledge Milestone Ladder (4 cols on desktop) */}
      <aside className="lg:col-span-4 rounded-3xl bg-slate-900 border-2 border-indigo-400/40 p-4 text-white space-y-2.5">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <span className="font-display text-sm font-extrabold text-amber-300">
            Thang {totalQuestions} mốc Tri thức
          </span>
          <span className="text-[11px] font-semibold text-indigo-200 inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            Không dùng tiền thật
          </span>
        </div>

        <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1">
          {[...milestones].reverse().map((m) => {
            const qId = run.questionIds[m.index];
            const g = run.grades[qId];
            const isCurrent = m.index === questionIndex;
            let rowCls = 'bg-slate-800/40 text-slate-300 border-transparent';
            if (isCurrent) {
              rowCls = 'bg-amber-500/25 border-amber-300 text-amber-100 font-extrabold';
            } else if (g?.status === 'correct') {
              rowCls = 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200';
            } else if (g) {
              rowCls = 'bg-slate-800/70 border-slate-700 text-slate-400';
            }

            return (
              <div
                key={m.index}
                className={`flex items-center justify-between px-3 py-1.5 rounded-xl border text-xs sm:text-sm tabular-nums ${rowCls}`}
              >
                <span className="flex items-center gap-2">
                  <span className="font-mono font-bold w-6">{m.index + 1}.</span>
                  <span>{m.isSafeMilestone ? `${m.label} (Mốc vàng)` : m.label}</span>
                </span>
                <span className="font-mono font-bold">
                  {m.points.toLocaleString('vi-VN')} đ
                </span>
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
};

export default JuniorMillionaireGame;
