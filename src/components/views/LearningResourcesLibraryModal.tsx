import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Bookmark,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Grid3X3,
  History,
  Image as ImageIcon,
  Lock,
  Play,
  Search,
  SlidersHorizontal,
  Star,
  StickyNote,
  Timer,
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
import { cleanCrosswordDisplayTitle, extractCrosswordLetters } from '../../utils/crosswordEngine';
import {
  formatDurationMMSS,
  getAllLearningResourceNoteIds,
  getBookmarkedLearningResourceIds,
  getCrosswordBestTime,
  getCrosswordDraftProgressSummary,
  getRecentLearningResourceId,
  matchesLearningResourceSearch,
  pickLibraryQuickSuggestion,
  recordRecentLearningResource,
  RESOURCE_META_CHANGE_EVENT,
  ResourceLibrarySortOption,
  sortByCompletionPriority,
  toggleBookmarkedLearningResource,
} from '../../utils/resourceLibraryHelper';
import { extractYouTubeVideoId, getYouTubeThumbnailUrl } from '../../utils/youtubeUrl';

interface LearningResourcesLibraryModalProps {
  open: boolean;
  subjectId: string;
  subjectName: string;
  resources: LearningResourceRecord[];
  selectedSemester?: 'all' | 'hk1' | 'hk2';
  onChangeSemester?: (semester: 'all' | 'hk1' | 'hk2') => void;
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
type StatusFilter = 'all' | 'todo' | 'done' | 'bookmarked';

const SEMESTER_SHORT_LABELS: Record<LearningResourceSemester, string> = {
  hk1: 'HK1',
  hk2: 'HK2',
  all: 'Cả năm',
};

const SEMESTER_GROUP_LABELS: Record<LearningResourceSemester, string> = {
  all: 'Tài liệu tổng hợp cả năm',
  hk1: 'Học kì 1',
  hk2: 'Học kì 2',
};

// Pin full-year summary guides at the top, followed by HK1 then HK2
const SEMESTER_ORDER: Record<LearningResourceSemester, number> = {
  all: 0,
  hk1: 1,
  hk2: 2,
};

interface CategorySectionConfig {
  id: LearningResourceCategory;
  title: string;
  shortTitle: string;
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
  headerCountClass: string;
  cardHoverClass: string;
  cardIconClass: string;
  ctaButtonClass: string;
  seeAllButtonClass: string;
}

const CATEGORY_SECTIONS: CategorySectionConfig[] = [
  {
    id: 'heyzine_lesson',
    title: 'Bài học lý thuyết',
    shortTitle: 'Lý thuyết',
    unitLabel: 'bài',
    actionLabel: 'Đọc',
    replayLabel: 'Đọc lại',
    icon: BookOpen,
    tabActiveClass: 'bg-sky-600 text-white border border-sky-600 shadow-xs',
    tabInactiveClass: 'bg-white border border-slate-200 text-slate-700 hover:bg-sky-50 hover:border-sky-200 hover:text-sky-900',
    tabCountInactiveClass: 'text-sky-600',
    zoneContainerClass: 'bg-slate-50/70 border-slate-200/90',
    zoneDividerClass: 'border-slate-200/80',
    headerIconClass: 'bg-sky-600 text-white',
    headerTitleClass: 'text-slate-950',
    headerCountClass: 'text-slate-600',
    cardHoverClass: 'bg-white border-slate-200/90 hover:border-sky-400 hover:shadow-xs',
    cardIconClass: 'bg-sky-100 text-sky-700',
    ctaButtonClass: 'bg-sky-600 text-white group-hover:bg-sky-700',
    seeAllButtonClass: 'text-sky-700 hover:text-sky-900 hover:bg-sky-50',
  },
  {
    id: 'video_lesson',
    title: 'Video bài giảng',
    shortTitle: 'Video',
    unitLabel: 'video',
    actionLabel: 'Xem',
    replayLabel: 'Xem lại',
    icon: Video,
    tabActiveClass: 'bg-violet-600 text-white border border-violet-600 shadow-xs',
    tabInactiveClass: 'bg-white border border-slate-200 text-slate-700 hover:bg-violet-50 hover:border-violet-200 hover:text-violet-900',
    tabCountInactiveClass: 'text-violet-600',
    zoneContainerClass: 'bg-slate-50/70 border-slate-200/90',
    zoneDividerClass: 'border-slate-200/80',
    headerIconClass: 'bg-violet-600 text-white',
    headerTitleClass: 'text-slate-950',
    headerCountClass: 'text-slate-600',
    cardHoverClass: 'bg-white border-slate-200/90 hover:border-violet-400 hover:shadow-xs',
    cardIconClass: 'bg-violet-100 text-violet-700',
    ctaButtonClass: 'bg-violet-600 text-white group-hover:bg-violet-700',
    seeAllButtonClass: 'text-violet-700 hover:text-violet-900 hover:bg-violet-50',
  },
  {
    id: 'heyzine_comic',
    title: 'Truyện tranh kiến thức',
    shortTitle: 'Truyện tranh',
    unitLabel: 'truyện',
    actionLabel: 'Đọc',
    replayLabel: 'Đọc lại',
    icon: ImageIcon,
    tabActiveClass: 'bg-rose-600 text-white border border-rose-600 shadow-xs',
    tabInactiveClass: 'bg-white border border-slate-200 text-slate-700 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-900',
    tabCountInactiveClass: 'text-rose-600',
    zoneContainerClass: 'bg-slate-50/70 border-slate-200/90',
    zoneDividerClass: 'border-slate-200/80',
    headerIconClass: 'bg-rose-600 text-white',
    headerTitleClass: 'text-slate-950',
    headerCountClass: 'text-slate-600',
    cardHoverClass: 'bg-white border-slate-200/90 hover:border-rose-400 hover:shadow-xs',
    cardIconClass: 'bg-rose-100 text-rose-700',
    ctaButtonClass: 'bg-rose-600 text-white group-hover:bg-rose-700',
    seeAllButtonClass: 'text-rose-700 hover:text-rose-900 hover:bg-rose-50',
  },
  {
    id: 'crossword',
    title: 'Game Ô chữ',
    shortTitle: 'Ô chữ',
    unitLabel: 'ô chữ',
    actionLabel: 'Chơi',
    replayLabel: 'Chơi lại',
    icon: Grid3X3,
    tabActiveClass: 'bg-amber-500 text-slate-950 border border-amber-500 shadow-xs',
    tabInactiveClass: 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50 hover:border-amber-300 hover:text-amber-950',
    tabCountInactiveClass: 'text-amber-700',
    zoneContainerClass: 'bg-slate-50/70 border-slate-200/90',
    zoneDividerClass: 'border-slate-200/80',
    headerIconClass: 'bg-amber-500 text-slate-950',
    headerTitleClass: 'text-slate-950',
    headerCountClass: 'text-slate-600',
    cardHoverClass: 'bg-white border-slate-200/90 hover:border-amber-400 hover:shadow-xs',
    cardIconClass: 'bg-amber-100 text-amber-800',
    ctaButtonClass: 'bg-amber-400 text-slate-950 group-hover:bg-amber-500',
    seeAllButtonClass: 'text-amber-800 hover:text-amber-950 hover:bg-amber-50',
  },
];

const GENERIC_TOPIC_TITLES = new Set([
  'bài học lý thuyết',
  'bài học heyzine',
  'sách lật heyzine',
  'truyện tranh heyzine',
  'video bài giảng',
  'video youtube',
  'truyện tranh',
  'truyện tranh kiến thức',
  'game ô chữ',
  'game ô chữ ôn tập',
  'bài học bổ trợ',
  'ôn tập kiến thức',
  'pdf',
  'sách lật',
]);

function titleContainsLessonNumber(title: string, lessonNumber: number): boolean {
  if (lessonNumber <= 0) return false;
  const regex = new RegExp(`(?:^|[^\\p{L}\\d])bài\\s*0*${lessonNumber}(?!\\d)`, 'iu');
  return regex.test(title);
}

function getCleanSubtitleMeta(item: LearningResourceRecord, displayTitle: string): string | null {
  const topic = item.topicTitle?.trim();
  if (!topic) return null;
  const lowerTopic = topic.toLowerCase();

  // Hide generic placeholders and internal technical tool names (e.g. "Bài học Heyzine")
  if (GENERIC_TOPIC_TITLES.has(lowerTopic) || lowerTopic.includes('heyzine')) {
    return null;
  }

  // Hide standalone lesson numbers like "Bài 17" or "Bài 18:" since lesson number is already shown in title or meta
  if (/^bài\s*\d+\s*[:.-]?$/i.test(lowerTopic)) {
    return null;
  }

  const lowerTitle = displayTitle.trim().toLowerCase();
  if (lowerTitle.includes(lowerTopic) || lowerTopic.includes(lowerTitle)) {
    return null;
  }

  const strippedTopic = lowerTopic.replace(/^bài\s*\d+\s*[:.-]\s*/i, '').trim();
  if (strippedTopic.length === 0) return null;
  if (strippedTopic.length >= 4 && lowerTitle.includes(strippedTopic)) return null;

  return topic;
}

function sortResourcesWithinCategory(items: LearningResourceRecord[]): LearningResourceRecord[] {
  return [...items].sort((a, b) => {
    const semDiff = (SEMESTER_ORDER[a.semester] ?? 2) - (SEMESTER_ORDER[b.semester] ?? 2);
    if (semDiff !== 0) return semDiff;
    const lessonDiff = (a.lessonNumber || 0) - (b.lessonNumber || 0);
    if (lessonDiff !== 0) return lessonDiff;
    return (a.order || 0) - (b.order || 0);
  });
}

function pickSmartDefaultSemester(
  items: LearningResourceRecord[],
  hasCompleted: (id: string) => boolean,
): SemesterFilter {
  const hk1Items = items.filter((r) => r.semester === 'hk1');
  const hk2Items = items.filter((r) => r.semester === 'hk2');
  if (hk1Items.length === 0 || hk2Items.length === 0) {
    return 'all_filter';
  }

  const hk1AllDone = hk1Items.every((r) => hasCompleted(r.id));
  const hk2HasTodo = hk2Items.some((r) => !hasCompleted(r.id));
  if (hk1AllDone && hk2HasTodo) {
    return 'hk2';
  }

  // Vietnamese school year: HK2 typically runs Jan–May (months 0..4)
  const month = new Date().getMonth();
  if (month >= 0 && month <= 4) {
    return 'hk2';
  }

  return 'hk1';
}

export const LearningResourcesLibraryModal: React.FC<LearningResourcesLibraryModalProps> = ({
  open,
  subjectId,
  subjectName,
  resources,
  selectedSemester: controlledSemester,
  onChangeSemester,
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

  const isViolympicSubject = subjectId === 'toan_violympic';
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [localSemesterFilter, setLocalSemesterFilter] = useState<SemesterFilter>('all_filter');
  const semesterFilter: SemesterFilter = isViolympicSubject
    ? 'all_filter'
    : controlledSemester !== undefined
      ? controlledSemester === 'all'
        ? 'all_filter'
        : controlledSemester
      : localSemesterFilter;
  const setSemesterFilter = (next: SemesterFilter) => {
    if (isViolympicSubject) return;
    setLocalSemesterFilter(next);
    onChangeSemester?.(next === 'all_filter' ? 'all' : next);
  };
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortBy, setSortBy] = useState<ResourceLibrarySortOption>('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [collapsedSemGroups, setCollapsedSemGroups] = useState<Record<string, boolean>>({});
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});
  const [metaRevision, setMetaRevision] = useState(0);

