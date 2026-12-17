import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Grid3X3,
  Image as ImageIcon,
  Lock,
  Play,
  Search,
  Star,
  Video,
  X,
} from 'lucide-react';
import {
  LearningResourceCategory,
  LearningResourceRecord,
  LearningResourceSemester,
} from '../../firebase/learningResourceService';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { audioManager } from '../../game/audioManager';
import { useGamification } from '../../game/gamification/gamificationContext';
import { cleanCrosswordDisplayTitle } from '../../utils/crosswordEngine';
import { extractYouTubeVideoId, getYouTubeThumbnailUrl } from '../../utils/youtubeUrl';

interface LearningResourcesLibraryModalProps {
  open: boolean;
  subjectId: string;
  subjectName: string;
  resources: LearningResourceRecord[];
  onOpenResource: (resource: LearningResourceRecord) => void;
  onLaunchLinkedLesson?: (lessonId: string) => void;
  resolveLinkedPractice?: (
    resource: LearningResourceRecord,
  ) => { lessonId: string; lessonTitle: string; questionCount: number } | null;
  onRequireMember?: (label: string) => void;
  onClose: () => void;
}

type CategoryFilter = 'all' | LearningResourceCategory;
type SemesterFilter = 'all_filter' | 'hk1' | 'hk2';
type StatusFilter = 'all' | 'todo' | 'done';

const SEMESTER_LABELS: Record<LearningResourceSemester, string> = {
  hk1: 'Học kì 1',
  hk2: 'Học kì 2',
  all: 'Cả năm',
};

const SEMESTER_ORDER: Record<LearningResourceSemester, number> = {
  hk1: 1,
  hk2: 2,
  all: 3,
};

interface CategorySectionConfig {
  id: LearningResourceCategory;
  title: string;
  subtitle: string;
  unitLabel: string;
  actionLabel: string;
  replayLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  tabActiveClass: string;
  tabInactiveClass: string;
  tabCountInactiveClass: string;
  zoneContainerClass: string;
  zoneDividerClass: string;
  headerIconClass: string;
  headerTitleClass: string;
  headerSubtitleClass: string;
  headerCountClass: string;
  cardClass: string;
  cardIconClass: string;
  ctaButtonClass: string;
}

