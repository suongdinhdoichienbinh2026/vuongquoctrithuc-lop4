import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Flame,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  Question,
  QuestionGradeResult,
  UserAnswer,
} from '../../../types/curriculum';
import { audioManager } from '../../audioManager';
import { useGameSettings } from '../../gameSettingsContext';
import {
  computeBotStepPercent,
  computeGameScoreDelta,
  gradeMiniGameAnswer,
} from '../miniGameEngine';
import { getMiniGameTemplateById } from '../miniGameRegistry';
import { MiniGameRunSnapshot } from '../miniGameTypes';

export interface MiniGameStageRenderProps {
  run: MiniGameRunSnapshot;
  currentQuestion: Question;
  currentGrade?: QuestionGradeResult;
  questionIndex: number;
  totalQuestions: number;
  correctCountSoFar: number;
  wrongCountSoFar: number;
  timeRemainingSec: number | null;
  lastOutcomePulse: 'idle' | 'correct' | 'wrong';
  reduceMotion: boolean;
  onSubmitAnswer: (answer: UserAnswer) => void;
  onNextQuestion: () => void;
  onUpdateRun: (updater: (prev: MiniGameRunSnapshot) => MiniGameRunSnapshot) => void;
}

interface MiniGameArenaShellProps {
  initialRun: MiniGameRunSnapshot;
  questionMap: Record<string, Question>;
  onPersistRun: (snapshot: MiniGameRunSnapshot) => void;
  onQuestionGraded?: (question: Question, grade: QuestionGradeResult) => void;
  onCompleteRun: (completedRun: MiniGameRunSnapshot) => void;
  onExitArena: () => void;
  children: (stage: MiniGameStageRenderProps) => React.ReactNode;
}