  const initializedSubjectRef = useRef<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const savedScrollTopRef = useRef(0);

  // Sync local-only bookmarks, personal study notes, and crossword drafts without touching Firestore
  useEffect(() => {
    if (!open) return;
    setMetaRevision((rev) => rev + 1);
    const handleMetaChange = () => setMetaRevision((rev) => rev + 1);
    window.addEventListener(RESOURCE_META_CHANGE_EVENT, handleMetaChange);
    return () => window.removeEventListener(RESOURCE_META_CHANGE_EVENT, handleMetaChange);
  }, [open]);

  const bookmarkedIdSet = useMemo(() => {
    void metaRevision;
    return new Set(getBookmarkedLearningResourceIds());
  }, [metaRevision]);

  const noteIdSet = useMemo(() => {
    void metaRevision;
    return getAllLearningResourceNoteIds();
  }, [metaRevision]);

  const getCrosswordRowLengths = (item: LearningResourceRecord): number[] | undefined => {
    if (item.category !== 'crossword' || !item.crosswordData?.rows?.length) return undefined;
    return item.crosswordData.rows.map((row) => extractCrosswordLetters(row.answer).length);
  };

  const lessonsAccess = getFeatureAccess('catalog_lessons');

  // Filter out globally hidden, per-subject hidden, or role-hidden resources while preserving locked_member_only items
  const visibleResources = useMemo(
    () =>
      resources.filter(
        (r) => getLearningResourceAccess({ ...r, subjectId: r.subjectId || subjectId }) !== 'hidden',
      ),
    [getLearningResourceAccess, resources, subjectId],
  );