const CATEGORY_SECTIONS: CategorySectionConfig[] = [
  {
    id: 'heyzine_lesson',
    title: 'Bài học lý thuyết',
    subtitle: 'Tóm tắt kiến thức trọng tâm trực quan, dễ ghi nhớ',
    unitLabel: 'bài',
    actionLabel: 'Đọc bài học',
    replayLabel: 'Đọc lại',
    icon: BookOpen,
    tabActiveClass: 'bg-sky-600 text-white border border-sky-600 shadow-xs',
    tabInactiveClass: 'bg-sky-50 border border-sky-200 text-sky-900 hover:bg-sky-100',
    tabCountInactiveClass: 'text-sky-600',
    zoneContainerClass: 'bg-sky-50/75 border-sky-200',
    zoneDividerClass: 'border-sky-200/80',
    headerIconClass: 'bg-sky-600 text-white shadow-xs',
    headerTitleClass: 'text-sky-950',
    headerSubtitleClass: 'text-sky-800/80',
    headerCountClass: 'text-sky-900',
    cardClass: 'bg-white border-sky-200/90 hover:border-sky-500 hover:shadow-sm',
    cardIconClass: 'bg-sky-100 text-sky-700',
    ctaButtonClass: 'bg-sky-600 text-white group-hover:bg-sky-700',
  },
  {
    id: 'video_lesson',
    title: 'Video bài giảng',
    subtitle: 'Xem bài giảng sinh động từ YouTube để hiểu nhanh kiến thức mới',
    unitLabel: 'video',
    actionLabel: 'Xem video',
    replayLabel: 'Xem lại',
    icon: Video,
    tabActiveClass: 'bg-violet-600 text-white border border-violet-600 shadow-xs',
    tabInactiveClass: 'bg-violet-50 border border-violet-200 text-violet-900 hover:bg-violet-100',
    tabCountInactiveClass: 'text-violet-600',
    zoneContainerClass: 'bg-violet-50/75 border-violet-200',
    zoneDividerClass: 'border-violet-200/80',
    headerIconClass: 'bg-violet-600 text-white shadow-xs',
    headerTitleClass: 'text-violet-950',
    headerSubtitleClass: 'text-violet-800/80',
    headerCountClass: 'text-violet-900',
    cardClass: 'bg-white border-violet-200/90 hover:border-violet-500 hover:shadow-sm',
    cardIconClass: 'bg-violet-100 text-violet-700',
    ctaButtonClass: 'bg-violet-600 text-white group-hover:bg-violet-700',
  },
  {
    id: 'heyzine_comic',
    title: 'Truyện tranh kiến thức',
    subtitle: 'Khám phá bài học qua câu chuyện minh họa sinh động',
    unitLabel: 'truyện',
    actionLabel: 'Đọc truyện',
    replayLabel: 'Đọc lại',
    icon: ImageIcon,
    tabActiveClass: 'bg-rose-600 text-white border border-rose-600 shadow-xs',
    tabInactiveClass: 'bg-rose-50 border border-rose-200 text-rose-900 hover:bg-rose-100',
    tabCountInactiveClass: 'text-rose-600',
    zoneContainerClass: 'bg-rose-50/75 border-rose-200',
    zoneDividerClass: 'border-rose-200/80',
    headerIconClass: 'bg-rose-600 text-white shadow-xs',
    headerTitleClass: 'text-rose-950',
    headerSubtitleClass: 'text-rose-800/80',
    headerCountClass: 'text-rose-900',
    cardClass: 'bg-white border-rose-200/90 hover:border-rose-500 hover:shadow-sm',
    cardIconClass: 'bg-rose-100 text-rose-700',
    ctaButtonClass: 'bg-rose-600 text-white group-hover:bg-rose-700',
  },
  {
    id: 'crossword',
    title: 'Game Ô chữ',
    subtitle: 'Giải ô chữ tương tác ôn chắc từ khóa theo từng bài học',
    unitLabel: 'trò chơi',
    actionLabel: 'Chơi ngay',
    replayLabel: 'Chơi lại',
    icon: Grid3X3,
    tabActiveClass: 'bg-amber-500 text-slate-950 border border-amber-500 shadow-xs',
    tabInactiveClass: 'bg-amber-50 border border-amber-300 text-amber-950 hover:bg-amber-100',
    tabCountInactiveClass: 'text-amber-700',
    zoneContainerClass: 'bg-amber-50/80 border-amber-200',
    zoneDividerClass: 'border-amber-200/90',
    headerIconClass: 'bg-amber-500 text-slate-950 shadow-xs',
    headerTitleClass: 'text-amber-950',
    headerSubtitleClass: 'text-amber-900/80',
    headerCountClass: 'text-amber-950',
    cardClass: 'bg-white border-amber-200/90 hover:border-amber-500 hover:shadow-sm',
    cardIconClass: 'bg-amber-100 text-amber-800',
    ctaButtonClass: 'bg-amber-400 text-slate-950 group-hover:bg-amber-500',
  },
];

const GENERIC_TOPIC_TITLES = new Set([
  'bài học lý thuyết',
  'video bài giảng',
  'truyện tranh',
  'truyện tranh kiến thức',
  'game ô chữ',
  'game ô chữ ôn tập',
  'bài học bổ trợ',
  'ôn tập kiến thức',
]);