export const MiniGameArenaShell: React.FC<MiniGameArenaShellProps> = ({
  initialRun,
  questionMap,
  onPersistRun,
  onQuestionGraded,
  onCompleteRun,
  onExitArena,
  children,
}) => {
  const { settings, isSoundEffectivelyOn, toggleMuteAll } = useGameSettings();
  const [run, setRun] = useState<MiniGameRunSnapshot>(initialRun);
  const [lastOutcomePulse, setLastOutcomePulse] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [timeRemainingSec, setTimeRemainingSec] = useState<number | null>(() =>
    initialRun.setup.timerMode !== 'off' && initialRun.setup.secondsPerQuestion > 0
      ? initialRun.setup.secondsPerQuestion
      : null,
  );

  const runRef = useRef(run);
  runRef.current = run;
  const completedEmittedRef = useRef(false);

  const tpl = getMiniGameTemplateById(run.setup.gameTemplateId);
  const currentQuestionId = run.questionIds[run.currentIndex];
  const currentQuestion = questionMap[currentQuestionId];
  const currentGrade = currentQuestion ? run.grades[currentQuestion.id] : undefined;

  // Elapsed total seconds tracker (cleaned up properly on unmount)
  useEffect(() => {
    const id = window.setInterval(() => {
      setRun((prev) => {
        if (prev.status !== 'in_progress') return prev;
        return { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Reset per-question timer whenever question index changes
  useEffect(() => {
    if (run.setup.timerMode !== 'off' && run.setup.secondsPerQuestion > 0) {
      setTimeRemainingSec(run.setup.secondsPerQuestion);
    } else {
      setTimeRemainingSec(null);
    }
    setLastOutcomePulse('idle');
  }, [run.currentIndex, run.setup.secondsPerQuestion, run.setup.timerMode]);

  const commitRunUpdate = useCallback(
    (updater: (prev: MiniGameRunSnapshot) => MiniGameRunSnapshot) => {
      setRun((prev) => {
        const next = updater(prev);
        onPersistRun(next);
        return next;
      });
    },
    [onPersistRun],
  );

  const handleSubmitAnswer = useCallback(
    (answer: UserAnswer) => {
      const snap = runRef.current;
      const qId = snap.questionIds[snap.currentIndex];
      const q = questionMap[qId];
      if (!q || snap.grades[qId]) return;

      const grade = gradeMiniGameAnswer(q, answer);
      const isCorrect = grade.status === 'correct';
      const nextStreak = isCorrect ? snap.streak + 1 : 0;
      const bestStreak = Math.max(snap.bestStreak, nextStreak);
      const scoreDelta = computeGameScoreDelta({
        templateId: snap.setup.gameTemplateId,
        isCorrect,
        nextStreak,
        questionIndex: snap.currentIndex,
        totalQuestions: snap.questionIds.length,
      });

      const botStep =
        snap.setup.gameTemplateId === 'racing_knowledge'
          ? computeBotStepPercent(snap.setup.botSpeed, snap.questionIds.length)
          : 0;
      const nextBot = Math.min(100, Math.round((snap.botProgressPercent + botStep) * 10) / 10);

      audioManager.play(isCorrect ? (nextStreak >= 3 ? 'star' : 'correct') : 'incorrect', true);
      setLastOutcomePulse(isCorrect ? 'correct' : 'wrong');

      const nextSnapshot: MiniGameRunSnapshot = {
        ...snap,
        answers: { ...snap.answers, [qId]: answer },
        grades: { ...snap.grades, [qId]: grade },
        gameScore: snap.gameScore + scoreDelta,
        streak: nextStreak,
        bestStreak,
        botProgressPercent: nextBot,
        updatedAtIso: new Date().toISOString(),
      };

      setRun(nextSnapshot);
      onPersistRun(nextSnapshot);
      if (!snap.setup.isAdminPreview && onQuestionGraded) {
        onQuestionGraded(q, grade);
      }
    },
    [onPersistRun, onQuestionGraded, questionMap],
  );

  // Per-question countdown tick (cleanly stops when answered or unmounted; never forces restart on timeout)
  useEffect(() => {
    if (timeRemainingSec === null || Boolean(currentGrade) || run.status !== 'in_progress') {
      return;
    }
    if (timeRemainingSec <= 0) {
      // Gently mark unanswered timeout and show explanation so learner can continue
      if (currentQuestion) {
        let emptyAns: UserAnswer;
        switch (currentQuestion.type) {
          case 'multiple_choice':
            emptyAns = { kind: 'multiple_choice', selectedOptionId: '' };
            break;
          case 'multi_part_choice':
            emptyAns = { kind: 'multi_part_choice', selections: {} };
            break;
          case 'convenient_calc':
            emptyAns = { kind: 'convenient_calc', stepValues: {}, freeText: '' };
            break;
          case 'sentence_order':
            emptyAns = { kind: 'sentence_order', selectedIndices: [] };
            break;
          case 'matching_pairs':
            emptyAns = { kind: 'matching_pairs', matches: {} };
            break;
          default:
            emptyAns = { kind: 'vertical_math', alignmentIndex: null, resultText: '' };
            break;
        }
        handleSubmitAnswer(emptyAns);
      }
      return;
    }

    const timerId = window.setTimeout(() => {
      if (timeRemainingSec <= 6 && timeRemainingSec > 1) {
        audioManager.play('countdown');
      }
      setTimeRemainingSec((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [currentGrade, currentQuestion, handleSubmitAnswer, run.status, timeRemainingSec]);

  const handleNextQuestion = useCallback(() => {
    const snap = runRef.current;
    audioManager.play('click');

    if (snap.currentIndex + 1 >= snap.questionIds.length) {
      if (completedEmittedRef.current) return;
      completedEmittedRef.current = true;
      const doneSnap: MiniGameRunSnapshot = {
        ...snap,
        status: 'completed',
        completedAtIso: new Date().toISOString(),
        updatedAtIso: new Date().toISOString(),
      };
      setRun(doneSnap);
      audioManager.play('victory', true);
      onCompleteRun(doneSnap);
      return;
    }

    const nextSnap: MiniGameRunSnapshot = {
      ...snap,
      currentIndex: snap.currentIndex + 1,
      updatedAtIso: new Date().toISOString(),
    };
    setRun(nextSnap);
    onPersistRun(nextSnap);
  }, [onCompleteRun, onPersistRun]);

  const { correctCountSoFar, wrongCountSoFar } = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const qId of run.questionIds) {
      const g = run.grades[qId];
      if (!g) continue;
      if (g.status === 'correct') correct++;
      else wrong++;
    }
    return { correctCountSoFar: correct, wrongCountSoFar: wrong };
  }, [run.grades, run.questionIds]);

  if (!currentQuestion) {
    return (
      <div className="rounded-3xl bg-white border-2 border-slate-200 p-8 text-center space-y-4">
        <p className="font-display text-lg font-bold text-slate-900">
          Không tìm thấy câu hỏi cho lượt chơi này.
        </p>
        <button
          type="button"
          onClick={onExitArena}
          className="px-5 py-2.5 rounded-xl bg-sky-600 text-white font-bold text-sm cursor-pointer"
        >
          Quay lại Thế giới Mini Game
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-page-reveal">
      {/* Admin Preview Guard Banner */}
      {run.setup.isAdminPreview && (
        <div
          role="status"
          className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-4 py-3 text-xs sm:text-sm font-bold text-amber-950 flex items-center gap-2"
        >
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            Chế độ Xem trước Quản trị — Không lưu lịch sử học sinh, không cộng XP, Sao hoặc Huy hiệu.
          </span>
        </div>
      )}

      {/* Auto-relaxed timer advisory for long reading passages */}
      {run.timerAutoRelaxedReason && (
        <div className="rounded-2xl bg-sky-50 border border-sky-200 px-4 py-2.5 text-xs sm:text-sm font-medium text-sky-900">
          {run.timerAutoRelaxedReason}
        </div>
      )}

      {/* Compact Top Game HUD */}
      <div className="game-hud-bar rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              onExitArena();
            }}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Thoát game</span>
          </button>

          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 truncate">
              {run.setup.title}
            </p>
            <p className="text-xs text-slate-600 truncate">
              {tpl?.name} · {run.setup.targetTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs sm:text-sm font-bold text-slate-800 shrink-0">
          <div className="tabular-nums">
            <span className="text-slate-500 font-medium mr-1">Điểm game:</span>
            <span className="text-sky-700 font-extrabold">
              {run.gameScore.toLocaleString('vi-VN')}
            </span>
          </div>

          <div className="tabular-nums">
            <span className="text-emerald-700">Đúng {correctCountSoFar}</span>
            <span className="text-slate-400 mx-1">/</span>
            <span className="text-slate-600">{run.questionIds.length}</span>
          </div>

          {run.streak >= 2 && (
            <div className="inline-flex items-center gap-1 text-amber-700 tabular-nums">
              <Flame className="w-4 h-4 text-amber-500" />
              <span>Chuỗi {run.streak}</span>
            </div>
          )}

          {timeRemainingSec !== null && (
            <div
              className={`inline-flex items-center gap-1 font-mono tabular-nums ${
                timeRemainingSec <= 6 ? 'text-rose-700 font-extrabold' : 'text-slate-700'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{timeRemainingSec}s</span>
            </div>
          )}

          <button
            type="button"
            onClick={toggleMuteAll}
            aria-label={isSoundEffectivelyOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className="w-9 h-9 rounded-xl border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            {isSoundEffectivelyOn ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Game-Specific Animated Stage + Question Pad */}
      {children({
        run,
        currentQuestion,
        currentGrade,
        questionIndex: run.currentIndex,
        totalQuestions: run.questionIds.length,
        correctCountSoFar,
        wrongCountSoFar,
        timeRemainingSec,
        lastOutcomePulse,
        reduceMotion: settings.reduceMotion,
        onSubmitAnswer: handleSubmitAnswer,
        onNextQuestion: handleNextQuestion,
        onUpdateRun: commitRunUpdate,
      })}
    </div>
  );
};
