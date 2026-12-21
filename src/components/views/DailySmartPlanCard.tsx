import React from 'react';
import { ArrowRight, CalendarCheck2, Clock, Flame, Play, RotateCcw, Sparkles } from 'lucide-react';
import { DailyPlanTask, DailyStudyPlanSummary } from '../../utils/dailyStudyPlan';
import { getSemesterFilterLabel, ReportSemesterFilter } from '../../utils/semesterUtils';
import { SavedSession, PracticeMode, SubjectId } from '../../types/curriculum';

interface DailySmartPlanCardProps {
  plan: DailyStudyPlanSummary;
  selectedSemester?: ReportSemesterFilter;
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
  selectedSemester = plan.semester,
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

  const semesterLabel = getSemesterFilterLabel(selectedSemester);
  const semesterShort =
    selectedSemester === 'hk1' ? 'HK1' : selectedSemester === 'hk2' ? 'HK2' : null;

  return (
    <section
      aria-label="Lộ trình tự học hôm nay"
      className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-4 sm:p-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 pb-3 border-b border-slate-100">
        <div>
          <p className="text-xs font-semibold text-sky-700 flex items-center gap-1.5">
            <CalendarCheck2 className="w-3.5 h-3.5 shrink-0" />
            <span>
              Kế hoạch tự học hôm nay · {semesterLabel}
            </span>
          </p>
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5 text-balance">
            Lộ trình {plan.totalEstimatedMinutes} phút cho con hôm nay
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs font-semibold text-slate-600 tabular-nums">
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            Hôm nay: {plan.todayMinutes} phút
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <Flame className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            Đã xong {plan.todayCompletedSessions} bài
          </span>
          {(plan.dueSrsCount > 0 || plan.totalDueSrsCount > 0) && (
            <>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <button
                type="button"
                onClick={onOpenValley}
                className="text-rose-700 hover:text-rose-800 underline decoration-rose-300 underline-offset-2 cursor-pointer whitespace-nowrap"
              >
                {plan.dueSrsCount > 0
                  ? semesterShort && plan.totalDueSrsCount !== plan.dueSrsCount
                    ? `${plan.dueSrsCount} câu cần ôn (${semesterShort}) · ${plan.totalDueSrsCount} cả năm`
                    : `${plan.dueSrsCount} câu cần ôn lại`
                  : `${plan.totalDueSrsCount} câu cần ôn lại (cả năm)`}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-3.5">
        {plan.tasks.map((task) => {
          const isSrs = task.kind === 'srs_review';
          const isResume = task.kind === 'resume_draft';
          const taskSemShort =
            task.semester === 'hk1' ? 'HK1' : task.semester === 'hk2' ? 'HK2' : null;

          return (
            <div
              key={task.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-sky-300 transition-colors p-3.5"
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
                  <span className="tabular-nums shrink-0 whitespace-nowrap">
                    ~{task.estimatedMinutes} phút
                  </span>
                </div>

                <h3
                  className="font-display text-sm sm:text-[15px] font-extrabold text-slate-900 mt-1.5 line-clamp-2 leading-snug"
                  title={task.title}
                >
                  {task.title}
                </h3>

                <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                  {task.subtitle}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                  {task.questionCount} câu hỏi
                </span>
                <button
                  type="button"
                  onClick={() => handleRunTask(task)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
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
