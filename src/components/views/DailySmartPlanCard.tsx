import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flame,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { DailyPlanTask, DailyStudyPlanSummary } from '../../utils/dailyStudyPlan';
import {
  DAILY_GOAL_PRESETS,
  StudyHabitSummary,
} from '../../utils/studyHabitTracker';
import { SavedSession, PracticeMode, SubjectId } from '../../types/curriculum';
import { audioManager } from '../../game/audioManager';

interface DailySmartPlanCardProps {
  plan: DailyStudyPlanSummary;
  habit?: StudyHabitSummary;
  onChangeGoalMinutes?: (minutes: number) => void;
  onResumeSession: (session: SavedSession) => void;
  onStartPractice: (params: {
    mode: PracticeMode;
    studyMode?: 'practice' | 'mock_exam';
    subjectId: SubjectId;
    targetId: string;
    targetTitle: string;
    questionIds: string[];
    shuffleQuestions?: boolean;
    forceShuffleOptions?: boolean;
  }) => void;
}

const KIND_LABELS: Record<DailyPlanTask['kind'], string> = {
  srs_review: 'Ôn câu sai',
  resume_draft: 'Đang học dở',
  weak_topic: 'Củng cố điểm yếu',
  new_lesson: 'Bài mới gợi ý',
};

const getCleanTaskSubtitle = (task: DailyPlanTask): string => {
  const titleLower = task.title.toLowerCase();
  const subjectLower = task.subjectName.toLowerCase();
  const prefix = `${task.subjectName} · `;
  if (
    task.subtitle.startsWith(prefix) &&
    subjectLower.length > 0 &&
    titleLower.includes(subjectLower)
  ) {
    return task.subtitle.slice(prefix.length);
  }
  return task.subtitle;
};

const getTaskIcon = (kind: DailyPlanTask['kind']) => {
  if (kind === 'srs_review') return <RotateCcw className="w-4 h-4 shrink-0" />;
  if (kind === 'resume_draft') return <Play className="w-4 h-4 shrink-0" />;
  return <Sparkles className="w-4 h-4 shrink-0" />;
};

