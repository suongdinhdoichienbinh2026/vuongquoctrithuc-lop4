import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Grid3X3,
  Image as ImageIcon,
  Search,
  Star,
  X,
} from 'lucide-react';
import {
  LEARNING_RESOURCE_CATEGORY_LABELS,
  LearningResourceCategory,
  LearningResourceRecord,
  LearningResourceSemester,
} from '../../firebase/learningResourceService';
import { audioManager } from '../../game/audioManager';
import { useGamification } from '../../game/gamification/gamificationContext';

interface LearningResourcesLibraryModalProps {
  open: boolean;
  subjectName: string;
  resources: LearningResourceRecord[];
  onOpenResource: (resource: LearningResourceRecord) => void;
  onLaunchLinkedLesson?: (lessonId: string) => void;
  resolveLinkedPractice?: (
    resource: LearningResourceRecord,
  ) => { lessonId: string; lessonTitle: string; questionCount: number } | null;
  onClose: () => void;
}

type CategoryFilter = 'all' | LearningResourceCategory;
type SemesterFilter = 'all_filter' | 'hk1' | 'hk2';
type StatusFilter = 'all' | 'todo' | 'done';

const SEMESTER_LABELS: Record<'all_filter' | LearningResourceSemester, string> = {
  all_filter: 'Tất cả',
  hk1: 'Học kì 1',
  hk2: 'Học kì 2',
  all: 'Cả năm',
};

const SEMESTER_ORDER: Record<LearningResourceSemester, number> = {
  hk1: 1,
  hk2: 2,
  all: 3,
};

