import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Play,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { MathSimulationMeta } from '../../firebase/simulationService';
import { audioManager } from '../../game/audioManager';
import { useGamification } from '../../game/gamification/gamificationContext';
import { MathSimulationSemester } from '../../utils/simulationHtmlParser';

interface MathSimulationLibraryModalProps {
  open: boolean;
  subjectName: string;
  simulations: MathSimulationMeta[];
  onOpenSimulation: (sim: MathSimulationMeta) => void;
  onLaunchLinkedLesson?: (lessonId: string) => void;
  resolveLinkedPractice?: (
    sim: MathSimulationMeta,
  ) => { lessonId: string; lessonTitle: string; questionCount: number } | null;
  onClose: () => void;
}

const SEMESTER_LABELS: Record<'all_filter' | MathSimulationSemester, string> = {
  all_filter: 'Tất cả',
  hk1: 'Học kì 1',
  hk2: 'Học kì 2',
  all: 'Cả năm',
};

export const MathSimulationLibraryModal: React.FC<MathSimulationLibraryModalProps> = ({
  open,
  subjectName,
  simulations,
  onOpenSimulation,
  onLaunchLinkedLesson,
  resolveLinkedPractice,
  onClose,
}) => {
  const { hasExploredSimulation } = useGamification();
  const [searchQuery, setSearchQuery] = useState('');
  const [semesterFilter, setSemesterFilter] = useState<'all_filter' | 'hk1' | 'hk2'>('all_filter');
  const [topicFilter, setTopicFilter] = useState<string>('all');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  useEffect(() => {
    if (open) {
      setSearchQuery('');
      setSemesterFilter('all_filter');
      setTopicFilter('all');
    }
  }, [open]);

  const uniqueTopics = useMemo(() => {
    const set = new Set<string>();
    for (const sim of simulations) {
      if (sim.topicTitle) set.add(sim.topicTitle);
    }
    return Array.from(set);
  }, [simulations]);

  const exploredCount = useMemo(
    () => simulations.filter((s) => hasExploredSimulation(s.id)).length,
    [hasExploredSimulation, simulations],
  );

  const filteredSimulations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return simulations.filter((sim) => {
      if (semesterFilter !== 'all_filter' && sim.semester !== semesterFilter && sim.semester !== 'all') {
        return false;
      }
      if (topicFilter !== 'all' && sim.topicTitle !== topicFilter) {
        return false;
      }
      if (!q) return true;
      return (
        sim.title.toLowerCase().includes(q) ||
        sim.topicTitle.toLowerCase().includes(q) ||
        (sim.description?.toLowerCase().includes(q) ?? false) ||
        (sim.lessonNumber > 0 && `bài ${sim.lessonNumber}`.includes(q))
      );
    });
  }, [searchQuery, semesterFilter, simulations, topicFilter]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Xưởng Mô phỏng ${subjectName}`}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden animate-page-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 shrink-0 bg-gradient-to-r from-indigo-50/70 via-sky-50/50 to-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 leading-tight">
                Xưởng Mô phỏng {subjectName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 tabular-nums">
                Đã khám phá <strong className="text-indigo-700">{exploredCount}/{simulations.length}</strong> bài · Mở học trực quan, chơi thử thách &amp; in phiếu A4
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thư viện mô phỏng"
            className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-5 sm:px-6 py-3 border-b border-slate-200 bg-slate-50/80 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70">
              {(['all_filter', 'hk1', 'hk2'] as const).map((sem) => {
                const active = semesterFilter === sem;
                return (
                  <button
                    key={sem}
                    type="button"
                    onClick={() => {
                      audioManager.play('click');
                      setSemesterFilter(sem);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {SEMESTER_LABELS[sem]}
                  </button>
                );
              })}
            </div>

            {uniqueTopics.length > 1 && (
              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                aria-label="Lọc theo chủ đề"
                className="min-h-[34px] px-3 py-1 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="all">Tất cả chủ đề ({uniqueTopics.length})</option>
                {uniqueTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm số bài, tên bài mô phỏng..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Simulation Grid */}
        <div className="overflow-y-auto p-5 sm:p-6 flex-1">
          {filteredSimulations.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center space-y-2">
              <FlaskConical className="w-9 h-9 text-slate-400 mx-auto" />
              <p className="font-display text-base font-extrabold text-slate-900">
                {simulations.length === 0
                  ? 'Chưa có bài mô phỏng nào được đăng'
                  : 'Không tìm thấy bài mô phỏng phù hợp'}
              </p>
              <p className="text-sm text-slate-600">
                {simulations.length === 0
                  ? 'Thầy cô đang cập nhật thêm các bài mô phỏng trực quan cho môn Toán lớp 4.'
                  : 'Em thử đổi bộ lọc học kì hoặc xóa từ khóa tìm kiếm nhé.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredSimulations.map((sim) => {
                const explored = hasExploredSimulation(sim.id);
                const resolvedPractice = resolveLinkedPractice?.(sim) ?? null;
                const canPracticeLinked =
                  Boolean(resolvedPractice) &&
                  (resolvedPractice?.questionCount ?? 0) > 0 &&
                  Boolean(onLaunchLinkedLesson);

                return (
                  <div
                    key={sim.id}
                    className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3.5 transition-all ${
                      explored
                        ? 'bg-emerald-50/35 border-emerald-200 hover:border-emerald-400'
                        : 'bg-white border-slate-200 hover:border-indigo-400'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                        <span className="truncate">
                          {sim.lessonNumber > 0 ? `Bài ${sim.lessonNumber} · ` : ''}
                          {sim.topicTitle} · {SEMESTER_LABELS[sim.semester]}
                        </span>
                        {explored && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold whitespace-nowrap shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Đã khám phá
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-base sm:text-[17px] font-extrabold text-slate-950 leading-snug">
                        {sim.title}
                      </h3>

                      {sim.description && (
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {sim.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold tabular-nums">
                        {explored ? (
                          <span className="text-emerald-700 inline-flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" />
                            Đã nhận thưởng
                          </span>
                        ) : (
                          <span className="text-amber-700 inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                            +{sim.xpReward} XP
                            {sim.starReward > 0 ? ` · +${sim.starReward} Sao` : ''}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {canPracticeLinked && resolvedPractice && onLaunchLinkedLesson && (
                          <button
                            type="button"
                            title={`Làm bài tập: ${resolvedPractice.lessonTitle} (${resolvedPractice.questionCount} câu)`}
                            onClick={() => {
                              audioManager.play('click');
                              onClose();
                              onLaunchLinkedLesson(resolvedPractice.lessonId);
                            }}
                            className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
                          >
                            <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Làm bài tập</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            audioManager.play('portal');
                            onOpenSimulation(sim);
                          }}
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors shadow-xs"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>{explored ? 'Xem lại' : 'Mở mô phỏng'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
