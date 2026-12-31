import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Lightbulb,
  Play,
  RotateCcw,
  Search,
  Trash2,
  Trophy,
  Undo2,
  Volume2,
  Image as ImageIcon,
  AlertCircle,
  Layers,
  StickyNote,
  X,
  ChevronsUpDown,
  SlidersHorizontal,
  Eye,
  Printer,
} from 'lucide-react';
import { getQuestionTypeLabel } from '../../data/questionBank';
import { TRAINING_VALLEY_HERO_URL } from '../../data/subjects';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { PracticeMode, StudyMode, SubjectId } from '../../types/curriculum';
import {
  buildSafeValleyTargetId,
  formatSrsScheduleLabel,
  getDueSrsQuestionIds,
  getWrongBankStats,
  groupWrongQuestionsByTopicAndLesson,
  WrongQuestionBankMap,
} from '../../utils/wrongQuestionBank';
import { audioManager } from '../../game/audioManager';
import { useGameSettings } from '../../game/gameSettingsContext';
import { CharacterAvatar } from '../../game/svg/CharacterAvatar';
import {
  buildSemesterLookupMaps,
  matchesSemesterFilter,
  ReportSemesterFilter,
} from '../../utils/semesterUtils';
import { MathText } from '../practice/MathText';
import { hasMathFraction, isMathSubject } from '../../utils/mathFormat';
import {
  MISTAKE_REASON_TAGS,
  MAX_MISTAKE_NOTE_LENGTH,
  MistakeNoteMap,
  MistakeReasonTagId,
  clearMistakeNote,
  formatMistakeReasonLabels,
  hasMistakeNoteContent,
  loadMistakeNotes,
  saveMistakeNotes,
  toggleMistakeReasonTag,
  upsertMistakeNote,
} from '../../utils/mistakeNotes';
import {
  computeTopMistakePattern,
  computeValleyMilestone,
  computeValleySemesterCounts,
  getValleySprintChoices,
  groupValleySubjects,
  matchesValleySearch,
  resolveWrongRecordSemester,
} from '../../utils/valleyInsightsHelper';
import {
  ValleySortMode,
  loadValleyPrefs,
  saveValleyPrefs,
  sortValleyLessonEntries,
} from '../../utils/practiceAssistHelper';
import { WorksheetPrintRequest } from '../../utils/worksheetPrintBuilder';

interface TrainingValleyViewProps {
  wrongBank: WrongQuestionBankMap;
  initialSubjectId?: SubjectId;
  selectedSemester: ReportSemesterFilter;
  onSelectSemester: (semester: ReportSemesterFilter) => void;
  onStartPractice: (params: {
    mode: PracticeMode;
    studyMode?: StudyMode;
    subjectId: SubjectId;
    targetId: string;
    targetTitle: string;
    questionIds: string[];
    shuffleQuestions?: boolean;
    forceShuffleOptions?: boolean;
  }) => void;
  onMarkMastered: (questionId: string) => void;
  onRequeueQuestion: (questionId: string) => void;
  onRemoveQuestion: (questionId: string) => void;
  onClearMastered: (subjectId?: SubjectId) => void;
  onOpenCatalog: (subjectId?: SubjectId) => void;
  onBackToMap: () => void;
  onOpenPrintWorksheet?: (request: WorksheetPrintRequest) => void;
}

type StatusTab = 'due_srs' | 'needs_review' | 'mastered' | 'all';

function truncateTitle(text: string, maxLen = 150): string {
  return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;
}

