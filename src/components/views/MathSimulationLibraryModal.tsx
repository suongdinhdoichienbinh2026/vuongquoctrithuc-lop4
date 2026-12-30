import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpDown,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  FlaskConical,
  History,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Star,
  StickyNote,
  X,
} from 'lucide-react';
import { MathSimulationMeta } from '../../firebase/simulationService';
import { audioManager } from '../../game/audioManager';
import { useGamification } from '../../game/gamification/gamificationContext';
import {
  computeSimulationFilterCounts,
  computeTopicSimulationProgress,
  filterSimulationsForWorkshop,
  loadBookmarkedSimulationIds,
  loadMathSimulationNotes,
  MATH_SIM_BOOKMARKS_EVENT,
  MATH_SIM_NOTES_EVENT,
  SimulationStatusFilter,
  toggleBookmarkedSimulationId,
} from '../../utils/mathSimulationWorkshopHelper';
import {
  getRecentMathSimulationId,
  pickLibraryQuickSuggestion,
  recordRecentMathSimulation,
  ResourceLibrarySortOption,
  sortByCompletionPriority,
} from '../../utils/resourceLibraryHelper';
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
  onRefresh?: () => Promise<unknown> | void;
  onClose: () => void;
}

type SemesterFilter = 'all_filter' | 'hk1' | 'hk2';

const SEMESTER_LABELS: Record<'all_filter' | MathSimulationSemester, string> = {
  all_filter: 'Tất cả',
  hk1: 'HK1',
  hk2: 'HK2',
  all: 'Cả năm',
};