export const DailySmartPlanCard: React.FC<DailySmartPlanCardProps> = ({
  plan,
  habit,
  onChangeGoalMinutes,
  onResumeSession,
  onStartPractice,
}) => {
  const [showOtherTasks, setShowOtherTasks] = useState(false);
  const [goalMenuOpen, setGoalMenuOpen] = useState(false);
  const goalMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!goalMenuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (goalMenuRef.current && !goalMenuRef.current.contains(event.target as Node)) {
        setGoalMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setGoalMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [goalMenuOpen]);

  if (plan.tasks.length === 0) return null;

  const primaryTask = plan.tasks[0];
  const otherTasks = plan.tasks.slice(1);

  const handleRunTask = (task: DailyPlanTask) => {
    if (task.resumeSession) {
      onResumeSession(task.resumeSession);
      return;
    }
    if (task.launchParams) {
      onStartPractice(task.launchParams);
    }
  };

  const goalMinutes = habit?.goalMinutes ?? 15;
  const todayMinutes = habit?.todayMinutes ?? plan.todayMinutes;
  const todayProgressPercent =
    habit?.progressPercent ?? Math.min(100, Math.round((todayMinutes / Math.max(1, goalMinutes)) * 100));
  const goalMet = habit?.isTodayGoalMet ?? todayMinutes >= goalMinutes;
  const currentStreak = habit?.currentStreakDays ?? 0;
  const longestStreak = habit?.bestStreakDays ?? 0;
  const todaySessionsCount = habit?.todayCompletedSessions ?? plan.todayCompletedSessions;
  const remainingMinutes = habit?.remainingMinutes ?? Math.max(0, goalMinutes - todayMinutes);

  return (
    <section
      aria-label="Mục tiêu tự học hôm nay"
      className="game-surface rounded-2xl border border-slate-200/90 bg-white overflow-visible"
    >
      {/* Ultra-compact 1-row main strip */}
      <div className="px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col lg:flex-row lg:items-center gap-3.5 lg:gap-5">
        {/* Left: Daily Goal & Streak Summary (~38% width on desktop) */}
        <div className="lg:w-[37%] xl:w-[35%] shrink-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {goalMet ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <CalendarCheck2 className="w-4 h-4 text-sky-600 shrink-0" />
              )}
              <h2 className="font-display text-sm sm:text-base font-extrabold text-slate-950 truncate">
                {goalMet
                  ? `Đã đạt mục tiêu ${goalMinutes} phút`
                  : `Mục tiêu hôm nay · ${goalMinutes} phút`}
              </h2>
            </div>

            {onChangeGoalMinutes && (
              <div ref={goalMenuRef} className="relative shrink-0">
                <button
                  type="button"
                  aria-expanded={goalMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => {
                    audioManager.play('click');
                    setGoalMenuOpen((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold text-slate-600 hover:text-sky-800 hover:bg-sky-50 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                  <span>Đổi mục tiêu</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                      goalMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {goalMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Chọn mục tiêu phút học mỗi ngày"
                    className="absolute right-0 mt-1.5 z-30 w-44 rounded-xl bg-white border border-slate-200 shadow-lg p-1.5"
                  >
                    <p className="px-2 py-1 text-[11px] font-bold text-slate-500">
                      Thời lượng mỗi ngày
                    </p>
                    <div className="space-y-0.5">
                      {DAILY_GOAL_PRESETS.map((preset) => {
                        const active = goalMinutes === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            role="menuitemradio"
                            aria-checked={active}
                            onClick={() => {
                              audioManager.play('click');
                              onChangeGoalMinutes(preset);
                              setGoalMenuOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                              active
                                ? 'bg-sky-50 text-sky-900'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span className="tabular-nums">{preset} phút / ngày</span>
                            {active && <Check className="w-3.5 h-3.5 text-sky-600 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Slim progress bar */}
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                goalMet ? 'bg-emerald-500' : 'bg-sky-500'
              }`}
              style={{
                width: `${Math.max(todayMinutes > 0 ? 8 : 0, todayProgressPercent)}%`,
              }}
            />
          </div>

          {/* Single-line compact progress & streak metadata */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-600 tabular-nums">
            <span
              className={`inline-flex items-center gap-1 font-extrabold ${
                goalMet ? 'text-emerald-700' : 'text-sky-900'
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" />
              {todayMinutes}/{goalMinutes} phút
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-slate-800">
              <Flame
                className={`w-3.5 h-3.5 shrink-0 ${
                  currentStreak > 0 ? 'text-amber-500 fill-amber-400/50' : 'text-slate-400'
                }`}
              />
              Chuỗi {currentStreak} ngày
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-500">
              {longestStreak > 0
                ? `Kỷ lục ${longestStreak} ngày`
                : goalMet
                  ? `Xong ${todaySessionsCount} bài`
                  : `Còn ${remainingMinutes} phút`}
            </span>
            {longestStreak > 0 && todaySessionsCount > 0 && (
              <>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-500">Xong {todaySessionsCount} bài</span>
              </>
            )}
          </div>
        </div>

        {/* Hairline separator */}
        <div
          className="h-px w-full bg-slate-200/80 lg:h-14 lg:w-px shrink-0"
          aria-hidden="true"
        />

        {/* Right: Single Priority Action + Expandable Toggle */}
        <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold tabular-nums">
              <span className="text-sky-700">
                Ưu tiên · {KIND_LABELS[primaryTask.kind]}
              </span>
              {plan.semester === 'all' && primaryTask.semester && (
                <>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-500">
                    {primaryTask.semester === 'hk1' ? 'HK1' : 'HK2'}
                  </span>
                </>
              )}
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-500">~{primaryTask.estimatedMinutes} phút</span>
            </div>

            <h3 className="font-display text-sm sm:text-[15px] font-extrabold text-slate-950 leading-snug truncate">
              {primaryTask.title}
            </h3>

            <p className="text-xs font-medium text-slate-600 truncate">
              {getCleanTaskSubtitle(primaryTask)}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {otherTasks.length > 0 && (
              <button
                type="button"
                aria-expanded={showOtherTasks}
                onClick={() => {
                  audioManager.play('click');
                  setShowOtherTasks((prev) => !prev);
                }}
                className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-xs font-bold text-slate-700 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <span>{otherTasks.length} gợi ý khác</span>
                {showOtherTasks ? (
                  <ChevronUp className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                handleRunTask(primaryTask);
              }}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors shadow-xs ${
                goalMet
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-sky-600 hover:bg-sky-700'
              }`}
            >
              {getTaskIcon(primaryTask.kind)}
              <span>{primaryTask.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable flat drawer for Steps 02 & 03 (Zero nested bordered cards) */}
      {showOtherTasks && otherTasks.length > 0 && (
        <div className="border-t border-slate-200/80 bg-slate-50/60 rounded-b-2xl grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200/80">
          {otherTasks.map((task) => (
            <div
              key={task.id}
              className="px-4 py-3 sm:px-5 flex items-center justify-between gap-3 min-w-0"
            >
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 tabular-nums">
                  <span className="text-slate-700">{KIND_LABELS[task.kind]}</span>
                  {plan.semester === 'all' && task.semester && (
                    <>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span>{task.semester === 'hk1' ? 'HK1' : 'HK2'}</span>
                    </>
                  )}
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span>~{task.estimatedMinutes} phút</span>
                </div>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                  {task.title}
                </p>
                <p className="text-xs font-medium text-slate-600 truncate">
                  {getCleanTaskSubtitle(task)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  handleRunTask(task);
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:border-sky-400 hover:bg-sky-50 hover:text-sky-900 text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <span>{task.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
