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
} from 'lucide-react';
import { getQuestionTypeLabel } from '../../data/questionBank';
import { TRAINING_VALLEY_HERO_URL } from '../../data/subjects';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { PracticeMode, StudyMode, SubjectId } from '../../types/curriculum';
import {
  buildSafeValleyTargetId,
  getWrongBankStats,
  groupWrongQuestionsByTopicAndLesson,
  WrongQuestionBankMap,
} from '../../utils/wrongQuestionBank';
import { useGameSettings } from '../../game/gameSettingsContext';
import { CharacterAvatar } from '../../game/svg/CharacterAvatar';
import { GameProgressBar } from '../../game/ui/GameDesignSystem';

interface TrainingValleyViewProps {
  wrongBank: WrongQuestionBankMap;
  initialSubjectId?: SubjectId;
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

type StatusTab = 'needs_review' | 'mastered' | 'all';

function formatDifficultyLabel(diff: 'co_ban' | 'van_dung' | 'nang_cao'): string {
  if (diff === 'nang_cao') return 'Nâng cao';
  if (diff === 'van_dung') return 'Vận dụng';
  return 'Cơ bản';
}

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
    });
  } catch {
    return '';
  }
}

function truncateTitle(text: string, maxLen = 150): string {
  return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;
}

export const TrainingValleyView: React.FC<TrainingValleyViewProps> = ({
  wrongBank,
  initialSubjectId,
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
    questionMap,
    getSubjectMetaById,
  } = useSharedCurriculum();

  const stats = useMemo(
    () => getWrongBankStats(wrongBank, questionMap),
    [wrongBank, questionMap],
  );

  // Pick a smart default subject: initialSubjectId if it has records, else subject with most pending mistakes
  const defaultSubjectId = useMemo<SubjectId>(() => {
    if (
      initialSubjectId &&
      subjects.some((s) => s.id === initialSubjectId) &&
      (stats.bySubject[initialSubjectId]?.total ?? 0) > 0
    ) {
      return initialSubjectId;
    }
    const ranked = subjects
      .slice()
      .sort((a, b) => {
        const aPending = stats.bySubject[a.id]?.pending ?? 0;
        const bPending = stats.bySubject[b.id]?.pending ?? 0;
        if (bPending !== aPending) return bPending - aPending;
        const aTotal = stats.bySubject[a.id]?.total ?? 0;
        const bTotal = stats.bySubject[b.id]?.total ?? 0;
        return bTotal - aTotal;
      });
    if (ranked[0] && (stats.bySubject[ranked[0].id]?.total ?? 0) > 0) {
      return ranked[0].id;
    }
    return initialSubjectId ?? subjects[0]?.id ?? 'toan';
  }, [initialSubjectId, stats.bySubject, subjects]);

  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>(defaultSubjectId);
  const [statusTab, setStatusTab] = useState<StatusTab>('needs_review');
  const [selectedLessonFilterId, setSelectedLessonFilterId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);
  const [collapsedLessons, setCollapsedLessons] = useState<Record<string, boolean>>({});
  const [expandedHints, setExpandedHints] = useState<Record<string, boolean>>({});
  const [confirmClearMastered, setConfirmClearMastered] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Keep activeSubjectId valid if subjects change
  useEffect(() => {
    if (subjects.length > 0 && !subjects.some((s) => s.id === activeSubjectId)) {
      setActiveSubjectId(subjects[0].id);
    }
  }, [activeSubjectId, subjects]);

  // Reset lesson filter & selection when switching subject or status tab
  useEffect(() => {
    setSelectedLessonFilterId('all');
    setSelectedQuestionIds([]);
    setConfirmClearMastered(false);
  }, [activeSubjectId, statusTab]);

  const activeSubject = getSubjectMetaById(activeSubjectId);
  const activeSubjectStats = stats.bySubject[activeSubjectId] ?? {
    pending: 0,
    mastered: 0,
    total: 0,
  };

  // All grouped topics/lessons for the active subject under current statusTab
  const rawTopicGroups = useMemo(
    () =>
      groupWrongQuestionsByTopicAndLesson(
        wrongBank,
        activeSubjectId,
        statusTab,
        topics,
        lessons,
        questionMap,
      ),
    [activeSubjectId, lessons, questionMap, statusTab, topics, wrongBank],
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

  // Apply lesson filter & keyword search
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
            if (!q) return lg;
            const matchedEntries = lg.entries.filter(
              (entry) =>
                entry.question.prompt.toLowerCase().includes(q) ||
                lg.lessonTitle.toLowerCase().includes(q) ||
                tg.topicTitle.toLowerCase().includes(q) ||
                entry.record.lastSourceTitle.toLowerCase().includes(q),
            );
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
  }, [rawTopicGroups, searchQuery, selectedLessonFilterId]);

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
      wrongBank,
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
  }, [activeSubjectId, lessons, questionMap, topics, wrongBank]);

  // Other subjects that still have pending wrong questions
  const subjectsWithPending = useMemo(
    () =>
      subjects.filter(
        (s) => (stats.bySubject[s.id]?.pending ?? 0) > 0,
      ),
    [stats.bySubject, subjects],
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

  const toggleLessonCollapsed = (lessonId: string) => {
    setCollapsedLessons((prev) => ({ ...prev, [lessonId]: !prev[lessonId] }));
  };

  const toggleHintExpanded = (questionId: string) => {
    setExpandedHints((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const launchSubjectRetry = () => {
    if (activeSubjectPendingIds.length === 0) return;
    onStartPractice({
      mode: 'topic',
      studyMode: 'practice',
      subjectId: activeSubjectId,
      targetId: buildSafeValleyTargetId('subject', activeSubjectId),
      targetTitle: truncateTitle(
        `Thung lũng Rèn luyện — ${activeSubject.name} (${activeSubjectPendingIds.length} câu sai)`,
      ),
      questionIds: activeSubjectPendingIds,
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
      targetTitle: truncateTitle(`Thung lũng Rèn luyện — ${lessonTitle}`),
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
      targetTitle: truncateTitle(`Thung lũng Rèn luyện — ${topicTitle}`),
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
        `Thung lũng Rèn luyện — Tự chọn ${validSelectedIds.length} câu (${activeSubject.name})`,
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
      targetTitle: truncateTitle(`Thung lũng Rèn luyện — Ôn câu sai (${lessonTitle})`),
      questionIds: [questionId],
      shuffleQuestions: true,
      forceShuffleOptions: true,
    });
  };

  const masteryRate =
    stats.totalRecords > 0
      ? Math.round((stats.masteredCount / stats.totalRecords) * 100)
      : 100;

  return (
    <div className="space-y-8 animate-page-reveal">
      {/* Unified Top Return Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 text-base font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Quay lại Bản đồ Vương quốc</span>
        </button>

        <p className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
          {stats.pendingCount} câu cần ôn · {stats.masteredCount} câu đã chinh phục
        </p>
      </div>

      {/* 1. Hero Diorama Banner with Robot Assistant Companion */}
      <section className="relative rounded-3xl overflow-hidden game-hero-frame border-emerald-300 bg-emerald-950">
        <div className="relative min-h-[280px] sm:min-h-[320px] flex items-end">
          {!heroImgFailed ? (
            <img
              src={TRAINING_VALLEY_HERO_URL}
              alt="Thung lũng Rèn luyện — Ngân hàng câu sai riêng"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-800 via-teal-800 to-sky-900" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/55 to-slate-900/20" />

          <div className="relative z-10 w-full p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm sm:text-base font-bold text-emerald-200">
                Training Valley · Thung lũng Rèn luyện · Ngân hàng câu sai riêng của con
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Luyện lại câu sai theo từng môn học và bài học
              </h1>
              <p className="text-base text-slate-100 leading-relaxed max-w-xl">
                Mọi câu trả lời chưa đúng hoặc thiếu ý trong các bài luyện tập và thi thử đều được lưu tự động tại đây. Khi con làm đúng lại, câu đó sẽ chuyển sang trạng thái đã chinh phục.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {activeSubjectPendingIds.length > 0 ? (
                  <button
                    type="button"
                    onClick={launchSubjectRetry}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-base font-extrabold game-btn-amber whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>
                      Luyện {activeSubjectPendingIds.length} câu sai · {activeSubject.name}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenCatalog(activeSubjectId)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white text-base font-bold game-btn-primary whitespace-nowrap cursor-pointer"
                  >
                    <Compass className="w-5 h-5" />
                    <span>Chọn bài mới để luyện</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onBackToMap}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/95 hover:bg-white text-slate-950 text-base font-bold game-btn-secondary whitespace-nowrap cursor-pointer"
                >
                  <span>Về bản đồ</span>
                </button>
              </div>
            </div>

            <div className="hidden lg:flex items-end shrink-0">
              <CharacterAvatar
                character="robot_helper"
                mood={stats.pendingCount > 0 ? 'encouraging' : 'victory'}
                size="lg"
                animated={!settings.reduceMotion}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Column Quantitative KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="game-surface rounded-2xl p-5 space-y-1">
          <p className="text-sm font-bold text-slate-600">Câu sai cần ôn lại</p>
          <p className="font-mono text-3xl font-extrabold text-rose-700 tabular-nums">
            {stats.pendingCount}
          </p>
          <p className="text-xs font-medium text-slate-600">
            Ưu tiên luyện lại để vững kiến thức
          </p>
        </div>

        <div className="game-surface rounded-2xl p-5 space-y-1">
          <p className="text-sm font-bold text-slate-600">Câu đã chinh phục</p>
          <p className="font-mono text-3xl font-extrabold text-emerald-700 tabular-nums">
            {stats.masteredCount}
          </p>
          <p className="text-xs font-medium text-slate-600">
            Đã làm đúng lại sau khi rèn luyện
          </p>
        </div>

        <div className="game-surface rounded-2xl p-5 space-y-1">
          <p className="text-sm font-bold text-slate-600">Môn cần rèn luyện</p>
          <p className="font-mono text-3xl font-extrabold text-slate-950 tabular-nums">
            {subjectsWithPending.length} / {subjects.length}
          </p>
          <p className="text-xs font-medium text-slate-600">
            Phân loại tự động theo chuyên đề & bài học
          </p>
        </div>

        <div className="game-surface rounded-2xl p-5 space-y-2">
          <p className="text-sm font-bold text-slate-600">Tỉ lệ khắc phục lỗi</p>
          <p className="font-mono text-3xl font-extrabold text-sky-800 tabular-nums">
            {masteryRate}%
          </p>
          <GameProgressBar percent={masteryRate} barClassName="bg-emerald-600" />
        </div>
      </section>

      {/* 3. Global Empty State (No wrong questions recorded anywhere yet) */}
      {stats.totalRecords === 0 ? (
        <section className="game-surface rounded-3xl p-8 sm:p-12 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>
          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
              Ngân hàng câu sai của con đang hoàn toàn trống!
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              Chưa có câu hỏi nào bị làm sai. Hãy chọn một hòn đảo môn học để làm bài luyện tập hoặc thử sức Đấu trường thi thử — nếu có câu nào chưa chính xác, hệ thống sẽ tự động gom về Thung lũng Rèn luyện theo đúng môn học và bài học để con ôn lại dễ dàng.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenCatalog()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-base font-bold game-btn-primary cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
              <span>Mở mục lục bài học</span>
            </button>
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white border-2 border-slate-300 hover:bg-slate-50 text-slate-900 text-base font-bold cursor-pointer"
            >
              <Compass className="w-5 h-5" />
              <span>Về bản đồ thế giới</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* 4. Subject & Lesson Filter Controls */}
          <section className="game-surface rounded-3xl p-5 sm:p-6 space-y-5">
            {/* Subject Selector Row */}
            <div className="space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                  1. Chọn môn học cần rèn luyện
                </h2>
                <span className="text-sm font-medium text-slate-600 tabular-nums">
                  Đang xem: <strong className="text-slate-950">{activeSubject.name}</strong> ·{' '}
                  {activeSubjectStats.pending} cần ôn · {activeSubjectStats.mastered} đã chinh phục
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {subjects.map((subj) => {
                  const sStats = stats.bySubject[subj.id] ?? {
                    pending: 0,
                    mastered: 0,
                    total: 0,
                  };
                  const isActive = subj.id === activeSubjectId;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => setActiveSubjectId(subj.id)}
                      className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : sStats.pending > 0
                            ? 'bg-white border-rose-300 text-slate-900 hover:bg-rose-50'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span>{subj.name}</span>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive
                            ? 'text-amber-300'
                            : sStats.pending > 0
                              ? 'text-rose-700 font-extrabold'
                              : 'text-slate-500'
                        }`}
                      >
                        {sStats.pending > 0
                          ? `(${sStats.pending})`
                          : sStats.mastered > 0
                            ? `(${sStats.mastered} vững)`
                            : '(0)'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Status Tabs + Lesson Filter + Search */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
              {/* Status Segmented Tabs */}
              <div className="lg:col-span-5 flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
                {(
                  [
                    {
                      id: 'needs_review' as const,
                      label: `Cần ôn lại (${activeSubjectStats.pending})`,
                    },
                    {
                      id: 'mastered' as const,
                      label: `Đã chinh phục (${activeSubjectStats.mastered})`,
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
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                      statusTab === tab.id
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Lesson Dropdown Filter */}
              <div className="lg:col-span-4">
                <label htmlFor="valley-lesson-filter" className="sr-only">
                  Lọc theo bài học
                </label>
                <select
                  id="valley-lesson-filter"
                  value={selectedLessonFilterId}
                  onChange={(e) => setSelectedLessonFilterId(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-slate-300 bg-white text-sm font-bold text-slate-900 focus:outline-none focus:border-sky-600"
                >
                  <option value="all">
                    Tất cả bài học ({availableLessonOptions.length} bài có câu lưu)
                  </option>
                  {availableLessonOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.title} ({opt.count} câu)
                    </option>
                  ))}
                </select>
              </div>

              {/* Search Box */}
              <div className="lg:col-span-3 relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm câu hỏi, bài học..."
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl border-2 border-slate-300 bg-white text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
                />
              </div>
            </div>

            {/* Bulk Selection & Quick Launch Bar */}
            {visibleQuestionIds.length > 0 && (
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleSelectAllVisible}
                    className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-sm font-bold text-slate-800 whitespace-nowrap cursor-pointer"
                  >
                    <span
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                        validSelectedIds.length === visibleQuestionIds.length &&
                        visibleQuestionIds.length > 0
                          ? 'bg-sky-600 border-sky-600 text-white'
                          : 'border-slate-400 bg-white'
                      }`}
                    >
                      {validSelectedIds.length === visibleQuestionIds.length &&
                        visibleQuestionIds.length > 0 && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span>
                      {validSelectedIds.length === visibleQuestionIds.length
                        ? `Bỏ chọn tất cả (${visibleQuestionIds.length} câu)`
                        : `Chọn tất cả đang hiển thị (${visibleQuestionIds.length} câu)`}
                    </span>
                  </button>

                  {validSelectedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={launchCustomSelectedRetry}
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold game-btn-primary whitespace-nowrap cursor-pointer"
                    >
                      <Play className="w-4 h-4" />
                      <span>Luyện {validSelectedIds.length} câu đã chọn</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeSubjectStats.mastered > 0 && statusTab !== 'needs_review' && (
                    confirmClearMastered ? (
                      <div className="inline-flex items-center gap-2">
                        <span className="text-xs font-bold text-rose-800">
                          Xóa {activeSubjectStats.mastered} câu đã chinh phục của môn này?
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onClearMastered(activeSubjectId);
                            setConfirmClearMastered(false);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                        >
                          Xác nhận xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClearMastered(false)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmClearMastered(true)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-800 text-xs sm:text-sm font-bold text-slate-700 whitespace-nowrap cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Dọn câu đã chinh phục</span>
                      </button>
                    )
                  )}
                </div>
              </div>
            )}
          </section>

          {/* 5. Grouped Topic -> Lesson Wrong Questions List */}
          {filteredTopicGroups.length === 0 ? (
            <section className="game-surface rounded-3xl p-8 sm:p-10 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="max-w-lg mx-auto space-y-1.5">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
                  {searchQuery.trim()
                    ? 'Không tìm thấy câu hỏi phù hợp với từ khóa'
                    : statusTab === 'needs_review'
                      ? `Môn ${activeSubject.name} không còn câu sai nào cần ôn!`
                      : statusTab === 'mastered'
                        ? `Môn ${activeSubject.name} chưa có câu nào được đánh dấu đã chinh phục.`
                        : `Môn ${activeSubject.name} hiện chưa có câu sai nào được lưu.`}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {searchQuery.trim()
                    ? 'Thử xóa từ khóa tìm kiếm hoặc chọn "Tất cả bài học" để xem lại toàn bộ danh sách.'
                    : subjectsWithPending.length > 0 &&
                        !subjectsWithPending.some((s) => s.id === activeSubjectId)
                      ? 'Con có thể chuyển sang các môn khác đang có câu sai cần ôn hoặc luyện thêm bài mới.'
                      : 'Con có thể mở mục lục môn này để chinh phục thêm bài học và bộ đề mới.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedLessonFilterId('all');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold cursor-pointer"
                  >
                    Xóa bộ lọc tìm kiếm
                  </button>
                )}

                {statusTab === 'needs_review' && activeSubjectStats.mastered > 0 && (
                  <button
                    type="button"
                    onClick={() => setStatusTab('mastered')}
                    className="px-5 py-2.5 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 text-sm font-bold cursor-pointer"
                  >
                    Xem {activeSubjectStats.mastered} câu đã chinh phục
                  </button>
                )}

                {subjectsWithPending
                  .filter((s) => s.id !== activeSubjectId)
                  .slice(0, 3)
                  .map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setActiveSubjectId(s.id);
                        setStatusTab('needs_review');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-50 border-2 border-amber-300 hover:bg-amber-100 text-amber-950 text-sm font-bold cursor-pointer"
                    >
                      <span>
                        Ôn {s.name} ({stats.bySubject[s.id]?.pending ?? 0} câu)
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ))}

                <button
                  type="button"
                  onClick={() => onOpenCatalog(activeSubjectId)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white border-2 border-slate-300 hover:bg-slate-50 text-slate-900 text-sm font-bold cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Mở mục lục {activeSubject.name}</span>
                </button>
              </div>
            </section>
          ) : (
            <div className="space-y-8">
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
                  <section key={topicGroup.topicId} className="space-y-4">
                    {/* Topic Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
                      <div className="space-y-1">
                        <p className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
                          Chuyên đề · {topicGroup.lessons.length} bài học ·{' '}
                          {topicGroup.pendingCount} câu cần ôn
                          {topicGroup.masteredCount > 0
                            ? ` · ${topicGroup.masteredCount} đã chinh phục`
                            : ''}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
                          {topicGroup.topicTitle}
                        </h3>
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
                          className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-white border-2 border-slate-300 hover:border-sky-500 hover:bg-sky-50 text-slate-900 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Layers className="w-4 h-4 text-sky-700" />
                          <span>Luyện cả chuyên đề ({topicRetryIds.length} câu)</span>
                        </button>
                      )}
                    </div>

                    {/* Lesson Cards inside this Topic */}
                    <div className="space-y-4">
                      {topicGroup.lessons.map((lessonGroup) => {
                        const isCollapsed = Boolean(collapsedLessons[lessonGroup.lessonId]);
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
                            {/* Lesson Header */}
                            <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/70 border-b border-slate-200">
                              <div className="space-y-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
                                  <span
                                    className={
                                      lessonGroup.pendingCount > 0
                                        ? 'text-rose-700'
                                        : 'text-emerald-700'
                                    }
                                  >
                                    {lessonGroup.pendingCount > 0
                                      ? `${lessonGroup.pendingCount} câu cần ôn lại`
                                      : `${lessonGroup.masteredCount} câu đã chinh phục`}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>Tổng {lessonGroup.totalWrongAttempts} lượt sai</span>
                                </div>
                                <h4 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                                  {lessonGroup.lessonTitle}
                                </h4>
                                {lessonGroup.lessonSummary && (
                                  <p className="text-sm text-slate-600 line-clamp-2">
                                    {lessonGroup.lessonSummary}
                                  </p>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    launchLessonRetry(
                                      lessonGroup.lessonId,
                                      lessonGroup.lessonTitle,
                                      lessonRetryIds,
                                    )
                                  }
                                  className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm sm:text-base font-bold whitespace-nowrap cursor-pointer ${
                                    lessonPendingIds.length > 0
                                      ? 'bg-amber-500 hover:bg-amber-600 text-white game-btn-amber'
                                      : 'bg-emerald-600 hover:bg-emerald-700 text-white game-btn-emerald'
                                  }`}
                                >
                                  <RotateCcw className="w-4 h-4" />
                                  <span>
                                    {lessonPendingIds.length > 0
                                      ? `Luyện lại bài học (${lessonPendingIds.length} câu)`
                                      : `Ôn lại bài học (${lessonAllIds.length} câu)`}
                                  </span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => toggleLessonCollapsed(lessonGroup.lessonId)}
                                  aria-expanded={!isCollapsed}
                                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold whitespace-nowrap cursor-pointer"
                                >
                                  {isCollapsed ? (
                                    <>
                                      <ChevronDown className="w-4 h-4" />
                                      <span>Hiện {lessonGroup.entries.length} câu</span>
                                    </>
                                  ) : (
                                    <>
                                      <ChevronUp className="w-4 h-4" />
                                      <span>Thu gọn</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>

                            {/* Individual Wrong Questions inside this Lesson */}
                            {!isCollapsed && (
                              <div className="divide-y divide-slate-200">
                                {lessonGroup.entries.map(({ record, question }, idx) => {
                                  const isSelected = selectedSet.has(question.id);
                                  const isHintOpen = Boolean(expandedHints[question.id]);
                                  const isPending = record.status === 'needs_review';

                                  return (
                                    <div
                                      key={question.id}
                                      className={`p-5 sm:p-6 transition-colors ${
                                        isSelected ? 'bg-sky-50/50' : 'bg-white'
                                      }`}
                                    >
                                      <div className="flex items-start gap-3.5">
                                        {/* Multi-select Checkbox */}
                                        <button
                                          type="button"
                                          role="checkbox"
                                          aria-checked={isSelected}
                                          aria-label={`Chọn câu ${idx + 1} để luyện tập`}
                                          onClick={() => toggleSelectQuestion(question.id)}
                                          className={`mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                            isSelected
                                              ? 'bg-sky-600 border-sky-600 text-white'
                                              : 'bg-white border-slate-400 hover:border-sky-600'
                                          }`}
                                        >
                                          {isSelected && <Check className="w-4 h-4" />}
                                        </button>

                                        <div className="flex-1 min-w-0 space-y-2.5">
                                          {/* Clean Unboxed Metadata Line */}
                                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-bold tabular-nums">
                                            {isPending ? (
                                              <span className="inline-flex items-center gap-1 text-rose-700">
                                                <AlertCircle className="w-4 h-4 shrink-0" />
                                                <span>
                                                  {record.lastStatus === 'partial'
                                                    ? 'Thiếu ý · Cần ôn lại'
                                                    : 'Cần ôn lại'}
                                                </span>
                                              </span>
                                            ) : (
                                              <span className="inline-flex items-center gap-1 text-emerald-700">
                                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                                <span>Đã chinh phục</span>
                                              </span>
                                            )}
                                            <span className="text-slate-400" aria-hidden="true">
                                              ·
                                            </span>
                                            <span className="text-slate-700">
                                              Sai {record.wrongCount} lần
                                            </span>
                                            <span className="text-slate-400" aria-hidden="true">
                                              ·
                                            </span>
                                            <span className="text-slate-600">
                                              {getQuestionTypeLabel(question.type, question.subjectId)}
                                            </span>
                                            <span className="text-slate-400" aria-hidden="true">
                                              ·
                                            </span>
                                            <span className="text-slate-600">
                                              {formatDifficultyLabel(question.difficulty)}
                                            </span>
                                            {record.lastWrongAtIso && (
                                              <>
                                                <span
                                                  className="text-slate-400"
                                                  aria-hidden="true"
                                                >
                                                  ·
                                                </span>
                                                <span className="text-slate-500 font-medium">
                                                  Gần nhất: {formatShortDate(record.lastWrongAtIso)}
                                                </span>
                                              </>
                                            )}
                                          </div>

                                          {/* Question Prompt Preview */}
                                          <p className="text-base sm:text-lg font-bold text-slate-950 leading-snug whitespace-pre-line">
                                            {question.prompt}
                                          </p>

                                          {/* Subtle Context Indicators (Audio / Image / Source Exam) */}
                                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
                                            <span>Nguồn: {record.lastSourceTitle}</span>
                                            {question.imageUrl && (
                                              <span className="inline-flex items-center gap-1 text-sky-800 font-semibold">
                                                <ImageIcon className="w-3.5 h-3.5" />
                                                <span>Có hình minh họa</span>
                                              </span>
                                            )}
                                            {(question.audioUrl || question.audioScript) && (
                                              <span className="inline-flex items-center gap-1 text-indigo-800 font-semibold">
                                                <Volume2 className="w-3.5 h-3.5" />
                                                <span>Có bài nghe</span>
                                              </span>
                                            )}
                                          </div>

                                          {/* Row Action Controls */}
                                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                            <button
                                              type="button"
                                              onClick={() =>
                                                launchSingleQuestionRetry(
                                                  lessonGroup.lessonId,
                                                  lessonGroup.lessonTitle,
                                                  question.id,
                                                )
                                              }
                                              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold whitespace-nowrap cursor-pointer"
                                            >
                                              <Play className="w-3.5 h-3.5" />
                                              <span>Luyện riêng câu này</span>
                                            </button>

                                            <button
                                              type="button"
                                              onClick={() => toggleHintExpanded(question.id)}
                                              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold whitespace-nowrap cursor-pointer"
                                            >
                                              {isHintOpen ? (
                                                <ChevronUp className="w-4 h-4" />
                                              ) : (
                                                <ChevronDown className="w-4 h-4" />
                                              )}
                                              <span>
                                                {isHintOpen
                                                  ? 'Ẩn hướng dẫn 3 bước'
                                                  : 'Xem hướng dẫn 3 bước'}
                                              </span>
                                            </button>

                                            {isPending ? (
                                              <button
                                                type="button"
                                                onClick={() => onMarkMastered(question.id)}
                                                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 text-sm font-bold whitespace-nowrap cursor-pointer"
                                              >
                                                <CheckCircle2 className="w-4 h-4" />
                                                <span>Đánh dấu đã vững</span>
                                              </button>
                                            ) : (
                                              <button
                                                type="button"
                                                onClick={() => onRequeueQuestion(question.id)}
                                                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50/70 hover:bg-amber-100 text-amber-950 text-sm font-bold whitespace-nowrap cursor-pointer"
                                              >
                                                <RotateCcw className="w-4 h-4" />
                                                <span>Đưa lại vào cần ôn</span>
                                              </button>
                                            )}

                                            <button
                                              type="button"
                                              onClick={() => onRemoveQuestion(question.id)}
                                              aria-label="Xóa khỏi ngân hàng câu sai"
                                              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl text-slate-500 hover:text-rose-700 hover:bg-rose-50 text-sm font-bold whitespace-nowrap cursor-pointer"
                                            >
                                              <Trash2 className="w-4 h-4" />
                                              <span>Xóa</span>
                                            </button>
                                          </div>

                                          {/* Expandable 3-Step Solution Deck */}
                                          {isHintOpen && (
                                            <div className="pt-3 mt-2 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-slate-800">
                                              <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5">
                                                <p className="font-bold text-amber-950 mb-1">
                                                  Bước 1: Định hướng
                                                </p>
                                                <p className="leading-relaxed whitespace-pre-line">
                                                  {question.hints.step1}
                                                </p>
                                              </div>
                                              <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5">
                                                <p className="font-bold text-amber-950 mb-1">
                                                  Bước 2: Phương pháp
                                                </p>
                                                <p className="leading-relaxed whitespace-pre-line">
                                                  {question.hints.step2}
                                                </p>
                                              </div>
                                              <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3.5">
                                                <p className="font-bold text-emerald-950 mb-1">
                                                  Bước 3: Lời giải chi tiết
                                                </p>
                                                <p className="leading-relaxed whitespace-pre-line">
                                                  {question.hints.step3}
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
        </>
      )}
    </div>
  );
};