export const TrainingValleyView: React.FC<TrainingValleyViewProps> = ({
  wrongBank,
  initialSubjectId,
  selectedSemester,
  onSelectSemester,
  onStartPractice,
  onMarkMastered,
  onRequeueQuestion,
  onRemoveQuestion,
  onClearMastered,
  onOpenCatalog,
  onBackToMap,
  onOpenPrintWorksheet,
}) => {
  const { settings } = useGameSettings();
  const {
    subjects,
    topics,
    lessons,
    exams,
    questionMap,
    getSubjectMetaById,
  } = useSharedCurriculum();

  const semesterLookup = useMemo(
    () => buildSemesterLookupMaps({ exams, topics, lessons }),
    [exams, topics, lessons],
  );

  const semesterCounts = useMemo(
    () => computeValleySemesterCounts(wrongBank, questionMap, semesterLookup),
    [questionMap, semesterLookup, wrongBank],
  );

  const scopedWrongBank = useMemo<WrongQuestionBankMap>(() => {
    if (selectedSemester === 'all') return wrongBank;
    const filtered: WrongQuestionBankMap = {};
    for (const [qId, record] of Object.entries(wrongBank)) {
      const q = questionMap[qId];
      if (!q) continue;
      const effectiveSem = resolveWrongRecordSemester(record, q, semesterLookup);
      if (matchesSemesterFilter(effectiveSem, selectedSemester)) {
        filtered[qId] = record;
      }
    }
    return filtered;
  }, [questionMap, selectedSemester, semesterLookup, wrongBank]);

  const stats = useMemo(
    () => getWrongBankStats(scopedWrongBank, questionMap),
    [scopedWrongBank, questionMap],
  );

  // Group subjects cleanly into needsReview (priority), masteredOnly, and empty (0 records)
  const subjectGroups = useMemo(
    () => groupValleySubjects(subjects, stats.bySubject),
    [stats.bySubject, subjects],
  );

  const sortedSubjects = useMemo(
    () => [
      ...subjectGroups.needsReview,
      ...subjectGroups.masteredOnly,
      ...subjectGroups.empty,
    ],
    [subjectGroups],
  );

  // Pick smart default subject: initialSubjectId if it has records, else top prioritized subject
  const defaultSubjectId = useMemo<SubjectId>(() => {
    if (
      initialSubjectId &&
      subjects.some((s) => s.id === initialSubjectId) &&
      (stats.bySubject[initialSubjectId]?.total ?? 0) > 0
    ) {
      return initialSubjectId;
    }
    if (sortedSubjects[0] && (stats.bySubject[sortedSubjects[0].id]?.total ?? 0) > 0) {
      return sortedSubjects[0].id;
    }
    return initialSubjectId ?? subjects[0]?.id ?? 'toan';
  }, [initialSubjectId, sortedSubjects, stats.bySubject, subjects]);

  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>(defaultSubjectId);
  const [showEmptySubjects, setShowEmptySubjects] = useState(false);
  const [statusTab, setStatusTab] = useState<StatusTab>(() => {
    const initStats = stats.bySubject[defaultSubjectId];
    if (initStats && initStats.dueNow === 0 && initStats.pending > 0) {
      return 'needs_review';
    }
    return 'due_srs';
  });
  const [selectedLessonFilterId, setSelectedLessonFilterId] = useState<string>('all');
  const [noteFilter, setNoteFilter] = useState<'all' | 'has_note' | MistakeReasonTagId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);
  const [expandedLessons, setExpandedLessons] = useState<Record<string, boolean>>({});
  const [expandedHints, setExpandedHints] = useState<Record<string, boolean>>({});
  const [confirmClearMastered, setConfirmClearMastered] = useState(false);
  const [confirmDeleteQuestionId, setConfirmDeleteQuestionId] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [mistakeNotes, setMistakeNotes] = useState<MistakeNoteMap>(() => loadMistakeNotes());
  const [editingNoteQuestionId, setEditingNoteQuestionId] = useState<string | null>(null);
  const [initialValleyPrefs] = useState(() => loadValleyPrefs());
  const [sprintSize, setSprintSize] = useState<5 | 10>(initialValleyPrefs.sprintSize);
  const [sortMode, setSortMode] = useState<ValleySortMode>(initialValleyPrefs.sortMode);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [flashcardDeck, setFlashcardDeck] = useState<{
    questionIds: string[];
    index: number;
    flipped: boolean;
    showHint1: boolean;
    masteredInDeck: number;
    keptInDeck: number;
  } | null>(null);
  const [actionFeedback, setActionFeedback] = useState<{
    message: string;
    tone: 'emerald' | 'sky';
    undoQuestionId?: string;
    undoAction?: 'requeue' | 'master';
  } | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  const showFeedback = (
    message: string,
    tone: 'emerald' | 'sky' = 'emerald',
    undo?: { questionId: string; action: 'requeue' | 'master' },
  ) => {
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    setActionFeedback({
      message,
      tone,
      undoQuestionId: undo?.questionId,
      undoAction: undo?.action,
    });
    feedbackTimerRef.current = window.setTimeout(() => {
      setActionFeedback(null);
      feedbackTimerRef.current = null;
    }, 4500);
  };

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    saveValleyPrefs({ sprintSize, sortMode });
  }, [sortMode, sprintSize]);

  const handleMarkQuestionMastered = (questionId: string) => {
    audioManager.play('correct');
    onMarkMastered(questionId);
    const nextMastered = stats.masteredCount + 1;
    const nextMilestone = computeValleyMilestone(
      nextMastered,
      Math.max(0, stats.pendingCount - 1),
      Math.max(0, stats.dueNowCount - 1),
    );
    const message = nextMilestone.isAllClear
      ? 'Xuất sắc! Con đã làm vững toàn bộ câu sai trong phạm vi này!'
      : nextMilestone.remainingToGoal <= 3
        ? `Tuyệt vời! Chỉ còn ${nextMilestone.remainingToGoal} câu nữa là đạt mốc ${nextMilestone.nextGoal} câu vững!`
        : `Tuyệt vời! Con vừa chinh phục thêm 1 câu (${nextMastered} câu đã vững).`;
    showFeedback(message, 'emerald', { questionId, action: 'requeue' });
  };

  const handleRequeueQuestionWithFeedback = (questionId: string) => {
    audioManager.play('click');
    onRequeueQuestion(questionId);
    showFeedback('Đã đưa câu hỏi trở lại danh sách cần ôn.', 'sky', {
      questionId,
      action: 'master',
    });
  };

  const handleToggleMistakeTag = (questionId: string, tagId: MistakeReasonTagId) => {
    setMistakeNotes((prev) => {
      const next = toggleMistakeReasonTag(prev, questionId, tagId);
      saveMistakeNotes(next);
      return next;
    });
  };

  const handleChangeMistakeNoteText = (questionId: string, text: string) => {
    setMistakeNotes((prev) => {
      const next = upsertMistakeNote(prev, questionId, { note: text });
      saveMistakeNotes(next);
      return next;
    });
  };

  const handleClearMistakeNote = (questionId: string) => {
    setMistakeNotes((prev) => {
      const next = clearMistakeNote(prev, questionId);
      saveMistakeNotes(next);
      return next;
    });
    if (editingNoteQuestionId === questionId) {
      setEditingNoteQuestionId(null);
    }
    showFeedback('Đã xóa ghi chú lỗi sai.', 'sky');
  };

  // Keep activeSubjectId valid if subjects change
  useEffect(() => {
    if (subjects.length > 0 && !subjects.some((s) => s.id === activeSubjectId)) {
      setActiveSubjectId(subjects[0].id);
    }
  }, [activeSubjectId, subjects]);

  // Reset filters & confirmations when switching subject or status tab
  useEffect(() => {
    setSelectedLessonFilterId('all');
    setNoteFilter('all');
    setSearchQuery('');
    setSelectedQuestionIds([]);
    setExpandedLessons({});
    setConfirmClearMastered(false);
    setConfirmDeleteQuestionId(null);
  }, [activeSubjectId, statusTab]);

  // Avoid landing on an empty subject or empty "Đến hạn ôn (0)" tab when switching semester/subject
  useEffect(() => {
    const currentTotal = stats.bySubject[activeSubjectId]?.total ?? 0;
    if (currentTotal === 0 && (stats.bySubject[defaultSubjectId]?.total ?? 0) > 0) {
      setActiveSubjectId(defaultSubjectId);
      return;
    }
    const sStats = stats.bySubject[activeSubjectId];
    if (statusTab === 'due_srs' && sStats && sStats.dueNow === 0 && sStats.pending > 0) {
      setStatusTab('needs_review');
    }
    // Only auto-adjust when switching subject or semester
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSubjectId, selectedSemester]);

  const activeSubject = getSubjectMetaById(activeSubjectId);
  const activeSubjectStats = stats.bySubject[activeSubjectId] ?? {
    pending: 0,
    mastered: 0,
    dueNow: 0,
    total: 0,
  };

  const activeSubjectDueSrsIds = useMemo(
    () =>
      getDueSrsQuestionIds(scopedWrongBank, questionMap, {
        subjectId: activeSubjectId,
        limit: 50,
      }),
    [activeSubjectId, questionMap, scopedWrongBank],
  );

  // All grouped topics/lessons for the active subject under current statusTab
  const rawTopicGroups = useMemo(
    () =>
      groupWrongQuestionsByTopicAndLesson(
        scopedWrongBank,
        activeSubjectId,
        statusTab,
        topics,
        lessons,
        questionMap,
      ),
    [activeSubjectId, lessons, questionMap, scopedWrongBank, statusTab, topics],
  );

  // Available lessons dropdown options for this subject + statusTab
  const availableLessonOptions = useMemo(() => {
    const list: { id: string; title: string; topicTitle: string; count: number }[] = [];
    for (const tg of rawTopicGroups) {
      for (const lg of tg.lessons) {
        list.push({
          id: lg.lessonId,
          title: lg.lessonTitle,
          topicTitle: tg.topicTitle,
          count: lg.entries.length,
        });
      }
    }
    return list;
  }, [rawTopicGroups]);

  // Count personal mistake notes & top mistake pattern in current activeSubject + statusTab
  const { notedCountInSubject, subjectRawQuestionIds } = useMemo(() => {
    let count = 0;
    const ids: string[] = [];
    for (const tg of rawTopicGroups) {
      for (const lg of tg.lessons) {
        for (const entry of lg.entries) {
          ids.push(entry.question.id);
          if (hasMistakeNoteContent(mistakeNotes[entry.question.id])) {
            count += 1;
          }
        }
      }
    }
    return { notedCountInSubject: count, subjectRawQuestionIds: ids };
  }, [mistakeNotes, rawTopicGroups]);

  const topMistakePattern = useMemo(
    () => computeTopMistakePattern(mistakeNotes, subjectRawQuestionIds),
    [mistakeNotes, subjectRawQuestionIds],
  );

  // Apply lesson filter, mistake-note filter, diacritic-insensitive keyword search & chosen sort order
  const filteredTopicGroups = useMemo(() => {
    const q = searchQuery.trim();
    return rawTopicGroups
      .map((tg) => {
        const filteredLessons = tg.lessons
          .filter(
            (lg) =>
              selectedLessonFilterId === 'all' || lg.lessonId === selectedLessonFilterId,
          )
          .map((lg) => {
            const matchedEntries =
              !q && noteFilter === 'all'
                ? lg.entries
                : lg.entries.filter((entry) => {
                    const noteRec = mistakeNotes[entry.question.id];
                    if (noteFilter === 'has_note' && !hasMistakeNoteContent(noteRec)) {
                      return false;
                    }
                    if (
                      noteFilter !== 'all' &&
                      noteFilter !== 'has_note' &&
                      !noteRec?.tags.includes(noteFilter)
                    ) {
                      return false;
                    }
                    if (!q) return true;
                    return matchesValleySearch(q, [
                      entry.question.prompt,
                      lg.lessonTitle,
                      tg.topicTitle,
                      entry.record.lastSourceTitle,
                      noteRec?.note,
                    ]);
                  });
            const sortedEntries = sortValleyLessonEntries(matchedEntries, sortMode);
            return {
              ...lg,
              entries: sortedEntries,
              pendingCount: sortedEntries.filter((e) => e.record.status === 'needs_review')
                .length,
              masteredCount: sortedEntries.filter((e) => e.record.status === 'mastered')
                .length,
            };
          })
          .filter((lg) => lg.entries.length > 0);

        return {
          ...tg,
          lessons: filteredLessons,
          pendingCount: filteredLessons.reduce((s, l) => s + l.pendingCount, 0),
          masteredCount: filteredLessons.reduce((s, l) => s + l.masteredCount, 0),
        };
      })
      .filter((tg) => tg.lessons.length > 0);
  }, [mistakeNotes, noteFilter, rawTopicGroups, searchQuery, selectedLessonFilterId, sortMode]);

  // All visible question IDs in the current filtered view
  const visibleQuestionIds = useMemo(() => {
    const ids: string[] = [];
    for (const tg of filteredTopicGroups) {
      for (const lg of tg.lessons) {
        for (const entry of lg.entries) {
          ids.push(entry.question.id);
        }
      }
    }
    return ids;
  }, [filteredTopicGroups]);

  // All pending question IDs for active subject
  const activeSubjectPendingIds = useMemo(() => {
    const groups = groupWrongQuestionsByTopicAndLesson(
      scopedWrongBank,
      activeSubjectId,
      'needs_review',
      topics,
      lessons,
      questionMap,
    );
    const ids: string[] = [];
    for (const tg of groups) {
      for (const lg of tg.lessons) {
        for (const entry of lg.entries) {
          ids.push(entry.question.id);
        }
      }
    }
    return ids;
  }, [activeSubjectId, lessons, questionMap, scopedWrongBank, topics]);

  // Subjects that still have pending wrong questions
  const subjectsWithPending = useMemo(
    () =>
      sortedSubjects.filter(
        (s) => (stats.bySubject[s.id]?.pending ?? 0) > 0,
      ),
    [sortedSubjects, stats.bySubject],
  );

  const selectedSet = useMemo(
    () => new Set(selectedQuestionIds),
    [selectedQuestionIds],
  );

  const validSelectedIds = useMemo(
    () => selectedQuestionIds.filter((id) => visibleQuestionIds.includes(id)),
    [selectedQuestionIds, visibleQuestionIds],
  );

  const toggleSelectQuestion = (questionId: string) => {
    setSelectedQuestionIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId],
    );
  };

  const toggleSelectAllVisible = () => {
    if (
      visibleQuestionIds.length > 0 &&
      validSelectedIds.length === visibleQuestionIds.length
    ) {
      setSelectedQuestionIds([]);
    } else {
      setSelectedQuestionIds(visibleQuestionIds);
    }
  };

  const toggleLessonExpanded = (lessonId: string) => {
    setExpandedLessons((prev) => ({ ...prev, [lessonId]: !prev[lessonId] }));
  };

  const visibleLessonIds = useMemo(() => {
    const ids: string[] = [];
    for (const tg of filteredTopicGroups) {
      for (const lg of tg.lessons) {
        ids.push(lg.lessonId);
      }
    }
    return ids;
  }, [filteredTopicGroups]);

  const areAllLessonsExpanded = useMemo(() => {
    if (visibleLessonIds.length === 0) return false;
    return visibleLessonIds.every((id) => Boolean(expandedLessons[id]));
  }, [expandedLessons, visibleLessonIds]);

  const toggleExpandAllLessons = () => {
    const nextVal = !areAllLessonsExpanded;
    const nextMap: Record<string, boolean> = {};
    for (const id of visibleLessonIds) {
      nextMap[id] = nextVal;
    }
    setExpandedLessons(nextMap);
  };

  const toggleHintExpanded = (questionId: string) => {
    setExpandedHints((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const quickDrillSourceIds =
    activeSubjectDueSrsIds.length > 0 ? activeSubjectDueSrsIds : activeSubjectPendingIds;
  const sprintChoices = useMemo(
    () => getValleySprintChoices(quickDrillSourceIds.length),
    [quickDrillSourceIds.length],
  );
  const effectiveSprintCount =
    sprintChoices.length === 0
      ? 0
      : sprintChoices.includes(sprintSize)
        ? sprintSize
        : sprintChoices[sprintChoices.length - 1];
  const quickDrillSprintIds = quickDrillSourceIds.slice(0, effectiveSprintCount);

  const launchSubjectRetry = (customLimit?: number) => {
    const targetIds = quickDrillSourceIds.slice(0, customLimit ?? effectiveSprintCount);
    if (targetIds.length === 0) return;
    onStartPractice({
      mode: 'topic',
      studyMode: 'practice',
      subjectId: activeSubjectId,
      targetId: buildSafeValleyTargetId('subject_srs', activeSubjectId),
      targetTitle: truncateTitle(
        `Ôn câu sai — ${activeSubject.name} (${targetIds.length} câu)`,
      ),
      questionIds: targetIds,
      shuffleQuestions: true,
      forceShuffleOptions: true,
    });
  };

  const launchTaggedMistakeRetry = (tagId: MistakeReasonTagId, label: string) => {
    const taggedIds = subjectRawQuestionIds.filter((qId) =>
      mistakeNotes[qId]?.tags.includes(tagId),
    );
    if (taggedIds.length === 0) return;
    onStartPractice({
      mode: 'topic',
      studyMode: 'practice',
      subjectId: activeSubjectId,
      targetId: buildSafeValleyTargetId(`note_${tagId}`, activeSubjectId),
      targetTitle: truncateTitle(
        `Ôn lỗi "${label}" — ${activeSubject.name} (${taggedIds.length} câu)`,
      ),
      questionIds: taggedIds.slice(0, 15),
      shuffleQuestions: true,
      forceShuffleOptions: true,
    });
  };

  const launchLessonRetry = (
    lessonId: string,
    lessonTitle: string,
    questionIds: string[],
  ) => {
    if (questionIds.length === 0) return;
    onStartPractice({
      mode: 'lesson',
      studyMode: 'practice',
      subjectId: activeSubjectId,
      targetId: buildSafeValleyTargetId('lesson', lessonId),
      targetTitle: truncateTitle(`Ôn câu sai — ${lessonTitle}`),
      questionIds,
      shuffleQuestions: true,
      forceShuffleOptions: true,
    });
  };

  const launchTopicRetry = (
    topicId: string,
    topicTitle: string,
    questionIds: string[],
  ) => {
    if (questionIds.length === 0) return;
    onStartPractice({
      mode: 'topic',
      studyMode: 'practice',
      subjectId: activeSubjectId,
      targetId: buildSafeValleyTargetId('topic', topicId),
      targetTitle: truncateTitle(`Ôn câu sai — ${topicTitle}`),
      questionIds,
      shuffleQuestions: true,
      forceShuffleOptions: true,
    });
  };

  const launchCustomSelectedRetry = () => {
    if (validSelectedIds.length === 0) return;
    onStartPractice({
      mode: 'topic',
      studyMode: 'practice',
      subjectId: activeSubjectId,
      targetId: buildSafeValleyTargetId('custom', activeSubjectId),
      targetTitle: truncateTitle(
        `Ôn câu sai — Tự chọn ${validSelectedIds.length} câu (${activeSubject.name})`,
      ),
      questionIds: validSelectedIds,
      shuffleQuestions: true,
      forceShuffleOptions: true,
    });
  };

  const launchSingleQuestionRetry = (
    lessonId: string,
    lessonTitle: string,
    questionId: string,
  ) => {
    onStartPractice({
      mode: 'lesson',
      studyMode: 'practice',
      subjectId: activeSubjectId,
      targetId: buildSafeValleyTargetId('lesson', lessonId),
      targetTitle: truncateTitle(`Ôn câu sai — ${lessonTitle}`),
      questionIds: [questionId],
      shuffleQuestions: true,
      forceShuffleOptions: true,
    });
  };

  const masteryRate =
    stats.totalRecords > 0
      ? Math.round((stats.masteredCount / stats.totalRecords) * 100)
      : 0;
  const valleyMilestone = useMemo(
    () =>
      computeValleyMilestone(
        stats.masteredCount,
        stats.pendingCount,
        stats.dueNowCount,
      ),
    [stats.dueNowCount, stats.masteredCount, stats.pendingCount],
  );

  const showLessonFilter = availableLessonOptions.length > 1;
  const showNoteFilter = notedCountInSubject > 0;
  const showSearchInput = activeSubjectStats.total > 4;
  const showSortControl = visibleQuestionIds.length > 1;
  const hasFilterToolbar = showLessonFilter || showNoteFilter || showSearchInput || showSortControl;
  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedLessonFilterId !== 'all' ||
    noteFilter !== 'all' ||
    sortMode !== 'default';
  const showBulkBar =
    validSelectedIds.length > 0 ||
    (activeSubjectStats.mastered > 0 && statusTab !== 'needs_review');

  const openQuickFlashcards = () => {
    const deckIds = quickDrillSprintIds.filter((id) => Boolean(questionMap[id]));
    if (deckIds.length === 0) return;
    audioManager.play('click');
    setFlashcardDeck({
      questionIds: deckIds,
      index: 0,
      flipped: false,
      showHint1: false,
      masteredInDeck: 0,
      keptInDeck: 0,
    });
  };

  const semesterOptions: Array<{
    id: ReportSemesterFilter;
    label: string;
    shortLabel: string;
  }> = [
    { id: 'all', label: 'Cả năm', shortLabel: 'Cả năm' },
    { id: 'hk1', label: 'Học kì 1', shortLabel: 'HK1' },
    { id: 'hk2', label: 'Học kì 2', shortLabel: 'HK2' },
  ];

  const activeSubjectIsEmpty = subjectGroups.empty.some((s) => s.id === activeSubjectId);
  const emptySubjectsExpanded = showEmptySubjects || activeSubjectIsEmpty;
  const activeSemesterCounts = semesterCounts[selectedSemester];

  const renderSemesterQuickBadge = (
    semId: ReportSemesterFilter,
    isActive: boolean,
  ) => {
    const c = semesterCounts[semId];
    if (c.pending > 0) {
      return (
        <span
          className={`text-[11px] font-extrabold tabular-nums ${
            isActive ? 'text-emerald-100' : 'text-rose-700'
          }`}
        >
          {c.pending.toLocaleString('vi-VN')}
        </span>
      );
    }
    if (c.mastered > 0) {
      return (
        <span
          className={`inline-flex items-center gap-0.5 text-[11px] font-extrabold tabular-nums ${
            isActive ? 'text-emerald-100' : 'text-emerald-700'
          }`}
        >
          <Check className="w-3 h-3 shrink-0" />
          <span>{c.mastered.toLocaleString('vi-VN')}</span>
        </span>
      );
    }
    return (
      <span
        className={`text-[11px] font-bold tabular-nums ${
          isActive ? 'text-emerald-100/80' : 'text-slate-400'
        }`}
      >
        0
      </span>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-5 animate-page-reveal">
      {/* Clean Top Return Breadcrumb + Scope Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 min-h-[40px] text-sm sm:text-base font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Quay lại Bản đồ Vương quốc</span>
        </button>

        {semesterCounts.all.total > 0 && (
          <p className="text-xs sm:text-sm font-bold text-slate-500 tabular-nums">
            {selectedSemester === 'all'
              ? 'Phạm vi: Cả năm'
              : selectedSemester === 'hk1'
                ? 'Phạm vi: Học kì 1'
                : 'Phạm vi: Học kì 2'}
            <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-700">
              {subjectGroups.needsReview.length} môn cần ôn
            </span>
          </p>
        )}
      </div>

      {/* 1. Compact Hero Banner with Conquest Milestone & Smoked-Glass Stats */}
      <section className="relative rounded-3xl overflow-hidden game-hero-frame border-emerald-300 bg-emerald-950 text-white">
        <div className="relative min-h-[144px] sm:min-h-[160px] flex items-center">
          {!heroImgFailed ? (
            <img
              src={TRAINING_VALLEY_HERO_URL}
              alt="Thung lũng Rèn luyện — Ngân hàng câu sai riêng"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-800 via-teal-800 to-sky-900" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-900/74 to-emerald-950/35" />

          <div className="relative z-10 w-full px-4 py-4 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-200">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>Thung lũng Ôn câu sai</span>
                {stats.totalRecords > 0 && (
                  <>
                    <span className="text-emerald-300/60" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-amber-200">
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      <span>{valleyMilestone.rankLabel}</span>
                    </span>
                  </>
                )}
              </p>
              <h1
                className="font-display text-xl sm:text-3xl font-extrabold text-white leading-tight tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Chinh phục câu sai theo từng bài học
              </h1>
              <p className="text-xs sm:text-sm text-emerald-50/95 font-medium">
                {valleyMilestone.encouragementText}
              </p>
              {stats.totalRecords > 0 && !valleyMilestone.isAllClear && (
                <div className="flex items-center gap-2.5 max-w-sm pt-0.5">
                  <div className="flex-1 h-2 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300 transition-all duration-500"
                      style={{ width: `${Math.max(valleyMilestone.progressPercent, stats.masteredCount > 0 ? 8 : 0)}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-emerald-100 tabular-nums shrink-0">
                    {stats.masteredCount}/{valleyMilestone.nextGoal} mốc kế tiếp
                  </span>
                </div>
              )}
            </div>

            {/* Cohesive Smoked-Glass Quantitative Summary + Robot Helper */}
            <div className="rounded-2xl bg-[#071D26]/80 backdrop-blur-md border border-emerald-300/35 ring-1 ring-white/10 shadow-[0_12px_30px_-10px_rgba(2,6,23,0.75)] px-3.5 sm:px-4 py-2.5 flex items-center justify-between sm:justify-start gap-3 sm:gap-3.5 shrink-0 w-full sm:w-fit">
              <div className="flex items-center justify-around sm:justify-start gap-3 sm:gap-3.5 text-center flex-1 sm:flex-initial">
                <div className="min-w-[56px]">
                  <p className="text-[11px] font-bold text-emerald-100/90">Cần ôn</p>
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-rose-300 tabular-nums leading-tight">
                    {stats.pendingCount.toLocaleString('vi-VN')}
                  </p>
                </div>
                <div className="h-8 w-px bg-white/15" aria-hidden="true" />
                <div className="min-w-[56px]">
                  <p className="text-[11px] font-bold text-emerald-100/90">Đã vững</p>
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-emerald-300 tabular-nums leading-tight">
                    {stats.masteredCount.toLocaleString('vi-VN')}
                  </p>
                </div>
                <div className="h-8 w-px bg-white/15" aria-hidden="true" />
                <div className="min-w-[62px]">
                  <p className="text-[11px] font-bold text-emerald-100/90">Khắc phục</p>
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-amber-300 tabular-nums leading-tight">
                    {masteryRate}%
                  </p>
                </div>
              </div>

              <div className="hidden sm:block h-9 w-px bg-white/15" aria-hidden="true" />

              <div className="hidden sm:flex items-center shrink-0">
                <CharacterAvatar
                  character="robot_helper"
                  mood={stats.pendingCount > 0 ? 'encouraging' : 'victory'}
                  size="sm"
                  animated={!settings.reduceMotion}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Student Action Feedback Banner (Instant Encouragement + 1-Tap Undo) */}
      {actionFeedback && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 shadow-xs ${
            actionFeedback.tone === 'emerald'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-sky-50 border-sky-300 text-sky-950'
          }`}
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold min-w-0">
            <CheckCircle2
              className={`w-4 h-4 shrink-0 ${
                actionFeedback.tone === 'emerald' ? 'text-emerald-600' : 'text-sky-600'
              }`}
            />
            <span>{actionFeedback.message}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {actionFeedback.undoQuestionId && actionFeedback.undoAction && (
              <button
                type="button"
                onClick={() => {
                  const qId = actionFeedback.undoQuestionId!;
                  if (actionFeedback.undoAction === 'requeue') {
                    onRequeueQuestion(qId);
                  } else {
                    onMarkMastered(qId);
                  }
                  setActionFeedback(null);
                }}
                className="inline-flex items-center gap-1 min-h-[34px] px-3 py-1 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-extrabold cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
                <span>Hoàn tác</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setActionFeedback(null)}
              aria-label="Đóng thông báo"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white/70 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Global Empty State (No wrong questions recorded in selected semester) */}
      {stats.totalRecords === 0 ? (
        <section className="game-surface rounded-3xl p-6 sm:p-10 text-center space-y-5 bg-white">
          {/* Keep Semester Switcher with Quick Counts right inside Empty State when other semesters have records */}
          {semesterCounts.all.total > 0 && (
            <div className="flex justify-center">
              <div
                className="inline-grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80"
                role="group"
                aria-label="Lọc câu sai theo học kì"
              >
                {semesterOptions.map((opt) => {
                  const isActive = selectedSemester === opt.id;
                  const c = semesterCounts[opt.id];
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectSemester(opt.id)}
                      title={`${opt.label}: ${c.pending} cần ôn · ${c.mastered} đã vững`}
                      className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                        isActive
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-700 hover:text-slate-950 hover:bg-white'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {renderSemesterQuickBadge(opt.id, isActive)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <Trophy className="w-7 h-7" />
          </div>
          <div className="max-w-lg mx-auto space-y-1.5">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              {selectedSemester === 'all'
                ? 'Sổ câu sai của con đang hoàn toàn trống!'
                : `Chưa có câu sai nào trong ${selectedSemester === 'hk2' ? 'Học kì 2' : 'Học kì 1'}!`}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {selectedSemester === 'all'
                ? 'Chưa có câu hỏi nào làm sai. Khi con luyện tập hoặc thi thử, các câu chưa đúng sẽ tự động lưu tại đây theo từng môn và bài học để con ôn lại dễ dàng.'
                : 'Con có thể chuyển nhanh sang học kì có câu sai ở thanh trên hoặc chọn bài học mới để luyện tập.'}
            </p>
          </div>
          <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
            {selectedSemester !== 'all' && semesterCounts.all.total > 0 && (
              <button
                type="button"
                onClick={() => onSelectSemester('all')}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-2xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm sm:text-base font-bold cursor-pointer"
              >
                <span>Xem cả năm ({semesterCounts.all.total})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenCatalog()}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm sm:text-base font-bold game-btn-primary cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
              <span>Chọn bài học để ôn</span>
            </button>
          </div>
        </section>
      ) : (
        /* 3. Responsive 2-Column Workspace: Unified Grouped Semester + Subject Filter & Lessons */
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
          {/* Mobile & Tablet Unified Semester + Grouped Subject Filter Card */}
          <div className="lg:hidden game-surface rounded-2xl bg-white p-3 space-y-3">
            {/* Row 1: Semester Switcher with Quick Counts */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 px-0.5">
                <span className="text-xs font-extrabold text-slate-700">
                  Học kì
                </span>
                <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                  {activeSemesterCounts.dueNow > 0
                    ? `${activeSemesterCounts.dueNow.toLocaleString('vi-VN')} đến hạn · `
                    : ''}
                  {activeSemesterCounts.pending.toLocaleString('vi-VN')} cần ôn
                </span>
              </div>
              <div
                className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100"
                role="group"
                aria-label="Lọc câu sai theo học kì"
              >
                {semesterOptions.map((opt) => {
                  const isActive = selectedSemester === opt.id;
                  const c = semesterCounts[opt.id];
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectSemester(opt.id)}
                      title={`${opt.label}: ${c.pending} cần ôn · ${c.mastered} đã vững`}
                      className={`min-h-[40px] px-2 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                        isActive
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-700 hover:text-slate-950 hover:bg-white/70'
                      }`}
                    >
                      <span>{opt.shortLabel}</span>
                      {renderSemesterQuickBadge(opt.id, isActive)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hairline Divider */}
            <div className="border-t border-slate-100" />

            {/* Row 2: Grouped Horizontal Subject Switcher with Quick Counts */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 px-0.5">
                <div className="flex items-baseline gap-1.5 min-w-0">
                  <h2 className="font-display text-sm font-extrabold text-slate-950">
                    Môn học
                  </h2>
                  <span className="text-[11px] font-bold text-slate-500 tabular-nums truncate">
                    {subjectGroups.needsReview.length > 0 && (
                      <span className="text-rose-700">
                        {subjectGroups.needsReview.length} cần ôn
                      </span>
                    )}
                    {subjectGroups.needsReview.length > 0 &&
                      subjectGroups.masteredOnly.length > 0 && (
                        <span className="mx-1 text-slate-300">·</span>
                      )}
                    {subjectGroups.masteredOnly.length > 0 && (
                      <span className="text-emerald-700">
                        {subjectGroups.masteredOnly.length} đã vững
                      </span>
                    )}
                  </span>
                </div>

                {subjectGroups.empty.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowEmptySubjects((prev) => !prev)}
                    className="text-[11px] font-bold text-slate-500 hover:text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {emptySubjectsExpanded
                      ? 'Ẩn môn trống'
                      : `+${subjectGroups.empty.length} môn trống`}
                  </button>
                )}
              </div>

              <div
                className="flex items-center gap-2 overflow-x-auto pb-1 -mx-0.5 px-0.5 snap-x"
                role="tablist"
                aria-label="Chọn môn học để ôn câu sai"
              >
                {subjectGroups.needsReview.map((subj) => {
                  const sStats = stats.bySubject[subj.id] ?? {
                    pending: 0,
                    mastered: 0,
                    dueNow: 0,
                    total: 0,
                  };
                  const isActive = subj.id === activeSubjectId;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSubjectId(subj.id)}
                      className={`snap-start shrink-0 min-h-[44px] px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                        isActive
                          ? 'bg-sky-600 border-sky-700 text-white shadow-xs'
                          : 'bg-white border-slate-200 text-slate-900 hover:border-rose-300'
                      }`}
                    >
                      <span className="font-display text-xs sm:text-sm font-extrabold">
                        {subj.name}
                      </span>
                      <span
                        className={`text-xs font-extrabold tabular-nums ${
                          isActive ? 'text-sky-100' : 'text-rose-700'
                        }`}
                      >
                        {sStats.pending.toLocaleString('vi-VN')}
                      </span>
                    </button>
                  );
                })}

                {subjectGroups.needsReview.length > 0 &&
                  subjectGroups.masteredOnly.length > 0 && (
                    <div className="h-6 w-px bg-slate-200 shrink-0" aria-hidden="true" />
                  )}

                {subjectGroups.masteredOnly.map((subj) => {
                  const sStats = stats.bySubject[subj.id] ?? {
                    pending: 0,
                    mastered: 0,
                    dueNow: 0,
                    total: 0,
                  };
                  const isActive = subj.id === activeSubjectId;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSubjectId(subj.id)}
                      className={`snap-start shrink-0 min-h-[44px] px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                        isActive
                          ? 'bg-emerald-600 border-emerald-700 text-white shadow-xs'
                          : 'bg-emerald-50/60 border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                      }`}
                    >
                      <span className="font-display text-xs sm:text-sm font-extrabold">
                        {subj.name}
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 text-xs font-extrabold tabular-nums ${
                          isActive ? 'text-emerald-100' : 'text-emerald-700'
                        }`}
                      >
                        <Check className="w-3 h-3 shrink-0" />
                        <span>{sStats.mastered}</span>
                      </span>
                    </button>
                  );
                })}

                {emptySubjectsExpanded && subjectGroups.empty.length > 0 && (
                  <>
                    {(subjectGroups.needsReview.length > 0 ||
                      subjectGroups.masteredOnly.length > 0) && (
                      <div className="h-6 w-px bg-slate-200 shrink-0" aria-hidden="true" />
                    )}
                    {subjectGroups.empty.map((subj) => {
                      const isActive = subj.id === activeSubjectId;
                      return (
                        <button
                          key={subj.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveSubjectId(subj.id)}
                          className={`snap-start shrink-0 min-h-[44px] px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                            isActive
                              ? 'bg-slate-800 border-slate-900 text-white shadow-xs'
                              : 'bg-slate-50 border-slate-200/80 text-slate-500 hover:bg-white'
                          }`}
                        >
                          <span className="font-display text-xs sm:text-sm font-bold">
                            {subj.name}
                          </span>
                          <span
                            className={`text-xs font-bold tabular-nums ${
                              isActive ? 'text-slate-300' : 'text-slate-400'
                            }`}
                          >
                            0
                          </span>
                        </button>
                      );
                    })}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Left Column (4/12): Unified Sticky Semester + Grouped Subject Filter */}
          <aside className="hidden lg:block lg:col-span-4 space-y-3 lg:sticky lg:top-20">
            <div className="flex items-baseline justify-between gap-2 px-0.5">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                Phạm vi ôn tập
              </h2>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                {subjectGroups.needsReview.length}/{subjects.length} môn cần ôn
              </span>
            </div>

            <div className="game-surface rounded-2xl bg-white overflow-hidden">
              {/* Group A: Semester Selector with Quick Counters */}
              <div className="p-3 space-y-2 border-b border-slate-100">
                <div className="flex items-center justify-between gap-2 px-0.5">
                  <span className="text-xs font-extrabold text-slate-600">
                    Học kì
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                    {activeSemesterCounts.dueNow > 0
                      ? `${activeSemesterCounts.dueNow.toLocaleString('vi-VN')} đến hạn`
                      : `${activeSemesterCounts.total.toLocaleString('vi-VN')} câu`}
                  </span>
                </div>

                <div
                  className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100"
                  role="group"
                  aria-label="Lọc câu sai theo học kì"
                >
                  {semesterOptions.map((opt) => {
                    const isActive = selectedSemester === opt.id;
                    const c = semesterCounts[opt.id];
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSelectSemester(opt.id)}
                        title={`${opt.label}: ${c.pending} cần ôn · ${c.mastered} đã vững`}
                        className={`min-h-[44px] px-2 py-1.5 rounded-lg transition-colors cursor-pointer flex flex-col items-center justify-center leading-tight ${
                          isActive
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'text-slate-700 hover:text-slate-950 hover:bg-white'
                        }`}
                      >
                        <span className="text-xs font-extrabold whitespace-nowrap">
                          {opt.label}
                        </span>
                        <span className="mt-0.5">
                          {renderSemesterQuickBadge(opt.id, isActive)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Group B: Prioritized Grouped Subject Selector */}
              <div className="p-2.5 space-y-3">
                {/* Bucket 1: Needs Review */}
                {subjectGroups.needsReview.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 px-1.5">
                      <span className="text-xs font-extrabold text-slate-700">
                        Cần ôn ({subjectGroups.needsReview.length})
                      </span>
                      <span className="text-[11px] font-extrabold text-rose-700 tabular-nums">
                        {subjectGroups.totalPendingQuestions.toLocaleString('vi-VN')} câu
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {subjectGroups.needsReview.map((subj) => {
                        const sStats = stats.bySubject[subj.id] ?? {
                          pending: 0,
                          mastered: 0,
                          dueNow: 0,
                          total: 0,
                        };
                        const isActive = subj.id === activeSubjectId;
                        const subjRate =
                          sStats.total > 0
                            ? Math.round((sStats.mastered / sStats.total) * 100)
                            : 0;

                        return (
                          <button
                            key={subj.id}
                            type="button"
                            onClick={() => setActiveSubjectId(subj.id)}
                            className={`w-full text-left rounded-xl px-3 py-2.5 border transition-all cursor-pointer space-y-1.5 ${
                              isActive
                                ? 'bg-sky-50/90 border-sky-400 ring-1 ring-sky-200'
                                : 'bg-white border-slate-200/90 hover:border-rose-300 hover:bg-rose-50/30'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`font-display text-sm font-extrabold truncate ${
                                  isActive ? 'text-sky-950' : 'text-slate-900'
                                }`}
                              >
                                {subj.name}
                              </span>

                              <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
                                <span className="text-xs font-extrabold text-rose-700">
                                  {sStats.pending.toLocaleString('vi-VN')} cần ôn
                                </span>
                                {sStats.dueNow > 0 && sStats.dueNow !== sStats.pending && (
                                  <span className="text-[11px] font-bold text-amber-700">
                                    · {sStats.dueNow} hạn
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-sky-500 transition-all duration-300"
                                  style={{
                                    width: `${Math.max(subjRate, sStats.mastered > 0 ? 10 : 0)}%`,
                                  }}
                                />
                              </div>
                              <span className="text-[11px] font-bold text-slate-500 tabular-nums shrink-0">
                                {sStats.mastered}/{sStats.total} vững
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Bucket 2: Mastered Only */}
                {subjectGroups.masteredOnly.length > 0 && (
                  <div
                    className={`space-y-1.5 ${
                      subjectGroups.needsReview.length > 0
                        ? 'pt-2.5 border-t border-slate-100'
                        : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 px-1.5">
                      <span className="text-xs font-extrabold text-slate-700">
                        Đã vững ({subjectGroups.masteredOnly.length})
                      </span>
                      <span className="text-[11px] font-extrabold text-emerald-700 tabular-nums">
                        {subjectGroups.masteredOnly
                          .reduce(
                            (sum, subj) => sum + (stats.bySubject[subj.id]?.mastered ?? 0),
                            0,
                          )
                          .toLocaleString('vi-VN')}{' '}
                        câu
                      </span>
                    </div>

                    <div className="space-y-1">
                      {subjectGroups.masteredOnly.map((subj) => {
                        const sStats = stats.bySubject[subj.id] ?? {
                          pending: 0,
                          mastered: 0,
                          dueNow: 0,
                          total: 0,
                        };
                        const isActive = subj.id === activeSubjectId;
                        return (
                          <button
                            key={subj.id}
                            type="button"
                            onClick={() => setActiveSubjectId(subj.id)}
                            className={`w-full text-left rounded-xl px-3 py-2 border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                              isActive
                                ? 'bg-emerald-50 border-emerald-400 ring-1 ring-emerald-200'
                                : 'bg-emerald-50/35 border-transparent hover:border-emerald-200 hover:bg-emerald-50/70'
                            }`}
                          >
                            <span
                              className={`font-display text-sm font-extrabold truncate ${
                                isActive ? 'text-emerald-950' : 'text-slate-800'
                              }`}
                            >
                              {subj.name}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 tabular-nums shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              <span>{sStats.mastered.toLocaleString('vi-VN')} vững</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Bucket 3: Empty Subjects (Collapsed by Default to Prevent Clutter) */}
                {subjectGroups.empty.length > 0 && (
                  <div
                    className={
                      subjectGroups.needsReview.length > 0 ||
                      subjectGroups.masteredOnly.length > 0
                        ? 'pt-2 border-t border-slate-100'
                        : ''
                    }
                  >
                    <button
                      type="button"
                      aria-expanded={emptySubjectsExpanded}
                      onClick={() => setShowEmptySubjects((prev) => !prev)}
                      className="w-full min-h-[36px] px-1.5 py-1 rounded-lg flex items-center justify-between gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span>Môn chưa có câu sai ({subjectGroups.empty.length})</span>
                      {emptySubjectsExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </button>

                    {emptySubjectsExpanded && (
                      <div className="mt-1.5 space-y-1">
                        {subjectGroups.empty.map((subj) => {
                          const isActive = subj.id === activeSubjectId;
                          return (
                            <button
                              key={subj.id}
                              type="button"
                              onClick={() => setActiveSubjectId(subj.id)}
                              className={`w-full text-left rounded-xl px-3 py-2 border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                                isActive
                                  ? 'bg-slate-100 border-slate-300 text-slate-950'
                                  : 'bg-white border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                              }`}
                            >
                              <span className="font-display text-xs sm:text-sm font-bold truncate">
                                {subj.name}
                              </span>
                              <span className="text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                                0
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Right Column (8/12): Active Subject Controls + Compact Lesson Cards */}
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-baseline justify-between gap-2 px-0.5">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                Bài học &amp; Câu sai · {activeSubject.name}
              </h2>
              {activeSubjectStats.total > 0 && (
                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                  {activeSubjectStats.mastered}/{activeSubjectStats.total} câu đã vững
                </span>
              )}
            </div>

            {/* Streamlined Subject Action & Filter Toolbar */}
            <div className="game-surface rounded-2xl p-3.5 sm:p-4 space-y-3 bg-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                {/* Single-Row Scrollable Status Segmented Tabs */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full">
                  {(
                    [
                      {
                        id: 'due_srs' as const,
                        label: `Đến hạn (${activeSubjectStats.dueNow})`,
                      },
                      {
                        id: 'needs_review' as const,
                        label: `Cần ôn (${activeSubjectStats.pending})`,
                      },
                      {
                        id: 'mastered' as const,
                        label: `Đã vững (${activeSubjectStats.mastered})`,
                      },
                      {
                        id: 'all' as const,
                        label: `Tất cả (${activeSubjectStats.total})`,
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusTab(tab.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                        statusTab === tab.id
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Primary CTA + Quick Flashcard Mode + Optional Bite-Sized 5/10 Sprint Selector */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {sprintChoices.length > 1 && (
                    <div
                      className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200/80"
                      role="group"
                      aria-label="Chọn số câu mỗi lượt ôn nhanh"
                    >
                      {sprintChoices.map((count) => {
                        const active = effectiveSprintCount === count;
                        return (
                          <button
                            key={count}
                            type="button"
                            onClick={() => setSprintSize(count as 5 | 10)}
                            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-extrabold tabular-nums whitespace-nowrap cursor-pointer transition-colors ${
                              active
                                ? 'bg-white text-sky-900 shadow-xs'
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                          >
                            {count} câu
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {quickDrillSprintIds.length > 0 ? (
                    <>
                      {onOpenPrintWorksheet && (
                        <button
                          type="button"
                          onClick={() => {
                            const printableQs = quickDrillSprintIds
                              .map((id) => questionMap[id])
                              .filter((q): q is NonNullable<typeof q> => Boolean(q));
                            if (printableQs.length === 0) return;
                            onOpenPrintWorksheet({
                              subjectId: activeSubjectId,
                              subjectName: activeSubject.name,
                              title: `Phiếu ôn câu sai — ${activeSubject.name}`,
                              subtitle: `Thung lũng Rèn luyện · ${activeSubject.name} Lớp 4`,
                              defaultTemplate: 'worksheet',
                              questions: printableQs,
                            });
                          }}
                          title="In phiếu luyện tập màu / Lưu PDF A4 cho các câu cần ôn"
                          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl border border-emerald-200 bg-emerald-50/80 hover:bg-emerald-100 text-emerald-950 text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors"
                        >
                          <Printer className="w-4 h-4 text-emerald-700 shrink-0" />
                          <span>In phiếu A4</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={openQuickFlashcards}
                        title="Ôn nhẩm nhanh kiểu thẻ lật ngay tại đây — không cần tải lại"
                        className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50/80 hover:bg-indigo-100 text-indigo-950 text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors"
                      >
                        <Layers className="w-4 h-4 text-indigo-700 shrink-0" />
                        <span>Thẻ lật</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => launchSubjectRetry()}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-extrabold shadow-xs whitespace-nowrap cursor-pointer transition-colors"
                      >
                        <RotateCcw className="w-4 h-4 shrink-0" />
                        <span>Ôn nhanh {quickDrillSprintIds.length} câu</span>
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenCatalog(activeSubjectId)}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold shadow-xs whitespace-nowrap cursor-pointer transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Mở môn {activeSubject.name}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Actionable Top Mistake Habit Insight (Only shown when student tagged mistakes) */}
              {topMistakePattern && (
                <div className="rounded-xl bg-indigo-50/70 border border-indigo-200/80 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-start gap-2 min-w-0">
                    <Lightbulb className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm leading-snug min-w-0">
                      <p className="font-extrabold text-indigo-950">
                        Lỗi hay gặp: {topMistakePattern.label} ({topMistakePattern.count} câu)
                      </p>
                      <p className="text-xs text-indigo-900/80 font-medium mt-0.5">
                        {topMistakePattern.tip}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setNoteFilter((prev) =>
                          prev === topMistakePattern.tagId ? 'all' : topMistakePattern.tagId,
                        )
                      }
                      className={`min-h-[36px] px-3 py-1 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                        noteFilter === topMistakePattern.tagId
                          ? 'bg-indigo-700 border-indigo-800 text-white'
                          : 'bg-white border-indigo-200 text-indigo-900 hover:bg-indigo-100/70'
                      }`}
                    >
                      {noteFilter === topMistakePattern.tagId ? 'Đang lọc nhóm này' : 'Lọc nhóm này'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        launchTaggedMistakeRetry(
                          topMistakePattern.tagId,
                          topMistakePattern.label,
                        )
                      }
                      className="min-h-[36px] px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors"
                    >
                      Ôn nhóm này
                    </button>
                  </div>
                </div>
              )}

              {/* Mobile Compact Filter + Expand-All Row (keeps first lesson higher above the fold on phones) */}
              {(hasFilterToolbar || visibleLessonIds.length >= 2) && (
                <div className="sm:hidden pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  {hasFilterToolbar && (
                    <button
                      type="button"
                      aria-expanded={mobileFiltersOpen || hasActiveFilters}
                      onClick={() => setMobileFiltersOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer ${
                        mobileFiltersOpen || hasActiveFilters
                          ? 'bg-sky-50 border-sky-300 text-sky-900'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {hasActiveFilters ? 'Bộ lọc & Tìm kiếm (đang bật)' : 'Lọc, sắp xếp & Tìm'}
                      </span>
                    </button>
                  )}

                  {visibleLessonIds.length >= 2 && (
                    <button
                      type="button"
                      onClick={toggleExpandAllLessons}
                      className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 whitespace-nowrap cursor-pointer"
                    >
                      <ChevronsUpDown className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                      <span>{areAllLessonsExpanded ? 'Thu gọn' : 'Mở hết'}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Conditional Lesson Filter, Mistake-Note Filter, Sort Order & Search Row */}
              {(hasFilterToolbar || visibleLessonIds.length >= 2) && (
                <div
                  className={`${
                    mobileFiltersOpen || hasActiveFilters ? 'flex' : 'hidden sm:flex'
                  } pt-3 border-t border-slate-100 flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5`}
                >
                  {showLessonFilter && (
                    <div className="flex-1 min-w-[180px]">
                      <label htmlFor="valley-lesson-filter" className="sr-only">
                        Lọc theo bài học
                      </label>
                      <select
                        id="valley-lesson-filter"
                        value={selectedLessonFilterId}
                        onChange={(e) => setSelectedLessonFilterId(e.target.value)}
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:border-sky-600"
                      >
                        <option value="all">
                          Tất cả bài học ({availableLessonOptions.length} bài)
                        </option>
                        {availableLessonOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.title} ({opt.count} câu)
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {showNoteFilter && (
                    <div className="sm:w-44 shrink-0">
                      <label htmlFor="valley-note-filter" className="sr-only">
                        Lọc theo ghi chú lỗi sai
                      </label>
                      <select
                        id="valley-note-filter"
                        value={noteFilter}
                        onChange={(e) =>
                          setNoteFilter(e.target.value as 'all' | 'has_note' | MistakeReasonTagId)
                        }
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50/50 focus:bg-white text-xs sm:text-sm font-bold text-indigo-950 focus:outline-none focus:border-indigo-500"
                      >
                        <option value="all">Tất cả ghi chú</option>
                        <option value="has_note">Có ghi chú ({notedCountInSubject})</option>
                        {MISTAKE_REASON_TAGS.map((tag) => (
                          <option key={tag.id} value={tag.id}>
                            Lỗi: {tag.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {showSortControl && (
                    <div className="sm:w-44 shrink-0">
                      <label htmlFor="valley-sort-mode" className="sr-only">
                        Sắp xếp câu hỏi
                      </label>
                      <select
                        id="valley-sort-mode"
                        value={sortMode}
                        onChange={(e) => setSortMode(e.target.value as ValleySortMode)}
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:border-sky-600"
                      >
                        <option value="default">Sắp xếp: Ưu tiên ôn</option>
                        <option value="most_missed">Sai nhiều lần nhất</option>
                        <option value="newest">Mới sai gần đây</option>
                      </select>
                    </div>
                  )}

                  {showSearchInput && (
                    <div className="sm:w-52 relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Tìm câu hỏi, ghi chú..."
                        className="w-full min-h-[40px] pl-9 pr-9 py-1.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Xóa từ khóa tìm kiếm"
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}

                  {visibleLessonIds.length >= 2 && (
                    <button
                      type="button"
                      onClick={toggleExpandAllLessons}
                      className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ChevronsUpDown className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                      <span>{areAllLessonsExpanded ? 'Thu gọn bài' : 'Mở hết bài'}</span>
                    </button>
                  )}

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedLessonFilterId('all');
                        setNoteFilter('all');
                        setSortMode('default');
                      }}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Xóa lọc
                    </button>
                  )}
                </div>
              )}

              {/* Contextual Bulk Selection & Cleanup Bar */}
              {showBulkBar && (
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {validSelectedIds.length > 0 && (
                      <>
                        <button
                          type="button"
                          onClick={launchCustomSelectedRetry}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold game-btn-primary whitespace-nowrap cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Luyện {validSelectedIds.length} câu đã chọn</span>
                        </button>

                        <button
                          type="button"
                          onClick={toggleSelectAllVisible}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-700 whitespace-nowrap cursor-pointer"
                        >
                          <span>
                            {validSelectedIds.length === visibleQuestionIds.length
                              ? 'Bỏ chọn tất cả'
                              : `Chọn tất cả (${visibleQuestionIds.length})`}
                          </span>
                        </button>
                      </>
                    )}
                  </div>

                  {activeSubjectStats.mastered > 0 && statusTab !== 'needs_review' && (
                    confirmClearMastered ? (
                      <div className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 rounded-xl px-2.5 py-1">
                        <span className="text-xs font-bold text-rose-800">
                          Xóa {activeSubjectStats.mastered} câu đã vững?
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onClearMastered(activeSubjectId);
                            setConfirmClearMastered(false);
                            showFeedback('Đã dọn gọn danh sách câu đã vững.', 'sky');
                          }}
                          className="min-h-[32px] px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                        >
                          Xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClearMastered(false)}
                          className="min-h-[32px] px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmClearMastered(true)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-800 text-xs font-bold text-slate-700 whitespace-nowrap cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Dọn câu đã vững</span>
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Filtered Topic -> Compact Lesson Cards List */}
            {filteredTopicGroups.length === 0 ? (
              <section className="game-surface rounded-2xl p-6 sm:p-8 text-center space-y-3.5 bg-white">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="max-w-md mx-auto space-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                    {hasActiveFilters
                      ? 'Không tìm thấy câu hỏi phù hợp'
                      : statusTab === 'due_srs' && activeSubjectStats.pending > 0
                        ? `Hôm nay chưa có câu đến lịch ôn nhắc lại`
                        : statusTab === 'needs_review'
                          ? `Môn ${activeSubject.name} không còn câu cần ôn!`
                          : statusTab === 'mastered'
                            ? `Môn ${activeSubject.name} chưa có câu nào đã vững.`
                            : `Môn ${activeSubject.name} chưa có câu sai nào.`}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {hasActiveFilters
                      ? 'Thử xóa bộ lọc hoặc từ khóa để xem lại toàn bộ danh sách.'
                      : statusTab === 'due_srs' && activeSubjectStats.pending > 0
                        ? `Con vẫn còn ${activeSubjectStats.pending} câu đang chờ ôn ở môn ${activeSubject.name} nếu muốn luyện trước.`
                        : subjectsWithPending.some((s) => s.id !== activeSubjectId)
                          ? 'Con có thể chuyển sang môn khác đang có câu cần ôn ở cột bên trái.'
                          : 'Con có thể mở môn này để học thêm bài mới và làm bộ đề.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedLessonFilterId('all');
                        setNoteFilter('all');
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      Xóa bộ lọc
                    </button>
                  )}

                  {statusTab === 'due_srs' && activeSubjectStats.pending > 0 && (
                    <button
                      type="button"
                      onClick={() => setStatusTab('needs_review')}
                      className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      Xem {activeSubjectStats.pending} câu cần ôn
                    </button>
                  )}

                  {statusTab === 'needs_review' && activeSubjectStats.mastered > 0 && (
                    <button
                      type="button"
                      onClick={() => setStatusTab('mastered')}
                      className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      Xem {activeSubjectStats.mastered} câu đã vững
                    </button>
                  )}

                  {subjectsWithPending
                    .filter((s) => s.id !== activeSubjectId)
                    .slice(0, 2)
                    .map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setActiveSubjectId(s.id);
                          setStatusTab('needs_review');
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-950 text-xs sm:text-sm font-bold cursor-pointer"
                      >
                        <span>
                          Ôn {s.name} ({stats.bySubject[s.id]?.pending ?? 0} câu)
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ))}
                </div>
              </section>
            ) : (
              <div className="space-y-4">
                {filteredTopicGroups.map((topicGroup) => {
                  const topicQuestionIds = topicGroup.lessons.flatMap((l) =>
                    l.entries.map((e) => e.question.id),
                  );
                  const topicPendingIds = topicGroup.lessons.flatMap((l) =>
                    l.entries
                      .filter((e) => e.record.status === 'needs_review')
                      .map((e) => e.question.id),
                  );
                  const topicRetryIds =
                    topicPendingIds.length > 0 ? topicPendingIds : topicQuestionIds;

                  return (
                    <section key={topicGroup.topicId} className="space-y-2.5">
                      {/* Compact Topic Header Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1">
                        <div className="min-w-0">
                          <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                            {topicGroup.topicTitle}
                          </h3>
                          <p className="text-xs font-semibold text-slate-500 tabular-nums">
                            {topicGroup.lessons.length} bài học · {topicGroup.pendingCount} cần ôn
                            {topicGroup.masteredCount > 0
                              ? ` · ${topicGroup.masteredCount} đã vững`
                              : ''}
                          </p>
                        </div>

                        {topicGroup.lessons.length > 1 && topicRetryIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              launchTopicRetry(
                                topicGroup.topicId,
                                topicGroup.topicTitle,
                                topicRetryIds,
                              )
                            }
                            className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-sky-500 hover:bg-sky-50 text-slate-800 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Layers className="w-3.5 h-3.5 text-sky-700" />
                            <span>Luyện cả chuyên đề ({topicRetryIds.length} câu)</span>
                          </button>
                        )}
                      </div>

                      {/* Compact Lesson Rows (Collapsed Accordion by Default) */}
                      <div className="space-y-2.5">
                        {topicGroup.lessons.map((lessonGroup) => {
                          const isExpanded = Boolean(expandedLessons[lessonGroup.lessonId]);
                          const lessonPendingIds = lessonGroup.entries
                            .filter((e) => e.record.status === 'needs_review')
                            .map((e) => e.question.id);
                          const lessonAllIds = lessonGroup.entries.map((e) => e.question.id);
                          const lessonRetryIds =
                            lessonPendingIds.length > 0 ? lessonPendingIds : lessonAllIds;

                          return (
                            <article
                              key={lessonGroup.lessonId}
                              className="game-surface rounded-2xl overflow-hidden bg-white"
                            >
                              {/* Compact Lesson Row Header (Tappable title + 42px mobile-friendly actions) */}
                              <div
                                className={`px-3.5 sm:px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70 ${
                                  isExpanded ? 'border-b border-slate-200' : ''
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleLessonExpanded(lessonGroup.lessonId)}
                                  aria-expanded={isExpanded}
                                  className="text-left space-y-0.5 min-w-0 flex-1 cursor-pointer group"
                                >
                                  <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-950 group-hover:text-sky-800 leading-snug transition-colors">
                                    {lessonGroup.lessonTitle}
                                  </h4>
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold tabular-nums">
                                    <span
                                      className={
                                        lessonGroup.pendingCount > 0
                                          ? 'text-rose-700'
                                          : 'text-emerald-700'
                                      }
                                    >
                                      {lessonGroup.pendingCount > 0
                                        ? `${lessonGroup.pendingCount} câu cần ôn`
                                        : `${lessonGroup.masteredCount} câu đã vững`}
                                    </span>
                                    <span className="text-slate-300" aria-hidden="true">
                                      ·
                                    </span>
                                    <span className="text-slate-500">
                                      {lessonGroup.totalWrongAttempts} lượt sai
                                    </span>
                                  </div>
                                </button>

                                <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      launchLessonRetry(
                                        lessonGroup.lessonId,
                                        lessonGroup.lessonTitle,
                                        lessonRetryIds,
                                      )
                                    }
                                    className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] sm:min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer ${
                                      lessonPendingIds.length > 0
                                        ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 game-btn-amber'
                                        : 'bg-emerald-600 hover:bg-emerald-700 text-white game-btn-emerald'
                                    }`}
                                  >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    <span>
                                      {lessonPendingIds.length > 0
                                        ? `Luyện (${lessonPendingIds.length})`
                                        : `Ôn lại (${lessonAllIds.length})`}
                                    </span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => toggleLessonExpanded(lessonGroup.lessonId)}
                                    aria-expanded={isExpanded}
                                    className="inline-flex items-center justify-center gap-1 min-h-[42px] sm:min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                                  >
                                    {isExpanded ? (
                                      <>
                                        <ChevronUp className="w-4 h-4" />
                                        <span>Thu gọn</span>
                                      </>
                                    ) : (
                                      <>
                                        <ChevronDown className="w-4 h-4" />
                                        <span>Xem câu</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>

                              {/* Expanded Individual Wrong Questions inside this Lesson */}
                              {isExpanded && (
                                <div className="divide-y divide-slate-200">
                                  {lessonGroup.entries.map(({ record, question }, idx) => {
                                    const isSelected = selectedSet.has(question.id);
                                    const isHintOpen = Boolean(expandedHints[question.id]);
                                    const isPending = record.status === 'needs_review';
                                    const isConfirmingDelete =
                                      confirmDeleteQuestionId === question.id;

                                    return (
                                      <div
                                        key={question.id}
                                        className={`p-3.5 sm:p-5 transition-colors ${
                                          isSelected ? 'bg-sky-50/50' : 'bg-white'
                                        }`}
                                      >
                                        <div className="flex items-start gap-2.5 sm:gap-3">
                                          {/* Multi-select Checkbox with generous 40px touch area */}
                                          <button
                                            type="button"
                                            role="checkbox"
                                            aria-checked={isSelected}
                                            aria-label={`Chọn câu ${idx + 1} để luyện tập`}
                                            onClick={() => toggleSelectQuestion(question.id)}
                                            className="-m-2 w-10 h-10 flex items-center justify-center shrink-0 cursor-pointer"
                                          >
                                            <span
                                              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                                                isSelected
                                                  ? 'bg-sky-600 border-sky-600 text-white'
                                                  : 'bg-white border-slate-400 hover:border-sky-600'
                                              }`}
                                            >
                                              {isSelected && <Check className="w-3.5 h-3.5" />}
                                            </span>
                                          </button>

                                          <div className="flex-1 min-w-0 space-y-2.5">
                                            {/* Unified Metadata Line */}
                                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold tabular-nums">
                                              {isPending ? (
                                                <span className="inline-flex items-center gap-1 text-rose-700">
                                                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                                  <span>
                                                    {record.lastStatus === 'partial'
                                                      ? 'Thiếu ý · Cần ôn'
                                                      : 'Cần ôn'}
                                                  </span>
                                                </span>
                                              ) : (
                                                <span className="inline-flex items-center gap-1 text-emerald-700">
                                                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                                  <span>Đã vững</span>
                                                </span>
                                              )}
                                              <span className="text-slate-300" aria-hidden="true">
                                                ·
                                              </span>
                                              <span className="text-slate-700">
                                                Sai {record.wrongCount} lần
                                              </span>
                                              <span className="text-slate-300" aria-hidden="true">
                                                ·
                                              </span>
                                              <span className="text-indigo-700">
                                                {formatSrsScheduleLabel(record)}
                                              </span>
                                              <span className="text-slate-300" aria-hidden="true">
                                                ·
                                              </span>
                                              <span className="text-slate-500">
                                                {getQuestionTypeLabel(question.type, question.subjectId)}
                                              </span>
                                              {question.imageUrl && (
                                                <>
                                                  <span className="text-slate-300" aria-hidden="true">
                                                    ·
                                                  </span>
                                                  <span className="inline-flex items-center gap-1 text-sky-800">
                                                    <ImageIcon className="w-3.5 h-3.5" />
                                                    <span>Có hình</span>
                                                  </span>
                                                </>
                                              )}
                                              {(question.audioUrl || question.audioScript) && (
                                                <>
                                                  <span className="text-slate-300" aria-hidden="true">
                                                    ·
                                                  </span>
                                                  <span className="inline-flex items-center gap-1 text-indigo-800">
                                                    <Volume2 className="w-3.5 h-3.5" />
                                                    <span>Có bài nghe</span>
                                                  </span>
                                                </>
                                              )}
                                            </div>

                                            {/* Question Prompt */}
                                            <p
                                              className={`text-sm sm:text-base font-bold text-slate-950 whitespace-pre-line ${
                                                isMathSubject(question.subjectId) &&
                                                hasMathFraction(question.prompt)
                                                  ? 'leading-[2]'
                                                  : 'leading-snug'
                                              }`}
                                            >
                                              {isMathSubject(question.subjectId) ? (
                                                <MathText text={question.prompt} />
                                              ) : (
                                                question.prompt
                                              )}
                                            </p>

                                            {/* Personal Mistake-Reflection Note Summary & Inline Editor */}
                                            {(() => {
                                              const noteRecord = mistakeNotes[question.id];
                                              const hasNote = hasMistakeNoteContent(noteRecord);
                                              const isEditingNote = editingNoteQuestionId === question.id;
                                              const reasonLabels = noteRecord
                                                ? formatMistakeReasonLabels(noteRecord.tags)
                                                : [];

                                              if (!hasNote && !isEditingNote) return null;

                                              return (
                                                <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 px-3.5 py-2.5 space-y-2">
                                                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-bold text-indigo-950">
                                                      <span className="inline-flex items-center gap-1.5">
                                                        <StickyNote className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                                                        <span>Ghi chú rút kinh nghiệm</span>
                                                      </span>
                                                      {reasonLabels.length > 0 && (
                                                        <>
                                                          <span className="text-indigo-300" aria-hidden="true">·</span>
                                                          <span className="text-indigo-800">
                                                            {reasonLabels.join(' · ')}
                                                          </span>
                                                        </>
                                                      )}
                                                    </div>
                                                    <div className="flex items-center gap-2.5">
                                                      <button
                                                        type="button"
                                                        onClick={() =>
                                                          setEditingNoteQuestionId(
                                                            isEditingNote ? null : question.id,
                                                          )
                                                        }
                                                        className="text-xs font-bold text-indigo-700 hover:text-indigo-950 cursor-pointer"
                                                      >
                                                        {isEditingNote ? 'Xong' : 'Chỉnh sửa'}
                                                      </button>
                                                      {hasNote && (
                                                        <button
                                                          type="button"
                                                          onClick={() =>
                                                            handleClearMistakeNote(question.id)
                                                          }
                                                          className="text-xs font-bold text-slate-500 hover:text-rose-700 cursor-pointer"
                                                        >
                                                          Xóa
                                                        </button>
                                                      )}
                                                    </div>
                                                  </div>

                                                  {!isEditingNote && noteRecord?.note.trim() && (
                                                    <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                                                      {noteRecord.note}
                                                    </p>
                                                  )}

                                                  {isEditingNote && (
                                                    <div className="space-y-2.5 pt-1">
                                                      <div className="flex flex-wrap items-center gap-1.5">
                                                        {MISTAKE_REASON_TAGS.map((tag) => {
                                                          const active = Boolean(
                                                            noteRecord?.tags.includes(tag.id),
                                                          );
                                                          return (
                                                            <button
                                                              key={tag.id}
                                                              type="button"
                                                              aria-pressed={active}
                                                              onClick={() =>
                                                                handleToggleMistakeTag(
                                                                  question.id,
                                                                  tag.id,
                                                                )
                                                              }
                                                              className={`inline-flex items-center gap-1 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                                                                active
                                                                  ? 'bg-indigo-600 border-indigo-700 text-white'
                                                                  : 'bg-white border-indigo-200 text-indigo-950 hover:bg-indigo-50'
                                                              }`}
                                                            >
                                                              {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                                                              <span>{tag.label}</span>
                                                            </button>
                                                          );
                                                        })}
                                                      </div>
                                                      <div className="space-y-1">
                                                        <textarea
                                                          rows={2}
                                                          maxLength={MAX_MISTAKE_NOTE_LENGTH}
                                                          value={noteRecord?.note ?? ''}
                                                          onChange={(e) =>
                                                            handleChangeMistakeNoteText(
                                                              question.id,
                                                              e.target.value,
                                                            )
                                                          }
                                                          placeholder="Ghi ngắn điều con cần nhớ lần sau..."
                                                          className="w-full rounded-xl border border-indigo-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 resize-y"
                                                        />
                                                        <div className="flex items-center justify-between text-[11px] font-semibold text-indigo-900/70 tabular-nums">
                                                          <span>Tự động lưu trên máy của con</span>
                                                          <span>
                                                            {(noteRecord?.note.length ?? 0)}/{MAX_MISTAKE_NOTE_LENGTH}
                                                          </span>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  )}
                                                </div>
                                              );
                                            })()}

                                            {/* Streamlined Row Action Controls (40px+ Touch Targets + 2-Step Safe Delete) */}
                                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  launchSingleQuestionRetry(
                                                    lessonGroup.lessonId,
                                                    lessonGroup.lessonTitle,
                                                    question.id,
                                                  )
                                                }
                                                className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                                              >
                                                <Play className="w-3.5 h-3.5" />
                                                <span>Luyện câu này</span>
                                              </button>

                                              <button
                                                type="button"
                                                onClick={() => toggleHintExpanded(question.id)}
                                                className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                                              >
                                                {isHintOpen ? (
                                                  <ChevronUp className="w-3.5 h-3.5" />
                                                ) : (
                                                  <ChevronDown className="w-3.5 h-3.5" />
                                                )}
                                                <span>{isHintOpen ? 'Ẩn gợi ý' : 'Hướng dẫn'}</span>
                                              </button>

                                              <button
                                                type="button"
                                                onClick={() =>
                                                  setEditingNoteQuestionId((prev) =>
                                                    prev === question.id ? null : question.id,
                                                  )
                                                }
                                                className={`inline-flex items-center gap-1 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer ${
                                                  hasMistakeNoteContent(mistakeNotes[question.id])
                                                    ? 'border-indigo-300 bg-indigo-50/80 hover:bg-indigo-100 text-indigo-950'
                                                    : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                                                }`}
                                              >
                                                <StickyNote className="w-3.5 h-3.5" />
                                                <span>Ghi chú</span>
                                              </button>

                                              {isPending ? (
                                                <button
                                                  type="button"
                                                  onClick={() => handleMarkQuestionMastered(question.id)}
                                                  className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                                                >
                                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                                  <span>Đã vững</span>
                                                </button>
                                              ) : (
                                                <button
                                                  type="button"
                                                  onClick={() => handleRequeueQuestionWithFeedback(question.id)}
                                                  className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50/70 hover:bg-amber-100 text-amber-950 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                                                >
                                                  <RotateCcw className="w-3.5 h-3.5" />
                                                  <span>Ôn lại</span>
                                                </button>
                                              )}

                                              {!isConfirmingDelete ? (
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    setConfirmDeleteQuestionId(question.id)
                                                  }
                                                  title="Xóa khỏi ngân hàng câu sai"
                                                  aria-label="Xóa khỏi ngân hàng câu sai"
                                                  className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-xl text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                                                >
                                                  <Trash2 className="w-4 h-4" />
                                                </button>
                                              ) : (
                                                <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-xl px-2 py-1">
                                                  <span className="text-xs font-bold text-rose-800 px-1">
                                                    Xóa câu này?
                                                  </span>
                                                  <button
                                                    type="button"
                                                    onClick={() => {
                                                      setConfirmDeleteQuestionId(null);
                                                      onRemoveQuestion(question.id);
                                                      showFeedback('Đã xóa câu hỏi khỏi sổ câu sai.', 'sky');
                                                    }}
                                                    className="min-h-[32px] px-2.5 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                                                  >
                                                    Xóa
                                                  </button>
                                                  <button
                                                    type="button"
                                                    onClick={() => setConfirmDeleteQuestionId(null)}
                                                    className="min-h-[32px] px-2.5 py-0.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                                                  >
                                                    Hủy
                                                  </button>
                                                </div>
                                              )}
                                            </div>

                                            {/* Expandable 3-Step Solution Deck */}
                                            {isHintOpen && (
                                              <div className="pt-2.5 mt-2 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs sm:text-sm text-slate-800">
                                                <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3">
                                                  <p className="font-bold text-amber-950 mb-1">
                                                    Bước 1: Định hướng
                                                  </p>
                                                  <p
                                                    className={`whitespace-pre-line ${
                                                      isMathSubject(question.subjectId) &&
                                                      hasMathFraction(question.hints.step1)
                                                        ? 'leading-[2.05]'
                                                        : 'leading-relaxed'
                                                    }`}
                                                  >
                                                    {isMathSubject(question.subjectId) ? (
                                                      <MathText text={question.hints.step1} />
                                                    ) : (
                                                      question.hints.step1
                                                    )}
                                                  </p>
                                                </div>
                                                <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3">
                                                  <p className="font-bold text-amber-950 mb-1">
                                                    Bước 2: Phương pháp
                                                  </p>
                                                  <p
                                                    className={`whitespace-pre-line ${
                                                      isMathSubject(question.subjectId) &&
                                                      hasMathFraction(question.hints.step2)
                                                        ? 'leading-[2.05]'
                                                        : 'leading-relaxed'
                                                    }`}
                                                  >
                                                    {isMathSubject(question.subjectId) ? (
                                                      <MathText text={question.hints.step2} />
                                                    ) : (
                                                      question.hints.step2
                                                    )}
                                                  </p>
                                                </div>
                                                <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3">
                                                  <p className="font-bold text-emerald-950 mb-1">
                                                    Bước 3: Lời giải chi tiết
                                                  </p>
                                                  <p
                                                    className={`whitespace-pre-line ${
                                                      isMathSubject(question.subjectId) &&
                                                      hasMathFraction(question.hints.step3)
                                                        ? 'leading-[2.05]'
                                                        : 'leading-relaxed'
                                                    }`}
                                                  >
                                                    {isMathSubject(question.subjectId) ? (
                                                      <MathText text={question.hints.step3} />
                                                    ) : (
                                                      question.hints.step3
                                                    )}
                                                  </p>
                                                </div>
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </article>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            )}

            {/* Compact sticky bottom selection action bar for thumb-friendly mobile & desktop multi-select */}
            {validSelectedIds.length > 0 && (
              <div className="sticky bottom-3 z-20 rounded-2xl border border-sky-300 bg-white/95 backdrop-blur-md shadow-lg px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
                <p className="text-xs sm:text-sm font-bold text-slate-900 tabular-nums">
                  Đã chọn <span className="text-sky-700">{validSelectedIds.length}</span> câu
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedQuestionIds([])}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-700 whitespace-nowrap cursor-pointer"
                  >
                    Bỏ chọn
                  </button>
                  <button
                    type="button"
                    onClick={launchCustomSelectedRetry}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold game-btn-primary whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Luyện {validSelectedIds.length} câu</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Quick Active-Recall Flashcard Modal (100% Client-Side, 0 Extra Firestore Reads/Writes) */}
      {flashcardDeck && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ôn nhanh kiểu thẻ lật"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2.5 sm:p-4"
        >
          <div className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {(() => {
              const totalCards = flashcardDeck.questionIds.length;
              const isDone = flashcardDeck.index >= totalCards;
              const currentId = !isDone ? flashcardDeck.questionIds[flashcardDeck.index] : null;
              const cardQuestion = currentId ? questionMap[currentId] : null;
              const cardRecord = currentId ? scopedWrongBank[currentId] : null;
              const cardNote = currentId ? mistakeNotes[currentId] : undefined;
              const cardReasonLabels = cardNote ? formatMistakeReasonLabels(cardNote.tags) : [];
              const progressPercent =
                totalCards > 0
                  ? Math.round((Math.min(flashcardDeck.index, totalCards) / totalCards) * 100)
                  : 100;

              return (
                <>
                  {/* Modal Header */}
                  <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50/80">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-indigo-700">
                        <Layers className="w-4 h-4 shrink-0" />
                        <span>Ôn nhẩm thẻ lật · {activeSubject.name}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-500 tabular-nums mt-0.5">
                        {isDone
                          ? `Hoàn thành ${totalCards}/${totalCards} thẻ`
                          : `Thẻ ${flashcardDeck.index + 1}/${totalCards}`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFlashcardDeck(null)}
                      aria-label="Đóng thẻ lật"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Slim Progress Bar */}
                  <div className="h-1.5 bg-slate-100 w-full">
                    <div
                      className="h-full bg-indigo-600 transition-all duration-300"
                      style={{ width: `${isDone ? 100 : Math.max(8, progressPercent)}%` }}
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
                    {isDone || !cardQuestion ? (
                      <div className="py-6 text-center space-y-4">
                        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                          <Trophy className="w-7 h-7" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-display text-xl font-extrabold text-slate-950">
                            Đã lật xong {totalCards} thẻ ôn nhẩm!
                          </h3>
                          <p className="text-sm font-medium text-slate-600">
                            Đã nhớ vững:{' '}
                            <strong className="text-emerald-700 tabular-nums">
                              {flashcardDeck.masteredInDeck}
                            </strong>{' '}
                            câu · Giữ lại ôn tiếp:{' '}
                            <strong className="text-amber-700 tabular-nums">
                              {flashcardDeck.keptInDeck}
                            </strong>{' '}
                            câu
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                          {quickDrillSprintIds.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                setFlashcardDeck(null);
                                launchSubjectRetry();
                              }}
                              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-extrabold cursor-pointer"
                            >
                              <Play className="w-4 h-4" />
                              <span>Vào luyện làm bài ngay</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setFlashcardDeck(null)}
                            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold cursor-pointer"
                          >
                            Đóng
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Card Metadata */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-slate-600 tabular-nums">
                          {cardRecord && (
                            <>
                              <span className="text-rose-700">Sai {cardRecord.wrongCount} lần</span>
                              <span className="text-slate-300" aria-hidden="true">·</span>
                              <span className="text-indigo-700">
                                {formatSrsScheduleLabel(cardRecord)}
                              </span>
                              <span className="text-slate-300" aria-hidden="true">·</span>
                            </>
                          )}
                          <span className="text-slate-500">
                            {getQuestionTypeLabel(cardQuestion.type, cardQuestion.subjectId)}
                          </span>
                        </div>

                        {/* Question Prompt */}
                        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
                          <p
                            className={`font-display text-base sm:text-lg font-bold text-slate-950 whitespace-pre-line ${
                              isMathSubject(cardQuestion.subjectId) &&
                              hasMathFraction(cardQuestion.prompt)
                                ? 'leading-[2.05]'
                                : 'leading-relaxed'
                            }`}
                          >
                            {isMathSubject(cardQuestion.subjectId) ? (
                              <MathText text={cardQuestion.prompt} />
                            ) : (
                              cardQuestion.prompt
                            )}
                          </p>

                          {cardQuestion.contextPassage && (
                            <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3 text-sm text-slate-800 whitespace-pre-line max-h-40 overflow-y-auto">
                              {isMathSubject(cardQuestion.subjectId) ? (
                                <MathText text={cardQuestion.contextPassage} />
                              ) : (
                                cardQuestion.contextPassage
                              )}
                            </div>
                          )}
                        </div>

                        {/* Saved Personal Note Reminder */}
                        {hasMistakeNoteContent(cardNote) && (
                          <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 px-3.5 py-2.5 text-xs sm:text-sm text-indigo-950 space-y-1">
                            <p className="font-bold flex items-center gap-1.5">
                              <StickyNote className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                              <span>
                                Ghi chú của con
                                {cardReasonLabels.length > 0
                                  ? ` · ${cardReasonLabels.join(' · ')}`
                                  : ''}
                              </span>
                            </p>
                            {cardNote?.note.trim() && (
                              <p className="text-slate-800 whitespace-pre-line">{cardNote.note}</p>
                            )}
                          </div>
                        )}

                        {/* Front vs Back Active Recall Area */}
                        {!flashcardDeck.flipped ? (
                          <div className="space-y-2.5">
                            {flashcardDeck.showHint1 ? (
                              <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 text-sm text-slate-800">
                                <p className="text-xs font-extrabold text-amber-950 mb-1">
                                  Gợi ý định hướng (Bước 1)
                                </p>
                                <p className="whitespace-pre-line leading-relaxed">
                                  {isMathSubject(cardQuestion.subjectId) ? (
                                    <MathText text={cardQuestion.hints.step1} />
                                  ) : (
                                    cardQuestion.hints.step1
                                  )}
                                </p>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setFlashcardDeck((prev) =>
                                    prev ? { ...prev, showHint1: true } : null,
                                  )
                                }
                                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border border-amber-300 bg-amber-50/70 hover:bg-amber-100 text-amber-950 text-xs sm:text-sm font-bold cursor-pointer"
                              >
                                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                                <span>Xem gợi ý nhỏ trước</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                setFlashcardDeck((prev) =>
                                  prev ? { ...prev, flipped: true } : null,
                                )
                              }
                              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base font-extrabold shadow-xs cursor-pointer transition-colors"
                            >
                              <Eye className="w-4 h-4 shrink-0" />
                              <span>Lật xem đáp án &amp; lời giải</span>
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <div className="rounded-2xl bg-emerald-50/85 border border-emerald-200 p-4 space-y-2 text-sm text-slate-900">
                              <p className="text-xs font-extrabold text-emerald-950">
                                Lời giải chi tiết &amp; Đáp án chuẩn
                              </p>
                              <p
                                className={`whitespace-pre-line ${
                                  isMathSubject(cardQuestion.subjectId) &&
                                  hasMathFraction(cardQuestion.hints.step3)
                                    ? 'leading-[2.05]'
                                    : 'leading-relaxed'
                                }`}
                              >
                                {isMathSubject(cardQuestion.subjectId) ? (
                                  <MathText text={cardQuestion.hints.step3} />
                                ) : (
                                  cardQuestion.hints.step3
                                )}
                              </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  audioManager.play('click');
                                  setFlashcardDeck((prev) =>
                                    prev
                                      ? {
                                          ...prev,
                                          index: prev.index + 1,
                                          flipped: false,
                                          showHint1: false,
                                          keptInDeck: prev.keptInDeck + 1,
                                        }
                                      : null,
                                  );
                                }}
                                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-2xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-sm font-extrabold cursor-pointer transition-colors"
                              >
                                <RotateCcw className="w-4 h-4 shrink-0" />
                                <span>Chưa chắc, giữ ôn lại</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  handleMarkQuestionMastered(cardQuestion.id);
                                  setFlashcardDeck((prev) =>
                                    prev
                                      ? {
                                          ...prev,
                                          index: prev.index + 1,
                                          flipped: false,
                                          showHint1: false,
                                          masteredInDeck: prev.masteredInDeck + 1,
                                        }
                                      : null,
                                  );
                                }}
                                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold cursor-pointer transition-colors"
                              >
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                <span>Đã nhớ vững</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
