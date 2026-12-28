import React from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { DailyPlanTask, DailyStudyPlanSummary } from '../../utils/dailyStudyPlan';
import { ReportSemesterFilter } from '../../utils/semesterUtils';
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
  selectedSemester?: ReportSemesterFilter;
  onChangeSemester?: (semester: ReportSemesterFilter) => void;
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
  onOpenValley: () => void;
}

const KIND_LABELS: Record<DailyPlanTask['kind'], string> = {
  srs_review: 'Ôn nhắc lại câu sai',
  resume_draft: 'Đang học dở',
  weak_topic: 'Củng cố điểm yếu',
  new_lesson: 'Khám phá bài mới',
};

export const DailySmartPlanCard: React.FC<DailySmartPlanCardProps> = ({
  plan,
  habit,
  onChangeGoalMinutes,
  selectedSemester = plan.semester,
  onChangeSemester,
  onResumeSession,
  onStartPractice,
  onOpenValley,
}) => {
  if (plan.tasks.length === 0) return null;

  const handleRunTask = (task: DailyPlanTask) => {
    if (task.resumeSession) {
      onResumeSession(task.resumeSession);
      return;
    }
    if (task.launchParams) {
      onStartPractice({
        ...task.launchParams,
        studyMode: 'practice',
      });
    }
  };

  const semesterShort =
    selectedSemester === 'hk1' ? 'HK1' : selectedSemester === 'hk2' ? 'HK2' : null;

  const todayMinutes = habit?.todayMinutes ?? plan.todayMinutes;
  const goalMinutes = habit?.goalMinutes ?? 15;
  const progressPercent = habit
    ? habit.progressPercent
    : Math.min(100, Math.round((todayMinutes / goalMinutes) * 100));
  const isGoalMet = habit ? habit.isTodayGoalMet : todayMinutes >= goalMinutes;
  const remainingMinutes = habit
    ? habit.remainingMinutes
    : Math.max(0, goalMinutes - todayMinutes);

  return (
    <section
      aria-label="Mục tiêu tự học và lộ trình hôm nay"
      className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-3.5"
    >
      {/* Unified Top Control Strip: Title + Semester Switcher + Goal Preset Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {isGoalMet ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          ) : (
            <CalendarCheck2 className="w-5 h-5 text-sky-700 shrink-0" />
          )}
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 leading-snug text-balance">
            {isGoalMet
              ? `Hoàn thành mục tiêu ${goalMinutes} phút hôm nay`
              : `Mục tiêu tự học ${goalMinutes} phút hôm nay`}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onChangeSemester && (
            <div
              role="group"
              aria-label="Chọn học kì hiển thị"
              className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-slate-100"
            >
              {(
                [
                  { id: 'all', label: 'Cả năm' },
                  { id: 'hk1', label: 'Học kì 1' },
                  { id: 'hk2', label: 'Học kì 2' },
                ] as const
              ).map((item) => {
                const active = selectedSemester === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      audioManager.play('click');
                      onChangeSemester(item.id);
                    }}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      active
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-700 hover:text-sky-800'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}

          {onChangeGoalMinutes && (
            <div
              role="group"
              aria-label="Đổi mục tiêu số phút học mỗi ngày"
              className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-slate-100"
            >
              {DAILY_GOAL_PRESETS.map((preset) => {
                const active = goalMinutes === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeGoalMinutes(preset)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold tabular-nums whitespace-nowrap cursor-pointer transition-colors ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {preset}p
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Compact 2-Column Progress & 7-Day Streak Row (No Duplicate Nudge Text) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Left (6 cols): Daily Progress Bar + Clean Tabular Stats */}
        <div className="lg:col-span-6 space-y-2">
          <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isGoalMet
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                  : 'bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600'
              }`}
              style={{
                width: `${Math.max(progressPercent > 0 ? 6 : 0, progressPercent)}%`,
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
            <span
              className={`inline-flex items-center gap-1 font-extrabold whitespace-nowrap ${
                isGoalMet ? 'text-emerald-700' : 'text-sky-800'
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>
                {todayMinutes}/{goalMinutes} phút ({progressPercent}%)
              </span>
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="whitespace-nowrap">
              {isGoalMet
                ? `Đã xong ${plan.todayCompletedSessions} bài hôm nay`
                : `Còn ${remainingMinutes} phút · Xong ${plan.todayCompletedSessions} bài`}
            </span>
            {(plan.dueSrsCount > 0 || plan.totalDueSrsCount > 0) && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={onOpenValley}
                  className="text-rose-700 hover:text-rose-900 font-bold underline decoration-rose-300 underline-offset-2 cursor-pointer whitespace-nowrap"
                >
                  {plan.dueSrsCount > 0
                    ? semesterShort && plan.totalDueSrsCount !== plan.dueSrsCount
                      ? `${plan.dueSrsCount} câu cần ôn (${semesterShort})`
                      : `${plan.dueSrsCount} câu đến lịch ôn`
                    : `${plan.totalDueSrsCount} câu cần ôn (cả năm)`}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Right (6 cols): Live Study Streak + Compact 7-Day Habit Strip */}
        {habit && (
          <div className="lg:col-span-6 lg:border-l lg:border-slate-100 lg:pl-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 shrink-0">
              <span
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  habit.currentStreakDays > 0
                    ? habit.streakActiveToday
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-amber-50 text-amber-600'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <Flame className="w-4 h-4" />
              </span>
              <div>
                <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 leading-tight tabular-nums">
                  Chuỗi {habit.currentStreakDays} ngày
                </p>
                <p className="text-xs font-semibold text-slate-500 tabular-nums">
                  {habit.needsStudyTodayToKeepStreak
                    ? 'Học 1 bài để giữ chuỗi'
                    : `Kỷ lục ${habit.bestStreakDays} ngày · ${habit.weekActiveDaysCount}/7 ngày`}
                </p>
              </div>
            </div>

            <div
              className="grid grid-cols-7 gap-1 flex-1 sm:max-w-[300px]"
              role="list"
              aria-label="Lịch sử tự học 7 ngày gần nhất"
            >
              {habit.last7Days.map((day) => {
                const statusText = day.goalMet
                  ? `Đạt mục tiêu (${day.minutes} phút)`
                  : day.hasStudied
                    ? `Có học (${day.minutes} phút)`
                    : 'Chưa học';
                return (
                  <div
                    key={day.dateKey}
                    role="listitem"
                    title={`${day.weekdayLabel} ngày ${day.dayNumber}: ${statusText}`}
                    className="flex flex-col items-center gap-0.5"
                  >
                    <span
                      className={`text-[10px] font-bold tabular-nums ${
                        day.isToday ? 'text-sky-800' : 'text-slate-500'
                      }`}
                    >
                      {day.isToday ? 'Nay' : day.weekdayLabel}
                    </span>
                    <div
                      className={`w-full min-h-[30px] rounded-lg border-2 flex items-center justify-center font-mono text-[11px] font-extrabold tabular-nums transition-colors ${
                        day.goalMet
                          ? 'bg-emerald-600 border-emerald-700 text-white'
                          : day.hasStudied
                            ? 'bg-sky-50 border-sky-400 text-sky-900'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                      } ${
                        day.isToday
                          ? day.goalMet
                            ? 'ring-2 ring-offset-1 ring-emerald-500'
                            : 'ring-2 ring-offset-1 ring-sky-500'
                          : ''
                      }`}
                    >
                      {day.goalMet ? (
                        <Check className="w-3.5 h-3.5 shrink-0" />
                      ) : day.hasStudied ? (
                        <span>{day.minutes}p</span>
                      ) : (
                        <span>–</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3-Step Smart Study Route */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        {plan.tasks.map((task) => {
          const isSrs = task.kind === 'srs_review';
          const isResume = task.kind === 'resume_draft';
          const taskSemShort =
            task.semester === 'hk1' ? 'HK1' : task.semester === 'hk2' ? 'HK2' : null;

          return (
            <div
              key={task.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-300 transition-colors p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-semibold">
                  <span
                    className={`truncate ${
                      isSrs
                        ? 'text-rose-700 font-bold'
                        : isResume
                          ? 'text-amber-800 font-bold'
                          : 'text-sky-700 font-bold'
                    }`}
                  >
                    0{task.stepNumber}. {KIND_LABELS[task.kind]}
                    {taskSemShort && (
                      <span className="text-slate-500 font-semibold"> · {taskSemShort}</span>
                    )}
                  </span>
                  <span className="tabular-nums shrink-0 whitespace-nowrap font-bold text-slate-600">
                    ~{task.estimatedMinutes} phút
                  </span>
                </div>

                <h3
                  className="font-display text-sm sm:text-[15px] font-extrabold text-slate-950 mt-1 line-clamp-2 leading-snug"
                  title={task.title}
                >
                  {task.title}
                </h3>

                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed line-clamp-1">
                  {task.subtitle}
                </p>
              </div>

              <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap">
                  {task.questionCount} câu hỏi
                </span>
                <button
                  type="button"
                  onClick={() => handleRunTask(task)}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isSrs
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : isResume
                        ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                        : 'bg-sky-600 hover:bg-sky-700 text-white'
                  }`}
                >
                  {isSrs ? (
                    <RotateCcw className="w-3.5 h-3.5" />
                  ) : isResume ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>{task.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