function getCleanSubtitleMeta(item: LearningResourceRecord, displayTitle: string): string | null {
  const topic = item.topicTitle?.trim();
  if (!topic) return null;
  const lowerTopic = topic.toLowerCase();
  if (GENERIC_TOPIC_TITLES.has(lowerTopic)) return null;
  const lowerTitle = displayTitle.trim().toLowerCase();
  // Skip when the topic string is already contained inside the item's title
  if (lowerTitle.includes(lowerTopic) || lowerTopic.includes(lowerTitle)) return null;
  // Also skip if stripped lesson prefix matches (e.g. "Bài 1: ..." already in title)
  const strippedTopic = lowerTopic.replace(/^bài\s*\d+\s*[:.-]\s*/i, '').trim();
  if (strippedTopic.length >= 6 && lowerTitle.includes(strippedTopic)) return null;
  return topic;
}

function sortResourcesWithinCategory(items: LearningResourceRecord[]): LearningResourceRecord[] {
  return [...items].sort((a, b) => {
    const semDiff = (SEMESTER_ORDER[a.semester] ?? 3) - (SEMESTER_ORDER[b.semester] ?? 3);
    if (semDiff !== 0) return semDiff;
    const lessonDiff = (a.lessonNumber || 0) - (b.lessonNumber || 0);
    if (lessonDiff !== 0) return lessonDiff;
    return (a.order || 0) - (b.order || 0);
  });
}