  // Semester counts across all visible resources for this subject (Violympic uses competition levels, not semesters)
  const semesterStats = useMemo(() => {
    let hk1 = 0;
    let hk2 = 0;
    let allYear = 0;
    for (const r of visibleResources) {
      if (r.semester === 'hk1') hk1 += 1;
      else if (r.semester === 'hk2') hk2 += 1;
      else allYear += 1;
    }
    return {
      hk1,
      hk2,
      allYear,
      hasMultipleSemesters: !isViolympicSubject && hk1 > 0 && hk2 > 0,
    };
  }, [isViolympicSubject, visibleResources]);

  // Reset filters ONLY when switching to a different subject (preserving state when returning from a lesson)
  useEffect(() => {
    if (!open) return;
    if (initializedSubjectRef.current === subjectId) {
      // Restore scroll position seamlessly when returning from a viewed resource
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

    if (visibleResources.length === 0) {
      setCategoryFilter('all');
      if (controlledSemester === undefined) {
        setLocalSemesterFilter('all_filter');
      }
      setStatusFilter('all');
      setSearchQuery('');
      setCollapsedSemGroups({});
      savedScrollTopRef.current = 0;
      return;
    }

    initializedSubjectRef.current = subjectId;
    setCategoryFilter('all');
    if (controlledSemester === undefined) {
      setLocalSemesterFilter(pickSmartDefaultSemester(visibleResources, hasCompletedLearningResource));
    }
    setStatusFilter('all');
    setSortBy('default');
    setSearchQuery('');
    setMobileFiltersOpen(false);
    setCollapsedSemGroups({});
    savedScrollTopRef.current = 0;
  }, [controlledSemester, hasCompletedLearningResource, open, subjectId, visibleResources]);

  // Body scroll lock + Escape & "/" quick-search keyboard handling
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

  // Resources matching active semester filter (used for accurate category tab counts!)
  const semesterScopedResources = useMemo(() => {
    if (semesterFilter === 'all_filter') return visibleResources;
    return visibleResources.filter(
      (r) => r.semester === semesterFilter || r.semester === 'all',
    );
  }, [semesterFilter, visibleResources]);

  const counts = useMemo(
    () => ({
      all: semesterScopedResources.length,
      heyzine_lesson: semesterScopedResources.filter((r) => r.category === 'heyzine_lesson').length,
      video_lesson: semesterScopedResources.filter((r) => r.category === 'video_lesson').length,
      heyzine_comic: semesterScopedResources.filter((r) => r.category === 'heyzine_comic').length,
      crossword: semesterScopedResources.filter((r) => r.category === 'crossword').length,
      totalCompleted: visibleResources.filter((r) => hasCompletedLearningResource(r.id)).length,
      scopedCompleted: semesterScopedResources.filter((r) => hasCompletedLearningResource(r.id))
        .length,
      scopedBookmarked: semesterScopedResources.filter((r) => bookmarkedIdSet.has(r.id)).length,
    }),
    [bookmarkedIdSet, hasCompletedLearningResource, semesterScopedResources, visibleResources],
  );

  // Only show category tabs that are allowed/locked AND actually have at least 1 resource in the subject
  const populatedCategorySections = useMemo(() => {
    const subjectCategoryCounts: Record<LearningResourceCategory, number> = {
      heyzine_lesson: 0,
      video_lesson: 0,
      heyzine_comic: 0,
      crossword: 0,
    };
    for (const r of visibleResources) {
      subjectCategoryCounts[r.category] = (subjectCategoryCounts[r.category] ?? 0) + 1;
    }
    return CATEGORY_SECTIONS.filter(
      (cfg) =>
        getResourceCategoryAccess(cfg.id, subjectId) !== 'hidden' &&
        subjectCategoryCounts[cfg.id] > 0,
    );
  }, [getResourceCategoryAccess, subjectId, visibleResources]);

  // Ensure active categoryFilter stays valid if switching subjects/semesters
  useEffect(() => {
    if (
      categoryFilter !== 'all' &&
      !populatedCategorySections.some((cfg) => cfg.id === categoryFilter)
    ) {
      setCategoryFilter('all');
    }
  }, [categoryFilter, populatedCategorySections]);

  const completedPercent =
    semesterScopedResources.length > 0
      ? Math.round((counts.scopedCompleted / semesterScopedResources.length) * 100)
      : 0;

  const filtered = useMemo(() => {
    return semesterScopedResources.filter((res) => {
      if (categoryFilter !== 'all' && res.category !== categoryFilter) return false;

      const done = hasCompletedLearningResource(res.id);
      if (statusFilter === 'todo' && done) return false;
      if (statusFilter === 'done' && !done) return false;
      if (statusFilter === 'bookmarked' && !bookmarkedIdSet.has(res.id)) return false;

      return matchesLearningResourceSearch(res, searchQuery);
    });
  }, [
    bookmarkedIdSet,
    categoryFilter,
    hasCompletedLearningResource,
    searchQuery,
    semesterScopedResources,
    statusFilter,
  ]);

  const sections = useMemo(() => {
    return populatedCategorySections
      .map((cfg) => {
        const baseSorted = sortResourcesWithinCategory(
          filtered.filter((r) => r.category === cfg.id),
        );
        const items = sortByCompletionPriority(baseSorted, sortBy, hasCompletedLearningResource);
        const doneCount = items.filter((r) => hasCompletedLearningResource(r.id)).length;
        return {
          config: cfg,
          items,
          doneCount,
        };
      })
      .filter((sec) => sec.items.length > 0);
  }, [filtered, hasCompletedLearningResource, populatedCategorySections, sortBy]);

  // Pure client-side quick suggestion (in-progress crossword, recent from localStorage, or next unfinished — 0 server reads)
  const quickSuggestion = useMemo(() => {
    void metaRevision;
    if (!open || searchQuery.trim().length > 0 || statusFilter === 'done') return null;
    const scopedPool = sections.flatMap((sec) => sec.items);
    if (scopedPool.length <= 1) return null;
    const recentId = getRecentLearningResourceId(subjectId);
    return pickLibraryQuickSuggestion({
      items: scopedPool,
      recentId,
      isLocked: (item) => getLearningResourceAccess(item) === 'locked_member_only',
      isCompleted: hasCompletedLearningResource,
      getInProgressLabel: (item) => {
        if (item.category !== 'crossword') return null;
        const summary = getCrosswordDraftProgressSummary(item.id, getCrosswordRowLengths(item));
        if (!summary) return null;
        return summary.solvedCount > 0
          ? `${summary.solvedCount}/${summary.totalRows} hàng`
          : 'Đang nhập dở';
      },
    });
  }, [
    getLearningResourceAccess,
    hasCompletedLearningResource,
    metaRevision,
    open,
    searchQuery,
    sections,
    statusFilter,
    subjectId,
  ]);

  const activeMobileFilterCount =
    (semesterStats.hasMultipleSemesters && semesterFilter !== 'all_filter' ? 1 : 0) +
    (statusFilter !== 'all' ? 1 : 0) +
    (sortBy !== 'default' ? 1 : 0);

  // In overview mode ("Tất cả" with 2+ sections and no search), cap visible items per section so all categories stay within easy scroll reach
  const isOverviewCappedMode =
    categoryFilter === 'all' && sections.length > 1 && searchQuery.trim().length === 0;
  const overviewCapPerSection = sections.length <= 2 ? 6 : 4;

  const hasResettableFilters =
    categoryFilter !== 'all' ||
    statusFilter !== 'all' ||
    sortBy !== 'default' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    audioManager.play('click');
    setCategoryFilter('all');
    setStatusFilter('all');
    setSortBy('default');
    setSearchQuery('');
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  const switchToCategory = (nextCat: CategoryFilter) => {
    audioManager.play('click');
    setCategoryFilter(nextCat);
    savedScrollTopRef.current = 0;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  const toggleSemesterSubgroup = (groupKey: string) => {
    audioManager.play('click');
    setCollapsedSemGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  if (!open || typeof document === 'undefined') return null;

  const renderCompactResourceCard = (
    item: LearningResourceRecord,
    config: CategorySectionConfig,
    showSemesterTag: boolean,
  ) => {
    const SectionIcon = config.icon;
    const itemAccess = getLearningResourceAccess(item);
    const isLocked = itemAccess === 'locked_member_only';
    const completed = !isLocked && hasCompletedLearningResource(item.id);
    const isCrossword = item.category === 'crossword';
    const isVideo = item.category === 'video_lesson';
    const ytVideoId = isVideo ? extractYouTubeVideoId(item.youtubeUrl) : null;
    const ytThumbUrl =
      ytVideoId && !failedThumbIds[item.id] ? getYouTubeThumbnailUrl(ytVideoId) : null;
    const resolvedPractice = resolveLinkedPractice?.(item) ?? null;
    const canPracticeLinked =
      !isLocked &&
      lessonsAccess === 'allowed' &&
      Boolean(resolvedPractice) &&
      (resolvedPractice?.questionCount ?? 0) > 0 &&
      Boolean(onLaunchLinkedLesson);
    const displayTitle = isCrossword ? cleanCrosswordDisplayTitle(item.title) : item.title;
    const extraTopic = getCleanSubtitleMeta(item, displayTitle);
    const showLessonMeta =
      item.lessonNumber > 0 && !titleContainsLessonNumber(displayTitle, item.lessonNumber);
    const isBookmarked = bookmarkedIdSet.has(item.id);
    const hasPersonalNote = noteIdSet.has(item.id);
    const crosswordDraft =
      isCrossword && !isLocked && !completed
        ? getCrosswordDraftProgressSummary(item.id, getCrosswordRowLengths(item))
        : null;
    const crosswordBestTime =
      isCrossword && !isLocked && completed ? getCrosswordBestTime(item.id) : null;

    const openItem = () => {
      if (scrollContainerRef.current) {
        savedScrollTopRef.current = scrollContainerRef.current.scrollTop;
      }
      if (isLocked) {
        audioManager.play('click');
        onRequireMember?.(displayTitle);
        return;
      }
      recordRecentLearningResource(subjectId, item.id);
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
        className={`group rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2.5 sm:gap-3 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
          isLocked
            ? 'bg-slate-50/90 border-slate-300/85 hover:border-amber-400'
            : completed
              ? 'bg-emerald-50/65 border-emerald-300/90 hover:border-emerald-500'
              : crosswordDraft
                ? 'bg-amber-50/40 border-amber-300/90 hover:border-amber-500'
                : config.cardHoverClass
        }`}
      >
        {/* Left: Compact Visual Anchor + Title & Quiet Unboxed Metadata */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {ytThumbUrl ? (
            <div className="relative w-20 aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-200 shrink-0">
              <img
                src={ytThumbUrl}
                alt={displayTitle}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setFailedThumbIds((prev) => ({ ...prev, [item.id]: true }))}
                className={`w-full h-full object-cover ${isLocked ? 'opacity-65 grayscale-[30%]' : ''}`}
              />
              <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center">
                <span className="w-6 h-6 rounded-full bg-white/95 text-violet-700 flex items-center justify-center shadow-xs">
                  {isLocked ? (
                    <Lock className="w-3 h-3 text-amber-700" />
                  ) : (
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  )}
                </span>
              </div>
            </div>
          ) : (
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                isLocked
                  ? 'bg-amber-100 text-amber-800 border border-amber-200'
                  : completed
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    : config.cardIconClass
              }`}
            >
              {isLocked ? <Lock className="w-4 h-4" /> : <SectionIcon className="w-4 h-4" />}
            </div>
          )}

          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="font-display text-sm font-extrabold text-slate-950 leading-snug line-clamp-2">
              {displayTitle}
            </p>

            {/* Clean unboxed single-flow metadata */}
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] sm:text-xs text-slate-500 tabular-nums">
              {showLessonMeta && (
                <>
                  <span className="font-semibold text-slate-700">Bài {item.lessonNumber}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {extraTopic && (
                <>
                  <span className="truncate max-w-[170px]">{extraTopic}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {showSemesterTag && (
                <>
                  <span>{SEMESTER_SHORT_LABELS[item.semester]}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {isVideo && item.videoDurationMinutes && item.videoDurationMinutes > 0 && (
                <>
                  <span className="inline-flex items-center gap-1 font-semibold text-violet-700 whitespace-nowrap">
                    <Clock className="w-3 h-3" />
                    {item.videoDurationMinutes} phút
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {isCrossword && item.crosswordData && (
                <>
                  <span className="whitespace-nowrap">{item.crosswordData.rows.length} hàng</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {crosswordDraft && (
                <>
                  <span className="font-bold text-amber-800 whitespace-nowrap">
                    {crosswordDraft.solvedCount > 0
                      ? `Đang giải ${crosswordDraft.solvedCount}/${crosswordDraft.totalRows}`
                      : 'Đang giải dở'}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {crosswordBestTime !== null && (
                <>
                  <span className="inline-flex items-center gap-0.5 font-semibold text-amber-700 whitespace-nowrap">
                    <Timer className="w-3 h-3 shrink-0" />
                    Kỷ lục {formatDurationMMSS(crosswordBestTime)}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {hasPersonalNote && (
                <>
                  <span className="inline-flex items-center gap-0.5 font-semibold text-sky-700 whitespace-nowrap">
                    <StickyNote className="w-3 h-3 shrink-0" />
                    Có ghi chú
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {isLocked ? (
                <span className="inline-flex items-center gap-1 font-bold text-amber-800 whitespace-nowrap">
                  <Lock className="w-3 h-3 shrink-0" />
                  Khóa thành viên
                </span>
              ) : completed ? (
                <span className="inline-flex items-center gap-1 font-bold text-emerald-700 whitespace-nowrap">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  Đã xong
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-bold text-amber-700 whitespace-nowrap">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-400 shrink-0" />
                  +{item.xpReward} XP
                  {item.starReward > 0 ? ` · +${item.starReward} Sao` : ''}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Inline Action Controls (No Wasted Footer Row) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {!isLocked && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                audioManager.play('click');
                toggleBookmarkedLearningResource(item.id);
              }}
              aria-label={isBookmarked ? 'Bỏ lưu bài học' : 'Lưu bài học để xem lại'}
              aria-pressed={isBookmarked}
              title={isBookmarked ? 'Bỏ lưu bài học' : 'Lưu để xem lại nhanh'}
              className={`inline-flex items-center justify-center w-10 h-10 sm:w-8 sm:h-8 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                isBookmarked
                  ? 'border-amber-300 bg-amber-50 text-amber-600 hover:bg-amber-100'
                  : 'border-transparent hover:border-slate-200 hover:bg-slate-100 text-slate-400 hover:text-amber-600'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          )}

          {canPracticeLinked && resolvedPractice && onLaunchLinkedLesson && (
            <button
              type="button"
              title={`Làm bài tập: ${resolvedPractice.lessonTitle} (${resolvedPractice.questionCount} câu)`}
              onClick={(e) => {
                e.stopPropagation();
                if (scrollContainerRef.current) {
                  savedScrollTopRef.current = scrollContainerRef.current.scrollTop;
                }
                audioManager.play('click');
                onClose();
                onLaunchLinkedLesson(resolvedPractice.lessonId);
              }}
              className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-[34px] px-2.5 py-1 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors tabular-nums"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="hidden sm:inline">Bài tập</span>
              <span>({resolvedPractice.questionCount})</span>
            </button>
          )}

          <span
            className={`inline-flex items-center gap-1 min-h-[40px] sm:min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap transition-colors ${
              isLocked
                ? 'bg-amber-100 text-amber-950 border border-amber-300 group-hover:bg-amber-200'
                : completed
                  ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                  : config.ctaButtonClass
            }`}
          >
            {isLocked ? (
              <>
                <Lock className="w-3 h-3 shrink-0" />
                <span>Mở khóa</span>
              </>
            ) : (
              <>
                <span>
                  {completed
                    ? config.replayLabel
                    : crosswordDraft
                      ? 'Giải tiếp'
                      : config.actionLabel}
                </span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </span>
        </div>
      </div>
    );
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Thư viện học liệu — ${subjectName}`}
      className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-3xl border-t sm:border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[92dvh] sm:max-h-[min(92dvh,calc(100dvh-2rem))] flex flex-col overflow-hidden animate-page-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Slim Header + Inline Progress Meter */}
        <div className="px-4 sm:px-5 py-3 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <BookMarked className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-950 leading-tight truncate">
                  Thư viện học liệu · {subjectName}
                </h2>
                <span className="text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                  Đã xong{' '}
                  <strong className="font-extrabold text-slate-900">
                    {counts.scopedCompleted}/{semesterScopedResources.length}
                  </strong>
                  {semesterFilter !== 'all_filter' && (
                    <span className="text-slate-400">
                      {' '}
                      ({semesterFilter === 'hk1' ? 'HK1' : 'HK2'})
                    </span>
                  )}
                </span>
              </div>
              {semesterScopedResources.length > 0 && (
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
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Compact Navigation & Filtering Bar */}
        <div className="px-4 sm:px-5 py-2.5 border-b border-slate-200 bg-slate-50/90 space-y-2 shrink-0">
          {/* Row 1: Populated Category Tabs (auto-hides empty 0-count tabs and skips row when <= 1 category) */}
          {populatedCategorySections.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => switchToCategory('all')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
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

              {populatedCategorySections.map((cfg) => {
                const active = categoryFilter === cfg.id;
                const Icon = cfg.icon;
                const count = counts[cfg.id];
                const catLocked =
                  getResourceCategoryAccess(cfg.id, subjectId) === 'locked_member_only';
                return (
                  <button
                    key={cfg.id}
                    type="button"
                    onClick={() => switchToCategory(cfg.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                      active ? cfg.tabActiveClass : cfg.tabInactiveClass
                    }`}
                  >
                    {catLocked ? (
                      <Lock className="w-3.5 h-3.5 shrink-0 opacity-85" />
                    ) : (
                      <Icon className="w-3.5 h-3.5 shrink-0" />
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

          {/* Mobile Compact Search + Quick Bookmark Toggle + Collapsible Filter Toggle (< sm) */}
          <div className="flex sm:hidden items-center gap-1.5">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên bài, số bài (không dấu)..."
                className="w-full min-h-[40px] pl-9 pr-8 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {counts.scopedBookmarked > 0 && (
              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  setStatusFilter((prev) => (prev === 'bookmarked' ? 'all' : 'bookmarked'));
                }}
                aria-pressed={statusFilter === 'bookmarked'}
                aria-label="Lọc bài học đã lưu"
                className={`inline-flex items-center gap-1 min-h-[40px] px-2.5 rounded-xl border text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                  statusFilter === 'bookmarked'
                    ? 'bg-amber-100 border-amber-400 text-amber-950'
                    : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 shrink-0 ${
                    statusFilter === 'bookmarked' ? 'fill-amber-500 text-amber-600' : 'text-amber-600'
                  }`}
                />
                <span>{counts.scopedBookmarked}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                setMobileFiltersOpen((v) => !v);
              }}
              aria-expanded={mobileFiltersOpen}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl border text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums ${
                mobileFiltersOpen || activeMobileFilterCount > 0
                  ? 'bg-sky-50 border-sky-300 text-sky-900'
                  : 'bg-white border-slate-300 text-slate-700'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>Bộ lọc</span>
              {activeMobileFilterCount > 0 && (
                <span className="text-[11px] font-extrabold text-sky-700">
                  ({activeMobileFilterCount})
                </span>
              )}
            </button>
          </div>

          {/* Row 2: Semester Segmented Toggle + Search (sm+) + Status + Sort (collapsible on < sm) */}
          <div
            className={`${
              mobileFiltersOpen ? 'flex' : 'hidden'
            } sm:flex flex-wrap items-center justify-between gap-2`}
          >
            {/* Prominent Semester Switcher (shown whenever subject has both HK1 and HK2) */}
            {semesterStats.hasMultipleSemesters && (
              <div
                role="tablist"
                aria-label="Chọn học kì"
                className="inline-flex items-center p-0.5 rounded-xl bg-slate-200/80 border border-slate-200/90 shrink-0 max-w-full overflow-x-auto"
              >
                {(
                  [
                    {
                      id: 'all_filter' as SemesterFilter,
                      label: 'Tất cả',
                      count: visibleResources.length,
                    },
                    {
                      id: 'hk1' as SemesterFilter,
                      label: 'HK1',
                      count: semesterStats.hk1 + semesterStats.allYear,
                    },
                    {
                      id: 'hk2' as SemesterFilter,
                      label: 'HK2',
                      count: semesterStats.hk2 + semesterStats.allYear,
                    },
                  ] as const
                ).map((tab) => {
                  const active = semesterFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        audioManager.play('click');
                        setSemesterFilter(tab.id);
                        savedScrollTopRef.current = 0;
                        if (scrollContainerRef.current) {
                          scrollContainerRef.current.scrollTop = 0;
                        }
                      }}
                      className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors tabular-nums ${
                        active
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}{' '}
                      <span className={active ? 'text-sky-100' : 'text-slate-400'}>
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 flex-1 justify-start sm:justify-end min-w-[200px]">
              <div className="hidden sm:block relative flex-1 min-w-[170px] max-w-xs">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tên bài, số bài... (nhấn /)"
                  className="w-full pl-8 pr-7 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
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

              <select
                aria-label="Lọc theo trạng thái hoàn thành"
                value={statusFilter}
                onChange={(e) => {
                  audioManager.play('click');
                  setStatusFilter(e.target.value as StatusFilter);
                }}
                className="min-h-[36px] sm:min-h-[34px] px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer focus:outline-none focus:border-sky-500 shrink-0 tabular-nums"
              >
                <option value="all">Mọi trạng thái</option>
                <option value="todo">Chưa xong</option>
                <option value="done">Đã xong</option>
                <option value="bookmarked">Đã lưu ({counts.scopedBookmarked})</option>
              </select>

              <select
                aria-label="Sắp xếp học liệu"
                value={sortBy}
                onChange={(e) => {
                  audioManager.play('click');
                  setSortBy(e.target.value as ResourceLibrarySortOption);
                }}
                className="min-h-[36px] sm:min-h-[34px] px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer focus:outline-none focus:border-sky-500 shrink-0"
              >
                <option value="default">Thứ tự bài học</option>
                <option value="todo_first">Ưu tiên chưa xem</option>
              </select>

              {hasResettableFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-bold text-sky-700 hover:text-sky-900 hover:underline px-1.5 py-1 whitespace-nowrap cursor-pointer shrink-0"
                >
                  Đặt lại
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Content Canvas */}
        <div
          ref={scrollContainerRef}
          onScroll={(e) => {
            savedScrollTopRef.current = e.currentTarget.scrollTop;
          }}
          className="overflow-y-auto p-3.5 sm:p-5 flex-1 bg-white space-y-4"
        >
          {/* Single Focal Quick-Launch Strip (Recent or Next Unfinished — 0 server reads) */}
          {quickSuggestion && (() => {
            const sugItem = quickSuggestion.item;
            const sugCfg =
              CATEGORY_SECTIONS.find((c) => c.id === sugItem.category) ?? CATEGORY_SECTIONS[0];
            const sugTitle =
              sugItem.category === 'crossword'
                ? cleanCrosswordDisplayTitle(sugItem.title)
                : sugItem.title;
            const sugDone = hasCompletedLearningResource(sugItem.id);
            const isRecent = quickSuggestion.kind === 'recent';
            const isInProgress = quickSuggestion.kind === 'in_progress';

            return (
              <div
                className={`rounded-2xl border px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                  isInProgress
                    ? 'border-amber-300/90 bg-amber-50/65'
                    : 'border-sky-200/90 bg-sky-50/55'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isInProgress ? 'bg-amber-500 text-slate-950' : 'bg-sky-600 text-white'
                    }`}
                  >
                    {isInProgress ? (
                      <Grid3X3 className="w-4 h-4" />
                    ) : isRecent ? (
                      <History className="w-4 h-4" />
                    ) : (
                      <Compass className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[11px] font-extrabold leading-tight ${
                        isInProgress ? 'text-amber-900' : 'text-sky-800'
                      }`}
                    >
                      {quickSuggestion.kicker} · {sugCfg.shortTitle}
                    </p>
                    <p className="font-display text-sm font-extrabold text-slate-950 truncate leading-snug">
                      {sugTitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (scrollContainerRef.current) {
                      savedScrollTopRef.current = scrollContainerRef.current.scrollTop;
                    }
                    recordRecentLearningResource(subjectId, sugItem.id);
                    audioManager.play('portal');
                    onOpenResource(sugItem);
                  }}
                  className={`inline-flex items-center gap-1 min-h-[40px] sm:min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isInProgress
                      ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                      : 'bg-sky-600 hover:bg-sky-700 text-white'
                  }`}
                >
                  <span>
                    {isInProgress
                      ? 'Giải tiếp'
                      : `${sugDone ? sugCfg.replayLabel : sugCfg.actionLabel} ngay`}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            );
          })()}
          {sections.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center space-y-2.5">
              {statusFilter === 'bookmarked' ? (
                <Bookmark className="w-8 h-8 text-amber-500 mx-auto" />
              ) : (
                <BookMarked className="w-8 h-8 text-slate-400 mx-auto" />
              )}
              <p className="font-display text-base font-extrabold text-slate-900">
                {visibleResources.length === 0
                  ? `Chưa có học liệu nào được mở cho môn ${subjectName}`
                  : statusFilter === 'bookmarked'
                    ? 'Chưa có bài học nào được lưu'
                    : 'Không tìm thấy bài học phù hợp'}
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {visibleResources.length === 0
                  ? 'Các bài học trong mục này chưa được mở hoặc dành riêng cho học sinh đã đăng ký.'
                  : statusFilter === 'bookmarked'
                    ? 'Em bấm biểu tượng dấu trang trên mỗi bài học để lưu vào danh sách xem nhanh nhé.'
                    : 'Em thử đổi học kì, chọn tab "Tất cả" hoặc xóa từ khóa tìm kiếm nhé.'}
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
                      className="inline-flex items-center px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold cursor-pointer transition-colors"
                    >
                      Xem cả năm
                    </button>
                  )}
                  {hasResettableFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition-colors"
                    >
                      Đặt lại bộ lọc
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            sections.map(({ config, items, doneCount }) => {
              const SectionIcon = config.icon;
              const isCapped = isOverviewCappedMode && items.length > overviewCapPerSection;
              const displayedItems = isCapped ? items.slice(0, overviewCapPerSection) : items;

              // When viewing full year ("Cả năm") inside a specific category (or uncapped single-category view),
              // group neatly into collapsible semester sub-sections if items span 2+ semester buckets.
              const semesterBuckets = (['all', 'hk1', 'hk2'] as LearningResourceSemester[])
                .map((sem) => ({
                  semester: sem,
                  label: SEMESTER_GROUP_LABELS[sem],
                  items: displayedItems.filter((item) => item.semester === sem),
                }))
                .filter((bucket) => bucket.items.length > 0);

              const shouldRenderSemesterSubgroups =
                !isViolympicSubject &&
                !isCapped &&
                semesterFilter === 'all_filter' &&
                semesterBuckets.length > 1 &&
                searchQuery.trim().length === 0;

              // Show short HK1/HK2 tag on individual cards only when multiple semesters are mixed without sub-headers
              const showCardSemesterTag =
                semesterFilter === 'all_filter' &&
                !shouldRenderSemesterSubgroups &&
                semesterStats.hasMultipleSemesters;

              return (
                <section
                  key={config.id}
                  className={`rounded-2xl border p-3.5 sm:p-4 space-y-3 ${config.zoneContainerClass}`}
                >
                  {/* Clean Section Header */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b ${config.zoneDividerClass}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${config.headerIconClass}`}
                      >
                        <SectionIcon className="w-4 h-4" />
                      </div>
                      <h3
                        className={`font-display text-sm sm:text-base font-extrabold leading-tight ${config.headerTitleClass}`}
                      >
                        {config.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xs font-semibold tabular-nums whitespace-nowrap ${config.headerCountClass}`}
                      >
                        <strong className="font-extrabold">
                          {items.length} {config.unitLabel}
                        </strong>
                        <span aria-hidden="true" className="mx-1.5 opacity-50">
                          ·
                        </span>
                        <span>
                          {doneCount}/{items.length} đã xong
                        </span>
                      </span>

                      {isCapped && (
                        <button
                          type="button"
                          onClick={() => switchToCategory(config.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors tabular-nums ${config.seeAllButtonClass}`}
                        >
                          <span>Xem tất cả ({items.length})</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Either Collapsible Semester Sub-Groups OR Clean 2-Column Compact Grid */}
                  {shouldRenderSemesterSubgroups ? (
                    <div className="space-y-3">
                      {semesterBuckets.map((bucket) => {
                        const groupKey = `${config.id}:${bucket.semester}`;
                        const isCollapsed = Boolean(collapsedSemGroups[groupKey]);
                        const bucketDone = bucket.items.filter((r) =>
                          hasCompletedLearningResource(r.id),
                        ).length;

                        return (
                          <div key={groupKey} className="space-y-2">
                            <button
                              type="button"
                              onClick={() => toggleSemesterSubgroup(groupKey)}
                              aria-expanded={!isCollapsed}
                              className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-white/80 hover:bg-white border border-slate-200/80 text-left cursor-pointer transition-colors"
                            >
                              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
                                {isCollapsed ? (
                                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                                )}
                                <span>{bucket.label}</span>
                              </span>
                              <span className="text-[11px] font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                                {bucket.items.length} {config.unitLabel} · {bucketDone}/
                                {bucket.items.length} đã xong
                              </span>
                            </button>

                            {!isCollapsed && (
                              <div
                                className={`grid gap-2.5 ${
                                  bucket.items.length === 1
                                    ? 'grid-cols-1'
                                    : 'grid-cols-1 lg:grid-cols-2'
                                }`}
                              >
                                {bucket.items.map((item) =>
                                  renderCompactResourceCard(item, config, false),
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div
                      className={`grid gap-2.5 ${
                        displayedItems.length === 1
                          ? 'grid-cols-1'
                          : 'grid-cols-1 lg:grid-cols-2'
                      }`}
                    >
                      {displayedItems.map((item) =>
                        renderCompactResourceCard(item, config, showCardSemesterTag),
                      )}
                    </div>
                  )}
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
