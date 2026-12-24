import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FlaskConical,
  Search,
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
  selectedSemester?: 'all' | 'hk1' | 'hk2';
  onChangeSemester?: (semester: 'all' | 'hk1' | 'hk2') => void;
  onOpenSimulation: (sim: MathSimulationMeta) => void;
  onLaunchLinkedLesson?: (lessonId: string) => void;
  resolveLinkedPractice?: (
    sim: MathSimulationMeta,
  ) => { lessonId: string; lessonTitle: string; questionCount: number } | null;
  onClose: () => void;
}

type SemesterFilter = 'all_filter' | 'hk1' | 'hk2';
type ExploredFilter = 'all' | 'unexplored' | 'explored';

const SEMESTER_LABELS: Record<'all_filter' | MathSimulationSemester, string> = {
  all_filter: 'Tất cả',
  hk1: 'Học kì 1',
  hk2: 'Học kì 2',
  all: 'Cả năm',
};

const SEMESTER_ORDER: Record<MathSimulationSemester, number> = {
  hk1: 1,
  hk2: 2,
  all: 3,
};

export const MathSimulationLibraryModal: React.FC<MathSimulationLibraryModalProps> = ({
  open,
  subjectName,
  simulations,
  selectedSemester: controlledSemester,
  onChangeSemester,
  onOpenSimulation,
  onLaunchLinkedLesson,
  resolveLinkedPractice,
  onClose,
}) => {
  const { hasExploredSimulation } = useGamification();
  const [searchQuery, setSearchQuery] = useState('');
  const [localSemesterFilter, setLocalSemesterFilter] = useState<SemesterFilter>('all_filter');
  const semesterFilter: SemesterFilter =
    controlledSemester !== undefined
      ? controlledSemester === 'all'
        ? 'all_filter'
        : controlledSemester
      : localSemesterFilter;
  const setSemesterFilter = (next: SemesterFilter) => {
    setLocalSemesterFilter(next);
    onChangeSemester?.(next === 'all_filter' ? 'all' : next);
  };
  const [exploredFilter, setExploredFilter] = useState<ExploredFilter>('all');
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
      if (controlledSemester === undefined) {
        setLocalSemesterFilter('all_filter');
      }
      setExploredFilter('all');
      setTopicFilter('all');
    }
  }, [controlledSemester, open]);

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

  const exploredPercent =
    simulations.length > 0 ? Math.round((exploredCount / simulations.length) * 100) : 0;

  const filteredSimulations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return simulations.filter((sim) => {
      if (
        semesterFilter !== 'all_filter' &&
        sim.semester !== semesterFilter &&
        sim.semester !== 'all'
      ) {
        return false;
      }
      const explored = hasExploredSimulation(sim.id);
      if (exploredFilter === 'unexplored' && explored) return false;
      if (exploredFilter === 'explored' && !explored) return false;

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
  }, [exploredFilter, hasExploredSimulation, searchQuery, semesterFilter, simulations, topicFilter]);

  // Group scientifically by Semester -> Topic so 30-60+ simulations stay easy to scan
  const groupedSimulations = useMemo(() => {
    const semMap = new Map<MathSimulationSemester, Map<string, MathSimulationMeta[]>>();
    for (const sim of filteredSimulations) {
      if (!semMap.has(sim.semester)) {
        semMap.set(sim.semester, new Map<string, MathSimulationMeta[]>());
      }
      const topicMap = semMap.get(sim.semester)!;
      const topicKey = sim.topicTitle || 'Khám phá Toán học';
      if (!topicMap.has(topicKey)) {
        topicMap.set(topicKey, []);
      }
      topicMap.get(topicKey)!.push(sim);
    }

    return Array.from(semMap.entries())
      .sort(([a], [b]) => SEMESTER_ORDER[a] - SEMESTER_ORDER[b])
      .map(([semester, topicMap]) => ({
        semester,
        semesterLabel: SEMESTER_LABELS[semester],
        topics: Array.from(topicMap.entries()).map(([topicTitle, items]) => ({
          topicTitle,
          items,
        })),
      }));
  }, [filteredSimulations]);

  const showSemesterHeadings = groupedSimulations.length > 1;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Xưởng Mô phỏng trực quan ${subjectName}`}
      className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[min(88dvh,calc(100dvh-2.5rem))] flex flex-col overflow-hidden animate-page-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Compact Progress Bar */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 shrink-0 bg-gradient-to-r from-indigo-50/60 via-white to-white">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 leading-tight">
                  Xưởng Mô phỏng trực quan {subjectName}
                </h2>
                <span className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
                  Đã khám phá{' '}
                  <strong className="text-indigo-700">
                    {exploredCount}/{simulations.length}
                  </strong>{' '}
                  bài
                </span>
              </div>
              {simulations.length > 0 && (
                <div className="h-1.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${exploredPercent}%` }}
                  />
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thư viện mô phỏng"
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Streamlined Filter Bar */}
        <div className="px-5 sm:px-6 py-2.5 border-b border-slate-200 bg-slate-50/80 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            {/* Semester Filter */}
            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-slate-200/75">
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
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      active
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {SEMESTER_LABELS[sem]}
                  </button>
                );
              })}
            </div>

            {/* Explored Status Filter */}
            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-slate-200/75">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'unexplored', label: 'Chưa xem' },
                  { id: 'explored', label: 'Đã xem' },
                ] as const
              ).map((tab) => {
                const active = exploredFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      audioManager.play('click');
                      setExploredFilter(tab.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Topic Dropdown (only when multiple topics exist) */}
            {uniqueTopics.length > 1 && (
              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                aria-label="Lọc theo chủ đề"
                className="min-h-[30px] px-2.5 py-1 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500 cursor-pointer"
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

          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm số bài, tên bài..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Grouped Simulation List */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1 space-y-6">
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
                  ? `Thầy cô đang cập nhật thêm các bài mô phỏng trực quan cho môn ${subjectName} lớp 4.`
                  : 'Em thử đổi bộ lọc hoặc xóa từ khóa tìm kiếm nhé.'}
              </p>
            </div>
          ) : (
            groupedSimulations.map((semGroup) => (
              <div key={semGroup.semester} className="space-y-4">
                {showSemesterHeadings && (
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-1.5">
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-indigo-700">
                      {semGroup.semesterLabel}
                    </h3>
                  </div>
                )}

                {semGroup.topics.map((topicGroup) => (
                  <div key={`${semGroup.semester}_${topicGroup.topicTitle}`} className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 px-1">
                      <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                        {topicGroup.topicTitle}
                      </h4>
                      <span className="text-xs font-bold text-slate-500 tabular-nums">
                        {topicGroup.items.length} bài
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {topicGroup.items.map((sim) => {
                        const explored = hasExploredSimulation(sim.id);
                        const resolvedPractice = resolveLinkedPractice?.(sim) ?? null;
                        const canPracticeLinked =
                          Boolean(resolvedPractice) &&
                          (resolvedPractice?.questionCount ?? 0) > 0 &&
                          Boolean(onLaunchLinkedLesson);

                        const openSim = () => {
                          audioManager.play('portal');
                          onOpenSimulation(sim);
                        };

                        return (
                          <div
                            key={sim.id}
                            role="button"
                            tabIndex={0}
                            onClick={openSim}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openSim();
                              }
                            }}
                            className={`group w-full rounded-2xl border px-4 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                              explored
                                ? 'bg-emerald-50/35 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50/60'
                                : 'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30'
                            }`}
                          >
                            {/* Left: Lesson Number + Title + Unified Reward/Status */}
                            <div className="flex items-center gap-3.5 min-w-0 flex-1">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono text-sm font-extrabold shrink-0 tabular-nums ${
                                  explored
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-indigo-50 text-indigo-700 group-hover:bg-indigo-100'
                                }`}
                              >
                                {sim.lessonNumber > 0 ? (
                                  String(sim.lessonNumber).padStart(2, '0')
                                ) : (
                                  <FlaskConical className="w-4 h-4" />
                                )}
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 leading-snug group-hover:text-indigo-900 truncate">
                                  {sim.title}
                                </p>
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-slate-600 mt-0.5">
                                  {explored ? (
                                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700 whitespace-nowrap">
                                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                      Đã khám phá
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 font-bold text-amber-700 whitespace-nowrap tabular-nums">
                                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
                                      +{sim.xpReward} XP
                                      {sim.starReward > 0 ? ` · +${sim.starReward} Sao` : ''}
                                    </span>
                                  )}
                                  {sim.description && (
                                    <>
                                      <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                                        ·
                                      </span>
                                      <span className="hidden sm:inline text-slate-500 truncate max-w-md">
                                        {sim.description}
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Right: Practice Shortcut + Open Cue */}
                            <div className="flex items-center gap-2 shrink-0 ml-auto">
                              {canPracticeLinked && resolvedPractice && onLaunchLinkedLesson && (
                                <button
                                  type="button"
                                  title={`Làm bài tập: ${resolvedPractice.lessonTitle} (${resolvedPractice.questionCount} câu)`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    audioManager.play('click');
                                    onClose();
                                    onLaunchLinkedLesson(resolvedPractice.lessonId);
                                  }}
                                  className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors tabular-nums"
                                >
                                  <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                                  <span>Làm bài tập ({resolvedPractice.questionCount} câu)</span>
                                </button>
                              )}

                              <span
                                className={`inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold whitespace-nowrap pl-1 ${
                                  explored ? 'text-emerald-700' : 'text-indigo-700'
                                }`}
                              >
                                <span className="hidden sm:inline">
                                  {explored ? 'Xem lại' : 'Mở bài'}
                                </span>
                                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
