import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Play,
  RotateCcw,
  Search,
  Trash2,
  Trophy,
  Volume2,
  Image as ImageIcon,
  AlertCircle,
  Layers,
  StickyNote,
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
import { useGameSettings } from '../../game/gameSettingsContext';
import { CharacterAvatar } from '../../game/svg/CharacterAvatar';
import {
  buildSemesterLookupMaps,
  matchesSemesterFilter,
  ReportSemesterFilter,
  resolveAttemptSemester,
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

  const scopedWrongBank = useMemo<WrongQuestionBankMap>(() => {
    if (selectedSemester === 'all') return wrongBank;
    const filtered: WrongQuestionBankMap = {};
    for (const [qId, record] of Object.entries(wrongBank)) {
      const q = questionMap[qId];
      if (!q) continue;
      let resolved = resolveAttemptSemester(
        {
          targetId: q.lessonId || q.topicId || q.examIds?.[0],
          targetType: q.lessonId ? 'lesson' : q.topicId ? 'topic' : 'exam',
          title: record.lastSourceTitle,
        },
        semesterLookup,
      );
      if (resolved === 'unknown' && q.topicId) {
        resolved = resolveAttemptSemester(
          { targetId: q.topicId, targetType: 'topic', title: record.lastSourceTitle },
          semesterLookup,
        );
      }
      if (resolved === 'unknown' && q.examIds?.length) {
        resolved = resolveAttemptSemester(
          { targetId: q.examIds[0], targetType: 'exam', title: record.lastSourceTitle },
          semesterLookup,
        );
      }
      const effectiveSem = resolved === 'unknown' ? 'hk1' : resolved;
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

  // Rank subjects so those needing review appear first (most pending -> most mastered -> empty)
  const sortedSubjects = useMemo(() => {
    return subjects.slice().sort((a, b) => {
      const aStats = stats.bySubject[a.id] ?? { pending: 0, mastered: 0, total: 0 };
      const bStats = stats.bySubject[b.id] ?? { pending: 0, mastered: 0, total: 0 };
      if (bStats.pending !== aStats.pending) return bStats.pending - aStats.pending;
      if (bStats.mastered !== aStats.mastered) return bStats.mastered - aStats.mastered;
      return bStats.total - aStats.total;
    });
  }, [stats.bySubject, subjects]);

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

  // Avoid landing on an empty "Đến hạn ôn (0)" tab when switching to a subject that has pending questions
  useEffect(() => {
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

  // Count personal mistake notes present in current activeSubject + statusTab
  const notedCountInSubject = useMemo(() => {
    let count = 0;
    for (const tg of rawTopicGroups) {
      for (const lg of tg.lessons) {
        for (const entry of lg.entries) {
          if (hasMistakeNoteContent(mistakeNotes[entry.question.id])) {
            count += 1;
          }
        }
      }
    }
    return count;
  }, [mistakeNotes, rawTopicGroups]);

  // Apply lesson filter, mistake-note filter & keyword search (also searches personal notes)
  const filteredTopicGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rawTopicGroups
      .map((tg) => {
        const filteredLessons = tg.lessons
          .filter(
            (lg) =>
              selectedLessonFilterId === 'all' || lg.lessonId === selectedLessonFilterId,
          )
          .map((lg) => {
            if (!q && noteFilter === 'all') return lg;
            const matchedEntries = lg.entries.filter((entry) => {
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
              const noteText = noteRec?.note.toLowerCase() ?? '';
              return (
                entry.question.prompt.toLowerCase().includes(q) ||
                lg.lessonTitle.toLowerCase().includes(q) ||
                tg.topicTitle.toLowerCase().includes(q) ||
                entry.record.lastSourceTitle.toLowerCase().includes(q) ||
                noteText.includes(q)
              );
            });
            return {
              ...lg,
              entries: matchedEntries,
              pendingCount: matchedEntries.filter((e) => e.record.status === 'needs_review')
                .length,
              masteredCount: matchedEntries.filter((e) => e.record.status === 'mastered')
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
  }, [mistakeNotes, noteFilter, rawTopicGroups, searchQuery, selectedLessonFilterId]);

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

  const toggleHintExpanded = (questionId: string) => {
    setExpandedHints((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const QUICK_SPRINT_LIMIT = 10;
  const quickDrillSourceIds =
    activeSubjectDueSrsIds.length > 0 ? activeSubjectDueSrsIds : activeSubjectPendingIds;
  const quickDrillSprintIds = quickDrillSourceIds.slice(0, QUICK_SPRINT_LIMIT);

  const launchSubjectRetry = () => {
    if (quickDrillSprintIds.length === 0) return;
    onStartPractice({
      mode: 'topic',
      studyMode: 'practice',
      subjectId: activeSubjectId,
      targetId: buildSafeValleyTargetId('subject_srs', activeSubjectId),
      targetTitle: truncateTitle(
        `Ôn câu sai — ${activeSubject.name} (${quickDrillSprintIds.length} câu)`,
      ),
      questionIds: quickDrillSprintIds,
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

  const showLessonFilter = availableLessonOptions.length > 1;
  const showNoteFilter = notedCountInSubject > 0;
  const showSearchInput = activeSubjectStats.total > 6;
  const hasActiveFilters =
    Boolean(searchQuery.trim()) || selectedLessonFilterId !== 'all' || noteFilter !== 'all';
  const showBulkBar =
    validSelectedIds.length > 0 ||
    (activeSubjectStats.mastered > 0 && statusTab !== 'needs_review');

  return (
    <div className="space-y-5 animate-page-reveal">
      {/* Unified Top Return Breadcrumb + HK1/HK2 Semester Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Quay lại Bản đồ Vương quốc</span>
        </button>

        <div
          className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200 shadow-xs"
          role="group"
          aria-label="Lọc câu sai theo học kì"
        >
          {(
            [
              { id: 'all' as const, label: 'Cả năm' },
              { id: 'hk1' as const, label: 'Học kì 1' },
              { id: 'hk2' as const, label: 'Học kì 2' },
            ] as const
          ).map((opt) => {
            const isActive = selectedSemester === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectSemester(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Compact Hero Banner (~145px) with Merged Smoked-Glass Stats & Robot Companion */}
      <section className="relative rounded-3xl overflow-hidden game-hero-frame border-emerald-300 bg-emerald-950 text-white">
        <div className="relative min-h-[140px] sm:min-h-[155px] flex items-center">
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
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-emerald-950/30" />

          <div className="relative z-10 w-full px-5 py-4 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-200">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>Thung lũng Ôn câu sai · Sổ lỗi sai riêng của con</span>
              </p>
              <h1
                className="font-display text-xl sm:text-3xl font-extrabold text-white leading-tight tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Luyện lại câu sai theo từng môn và bài học
              </h1>
              <p className="text-xs sm:text-sm text-emerald-50/95 font-medium">
                Các câu chưa đúng được tự động lưu theo từng bài để con ôn lại đến khi làm vững.
              </p>
            </div>

            {/* Cohesive Smoked-Glass Quantitative Summary + Robot Helper (replaces standalone 4-card bar) */}
            <div className="rounded-2xl bg-[#071D26]/78 backdrop-blur-md border border-emerald-300/35 ring-1 ring-white/10 shadow-[0_12px_30px_-10px_rgba(2,6,23,0.75)] px-4 py-2.5 flex items-center gap-3.5 shrink-0 w-fit">
              <div className="flex items-center gap-3.5 text-center">
                <div className="min-w-[58px]">
                  <p className="text-[11px] font-bold text-emerald-100/90">Cần ôn</p>
                  <p className="font-display text-2xl font-extrabold text-rose-300 tabular-nums leading-tight">
                    {stats.pendingCount.toLocaleString('vi-VN')}
                  </p>
                </div>
                <div className="h-8 w-px bg-white/15" aria-hidden="true" />
                <div className="min-w-[58px]">
                  <p className="text-[11px] font-bold text-emerald-100/90">Đã vững</p>
                  <p className="font-display text-2xl font-extrabold text-emerald-300 tabular-nums leading-tight">
                    {stats.masteredCount.toLocaleString('vi-VN')}
                  </p>
                </div>
                <div className="h-8 w-px bg-white/15" aria-hidden="true" />
                <div className="min-w-[66px]">
                  <p className="text-[11px] font-bold text-emerald-100/90">Khắc phục</p>
                  <p className="font-display text-2xl font-extrabold text-amber-300 tabular-nums leading-tight">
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

      {/* 2. Global Empty State (No wrong questions recorded anywhere yet) */}
      {stats.totalRecords === 0 ? (
        <section className="game-surface rounded-3xl p-8 sm:p-10 text-center space-y-4">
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
                : 'Con có thể chuyển sang "Cả năm" để xem toàn bộ sổ câu sai hoặc chọn bài học mới để luyện tập.'}
            </p>
          </div>
          <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
            {selectedSemester !== 'all' && Object.keys(wrongBank).length > 0 && (
              <button
                type="button"
                onClick={() => onSelectSemester('all')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm sm:text-base font-bold cursor-pointer"
              >
                <span>Xem tất cả (Cả năm)</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenCatalog()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm sm:text-base font-bold game-btn-primary cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
              <span>Chọn bài học để ôn</span>
            </button>
          </div>
        </section>
      ) : (
        /* 3. Scientific 2-Column Workspace: Prioritized Subject List (Left) + Filtered Lessons & Questions (Right) */
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column (4/12): Prioritized Subject Selector */}
          <aside className="lg:col-span-4 space-y-3 lg:sticky lg:top-20">
            <div className="flex items-baseline justify-between gap-2 px-0.5">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                Chọn môn học
              </h2>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                {subjectsWithPending.length}/{subjects.length} môn cần ôn
              </span>
            </div>

            <div className="game-surface rounded-2xl p-2.5 space-y-1.5 bg-white">
              {sortedSubjects.map((subj) => {
                const sStats = stats.bySubject[subj.id] ?? {
                  pending: 0,
                  mastered: 0,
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
                    className={`w-full text-left rounded-xl px-3.5 py-2.5 border transition-all cursor-pointer space-y-1.5 ${
                      isActive
                        ? 'bg-sky-50/90 border-sky-400 ring-1 ring-sky-200'
                        : sStats.pending > 0
                          ? 'bg-white border-slate-200/90 hover:border-rose-300 hover:bg-rose-50/30'
                          : 'bg-white border-transparent hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-sm sm:text-base font-extrabold truncate ${
                          isActive ? 'text-sky-950' : 'text-slate-900'
                        }`}
                      >
                        {subj.name}
                      </span>

                      <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
                        {sStats.pending > 0 ? (
                          <span className="text-xs font-extrabold text-rose-700">
                            {sStats.pending.toLocaleString('vi-VN')} cần ôn
                          </span>
                        ) : sStats.mastered > 0 ? (
                          <span className="text-xs font-extrabold text-emerald-700">
                            {sStats.mastered.toLocaleString('vi-VN')} đã vững
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-slate-400">
                            Chưa có câu sai
                          </span>
                        )}
                      </div>
                    </div>

                    {sStats.total > 0 && (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              sStats.pending === 0 ? 'bg-emerald-500' : 'bg-sky-500'
                            }`}
                            style={{ width: `${Math.max(subjRate, sStats.mastered > 0 ? 10 : 0)}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-slate-500 tabular-nums shrink-0">
                          {sStats.mastered}/{sStats.total} vững
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Column (8/12): Active Subject Controls + Compact Lesson Cards */}
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-baseline justify-between gap-2 px-0.5">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                Bài học & Câu sai · {activeSubject.name}
              </h2>
            </div>

            {/* Streamlined Subject Action & Filter Toolbar */}
            <div className="game-surface rounded-2xl p-3.5 sm:p-4 space-y-3 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                {/* Unified Status Segmented Tabs with SRS 1-3-7-14d Due Tab */}
                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
                  {(
                    [
                      {
                        id: 'due_srs' as const,
                        label: `Đến hạn ôn (${activeSubjectStats.dueNow})`,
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
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                        statusTab === tab.id
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Single Primary CTA for the Active Subject (Friendly 10-question sprint) */}
                {quickDrillSprintIds.length > 0 ? (
                  <button
                    type="button"
                    onClick={launchSubjectRetry}
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-extrabold shadow-xs whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" />
                    <span>
                      {quickDrillSourceIds.length > QUICK_SPRINT_LIMIT
                        ? `Ôn nhanh ${QUICK_SPRINT_LIMIT} câu`
                        : `Ôn ngay (${quickDrillSprintIds.length} câu)`}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenCatalog(activeSubjectId)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold shadow-xs whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Mở môn {activeSubject.name}</span>
                  </button>
                )}
              </div>

              {/* Conditional Lesson Filter, Mistake-Note Filter & Search Row */}
              {(showLessonFilter || showNoteFilter || showSearchInput) && (
                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  {showLessonFilter && (
                    <div className="flex-1 min-w-0">
                      <label htmlFor="valley-lesson-filter" className="sr-only">
                        Lọc theo bài học
                      </label>
                      <select
                        id="valley-lesson-filter"
                        value={selectedLessonFilterId}
                        onChange={(e) => setSelectedLessonFilterId(e.target.value)}
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:border-sky-600"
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
                    <div className="sm:w-52 shrink-0">
                      <label htmlFor="valley-note-filter" className="sr-only">
                        Lọc theo ghi chú lỗi sai
                      </label>
                      <select
                        id="valley-note-filter"
                        value={noteFilter}
                        onChange={(e) =>
                          setNoteFilter(e.target.value as 'all' | 'has_note' | MistakeReasonTagId)
                        }
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50/50 focus:bg-white text-xs sm:text-sm font-bold text-indigo-950 focus:outline-none focus:border-indigo-500"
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

                  {showSearchInput && (
                    <div className="sm:w-56 relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Tìm câu hỏi, ghi chú..."
                        className="w-full min-h-[38px] pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
                      />
                    </div>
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
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold game-btn-primary whitespace-nowrap cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Luyện {validSelectedIds.length} câu đã chọn</span>
                        </button>

                        <button
                          type="button"
                          onClick={toggleSelectAllVisible}
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-700 whitespace-nowrap cursor-pointer"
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
                          }}
                          className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                        >
                          Xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClearMastered(false)}
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmClearMastered(true)}
                        className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-800 text-xs font-bold text-slate-700 whitespace-nowrap cursor-pointer"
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
                              {/* Compact Lesson Row Header (No long syllabus blurb) */}
                              <div
                                className={`px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70 ${
                                  isExpanded ? 'border-b border-slate-200' : ''
                                }`}
                              >
                                <div className="space-y-0.5 min-w-0">
                                  <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-950 leading-snug">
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
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      launchLessonRetry(
                                        lessonGroup.lessonId,
                                        lessonGroup.lessonTitle,
                                        lessonRetryIds,
                                      )
                                    }
                                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer ${
                                      lessonPendingIds.length > 0
                                        ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 game-btn-amber'
                                        : 'bg-emerald-600 hover:bg-emerald-700 text-white game-btn-emerald'
                                    }`}
                                  >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    <span>
                                      {lessonPendingIds.length > 0
                                        ? `Luyện lại (${lessonPendingIds.length} câu)`
                                        : `Ôn lại (${lessonAllIds.length} câu)`}
                                    </span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => toggleLessonExpanded(lessonGroup.lessonId)}
                                    aria-expanded={isExpanded}
                                    className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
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
                                        className={`p-4 sm:p-5 transition-colors ${
                                          isSelected ? 'bg-sky-50/50' : 'bg-white'
                                        }`}
                                      >
                                        <div className="flex items-start gap-3">
                                          {/* Multi-select Checkbox */}
                                          <button
                                            type="button"
                                            role="checkbox"
                                            aria-checked={isSelected}
                                            aria-label={`Chọn câu ${idx + 1} để luyện tập`}
                                            onClick={() => toggleSelectQuestion(question.id)}
                                            className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                              isSelected
                                                ? 'bg-sky-600 border-sky-600 text-white'
                                                : 'bg-white border-slate-400 hover:border-sky-600'
                                            }`}
                                          >
                                            {isSelected && <Check className="w-3.5 h-3.5" />}
                                          </button>

                                          <div className="flex-1 min-w-0 space-y-2">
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
                                                              className={`inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                                                                active
                                                                  ? 'bg-indigo-600 border-indigo-700 text-white'
                                                                  : 'bg-white border-indigo-200 text-indigo-950 hover:bg-indigo-50'
                                                              }`}
                                                            >
                                                              {active && <Check className="w-3 h-3 shrink-0" />}
                                                              <span>{tag.label}</span>
                                                            </button>
                                                          );
                                                        })}
                                                      </div>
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
                                                    </div>
                                                  )}
                                                </div>
                                              );
                                            })()}

                                            {/* Row Action Controls with 2-Step Safe Delete */}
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
                                                className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                                              >
                                                <Play className="w-3.5 h-3.5" />
                                                <span>Luyện câu này</span>
                                              </button>

                                              <button
                                                type="button"
                                                onClick={() => toggleHintExpanded(question.id)}
                                                className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                                              >
                                                {isHintOpen ? (
                                                  <ChevronUp className="w-3.5 h-3.5" />
                                                ) : (
                                                  <ChevronDown className="w-3.5 h-3.5" />
                                                )}
                                                <span>
                                                  {isHintOpen
                                                    ? 'Ẩn hướng dẫn'
                                                    : 'Hướng dẫn 3 bước'}
                                                </span>
                                              </button>

                                              <button
                                                type="button"
                                                onClick={() =>
                                                  setEditingNoteQuestionId((prev) =>
                                                    prev === question.id ? null : question.id,
                                                  )
                                                }
                                                className={`inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer ${
                                                  hasMistakeNoteContent(mistakeNotes[question.id])
                                                    ? 'border-indigo-300 bg-indigo-50/80 hover:bg-indigo-100 text-indigo-950'
                                                    : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                                                }`}
                                              >
                                                <StickyNote className="w-3.5 h-3.5" />
                                                <span>
                                                  {hasMistakeNoteContent(mistakeNotes[question.id])
                                                    ? 'Sửa ghi chú'
                                                    : 'Ghi chú lỗi sai'}
                                                </span>
                                              </button>

                                              {isPending ? (
                                                <button
                                                  type="button"
                                                  onClick={() => onMarkMastered(question.id)}
                                                  className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                                                >
                                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                                  <span>Đánh dấu đã vững</span>
                                                </button>
                                              ) : (
                                                <button
                                                  type="button"
                                                  onClick={() => onRequeueQuestion(question.id)}
                                                  className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50/70 hover:bg-amber-100 text-amber-950 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                                                >
                                                  <RotateCcw className="w-3.5 h-3.5" />
                                                  <span>Đưa lại cần ôn</span>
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
                                                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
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
                                                    }}
                                                    className="px-2 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                                                  >
                                                    Xóa
                                                  </button>
                                                  <button
                                                    type="button"
                                                    onClick={() => setConfirmDeleteQuestionId(null)}
                                                    className="px-2 py-0.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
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
          </div>
        </section>
      )}
    </div>
  );
};