export const LearningResourcesLibraryModal: React.FC<LearningResourcesLibraryModalProps> = ({
  open,
  subjectName,
  resources,
  onOpenResource,
  onLaunchLinkedLesson,
  resolveLinkedPractice,
  onClose,
}) => {
  const { hasCompletedLearningResource } = useGamification();
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [semesterFilter, setSemesterFilter] = useState<SemesterFilter>('all_filter');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, open]);

  useEffect(() => {
    if (open) {
      setCategoryFilter('all');
      setSemesterFilter('all_filter');
      setStatusFilter('all');
      setSearchQuery('');
    }
  }, [open]);

  const counts = useMemo(
    () => ({
      all: resources.length,
      heyzine_lesson: resources.filter((r) => r.category === 'heyzine_lesson').length,
      heyzine_comic: resources.filter((r) => r.category === 'heyzine_comic').length,
      crossword: resources.filter((r) => r.category === 'crossword').length,
      completed: resources.filter((r) => hasCompletedLearningResource(r.id)).length,
    }),
    [hasCompletedLearningResource, resources],
  );

  const completedPercent =
    resources.length > 0 ? Math.round((counts.completed / resources.length) * 100) : 0;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resources.filter((res) => {
      if (categoryFilter !== 'all' && res.category !== categoryFilter) return false;
      if (
        semesterFilter !== 'all_filter' &&
        res.semester !== semesterFilter &&
        res.semester !== 'all'
      ) {
        return false;
      }
      const done = hasCompletedLearningResource(res.id);
      if (statusFilter === 'todo' && done) return false;
      if (statusFilter === 'done' && !done) return false;

      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.topicTitle.toLowerCase().includes(q) ||
        (res.description?.toLowerCase().includes(q) ?? false) ||
        (res.lessonNumber > 0 && `bài ${res.lessonNumber}`.includes(q))
      );
    });
  }, [
    categoryFilter,
    hasCompletedLearningResource,
    resources,
    searchQuery,
    semesterFilter,
    statusFilter,
  ]);

  const grouped = useMemo(() => {
    const semMap = new Map<LearningResourceSemester, Map<string, LearningResourceRecord[]>>();
    for (const item of filtered) {
      if (!semMap.has(item.semester)) {
        semMap.set(item.semester, new Map<string, LearningResourceRecord[]>());
      }
      const topicMap = semMap.get(item.semester)!;
      const key = item.topicTitle || 'Bài học bổ trợ';
      if (!topicMap.has(key)) topicMap.set(key, []);
      topicMap.get(key)!.push(item);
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
  }, [filtered]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Thư viện Bài học & Ô chữ — ${subjectName}`}
      className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[min(88dvh,calc(100dvh-2.5rem))] flex flex-col overflow-hidden animate-page-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Progress Bar */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 shrink-0 bg-gradient-to-r from-sky-50/70 via-white to-white">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <BookMarked className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 leading-tight">
                  Thư viện Bài học &amp; Ô chữ — {subjectName}
                </h2>
                <span className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
                  Đã hoàn thành{' '}
                  <strong className="text-sky-700">
                    {counts.completed}/{resources.length}
                  </strong>
                </span>
              </div>
              {resources.length > 0 && (
                <div className="h-1.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-600 transition-all duration-300"
                    style={{ width: `${completedPercent}%` }}
                  />
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thư viện bài học"
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs + Filters */}
        <div className="px-5 sm:px-6 py-3 border-b border-slate-200 bg-slate-50/80 space-y-2.5 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Primary Category Filter Tabs */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/75">
              {(
                [
                  { id: 'all', label: `Tất cả (${counts.all})` },
                  { id: 'heyzine_lesson', label: `Bài học lý thuyết (${counts.heyzine_lesson})` },
                  { id: 'heyzine_comic', label: `Truyện tranh (${counts.heyzine_comic})` },
                  { id: 'crossword', label: `Game Ô chữ (${counts.crossword})` },
                ] as const
              ).map((tab) => {
                const active = categoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      audioManager.play('click');
                      setCategoryFilter(tab.id);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors tabular-nums ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search Box */}
            <div className="relative w-full sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên bài, chủ đề..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-slate-200/75">
              {(['all_filter', 'hk1', 'hk2'] as const).map((sem) => (
                <button
                  key={sem}
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    setSemesterFilter(sem);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    semesterFilter === sem
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {SEMESTER_LABELS[sem]}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-slate-200/75">
              {(
                [
                  { id: 'all', label: 'Mọi trạng thái' },
                  { id: 'todo', label: 'Chưa xong' },
                  { id: 'done', label: 'Đã xong' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    setStatusFilter(tab.id);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    statusFilter === tab.id
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grouped Resource List */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1 space-y-6">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center space-y-2">
              <BookMarked className="w-9 h-9 text-slate-400 mx-auto" />
              <p className="font-display text-base font-extrabold text-slate-900">
                {resources.length === 0
                  ? `Chưa có bài học hay ô chữ nào cho môn ${subjectName}`
                  : 'Không tìm thấy nội dung phù hợp với bộ lọc'}
              </p>
              <p className="text-sm text-slate-600">
                {resources.length === 0
                  ? 'Thầy cô có thể thêm bài học lý thuyết, truyện tranh và tạo Game Ô chữ trong mục Quản trị.'
                  : 'Em thử chuyển sang tab "Tất cả" hoặc xóa từ khóa tìm kiếm nhé.'}
              </p>
            </div>
          ) : (
            grouped.map((semGroup) => (
              <div key={semGroup.semester} className="space-y-4">
                {grouped.length > 1 && (
                  <div className="border-b border-slate-200 pb-1.5">
                    <h3 className="font-display text-sm font-extrabold text-sky-700">
                      {semGroup.semesterLabel}
                    </h3>
                  </div>
                )}

                {semGroup.topics.map((topicGroup) => (
                  <div
                    key={`${semGroup.semester}_${topicGroup.topicTitle}`}
                    className="space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 px-1">
                      <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                        {topicGroup.topicTitle}
                      </h4>
                      <span className="text-xs font-bold text-slate-500 tabular-nums">
                        {topicGroup.items.length} mục
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {topicGroup.items.map((item) => {
                        const completed = hasCompletedLearningResource(item.id);
                        const isCrossword = item.category === 'crossword';
                        const isComic = item.category === 'heyzine_comic';
                        const Icon = isCrossword
                          ? Grid3X3
                          : isComic
                            ? ImageIcon
                            : BookOpen;
                        const resolvedPractice = resolveLinkedPractice?.(item) ?? null;
                        const canPracticeLinked =
                          Boolean(resolvedPractice) &&
                          (resolvedPractice?.questionCount ?? 0) > 0 &&
                          Boolean(onLaunchLinkedLesson);

                        const openItem = () => {
                          audioManager.play('portal');
                          onOpenResource(item);
                        };

                        return (
                          <div
                            key={item.id}
                            role="button"
                            tabIndex={0}
                            onClick={openItem}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openItem();
                              }
                            }}
                            className={`group w-full rounded-2xl border px-4 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-sky-600 ${
                              completed
                                ? 'bg-emerald-50/35 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50/60'
                                : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/25'
                            }`}
                          >
                            <div className="flex items-center gap-3.5 min-w-0 flex-1">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                  completed
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : isCrossword
                                      ? 'bg-amber-100 text-amber-800'
                                      : isComic
                                        ? 'bg-rose-100 text-rose-700'
                                        : 'bg-sky-100 text-sky-700'
                                }`}
                              >
                                <Icon className="w-5 h-5" />
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 leading-snug group-hover:text-sky-900 truncate">
                                  {item.title}
                                </p>
                                {/* Clean unboxed metadata with typographic separators */}
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600 mt-0.5 tabular-nums">
                                  <span className="font-bold text-slate-700">
                                    {LEARNING_RESOURCE_CATEGORY_LABELS[item.category]}
                                  </span>
                                  {isCrossword && item.crosswordData && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span>{item.crosswordData.rows.length} hàng ngang</span>
                                    </>
                                  )}
                                  <span aria-hidden="true">·</span>
                                  {completed ? (
                                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700 whitespace-nowrap">
                                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                      Đã hoàn thành
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 font-bold text-amber-700 whitespace-nowrap">
                                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
                                      +{item.xpReward} XP
                                      {item.starReward > 0 ? ` · +${item.starReward} Sao` : ''}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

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
                                  <span>Bài tập ({resolvedPractice.questionCount})</span>
                                </button>
                              )}

                              <span
                                className={`inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold whitespace-nowrap pl-1 ${
                                  completed
                                    ? 'text-emerald-700'
                                    : isCrossword
                                      ? 'text-amber-700'
                                      : 'text-sky-700'
                                }`}
                              >
                                <span className="hidden sm:inline">
                                  {isCrossword
                                    ? completed
                                      ? 'Chơi lại'
                                      : 'Chơi ngay'
                                    : completed
                                      ? 'Đọc lại'
                                      : 'Đọc ngay'}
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