export const LearningResourcesLibraryModal: React.FC<LearningResourcesLibraryModalProps> = ({
  open,
  subjectId,
  subjectName,
  resources,
  onOpenResource,
  onLaunchLinkedLesson,
  resolveLinkedPractice,
  onRequireMember,
  onClose,
}) => {
  const { hasCompletedLearningResource } = useGamification();
  const {
    getFeatureAccess,
    getResourceCategoryAccess,
    getLearningResourceAccess,
  } = useSharedCurriculum();
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [semesterFilter, setSemesterFilter] = useState<SemesterFilter>('all_filter');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const lessonsAccess = getFeatureAccess('catalog_lessons');

  // Filter out globally hidden, per-subject hidden, or role-hidden resources while preserving locked_member_only items
  const visibleResources = useMemo(
    () =>
      resources.filter(
        (r) => getLearningResourceAccess({ ...r, subjectId: r.subjectId || subjectId }) !== 'hidden',
      ),
    [getLearningResourceAccess, resources, subjectId],
  );

  const visibleCategorySections = useMemo(
    () =>
      CATEGORY_SECTIONS.filter((cfg) => getResourceCategoryAccess(cfg.id, subjectId) !== 'hidden'),
    [getResourceCategoryAccess, subjectId],
  );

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

  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});

  const counts = useMemo(
    () => ({
      all: visibleResources.length,
      heyzine_lesson: visibleResources.filter((r) => r.category === 'heyzine_lesson').length,
      video_lesson: visibleResources.filter((r) => r.category === 'video_lesson').length,
      heyzine_comic: visibleResources.filter((r) => r.category === 'heyzine_comic').length,
      crossword: visibleResources.filter((r) => r.category === 'crossword').length,
      completed: visibleResources.filter((r) => hasCompletedLearningResource(r.id)).length,
    }),
    [hasCompletedLearningResource, visibleResources],
  );

  const hasMultipleSemesters = useMemo(() => {
    const sems = new Set(visibleResources.map((r) => r.semester).filter((s) => s !== 'all'));
    return sems.size > 1;
  }, [visibleResources]);

  const completedPercent =
    visibleResources.length > 0 ? Math.round((counts.completed / visibleResources.length) * 100) : 0;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleResources.filter((res) => {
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
    searchQuery,
    semesterFilter,
    statusFilter,
    visibleResources,
  ]);

  const sections = useMemo(() => {
    return visibleCategorySections
      .map((cfg) => {
        const items = sortResourcesWithinCategory(filtered.filter((r) => r.category === cfg.id));
        const doneCount = items.filter((r) => hasCompletedLearningResource(r.id)).length;
        return {
          config: cfg,
          items,
          doneCount,
        };
      })
      .filter((sec) => sec.items.length > 0);
  }, [filtered, hasCompletedLearningResource, visibleCategorySections]);

  const hasActiveFilters =
    categoryFilter !== 'all' ||
    semesterFilter !== 'all_filter' ||
    statusFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    audioManager.play('click');
    setCategoryFilter('all');
    setSemesterFilter('all_filter');
    setStatusFilter('all');
    setSearchQuery('');
  };

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Thư viện Học liệu trực quan — ${subjectName}`}
      className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[min(90dvh,calc(100dvh-2.5rem))] flex flex-col overflow-hidden animate-page-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Header with Completion Meter */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0 bg-white">
          <div className="flex items-center gap-3.5 min-w-0 flex-1">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <BookMarked className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 leading-tight">
                  Thư viện Học liệu trực quan — {subjectName}
                </h2>
                <span className="text-xs sm:text-sm font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                  Đã hoàn thành{' '}
                  <strong className="font-extrabold text-slate-900">
                    {counts.completed}/{visibleResources.length}
                  </strong>
                </span>
              </div>
              {visibleResources.length > 0 && (
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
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

        {/* Distinct Category Tabs + Slim Utility Row */}
        <div className="px-5 sm:px-6 py-3 border-b border-slate-200 bg-slate-50/90 space-y-2.5 shrink-0">
          {/* Row 1: Dynamic Category Navigation (only shows categories enabled for this subject) */}
          {visibleCategorySections.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  setCategoryFilter('all');
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                  categoryFilter === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>Tất cả</span>
                <span
                  className={`text-xs font-extrabold ${
                    categoryFilter === 'all' ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  ({counts.all})
                </span>
              </button>

              {visibleCategorySections.map((cfg) => {
                const active = categoryFilter === cfg.id;
                const Icon = cfg.icon;
                const count = counts[cfg.id];
                const catLocked =
                  getResourceCategoryAccess(cfg.id, subjectId) === 'locked_member_only';
                return (
                  <button
                    key={cfg.id}
                    type="button"
                    onClick={() => {
                      audioManager.play('click');
                      setCategoryFilter(cfg.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                      active ? cfg.tabActiveClass : cfg.tabInactiveClass
                    }`}
                  >
                    {catLocked ? (
                      <Lock className="w-3.5 h-3.5 shrink-0 opacity-85" />
                    ) : (
                      <Icon className="w-4 h-4 shrink-0" />
                    )}
                    <span>{cfg.title}</span>
                    <span
                      className={`text-xs font-extrabold ${
                        active ? 'opacity-85' : cfg.tabCountInactiveClass
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Row 2: Compact Search + Inline Filter Selects */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="relative flex-1 min-w-[200px] sm:max-w-xs">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên bài, chủ đề..."
                className="w-full pl-8 pr-8 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {hasMultipleSemesters && (
                <select
                  aria-label="Lọc theo học kì"
                  value={semesterFilter}
                  onChange={(e) => {
                    audioManager.play('click');
                    setSemesterFilter(e.target.value as SemesterFilter);
                  }}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer focus:outline-none focus:border-sky-500"
                >
                  <option value="all_filter">Tất cả học kì</option>
                  <option value="hk1">Học kì 1</option>
                  <option value="hk2">Học kì 2</option>
                </select>
              )}

              <select
                aria-label="Lọc theo trạng thái hoàn thành"
                value={statusFilter}
                onChange={(e) => {
                  audioManager.play('click');
                  setStatusFilter(e.target.value as StatusFilter);
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer focus:outline-none focus:border-sky-500"
              >
                <option value="all">Mọi trạng thái</option>
                <option value="todo">Chưa hoàn thành</option>
                <option value="done">Đã hoàn thành</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-bold text-sky-700 hover:text-sky-900 hover:underline px-1.5 py-1 whitespace-nowrap cursor-pointer"
                >
                  Đặt lại
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Structured 3-Category Content Canvas */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1 bg-white space-y-5">
          {sections.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center space-y-2.5">
              <BookMarked className="w-9 h-9 text-slate-400 mx-auto" />
              <p className="font-display text-base font-extrabold text-slate-900">
                {visibleResources.length === 0
                  ? `Chưa có bài học hay ô chữ nào được mở cho môn ${subjectName}`
                  : 'Không tìm thấy nội dung phù hợp'}
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {visibleResources.length === 0
                  ? 'Các bài học trong mục này chưa được mở hoặc dành riêng cho học sinh đã đăng ký.'
                  : 'Em thử chọn tab "Tất cả" hoặc xóa bộ lọc đang áp dụng nhé.'}
              </p>
              {hasActiveFilters && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition-colors"
                  >
                    Xem tất cả nội dung
                  </button>
                </div>
              )}
            </div>
          ) : (
            sections.map(({ config, items, doneCount }) => {
              const SectionIcon = config.icon;
              const isSingleItem = items.length === 1;

              return (
                <section
                  key={config.id}
                  className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${config.zoneContainerClass}`}
                >
                  {/* Distinct Color-Coded Section Header */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${config.zoneDividerClass}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${config.headerIconClass}`}
                      >
                        <SectionIcon className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className={`font-display text-base sm:text-lg font-extrabold leading-tight ${config.headerTitleClass}`}
                        >
                          {config.title}
                        </h3>
                        <p className={`text-xs mt-0.5 ${config.headerSubtitleClass}`}>
                          {config.subtitle}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`flex items-center gap-2 text-xs font-semibold tabular-nums whitespace-nowrap ${config.headerCountClass}`}
                    >
                      <span className="font-extrabold">
                        {items.length} {config.unitLabel}
                      </span>
                      <span aria-hidden="true" className="opacity-50">
                        ·
                      </span>
                      <span className="opacity-80">
                        {doneCount}/{items.length} đã xong
                      </span>
                    </div>
                  </div>

                  {/* Balanced Responsive Cards Grid (1-col when 1 item, 2-col on desktop when 2+) */}
                  <div
                    className={`grid gap-3 ${
                      isSingleItem ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
                    }`}
                  >
                    {items.map((item) => {
                      const itemAccess = getLearningResourceAccess(item);
                      const isLocked = itemAccess === 'locked_member_only';
                      const completed = !isLocked && hasCompletedLearningResource(item.id);
                      const isCrossword = item.category === 'crossword';
                      const isVideo = item.category === 'video_lesson';
                      const ytVideoId = isVideo ? extractYouTubeVideoId(item.youtubeUrl) : null;
                      const ytThumbUrl =
                        ytVideoId && !failedThumbIds[item.id]
                          ? getYouTubeThumbnailUrl(ytVideoId)
                          : null;
                      const resolvedPractice = resolveLinkedPractice?.(item) ?? null;
                      const canPracticeLinked =
                        !isLocked &&
                        lessonsAccess === 'allowed' &&
                        Boolean(resolvedPractice) &&
                        (resolvedPractice?.questionCount ?? 0) > 0 &&
                        Boolean(onLaunchLinkedLesson);
                      const displayTitle = isCrossword
                        ? cleanCrosswordDisplayTitle(item.title)
                        : item.title;
                      const extraTopic = getCleanSubtitleMeta(item, displayTitle);
                      const showLessonMeta =
                        item.lessonNumber > 0 &&
                        !displayTitle.toLowerCase().includes(`bài ${item.lessonNumber}`);

                      const openItem = () => {
                        if (isLocked) {
                          audioManager.play('click');
                          onRequireMember?.(displayTitle);
                          return;
                        }
                        audioManager.play('portal');
                        onOpenResource(item);
                      };

                      // Single-item sections use a clean horizontal layout; multi-item grids use balanced vertical cards
                      if (isSingleItem) {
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
                            className={`group w-full rounded-xl border px-4 sm:px-5 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-sky-600 ${
                              isLocked
                                ? 'bg-slate-50/90 border-slate-300/90 hover:border-amber-400'
                                : completed
                                  ? 'bg-emerald-50/70 border-emerald-300 hover:border-emerald-500'
                                  : config.cardClass
                            }`}
                          >
                            <div className="flex items-center gap-3.5 min-w-0 flex-1">
                              {ytThumbUrl ? (
                                <div className="relative w-24 sm:w-28 aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shrink-0">
                                  <img
                                    src={ytThumbUrl}
                                    alt=""
                                    loading="lazy"
                                    onError={() =>
                                      setFailedThumbIds((prev) => ({ ...prev, [item.id]: true }))
                                    }
                                    className={`w-full h-full object-cover ${isLocked ? 'opacity-65 grayscale-[30%]' : ''}`}
                                  />
                                  <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center">
                                    <span className="w-7 h-7 rounded-full bg-white/95 text-violet-700 flex items-center justify-center shadow-xs">
                                      {isLocked ? (
                                        <Lock className="w-3.5 h-3.5 text-amber-700" />
                                      ) : (
                                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                                      )}
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <div
                                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                                    isLocked
                                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                      : completed
                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                        : config.cardIconClass
                                  }`}
                                >
                                  {isLocked ? (
                                    <Lock className="w-5 h-5" />
                                  ) : (
                                    <SectionIcon className="w-5 h-5" />
                                  )}
                                </div>
                              )}

                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 leading-snug line-clamp-2">
                                    {displayTitle}
                                  </p>
                                  {isLocked && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[11px] font-bold">
                                      <Lock className="w-3 h-3" />
                                      Khóa thành viên
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 tabular-nums">
                                  {showLessonMeta && (
                                    <>
                                      <span className="font-semibold text-slate-700">
                                        Bài {item.lessonNumber}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                    </>
                                  )}
                                  {extraTopic && (
                                    <>
                                      <span>{extraTopic}</span>
                                      <span aria-hidden="true">·</span>
                                    </>
                                  )}
                                  {item.semester !== 'all' && (
                                    <>
                                      <span>{SEMESTER_LABELS[item.semester]}</span>
                                      <span aria-hidden="true">·</span>
                                    </>
                                  )}
                                  {isVideo &&
                                    item.videoDurationMinutes &&
                                    item.videoDurationMinutes > 0 && (
                                      <>
                                        <span className="inline-flex items-center gap-1 font-semibold text-violet-700">
                                          <Clock className="w-3 h-3" />
                                          {item.videoDurationMinutes} phút
                                        </span>
                                        <span aria-hidden="true">·</span>
                                      </>
                                    )}
                                  {isCrossword && item.crosswordData && (
                                    <>
                                      <span>{item.crosswordData.rows.length} hàng ngang</span>
                                      <span aria-hidden="true">·</span>
                                    </>
                                  )}
                                  {isLocked ? (
                                    <span className="font-semibold text-amber-800">
                                      Dành cho học sinh đã đăng ký
                                    </span>
                                  ) : completed ? (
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

                            <div className="flex items-center gap-2.5 shrink-0 ml-auto">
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
                                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors tabular-nums"
                                >
                                  <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                                  <span>Bài tập ({resolvedPractice.questionCount})</span>
                                </button>
                              )}

                              <span
                                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-colors ${
                                  isLocked
                                    ? 'bg-amber-100 text-amber-950 border border-amber-300 group-hover:bg-amber-200'
                                    : completed
                                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                      : config.ctaButtonClass
                                }`}
                              >
                                {isLocked ? (
                                  <>
                                    <Lock className="w-3.5 h-3.5" />
                                    <span>Đăng nhập để mở</span>
                                  </>
                                ) : (
                                  <>
                                    <span>{completed ? config.replayLabel : config.actionLabel}</span>
                                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                                  </>
                                )}
                              </span>
                            </div>
                          </div>
                        );
                      }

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
                          className={`group rounded-xl border p-4 flex flex-col justify-between gap-3.5 h-full cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-sky-600 ${
                            isLocked
                              ? 'bg-slate-50/90 border-slate-300/90 hover:border-amber-400'
                              : completed
                                ? 'bg-emerald-50/70 border-emerald-300 hover:border-emerald-500'
                                : config.cardClass
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {ytThumbUrl ? (
                              <div className="relative w-24 aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shrink-0 mt-0.5">
                                <img
                                  src={ytThumbUrl}
                                  alt=""
                                  loading="lazy"
                                  onError={() =>
                                    setFailedThumbIds((prev) => ({ ...prev, [item.id]: true }))
                                  }
                                  className={`w-full h-full object-cover ${isLocked ? 'opacity-65 grayscale-[30%]' : ''}`}
                                />
                                <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center">
                                  <span className="w-7 h-7 rounded-full bg-white/95 text-violet-700 flex items-center justify-center shadow-xs">
                                    {isLocked ? (
                                      <Lock className="w-3.5 h-3.5 text-amber-700" />
                                    ) : (
                                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                                    )}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                                  isLocked
                                    ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                    : completed
                                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                      : config.cardIconClass
                                }`}
                              >
                                {isLocked ? (
                                  <Lock className="w-5 h-5" />
                                ) : (
                                  <SectionIcon className="w-5 h-5" />
                                )}
                              </div>
                            )}

                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <p className="font-display text-sm sm:text-[15px] font-extrabold text-slate-950 leading-snug line-clamp-2">
                                  {displayTitle}
                                </p>
                                {isLocked && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-bold shrink-0">
                                    <Lock className="w-2.5 h-2.5" />
                                    Khóa thành viên
                                  </span>
                                )}
                              </div>

                              {/* Quiet Unboxed Metadata */}
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 tabular-nums">
                                {showLessonMeta && (
                                  <>
                                    <span className="font-semibold text-slate-700">
                                      Bài {item.lessonNumber}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                {extraTopic && (
                                  <>
                                    <span className="truncate max-w-[200px]">{extraTopic}</span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                {isVideo &&
                                  item.videoDurationMinutes &&
                                  item.videoDurationMinutes > 0 && (
                                    <>
                                      <span className="inline-flex items-center gap-1 font-semibold text-violet-700">
                                        <Clock className="w-3 h-3" />
                                        {item.videoDurationMinutes} phút
                                      </span>
                                      <span aria-hidden="true">·</span>
                                    </>
                                  )}
                                {isCrossword && item.crosswordData && (
                                  <>
                                    <span>{item.crosswordData.rows.length} hàng ngang</span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                {item.semester !== 'all' && (
                                  <>
                                    <span>{SEMESTER_LABELS[item.semester]}</span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                {isLocked ? (
                                  <span className="font-semibold text-amber-800">
                                    Chỉ dành cho Thành viên
                                  </span>
                                ) : completed ? (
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

                          {/* Card Footer Action Row */}
                          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                            <div>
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
                                  className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors tabular-nums"
                                >
                                  <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                                  <span>Bài tập ({resolvedPractice.questionCount})</span>
                                </button>
                              )}
                            </div>

                            <span
                              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap transition-colors ${
                                isLocked
                                  ? 'bg-amber-100 text-amber-950 border border-amber-300 group-hover:bg-amber-200'
                                  : completed
                                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                    : config.ctaButtonClass
                              }`}
                            >
                              {isLocked ? (
                                <>
                                  <Lock className="w-3 h-3" />
                                  <span>Đăng nhập để mở</span>
                                </>
                              ) : (
                                <>
                                  <span>{completed ? config.replayLabel : config.actionLabel}</span>
                                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                                </>
                              )}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