const SEMESTER_FULL_LABELS: Record<MathSimulationSemester, string> = {
  hk1: 'Học kì 1',
  hk2: 'Học kì 2',
  all: 'Tổng hợp cả năm',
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
  onRefresh,
  onClose,
}) => {
  const { hasExploredSimulation } = useGamification();
  const [isRefreshing, setIsRefreshing] = useState(false);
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
  const [statusFilter, setStatusFilter] = useState<SimulationStatusFilter>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<ResourceLibrarySortOption>('default');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [collapsedTopics, setCollapsedTopics] = useState<Record<string, boolean>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadBookmarkedSimulationIds(),
  );
  const [notesMap, setNotesMap] = useState<Record<string, string>>(() =>
    loadMathSimulationNotes(),
  );

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const savedScrollTopRef = useRef(0);
  const initializedSubjectRef = useRef<string | null>(null);

  const recentScopeKey = useMemo(
    () => simulations[0]?.subjectId || subjectName || 'toan',
    [simulations, subjectName],
  );

  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  // Keep bookmarks & notes in sync with changes made inside MathSimulationViewer (0 server reads)
  useEffect(() => {
    if (!open) return;
    setBookmarkedIds(loadBookmarkedSimulationIds());
    setNotesMap(loadMathSimulationNotes());

    const syncBookmarks = () => setBookmarkedIds(loadBookmarkedSimulationIds());
    const syncNotes = () => setNotesMap(loadMathSimulationNotes());

    window.addEventListener(MATH_SIM_BOOKMARKS_EVENT, syncBookmarks);
    window.addEventListener(MATH_SIM_NOTES_EVENT, syncNotes);
    return () => {
      window.removeEventListener(MATH_SIM_BOOKMARKS_EVENT, syncBookmarks);
      window.removeEventListener(MATH_SIM_NOTES_EVENT, syncNotes);
    };
  }, [open]);

  // Body scroll lock + Escape & "/" quick-search keyboard shortcut
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, open]);

  // Preserve scroll & filters when returning from a viewed simulation; reset only when switching subject
  useEffect(() => {
    if (!open) return;
    if (initializedSubjectRef.current === recentScopeKey) {
      const targetScroll = savedScrollTopRef.current;
      if (targetScroll > 0) {
        requestAnimationFrame(() => {
          if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = targetScroll;
          }
        });
      }
      return;
    }

    initializedSubjectRef.current = recentScopeKey;
    setSearchQuery('');
    if (controlledSemester === undefined) {
      setLocalSemesterFilter('all_filter');
    }
    setStatusFilter('all');
    setTopicFilter('all');
    setSortBy('default');
    setMobileFiltersOpen(false);
    setCollapsedTopics({});
    savedScrollTopRef.current = 0;
  }, [controlledSemester, open, recentScopeKey]);

  const semesterStats = useMemo(() => {
    let hk1 = 0;
    let hk2 = 0;
    let allYear = 0;
    for (const sim of simulations) {
      if (sim.semester === 'hk1') hk1 += 1;
      else if (sim.semester === 'hk2') hk2 += 1;
      else allYear += 1;
    }
    return {
      hk1,
      hk2,
      allYear,
      hasMultipleSemesters: hk1 > 0 && hk2 > 0,
    };
  }, [simulations]);

  const semesterScopedSimulations = useMemo(() => {
    if (semesterFilter === 'all_filter') return simulations;
    return simulations.filter(
      (sim) => sim.semester === semesterFilter || sim.semester === 'all',
    );
  }, [semesterFilter, simulations]);

  const uniqueTopics = useMemo(() => {
    const set = new Set<string>();
    for (const sim of semesterScopedSimulations) {
      if (sim.topicTitle) set.add(sim.topicTitle);
    }
    return Array.from(set);
  }, [semesterScopedSimulations]);

  // Keep topicFilter valid when semester changes
  useEffect(() => {
    if (topicFilter !== 'all' && !uniqueTopics.includes(topicFilter)) {
      setTopicFilter('all');
    }
  }, [topicFilter, uniqueTopics]);

  const filterCounts = useMemo(
    () =>
      computeSimulationFilterCounts({
        simulations: semesterScopedSimulations,
        isExplored: hasExploredSimulation,
        bookmarkedIds: bookmarkedSet,
      }),
    [bookmarkedSet, hasExploredSimulation, semesterScopedSimulations],
  );

  const exploredPercent =
    filterCounts.all > 0 ? Math.round((filterCounts.explored / filterCounts.all) * 100) : 0;

  const filteredSimulations = useMemo(
    () =>
      filterSimulationsForWorkshop({
        simulations: semesterScopedSimulations,
        searchQuery,
        statusFilter,
        topicFilter,
        sortBy,
        isExplored: hasExploredSimulation,
        bookmarkedIds: bookmarkedSet,
      }),
    [
      bookmarkedSet,
      hasExploredSimulation,
      searchQuery,
      semesterScopedSimulations,
      sortBy,
      statusFilter,
      topicFilter,
    ],
  );

  // Pure client-side quick suggestion (recent from localStorage or next unexplored — 0 server reads)
  const quickSuggestion = useMemo(() => {
    if (
      !open ||
      searchQuery.trim().length > 0 ||
      statusFilter === 'explored' ||
      statusFilter === 'bookmarked'
    ) {
      return null;
    }
    if (filteredSimulations.length <= 1) return null;
    const recentId = getRecentMathSimulationId(recentScopeKey);
    return pickLibraryQuickSuggestion({
      items: filteredSimulations,
      recentId,
      isCompleted: hasExploredSimulation,
    });
  }, [
    filteredSimulations,
    hasExploredSimulation,
    open,
    recentScopeKey,
    searchQuery,
    statusFilter,
  ]);

  // Group scientifically by Semester -> Topic so 27-60+ simulations stay easy to scan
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
        semesterLabel: SEMESTER_FULL_LABELS[semester],
        topics: Array.from(topicMap.entries()).map(([topicTitle, items]) => ({
          topicTitle,
          items: sortByCompletionPriority(items, sortBy, hasExploredSimulation),
          progress: computeTopicSimulationProgress(items, hasExploredSimulation),
        })),
      }));
  }, [filteredSimulations, hasExploredSimulation, sortBy]);

  const showSemesterHeadings = groupedSimulations.length > 1;
  const isSearching = searchQuery.trim().length > 0;

  const activeMobileExtraFilterCount =
    (semesterStats.hasMultipleSemesters && semesterFilter !== 'all_filter' ? 1 : 0) +
    (topicFilter !== 'all' ? 1 : 0) +
    (sortBy !== 'default' ? 1 : 0);

  const hasResettableFilters =
    statusFilter !== 'all' ||
    topicFilter !== 'all' ||
    sortBy !== 'default' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    audioManager.play('click');
    setStatusFilter('all');
    setTopicFilter('all');
    setSortBy('default');
    setSearchQuery('');
    savedScrollTopRef.current = 0;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  const handleToggleBookmark = (e: React.MouseEvent, simId: string) => {
    e.stopPropagation();
    audioManager.play('click');
    const next = toggleBookmarkedSimulationId(simId);
    setBookmarkedIds(next);
  };

  const statusTabs = useMemo(() => {
    const base: { id: SimulationStatusFilter; label: string; count: number }[] = [
      { id: 'all', label: 'Tất cả', count: filterCounts.all },
      { id: 'unexplored', label: 'Chưa xem', count: filterCounts.unexplored },
      { id: 'explored', label: 'Đã xem', count: filterCounts.explored },
    ];
    if (filterCounts.bookmarked > 0 || statusFilter === 'bookmarked') {
      base.push({ id: 'bookmarked', label: 'Đã ghim', count: filterCounts.bookmarked });
    }
    return base;
  }, [filterCounts, statusFilter]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Xưởng Mô phỏng trực quan ${subjectName}`}
      className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-3xl border-t sm:border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92dvh] sm:max-h-[min(88dvh,calc(100dvh-2.5rem))] flex flex-col overflow-hidden animate-page-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Slim Header with Scoped Progress Bar */}
        <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-950 leading-tight truncate">
                  Mô phỏng trực quan · {subjectName}
                </h2>
                <span className="text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                  Đã khám phá{' '}
                  <strong className="font-extrabold text-indigo-700">
                    {filterCounts.explored}/{filterCounts.all}
                  </strong>
                  {semesterFilter !== 'all_filter' && (
                    <span className="text-slate-400">
                      {' '}
                      ({semesterFilter === 'hk1' ? 'HK1' : 'HK2'})
                    </span>
                  )}
                </span>
              </div>
              {filterCounts.all > 0 && (
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${exploredPercent}%` }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onRefresh && (
              <button
                type="button"
                disabled={isRefreshing}
                onClick={async () => {
                  if (isRefreshing) return;
                  audioManager.play('click');
                  setIsRefreshing(true);
                  try {
                    await onRefresh();
                  } catch {
                    // Ignore network refresh errors gracefully
                  } finally {
                    setIsRefreshing(false);
                  }
                }}
                title="Tải danh sách bài mô phỏng mới nhất từ Cloud"
                aria-label="Làm mới danh sách bài mô phỏng"
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 hover:text-indigo-700 flex items-center justify-center shrink-0 cursor-pointer transition-colors disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-indigo-600"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng thư viện mô phỏng"
              className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Streamlined Filter Bar */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-slate-200 bg-slate-50/90 space-y-2 shrink-0">
          {/* Mobile Search + Extra Filter Drawer Button (< sm) */}
          <div className="flex sm:hidden items-center gap-2">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm số bài, tên bài (không dấu)..."
                className="w-full min-h-[42px] pl-9 pr-9 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {(semesterStats.hasMultipleSemesters || uniqueTopics.length > 1) && (
              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  setMobileFiltersOpen((v) => !v);
                }}
                aria-expanded={mobileFiltersOpen}
                className={`inline-flex items-center gap-1.5 min-h-[42px] px-3 rounded-xl border text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                  mobileFiltersOpen || activeMobileExtraFilterCount > 0
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
                    : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span>Lọc thêm</span>
                {activeMobileExtraFilterCount > 0 && (
                  <span className="text-[11px] font-extrabold text-indigo-700">
                    ({activeMobileExtraFilterCount})
                  </span>
                )}
              </button>
            )}
          </div>

          {/* Primary Row: Quick Status Tabs (1-tap on ALL screen sizes) + Desktop Search */}
          <div className="flex items-center justify-between gap-2.5">
            <div
              role="tablist"
              aria-label="Lọc nhanh theo trạng thái"
              className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-200/75 overflow-x-auto no-scrollbar max-w-full"
            >
              {statusTabs.map((tab) => {
                const active = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      audioManager.play('click');
                      setStatusFilter(tab.id);
                    }}
                    className={`inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                      active
                        ? 'bg-white text-indigo-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.id === 'bookmarked' && (
                      <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
                    )}
                    <span>{tab.label}</span>
                    <span className={active ? 'text-indigo-500' : 'text-slate-400'}>
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Search */}
            <div className="hidden sm:block relative w-56 shrink-0">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm số bài, tên bài... (/)"
                className="w-full min-h-[36px] pl-8 pr-7 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Secondary Row: Semester + Topic + Priority Toggle (Always visible on sm+, collapsible on < sm) */}
          <div
            className={`${
              mobileFiltersOpen ? 'flex' : 'hidden'
            } sm:flex flex-wrap items-center gap-2`}
          >
            {semesterStats.hasMultipleSemesters && (
              <div
                role="tablist"
                aria-label="Chọn học kì"
                className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-slate-200/75"
              >
                {(
                  [
                    { id: 'all_filter' as SemesterFilter, count: simulations.length },
                    {
                      id: 'hk1' as SemesterFilter,
                      count: semesterStats.hk1 + semesterStats.allYear,
                    },
                    {
                      id: 'hk2' as SemesterFilter,
                      count: semesterStats.hk2 + semesterStats.allYear,
                    },
                  ] as const
                ).map(({ id: sem, count }) => {
                  const active = semesterFilter === sem;
                  return (
                    <button
                      key={sem}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        audioManager.play('click');
                        setSemesterFilter(sem);
                        savedScrollTopRef.current = 0;
                        if (scrollContainerRef.current) {
                          scrollContainerRef.current.scrollTop = 0;
                        }
                      }}
                      className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors tabular-nums ${
                        active
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {SEMESTER_LABELS[sem]}{' '}
                      <span className={active ? 'text-indigo-100' : 'text-slate-400'}>
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {uniqueTopics.length > 1 && (
              <select
                value={topicFilter}
                onChange={(e) => {
                  audioManager.play('click');
                  setTopicFilter(e.target.value);
                }}
                aria-label="Lọc theo chủ đề"
                className="min-h-[34px] max-w-[220px] px-2.5 py-1 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500 cursor-pointer truncate"
              >
                <option value="all">Tất cả chủ đề ({uniqueTopics.length})</option>
                {uniqueTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                setSortBy((prev) => (prev === 'todo_first' ? 'default' : 'todo_first'));
              }}
              aria-pressed={sortBy === 'todo_first'}
              className={`inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                sortBy === 'todo_first'
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ArrowUpDown className="w-3.5 h-3.5 shrink-0" />
              <span>Ưu tiên chưa xem</span>
            </button>

            {hasResettableFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-indigo-700 hover:text-indigo-900 hover:underline px-1.5 py-1 whitespace-nowrap cursor-pointer"
              >
                Đặt lại
              </button>
            )}
          </div>
        </div>

        {/* Grouped Simulation List */}
        <div
          ref={scrollContainerRef}
          onScroll={(e) => {
            savedScrollTopRef.current = e.currentTarget.scrollTop;
          }}
          className="overflow-y-auto p-3.5 sm:p-6 flex-1 space-y-5 bg-white"
        >
          {/* Single Focal Quick-Launch Strip (Recent or Next Unexplored — 0 server reads) */}
          {quickSuggestion && (() => {
            const sugSim = quickSuggestion.item;
            const sugDone = hasExploredSimulation(sugSim.id);
            const isRecent = quickSuggestion.kind === 'recent';

            return (
              <div className="rounded-2xl border border-indigo-200/90 bg-indigo-50/55 px-3.5 py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                    {isRecent ? (
                      <History className="w-4 h-4" />
                    ) : (
                      <Compass className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-extrabold text-indigo-800 leading-tight">
                      {quickSuggestion.kicker}
                      {sugSim.lessonNumber > 0 ? ` · Bài ${sugSim.lessonNumber}` : ''}
                    </p>
                    <p className="font-display text-sm font-extrabold text-slate-950 truncate leading-snug">
                      {sugSim.title}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (scrollContainerRef.current) {
                      savedScrollTopRef.current = scrollContainerRef.current.scrollTop;
                    }
                    recordRecentMathSimulation(recentScopeKey, sugSim.id);
                    audioManager.play('portal');
                    onOpenSimulation(sugSim);
                  }}
                  className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <span>{sugDone ? 'Xem lại' : 'Mở ngay'}</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            );
          })()}

          {filteredSimulations.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center space-y-2.5">
              <FlaskConical className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="font-display text-base font-extrabold text-slate-900">
                {simulations.length === 0
                  ? 'Chưa có bài mô phỏng nào được đăng'
                  : statusFilter === 'bookmarked'
                    ? 'Em chưa ghim bài mô phỏng nào'
                    : 'Không tìm thấy bài mô phỏng phù hợp'}
              </p>
              <p className="text-sm text-slate-600">
                {simulations.length === 0
                  ? `Thầy cô đang cập nhật thêm các bài mô phỏng trực quan cho môn ${subjectName}.`
                  : statusFilter === 'bookmarked'
                    ? 'Hãy bấm biểu tượng ghim ở bài mô phỏng muốn ôn lại để mở nhanh sau này nhé.'
                    : 'Em thử đổi học kì, bộ lọc hoặc xóa từ khóa tìm kiếm nhé.'}
              </p>
              {(hasResettableFilters || semesterFilter !== 'all_filter') && (
                <div className="pt-1 flex flex-wrap items-center justify-center gap-2">
                  {semesterFilter !== 'all_filter' && (
                    <button
                      type="button"
                      onClick={() => {
                        audioManager.play('click');
                        setSemesterFilter('all_filter');
                      }}
                      className="inline-flex items-center min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold cursor-pointer transition-colors"
                    >
                      Xem cả năm
                    </button>
                  )}
                  {hasResettableFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition-colors"
                    >
                      Đặt lại bộ lọc
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            groupedSimulations.map((semGroup) => (
              <div key={semGroup.semester} className="space-y-4">
                {showSemesterHeadings && (
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-1.5">
                    <h3 className="font-display text-sm font-extrabold text-indigo-700">
                      {semGroup.semesterLabel}
                    </h3>
                  </div>
                )}

                {semGroup.topics.map((topicGroup) => {
                  const topicKey = `${semGroup.semester}_${topicGroup.topicTitle}`;
                  const isCollapsed = !isSearching && Boolean(collapsedTopics[topicKey]);
                  const { exploredCount, totalCount, isCompleted } = topicGroup.progress;

                  return (
                    <div key={topicKey} className="space-y-2.5">
                      {/* Collapsible Topic Heading with Inline Progress */}
                      <button
                        type="button"
                        onClick={() => {
                          audioManager.play('click');
                          setCollapsedTopics((prev) => ({
                            ...prev,
                            [topicKey]: !prev[topicKey],
                          }));
                        }}
                        aria-expanded={!isCollapsed}
                        className="w-full flex items-center justify-between gap-2 px-1 py-1 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer text-left"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
                              isCollapsed ? '-rotate-90' : ''
                            }`}
                          />
                          <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-800 truncate">
                            {topicGroup.topicTitle}
                          </h4>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-bold tabular-nums shrink-0 whitespace-nowrap ${
                            isCompleted ? 'text-emerald-700' : 'text-slate-500'
                          }`}
                        >
                          {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                          <span>
                            {exploredCount}/{totalCount} đã xem
                          </span>
                        </span>
                      </button>

                      {!isCollapsed && (
                        <div className="space-y-2">
                          {topicGroup.items.map((sim) => {
                            const explored = hasExploredSimulation(sim.id);
                            const bookmarked = bookmarkedSet.has(sim.id);
                            const hasNote = Boolean(notesMap[sim.id]);
                            const resolvedPractice = resolveLinkedPractice?.(sim) ?? null;
                            const canPracticeLinked =
                              Boolean(resolvedPractice) &&
                              (resolvedPractice?.questionCount ?? 0) > 0 &&
                              Boolean(onLaunchLinkedLesson);

                            const openSim = () => {
                              if (scrollContainerRef.current) {
                                savedScrollTopRef.current = scrollContainerRef.current.scrollTop;
                              }
                              recordRecentMathSimulation(recentScopeKey, sim.id);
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
                                className={`group w-full rounded-xl border px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-2.5 sm:gap-3 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                                  explored
                                    ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50/65'
                                    : 'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/25'
                                }`}
                              >
                                {/* Left: Lesson Number + Title + Quiet Unboxed Metadata */}
                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                  <div
                                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-mono text-xs sm:text-sm font-extrabold shrink-0 tabular-nums ${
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

                                  <div className="min-w-0 flex-1 space-y-0.5">
                                    <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 leading-snug group-hover:text-indigo-900 line-clamp-2">
                                      {sim.title}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-slate-600">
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
                                      {hasNote && (
                                        <>
                                          <span className="text-slate-300" aria-hidden="true">
                                            ·
                                          </span>
                                          <span className="inline-flex items-center gap-1 font-semibold text-indigo-700 whitespace-nowrap">
                                            <StickyNote className="w-3 h-3 shrink-0" />
                                            Có ghi nhớ
                                          </span>
                                        </>
                                      )}
                                      {sim.description && (
                                        <>
                                          <span
                                            className="hidden sm:inline text-slate-300"
                                            aria-hidden="true"
                                          >
                                            ·
                                          </span>
                                          <span className="hidden sm:inline text-slate-500 truncate max-w-sm">
                                            {sim.description}
                                          </span>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                {/* Right: Bookmark + Practice Shortcut + Open Cue */}
                                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                                  <button
                                    type="button"
                                    aria-label={bookmarked ? 'Bỏ ghim bài mô phỏng' : 'Ghim để ôn lại'}
                                    aria-pressed={bookmarked}
                                    title={bookmarked ? 'Bỏ ghim' : 'Ghim để ôn lại'}
                                    onClick={(e) => handleToggleBookmark(e, sim.id)}
                                    className={`w-9 h-9 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                                      bookmarked
                                        ? 'border-amber-300 bg-amber-50 text-amber-600 hover:bg-amber-100'
                                        : 'border-transparent text-slate-400 hover:text-amber-600 hover:bg-slate-100'
                                    }`}
                                  >
                                    <Bookmark
                                      className={`w-4 h-4 ${bookmarked ? 'fill-amber-400' : ''}`}
                                    />
                                  </button>

                                  {canPracticeLinked && resolvedPractice && onLaunchLinkedLesson && (
                                    <button
                                      type="button"
                                      title={`Làm bài tập: ${resolvedPractice.lessonTitle} (${resolvedPractice.questionCount} câu)`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (scrollContainerRef.current) {
                                          savedScrollTopRef.current =
                                            scrollContainerRef.current.scrollTop;
                                        }
                                        audioManager.play('click');
                                        onClose();
                                        onLaunchLinkedLesson(resolvedPractice.lessonId);
                                      }}
                                      className="inline-flex items-center gap-1 min-h-[38px] sm:min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors tabular-nums"
                                    >
                                      <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                                      <span className="hidden sm:inline">Bài tập</span>
                                      <span>({resolvedPractice.questionCount})</span>
                                    </button>
                                  )}

                                  <span
                                    className={`inline-flex items-center gap-1 min-h-[38px] sm:min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap transition-colors ${
                                      explored
                                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                        : 'bg-indigo-600 text-white group-hover:bg-indigo-700'
                                    }`}
                                  >
                                    <span>{explored ? 'Xem lại' : 'Mở'}</span>
                                    <ChevronRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
