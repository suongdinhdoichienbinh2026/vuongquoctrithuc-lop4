import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Cloud,
  HardDrive,
  Play,
  Trash2,
  Eye,
  RefreshCw,
  RotateCcw,
  Star,
  Award,
  Sparkles,
  Check,
  Lock,
  Edit3,
  History,
  BookOpen,
  ShieldCheck,
  Target,
  MessageSquareText,
  CheckCircle2,
  Clock,
  Printer,
  Copy,
  AlertTriangle,
  Flame,
} from 'lucide-react';
import { PROGRESS_HALL_HERO_URL } from '../../data/subjects';
import { useAuth } from '../../firebase/authContext';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { fetchCloudSessions } from '../../firebase/progressService';
import { fetchMyStudentAnswers } from '../../firebase/sharedDbService';
import { StudentAnswerRecord } from '../../firebase/sharedDbTypes';
import { SavedSession } from '../../types/curriculum';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { shouldShowPointsForMode } from '../../utils/gradingEngine';
import {
  buildLearningReportFromSessions,
  buildParentZaloSummaryText,
} from '../../utils/learningReportBuilder';
import { LearningReportModal } from '../reports/LearningReportModal';
import { useGameSettings } from '../../game/gameSettingsContext';
import { useGamification } from '../../game/gamification/gamificationContext';
import {
  ACHIEVEMENT_GROUP_LABELS,
  COSMETIC_CATALOG,
} from '../../game/gamification/gamificationDefaults';
import { getAchievementProgressValue } from '../../game/gamification/gamificationEngine';
import {
  AccessorySlot,
  AchievementGroup,
  OutfitVariant,
  PetSlot,
} from '../../game/gamification/gamificationTypes';
import { getKingdomTheme } from '../../game/kingdomThemes';
import { CharacterAvatar } from '../../game/svg/CharacterAvatar';
import { AchievementBadgeSvg, Trophy3DSvg } from '../../game/svg/GameArtAssets';
import { GameProgressBar } from '../../game/ui/GameDesignSystem';
import {
  buildSemesterLookupMaps,
  getSemesterFilterLabel,
  matchesSemesterFilter,
  ReportSemesterFilter,
  resolveAttemptSemester,
} from '../../utils/semesterUtils';
import {
  DAILY_GOAL_PRESETS,
  computeStudyHabitSummary,
  loadDailyGoalMinutes,
  saveDailyGoalMinutes,
} from '../../utils/studyHabitTracker';

interface ProgressViewProps {
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  pendingWrongCount: number;
  selectedSemester: ReportSemesterFilter;
  onSelectSemester: (semester: ReportSemesterFilter) => void;
  onResumeSession: (session: SavedSession) => void;
  onViewCompletedSummary: (session: SavedSession) => void;
  onDeleteDraft: (sessionId: string) => Promise<void>;
  onOpenCatalog: () => void;
  onOpenValley: () => void;
  onBackToMap?: () => void;
}

type ProfileTabId =
  | 'badges'
  | 'wardrobe'
  | 'missions_levels'
  | 'subjects_exams'
  | 'essay_feedback'
  | 'xp_history'
  | 'sessions';

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

function getEssayKindLabel(payload: Record<string, unknown>): string {
  const kind = typeof payload.kind === 'string' ? payload.kind : '';
  if (kind === 'word_problem') return 'Giải toán có lời văn';
  if (kind === 'convenient_calc') return 'Tính bằng cách thuận tiện';
  return 'Bài viết tự luận';
}

function formatStudentAnswerPayload(payload: Record<string, unknown>): string {
  const kind = typeof payload.kind === 'string' ? payload.kind : '';
  if (kind === 'essay') {
    const text = typeof payload.text === 'string' ? payload.text.trim() : '';
    return text || '(Học sinh chưa nhập nội dung)';
  }
  if (kind === 'word_problem') {
    const parts: string[] = [];
    if (typeof payload.solutionText === 'string' && payload.solutionText.trim()) {
      parts.push(`Lời giải:\n${payload.solutionText.trim()}`);
    }
    if (typeof payload.finalAnswer === 'string' && payload.finalAnswer.trim()) {
      parts.push(`Đáp số: ${payload.finalAnswer.trim()}`);
    }
    return parts.join('\n\n') || '(Chưa nhập lời giải)';
  }
  if (kind === 'convenient_calc') {
    const parts: string[] = [];
    if (Array.isArray(payload.steps)) {
      const steps = payload.steps
        .map((s) => String(s ?? '').trim())
        .filter(Boolean);
      if (steps.length > 0) {
        parts.push(steps.map((s, idx) => `Bước ${idx + 1}: ${s}`).join('\n'));
      }
    }
    if (typeof payload.finalAnswer === 'string' && payload.finalAnswer.trim()) {
      parts.push(`Kết quả cuối: ${payload.finalAnswer.trim()}`);
    }
    return parts.join('\n') || '(Chưa nhập các bước tính)';
  }
  if (typeof payload.text === 'string' && payload.text.trim()) {
    return payload.text.trim();
  }
  return '(Đã nộp bài trên hệ thống)';
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  sessions,
  wrongBank,
  pendingWrongCount,
  selectedSemester,
  onSelectSemester,
  onResumeSession,
  onViewCompletedSummary,
  onDeleteDraft,
  onOpenCatalog,
  onOpenValley,
  onBackToMap,
}) => {
  const { user, enrollment, isOwner } = useAuth();
  const { settings } = useGameSettings();
  const {
    state: gState,
    levelDefinitions,
    achievementDefinitions,
    levelProgress,
    availableStars,
    storageMode,
    updateNickname,
    computeMetrics,
    getMissions,
    unlockCosmetic,
    equipCosmetic,
  } = useGamification();
  const {
    subjects: SUBJECTS,
    exams: EXAMS,
    topics: TOPICS,
    lessons: LESSONS,
    questionMap,
    getSubjectMetaById: getSubjectMeta,
  } = useSharedCurriculum();

  const semesterLookup = useMemo(
    () => buildSemesterLookupMaps({ exams: EXAMS, topics: TOPICS, lessons: LESSONS }),
    [EXAMS, TOPICS, LESSONS],
  );

  const [activeTab, setActiveTab] = useState<ProfileTabId>('badges');
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(gState.profile.displayName);
  const [shopFeedback, setShopFeedback] = useState<string | null>(null);
  const [cloudCount, setCloudCount] = useState<number | null>(null);
  const [isRefreshingCloud, setIsRefreshingCloud] = useState(false);
  const [myEssayAnswers, setMyEssayAnswers] = useState<StudentAnswerRecord[]>([]);
  const [loadingEssays, setLoadingEssays] = useState(false);
  const [essayFilter, setEssayFilter] = useState<'all' | 'graded' | 'pending'>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [copiedZaloQuick, setCopiedZaloQuick] = useState(false);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(() =>
    loadDailyGoalMinutes(),
  );

  const studyHabit = useMemo(
    () => computeStudyHabitSummary(sessions, dailyGoalMinutes),
    [sessions, dailyGoalMinutes],
  );

  const handleChangeDailyGoalMinutes = (nextMinutes: number) => {
    setDailyGoalMinutes(saveDailyGoalMinutes(nextMinutes));
  };

  useEffect(() => {
    setNameInput(gState.profile.displayName);
  }, [gState.profile.displayName]);

  const scopedSessions = useMemo(() => {
    if (selectedSemester === 'all') return sessions;
    return sessions.filter((s) => {
      const resolved = resolveAttemptSemester(
        { targetId: s.targetId, targetType: s.mode, title: s.targetTitle },
        semesterLookup,
      );
      const effectiveSem = resolved === 'unknown' ? 'hk1' : resolved;
      return matchesSemesterFilter(effectiveSem, selectedSemester);
    });
  }, [selectedSemester, semesterLookup, sessions]);

  const scopedExams = useMemo(() => {
    if (selectedSemester === 'all') return EXAMS;
    return EXAMS.filter((ex) => (ex.semester ?? 'hk1') === selectedSemester);
  }, [EXAMS, selectedSemester]);

  const drafts = useMemo(
    () => scopedSessions.filter((s) => s.status === 'in_progress'),
    [scopedSessions],
  );
  const completed = useMemo(
    () => scopedSessions.filter((s) => s.status === 'completed'),
    [scopedSessions],
  );
  const perfectCount = useMemo(
    () => completed.filter((s) => s.accuracyPercent === 100).length,
    [completed],
  );

  const metrics = useMemo(
    () => computeMetrics(sessions, wrongBank),
    [computeMetrics, sessions, wrongBank],
  );
  const missions = useMemo(
    () => getMissions(sessions, wrongBank),
    [getMissions, sessions, wrongBank],
  );

  const activeAchievements = useMemo(
    () =>
      achievementDefinitions.filter(
        (a) => a.isActive && a.status === 'published',
      ),
    [achievementDefinitions],
  );
  const unlockedBadgeCount = useMemo(
    () =>
      activeAchievements.filter((a) => Boolean(gState.playerAchievements[a.id]))
        .length,
    [activeAchievements, gState.playerAchievements],
  );

  const conqueredExams = useMemo(() => {
    const examSessions = completed.filter((s) => s.mode === 'exam');
    const byTarget = new Map<
      string,
      { bestPercent: number; attempts: number; lastIso: string; title: string; subjectId: string }
    >();
    for (const s of examSessions) {
      const prev = byTarget.get(s.targetId);
      if (!prev) {
        byTarget.set(s.targetId, {
          bestPercent: s.accuracyPercent,
          attempts: 1,
          lastIso: s.updatedAtIso,
          title: s.targetTitle,
          subjectId: s.subjectId,
        });
      } else {
        byTarget.set(s.targetId, {
          ...prev,
          bestPercent: Math.max(prev.bestPercent, s.accuracyPercent),
          attempts: prev.attempts + 1,
          lastIso: s.updatedAtIso > prev.lastIso ? s.updatedAtIso : prev.lastIso,
        });
      }
    }
    return Array.from(byTarget.entries()).map(([id, info]) => ({ id, ...info }));
  }, [completed]);

  const gradedEssayCount = useMemo(
    () => myEssayAnswers.filter((a) => a.status === 'teacher_graded').length,
    [myEssayAnswers],
  );
  const pendingEssayCount = myEssayAnswers.length - gradedEssayCount;
  const filteredEssayAnswers = useMemo(() => {
    if (essayFilter === 'graded') {
      return myEssayAnswers.filter((a) => a.status === 'teacher_graded');
    }
    if (essayFilter === 'pending') {
      return myEssayAnswers.filter((a) => a.status !== 'teacher_graded');
    }
    return myEssayAnswers;
  }, [essayFilter, myEssayAnswers]);

  const liveReport = useMemo(() => {
    return buildLearningReportFromSessions({
      studentName:
        enrollment?.studentName ||
        gState.profile.displayName ||
        user?.displayName ||
        'Chiến binh Tri Thức',
      className: enrollment?.className || 'Lớp 4',
      email: user?.email || '',
      sessions,
      wrongBank,
      level: levelProgress.currentLevelDef.level,
      totalXp: levelProgress.totalXp,
      studyDays: gState.profile.activeStudyDates.length,
      essayGradedCount: gradedEssayCount,
      essayPendingCount: pendingEssayCount,
      semester: selectedSemester,
      semesterLookup,
      topics: TOPICS,
      lessons: LESSONS,
      questionMap,
    });
  }, [
    enrollment?.studentName,
    enrollment?.className,
    gState.profile.displayName,
    gState.profile.activeStudyDates.length,
    user?.displayName,
    user?.email,
    sessions,
    wrongBank,
    levelProgress.currentLevelDef.level,
    levelProgress.totalXp,
    gradedEssayCount,
    pendingEssayCount,
    selectedSemester,
    semesterLookup,
    TOPICS,
    LESSONS,
    questionMap,
  ]);

  const learningReport = showReportModal ? liveReport : null;

  const handleCopyZaloQuick = async () => {
    const text = buildParentZaloSummaryText(liveReport);
    let copied = false;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedZaloQuick(true);
      setTimeout(() => setCopiedZaloQuick(false), 2500);
    }
  };

  const essaysLoadedForUidRef = useRef<string | null>(null);

  const loadEssaysLazy = async (forceRefresh = false) => {
    if (!user || !user.emailVerified) return;
    setLoadingEssays(true);
    try {
      const essays = await fetchMyStudentAnswers(user.uid, forceRefresh);
      setMyEssayAnswers(essays);
      essaysLoadedForUidRef.current = user.uid;
    } catch {
      // keep existing state on transient error
    } finally {
      setLoadingEssays(false);
    }
  };

  const refreshCloud = async (forceRefresh = false) => {
    if (!user || !user.emailVerified) return;
    setIsRefreshingCloud(true);
    setLoadingEssays(true);
    try {
      const [list, essays] = await Promise.all([
        fetchCloudSessions(forceRefresh),
        fetchMyStudentAnswers(user.uid, forceRefresh),
      ]);
      setCloudCount(list.length);
      setMyEssayAnswers(essays);
      essaysLoadedForUidRef.current = user.uid;
    } catch {
      setCloudCount(null);
    } finally {
      setIsRefreshingCloud(false);
      setLoadingEssays(false);
    }
  };

  // ZERO-READ MOUNT: If sessions are already hydrated locally (IndexedDB / localStorage),
  // reuse them directly instead of querying Firestore on every visit to ProgressView.
  // Only fetch from Firestore when the device has 0 local sessions.
  useEffect(() => {
    if (user && user.emailVerified) {
      if (sessions.length > 0) {
        setCloudCount(sessions.length);
      } else {
        setIsRefreshingCloud(true);
        void fetchCloudSessions(false)
          .then((list) => setCloudCount(list.length))
          .catch(() => setCloudCount(null))
          .finally(() => setIsRefreshingCloud(false));
      }
    } else {
      setCloudCount(null);
      setMyEssayAnswers([]);
      essaysLoadedForUidRef.current = null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid, user?.emailVerified]);

  // LAZY ESSAYS: Only read studentAnswers when the student actually opens the Essay Feedback tab.
  useEffect(() => {
    if (
      activeTab === 'essay_feedback' &&
      user &&
      user.emailVerified &&
      essaysLoadedForUidRef.current !== user.uid
    ) {
      void loadEssaysLazy(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, user?.uid, user?.emailVerified]);

  const handleSaveNickname = (e: React.FormEvent) => {
    e.preventDefault();
    updateNickname(nameInput);
    setEditingName(false);
  };

  const handleUnlockCosmetic = (id: string, title: string) => {
    const res = unlockCosmetic(id);
    if (res.ok) {
      setShopFeedback(`Đã mở khóa thành công "${title}"! Con có thể trang bị ngay bên dưới.`);
    } else if (res.error) {
      setShopFeedback(res.error);
    }
  };

  const tabs: { id: ProfileTabId; label: string; count?: string }[] = [
    {
      id: 'badges',
      label: 'Huy hiệu',
      count: `${unlockedBadgeCount}/${activeAchievements.length}`,
    },
    { id: 'wardrobe', label: 'Kho Sao & Trang trí', count: `${availableStars} ★` },
    { id: 'missions_levels', label: 'Nhiệm vụ & 8 Cấp bậc' },
    { id: 'subjects_exams', label: 'Môn học & Bộ đề', count: `${conqueredExams.length}` },
    {
      id: 'essay_feedback',
      label: 'Nhận xét tự luận',
      count:
        gradedEssayCount > 0
          ? `${gradedEssayCount} đã chấm`
          : `${myEssayAnswers.length}`,
    },
    { id: 'xp_history', label: 'Nhật ký XP', count: `${gState.transactions.length}` },
    { id: 'sessions', label: 'Bài dở & Lịch sử', count: `${drafts.length + completed.length}` },
  ];

  const groupOrder: AchievementGroup[] = [
    'knowledge',
    'study',
    'progress',
    'exploration',
  ];

  return (
    <div className="space-y-7 animate-page-reveal">
      {/* Unified Top Return Breadcrumb + HK1/HK2 Semester Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {onBackToMap ? (
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-2 text-base font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Quay lại Bản đồ Vương quốc</span>
          </button>
        ) : (
          <p className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
            Hồ sơ Chiến binh · Cấp {levelProgress.currentLevelDef.level} ·{' '}
            {levelProgress.totalXp.toLocaleString('vi-VN')} XP
          </p>
        )}

        <div
          className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200 shadow-xs"
          role="group"
          aria-label="Lọc thành tích theo học kì"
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
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Cohesive 3D Hall of Achievements Profile Hero Header */}
      <section className="relative rounded-3xl overflow-hidden game-hero-frame bg-slate-900">
        {!heroImgFailed ? (
          <img
            src={PROGRESS_HALL_HERO_URL}
            alt="Đảo Thành tích & Huy hiệu — Vương Quốc Tri Thức"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-sky-900 via-indigo-900 to-slate-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-900/76 to-slate-950/55" />

        <div className="relative z-10 p-6 sm:p-8 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start gap-5 flex-1 min-w-0">
            <div className="flex flex-col items-center shrink-0">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-white/94 backdrop-blur-xs border-2 border-white flex items-center justify-center overflow-hidden shadow-lg">
                <CharacterAvatar
                  character={settings.heroAvatar}
                  mood={perfectCount > 0 ? 'victory' : 'happy'}
                  size="lg"
                  outfitVariant={gState.profile.equippedOutfit}
                  accessorySlot={gState.profile.equippedAccessory}
                  petSlot={gState.profile.equippedPet}
                  animated={!settings.reduceMotion}
                  className="w-28 h-28 sm:w-32 sm:h-32"
                />
              </div>
            </div>

            <div className="space-y-3 flex-1 min-w-0 text-white">
              {/* Warrior Name / Editable Nickname */}
              <div className="flex flex-wrap items-center gap-2.5">
                {editingName ? (
                  <form
                    onSubmit={handleSaveNickname}
                    className="flex flex-wrap items-center gap-2"
                  >
                    <input
                      type="text"
                      value={nameInput}
                      maxLength={40}
                      onChange={(e) => setNameInput(e.target.value)}
                      aria-label="Biệt danh Chiến binh"
                      className="px-3.5 py-2 rounded-xl border-2 border-sky-400 bg-white text-slate-950 font-bold text-base focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-sm font-bold cursor-pointer"
                    >
                      Lưu tên
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNameInput(gState.profile.displayName);
                        setEditingName(false);
                      }}
                      className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold cursor-pointer"
                    >
                      Hủy
                    </button>
                  </form>
                ) : (
                  <>
                    <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white truncate">
                      {gState.profile.displayName}
                    </h1>
                    <button
                      type="button"
                      onClick={() => setEditingName(true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-white/30 bg-white/15 hover:bg-white/25 text-xs font-bold text-white cursor-pointer transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Đổi biệt danh</span>
                    </button>
                  </>
                )}
              </div>

              {/* Level Title & XP Progress Bar */}
              <div className="space-y-2 max-w-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold">
                  <span className="text-amber-200">
                    Cấp {levelProgress.currentLevelDef.level} · {levelProgress.currentLevelDef.title}
                  </span>
                  <span className="font-mono text-sky-100 tabular-nums">
                    {levelProgress.totalXp.toLocaleString('vi-VN')} XP
                    {!levelProgress.isMaxLevel && levelProgress.nextLevelDef
                      ? ` / ${levelProgress.nextLevelDef.minXp.toLocaleString('vi-VN')} XP`
                      : ' (Đỉnh cao)'}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-white/20 border border-white/20 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-300 via-sky-400 to-emerald-400 transition-all duration-500"
                    style={{
                      width: `${Math.max(levelProgress.progressPercent > 0 ? 5 : 0, levelProgress.progressPercent)}%`,
                    }}
                  />
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-200">
                  {levelProgress.isMaxLevel
                    ? 'Chúc mừng! Con đã đạt cấp bậc cao nhất Chiến binh Điểm 10.'
                    : `Cần thêm ${levelProgress.xpRemainingToNext.toLocaleString('vi-VN')} XP để lên Cấp ${levelProgress.nextLevelDef?.level} – ${levelProgress.nextLevelDef?.title}. XP hoàn toàn độc lập với điểm kiểm tra.`}
                </p>
              </div>

              {/* Clean Unboxed KPI Strip + Single Tactile Action */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-sm font-extrabold tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-orange-200">
                  <Flame className="w-4 h-4 text-orange-300" />
                  <span>Chuỗi {studyHabit.currentStreakDays} ngày</span>
                </span>
                <span className="h-4 w-px bg-white/25" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 text-amber-200">
                  <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
                  <span>{availableStars} Sao thưởng</span>
                </span>
                <span className="h-4 w-px bg-white/25" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 text-sky-100">
                  <Award className="w-4 h-4 text-sky-300" />
                  <span>
                    {unlockedBadgeCount}/{activeAchievements.length} Huy hiệu
                  </span>
                </span>
                <button
                  type="button"
                  onClick={onOpenValley}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold game-btn-emerald cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>
                    {pendingWrongCount > 0
                      ? `Thung lũng (${pendingWrongCount} câu sai)`
                      : 'Thung lũng Rèn luyện'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowReportModal(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-bold cursor-pointer whitespace-nowrap transition-colors"
                >
                  <Printer className="w-4 h-4 text-sky-200" />
                  <span>Báo cáo học tập (PDF)</span>
                </button>
                {gradedEssayCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('essay_feedback')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-bold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <MessageSquareText className="w-4 h-4 text-amber-300" />
                    <span>{gradedEssayCount} bài tự luận đã chấm</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Honest Storage & Privacy Status Panel */}
          <div className="rounded-2xl border-2 border-white/85 bg-white/95 backdrop-blur-xs p-5 xl:w-[330px] shrink-0 space-y-3 shadow-lg">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm sm:text-[15px] font-extrabold text-slate-900">
                {storageMode === 'cloud_sync' && user ? (
                  <>
                    <Cloud className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Đồng bộ đám mây (Đã đăng nhập)</span>
                  </>
                ) : (
                  <>
                    <HardDrive className="w-5 h-5 text-sky-600 shrink-0" />
                    <span>Chế độ Khách · Lưu trên thiết bị này</span>
                  </>
                )}
              </div>
              {perfectCount > 0 && <Trophy3DSvg className="w-9 h-9 shrink-0" />}
            </div>

            <div className="flex items-start gap-2 text-sm font-semibold text-slate-800 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
              <span>
                Hồ sơ thành tích mặc định <strong>riêng tư</strong> (không công khai hồ sơ học sinh và không có bảng xếp hạng công khai).
              </span>
            </div>

            {storageMode === 'cloud_sync' && user ? (
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <p className="text-sm text-slate-800">
                  Tài khoản:{' '}
                  <strong className="text-slate-950">
                    {enrollment?.studentName || user.displayName || user.email || 'Học sinh'}
                  </strong>
                  {cloudCount !== null ? ` · ${cloudCount} bản ghi bài làm` : ''}
                </p>
                <button
                  type="button"
                  disabled={isRefreshingCloud}
                  onClick={() => void refreshCloud(true)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-800 hover:text-sky-950 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshingCloud ? 'animate-spin' : ''}`} />
                  <span>Kiểm tra đồng bộ đám mây</span>
                </button>
              </div>
            ) : (
              <p className="text-sm text-slate-700 leading-relaxed pt-2 border-t border-slate-200">
                Tiến độ học tập, XP, Sao thưởng và Huy hiệu đang được lưu an toàn ngay trên trình duyệt của thiết bị này.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 1.25 Daily Self-Study Goal & 7-Day Streak Habit Tracker */}
      <section
        aria-label="Thói quen tự học 7 ngày và mục tiêu mỗi ngày"
        className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500 shrink-0" />
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                Thói quen tự học mỗi ngày &amp; Chuỗi {studyHabit.currentStreakDays} ngày
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
              Hôm nay: {studyHabit.todayMinutes}/{studyHabit.goalMinutes} phút ({studyHabit.progressPercent}%) · Tuần này: {studyHabit.weekActiveDaysCount}/7 ngày ({studyHabit.weekTotalMinutes} phút) · Kỷ lục chuỗi: {studyHabit.bestStreakDays} ngày
            </p>
          </div>

          <div
            role="group"
            aria-label="Tùy chỉnh mục tiêu tự học mỗi ngày"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 self-start lg:self-center shrink-0"
          >
            {DAILY_GOAL_PRESETS.map((preset) => {
              const active = studyHabit.goalMinutes === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleChangeDailyGoalMinutes(preset)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {preset} phút/ngày
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center justify-between text-sm font-bold tabular-nums">
              <span className={studyHabit.isTodayGoalMet ? 'text-emerald-700' : 'text-sky-900'}>
                {studyHabit.isTodayGoalMet
                  ? 'Đã hoàn thành mục tiêu hôm nay'
                  : `Còn ${studyHabit.remainingMinutes} phút nữa đạt mục tiêu`}
              </span>
              <span className="font-mono text-slate-900">
                {studyHabit.todayMinutes}/{studyHabit.goalMinutes} phút
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  studyHabit.isTodayGoalMet
                    ? 'bg-emerald-600'
                    : 'bg-gradient-to-r from-sky-500 to-indigo-600'
                }`}
                style={{
                  width: `${Math.max(studyHabit.progressPercent > 0 ? 6 : 0, studyHabit.progressPercent)}%`,
                }}
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              {studyHabit.encouragementMessage}
            </p>
          </div>

          <div
            className="lg:col-span-7 grid grid-cols-7 gap-2"
            role="list"
            aria-label="Lịch sử học 7 ngày gần nhất"
          >
            {studyHabit.last7Days.map((day) => (
              <div
                key={day.dateKey}
                role="listitem"
                title={`${day.weekdayLabel} ngày ${day.dayNumber}: ${day.minutes} phút · ${day.completedSessions} bài xong`}
                className={`rounded-2xl border-2 p-2.5 text-center space-y-1 transition-colors ${
                  day.goalMet
                    ? 'bg-emerald-50 border-emerald-400'
                    : day.hasStudied
                      ? 'bg-sky-50/70 border-sky-300'
                      : 'bg-slate-50 border-slate-200'
                } ${day.isToday ? 'ring-2 ring-offset-1 ring-sky-500' : ''}`}
              >
                <p
                  className={`text-xs font-bold ${
                    day.isToday ? 'text-sky-800' : 'text-slate-600'
                  }`}
                >
                  {day.isToday ? 'Hôm nay' : day.weekdayLabel}
                </p>
                <div className="flex items-center justify-center h-6">
                  {day.goalMet ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : day.hasStudied ? (
                    <span className="font-mono text-sm font-extrabold text-sky-800 tabular-nums">
                      {day.minutes}p
                    </span>
                  ) : (
                    <span className="font-mono text-sm font-bold text-slate-400">–</span>
                  )}
                </div>
                <p className="text-[11px] font-semibold text-slate-500 tabular-nums">
                  {day.goalMet
                    ? `${day.minutes} phút`
                    : day.hasStudied
                      ? `${day.completedSessions} bài`
                      : `Ngày ${day.dayNumber}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1.5 Visual Weakness Map & Parent Report Summary */}
      <section
        aria-label="Bản đồ Điểm yếu và Báo cáo gửi Phụ huynh"
        className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-xs space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="space-y-0.5 min-w-0">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
              Bản đồ Điểm yếu &amp; Báo cáo gửi Phụ huynh
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 tabular-nums">
              Phạm vi: {liveReport.semesterLabel} · Chính xác TB {liveReport.overallAvgPercent}% · {liveReport.totalCompletedAttempts} lượt hoàn thành
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopyZaloQuick()}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap transition-colors ${
                copiedZaloQuick
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-300 hover:bg-slate-50 text-slate-800'
              }`}
            >
              {copiedZaloQuick ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4 text-sky-600" />
              )}
              <span>{copiedZaloQuick ? 'Đã chép gửi Zalo' : 'Sao chép gửi Zalo'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowReportModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Xem &amp; Tải Báo cáo PDF</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6">
          {/* Left: Prioritized Weak Spots */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Trọng tâm cần ôn tuần này
              </h3>
              {pendingWrongCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenValley}
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer whitespace-nowrap"
                >
                  Ôn ngay {pendingWrongCount} câu sai →
                </button>
              )}
            </div>

            {liveReport.weakSpots.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">
                    {liveReport.totalCompletedAttempts > 0
                      ? 'Chưa có chuyên đề yếu nổi bật — con đang học rất đều!'
                      : 'Chưa có dữ liệu phân tích điểm yếu'}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {liveReport.totalCompletedAttempts > 0
                      ? 'Phụ huynh có thể nhấn "Sao chép gửi Zalo" hoặc "Xem & Tải Báo cáo PDF" để lưu lại tiến độ tuần này.'
                      : 'Khi con hoàn thành bài luyện tập đầu tiên, hệ thống sẽ tự động chỉ rõ chuyên đề và dạng bài cần củng cố tại đây.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
                {liveReport.weakSpots.slice(0, 3).map((spot) => (
                  <div key={spot.id} className="p-3.5 bg-white space-y-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                          <AlertTriangle
                            className={`w-3.5 h-3.5 shrink-0 ${
                              spot.severity === 'priority' ? 'text-rose-600' : 'text-amber-600'
                            }`}
                          />
                          <span
                            className={
                              spot.severity === 'priority'
                                ? 'text-rose-700 font-extrabold'
                                : 'text-amber-700 font-extrabold'
                            }
                          >
                            {spot.severity === 'priority' ? 'Ưu tiên củng cố' : 'Cần theo dõi'}
                          </span>
                          <span>·</span>
                          <span className="text-slate-700">{spot.subjectName}</span>
                        </p>
                        <p className="text-sm font-extrabold text-slate-950 leading-snug mt-0.5">
                          {spot.topicTitle}
                        </p>
                      </div>
                      <div className="text-right font-mono text-xs font-bold tabular-nums shrink-0">
                        {spot.accuracyPercent !== null && (
                          <div
                            className={
                              spot.accuracyPercent < 65 ? 'text-rose-700' : 'text-amber-700'
                            }
                          >
                            TB {spot.accuracyPercent}%
                          </div>
                        )}
                        {spot.wrongCount > 0 && (
                          <div className="text-[11px] text-slate-600">
                            {spot.wrongCount} câu cần ôn
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {spot.recommendedAction}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {liveReport.questionTypeWeaknesses.length > 0 && (
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Dạng bài hay nhầm:</strong>{' '}
                {liveReport.questionTypeWeaknesses
                  .slice(0, 3)
                  .map((s) => `${s.label} (${s.wrongCount} câu)`)
                  .join(' · ')}
              </p>
            )}
          </div>

          {/* Right: 7-Subject Visual Mastery Bars */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Mức độ thành thạo 7 môn học
            </h3>
            <div className="rounded-2xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50">
              {liveReport.subjectRows.map((row) => {
                const barColor =
                  row.avgPercent >= 85
                    ? 'bg-emerald-600'
                    : row.avgPercent >= 70
                      ? 'bg-sky-600'
                      : row.attempts > 0
                        ? 'bg-amber-500'
                        : 'bg-slate-300';
                return (
                  <div key={row.subjectId} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-900 truncate">
                        {row.subjectName}
                      </span>
                      <span className="font-mono tabular-nums text-slate-600 shrink-0">
                        {row.attempts > 0 ? (
                          <>
                            <strong className="text-slate-950">{row.avgPercent}%</strong>
                            {row.wrongCount > 0 && (
                              <span className="text-amber-700"> · {row.wrongCount} câu sai</span>
                            )}
                          </>
                        ) : (
                          <span>Chưa làm</span>
                        )}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                        style={{
                          width: `${Math.max(row.avgPercent > 0 ? 5 : 0, Math.min(100, row.avgPercent))}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section Tabs */}
      <nav
        aria-label="Các mục trong Hồ sơ Thành tích"
        className="flex flex-wrap items-center gap-2.5 border-b-2 border-slate-200 pb-3.5"
      >
        {tabs.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm sm:text-[15px] font-extrabold transition-colors cursor-pointer ${
                active
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-white border-2 border-slate-300 text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span>{t.label}</span>
              {t.count !== undefined && (
                <span
                  className={`font-mono text-xs sm:text-sm px-2 py-0.5 rounded-md tabular-nums ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* TAB 1: ACHIEVEMENT COLLECTION (4 CATEGORIES, 18+ BADGES) */}
      {activeTab === 'badges' && (
        <div className="space-y-8">
          {groupOrder.map((grp) => {
            const groupMeta = ACHIEVEMENT_GROUP_LABELS[grp];
            const items = activeAchievements.filter((a) => a.group === grp);
            const unlockedInGroup = items.filter(
              (a) => Boolean(gState.playerAchievements[a.id]),
            ).length;

            return (
              <section key={grp} className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <h2 className={`font-display text-xl sm:text-2xl font-extrabold ${groupMeta.accentClass}`}>
                      {groupMeta.title}
                    </h2>
                    <p className="text-sm text-slate-600 font-medium">{groupMeta.subtitle}</p>
                  </div>
                  <span className="text-sm font-extrabold text-slate-700 tabular-nums">
                    {unlockedInGroup}/{items.length} đã mở khóa
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((ach) => {
                    const unlockedRec = gState.playerAchievements[ach.id];
                    const isUnlocked = Boolean(unlockedRec);
                    const currentVal = Math.min(
                      ach.targetValue,
                      getAchievementProgressValue(ach, metrics),
                    );
                    const pct = Math.min(
                      100,
                      Math.round((currentVal / Math.max(1, ach.targetValue)) * 100),
                    );

                    return (
                      <article
                        key={ach.id}
                        className={`game-surface rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all ${
                          isUnlocked
                            ? 'border-amber-300 bg-gradient-to-br from-amber-50/40 via-white to-white'
                            : 'opacity-85'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <AchievementBadgeSvg
                            tier={ach.tier}
                            unlocked={isUnlocked}
                            className="w-14 h-16 shrink-0"
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-950 leading-snug">
                              {ach.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {ach.description}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-100">
                          <GameProgressBar
                            percent={isUnlocked ? 100 : pct}
                            barClassName={isUnlocked ? 'bg-emerald-600' : 'bg-sky-600'}
                            label={isUnlocked ? 'Đã hoàn thành' : 'Tiến độ'}
                            valueText={`${isUnlocked ? ach.targetValue : currentVal}/${ach.targetValue}`}
                          />
                          <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                            <span className="text-sky-800">
                              +{ach.xpReward} XP · +{ach.starReward} Sao
                            </span>
                            {isUnlocked && unlockedRec ? (
                              <span className="text-emerald-700">
                                Đạt ngày {formatDateTime(unlockedRec.unlockedAtIso)}
                              </span>
                            ) : (
                              <span className="text-slate-500">Chưa mở khóa</span>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* TAB 2: STAR SHOP & DECORATIVE WARDROBE (ZERO MONEY, ZERO GACHA) */}
      {activeTab === 'wardrobe' && (
        <section className="space-y-6">
          <div className="game-surface rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-amber-50/50 border-amber-200">
            <div className="space-y-1">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-600" />
                <span>Kho Sao thưởng &amp; Trang trí Nhân vật</span>
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Dùng Sao thưởng tích lũy từ học tập (hoặc đạt mốc Cấp bậc) để mở khóa trang phục, phụ kiện và bạn đồng hành. Hoàn toàn miễn phí — không dùng tiền thật, không mở hộp ngẫu nhiên, không ảnh hưởng điểm thi.
              </p>
            </div>
            <div className="rounded-2xl bg-white border-2 border-amber-300 px-5 py-3 text-center shrink-0">
              <p className="text-xs font-bold text-amber-800">Sao hiện có</p>
              <p className="font-mono text-2xl font-extrabold text-amber-600 tabular-nums">
                {availableStars} ★
              </p>
            </div>
          </div>

          {shopFeedback && (
            <div className="rounded-xl bg-sky-50 border-2 border-sky-300 px-4 py-3 text-sm font-bold text-sky-950 flex items-center justify-between gap-3">
              <span>{shopFeedback}</span>
              <button
                type="button"
                onClick={() => setShopFeedback(null)}
                className="text-xs font-extrabold underline cursor-pointer"
              >
                Đóng
              </button>
            </div>
          )}

          {(['outfit', 'accessory', 'pet'] as const).map((slot) => {
            const slotLabel =
              slot === 'outfit'
                ? 'Trang phục Chiến binh'
                : slot === 'accessory'
                  ? 'Phụ kiện Tri thức'
                  : 'Thú cưng đồng hành';
            const items = COSMETIC_CATALOG.filter((c) => c.slot === slot);
            const equippedVal =
              slot === 'outfit'
                ? gState.profile.equippedOutfit
                : slot === 'accessory'
                  ? gState.profile.equippedAccessory
                  : gState.profile.equippedPet;

            return (
              <div key={slot} className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                    {slotLabel}
                  </h3>
                  {slot !== 'outfit' && equippedVal !== 'none' && (
                    <button
                      type="button"
                      onClick={() => equipCosmetic(slot, 'none')}
                      className="text-xs font-bold text-slate-600 hover:text-slate-950 underline cursor-pointer"
                    >
                      Tháo phụ kiện/thú cưng này
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item) => {
                    const isUnlocked = gState.profile.unlockedCosmeticIds.includes(item.id);
                    const isEquipped = equippedVal === item.value;
                    const canAfford = availableStars >= item.starCost;

                    return (
                      <div
                        key={item.id}
                        className={`game-surface rounded-2xl p-5 flex flex-col justify-between gap-4 ${
                          isEquipped ? 'border-sky-500 bg-sky-50/40' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
                            <CharacterAvatar
                              character={settings.heroAvatar}
                              mood="happy"
                              size="xs"
                              outfitVariant={
                                item.slot === 'outfit'
                                  ? (item.value as OutfitVariant)
                                  : gState.profile.equippedOutfit
                              }
                              accessorySlot={
                                item.slot === 'accessory'
                                  ? (item.value as AccessorySlot)
                                  : gState.profile.equippedAccessory
                              }
                              petSlot={
                                item.slot === 'pet'
                                  ? (item.value as PetSlot)
                                  : gState.profile.equippedPet
                              }
                              animated={false}
                              className="w-15 h-15"
                            />
                          </div>
                          <div className="min-w-0 space-y-1">
                            <h4 className="font-display text-base font-extrabold text-slate-950">
                              {item.title}
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-2">
                          <span className="font-mono text-sm font-extrabold text-amber-700 tabular-nums">
                            {isUnlocked
                              ? 'Đã sở hữu'
                              : `${item.starCost} Sao thưởng`}
                          </span>

                          {isUnlocked ? (
                            <button
                              type="button"
                              disabled={isEquipped}
                              onClick={() => equipCosmetic(item.slot, item.value)}
                              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                                isEquipped
                                  ? 'bg-emerald-100 text-emerald-800 cursor-default'
                                  : 'bg-sky-600 hover:bg-sky-700 text-white'
                              }`}
                            >
                              {isEquipped ? (
                                <>
                                  <Check className="w-4 h-4" />
                                  <span>Đang trang bị</span>
                                </>
                              ) : (
                                <span>Trang bị ngay</span>
                              )}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={!canAfford}
                              onClick={() => handleUnlockCosmetic(item.id, item.title)}
                              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                                canAfford
                                  ? 'bg-amber-500 hover:bg-amber-600 text-white'
                                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                              }`}
                            >
                              {!canAfford && <Lock className="w-3.5 h-3.5" />}
                              <span>Đổi {item.starCost} ★</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* TAB 3: DAILY & WEEKLY MISSIONS + 8-LEVEL ROADMAP */}
      {activeTab === 'missions_levels' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-700" />
              <span>Nhiệm vụ Ngày &amp; Tuần</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[missions.daily, missions.weekly].map((m) => (
                <div
                  key={m.id}
                  className={`game-surface rounded-2xl p-6 space-y-4 ${
                    m.claimed ? 'border-emerald-400 bg-emerald-50/40' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold uppercase tracking-wide text-sky-800">
                        {m.period === 'daily' ? `Nhiệm vụ ngày · ${m.periodKey}` : `Nhiệm vụ tuần · ${m.periodKey}`}
                      </p>
                      <h3 className="font-display text-lg font-extrabold text-slate-950">
                        {m.title}
                      </h3>
                      <p className="text-sm text-slate-700">{m.description}</p>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-amber-800 whitespace-nowrap shrink-0">
                      +{m.xpReward} XP · +{m.starReward} ★
                    </span>
                  </div>

                  <GameProgressBar
                    percent={m.progressPercent}
                    barClassName={m.claimed ? 'bg-emerald-600' : 'bg-sky-600'}
                    label={m.claimed ? 'Đã nhận thưởng tự động ✓' : 'Tiến độ hiện tại'}
                    valueText={`${Math.min(m.currentValue, m.targetValue)}/${m.targetValue}`}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
                Lộ trình 8 Cấp bậc Chiến binh Tri thức
              </h2>
              <p className="text-sm text-slate-600">
                Mọi bài học và bộ đề đều mở tự do cho học sinh — cấp bậc ghi nhận sự kiên trì và mở khóa thêm vật phẩm trang trí.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {levelDefinitions.map((lvl) => {
                const reached = levelProgress.totalXp >= lvl.minXp;
                const isCurrent = levelProgress.currentLevelDef.level === lvl.level;
                const unlockItem = lvl.unlockCosmeticId
                  ? COSMETIC_CATALOG.find((c) => c.id === lvl.unlockCosmeticId)
                  : null;
                return (
                  <div
                    key={lvl.id}
                    className={`game-surface rounded-2xl p-4 space-y-2.5 ${
                      isCurrent
                        ? 'border-sky-500 ring-2 ring-sky-200 bg-sky-50/40'
                        : reached
                          ? 'border-emerald-300 bg-white'
                          : 'opacity-75'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <AchievementBadgeSvg
                        tier={lvl.badgeTier}
                        unlocked={reached}
                        className="w-11 h-13 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-sky-800">
                          Cấp {lvl.level} {isCurrent ? '· Hiện tại' : ''}
                        </p>
                        <h3 className="font-display text-base font-extrabold text-slate-950 truncate">
                          {lvl.title}
                        </h3>
                        <p className="font-mono text-xs font-bold text-slate-600 tabular-nums">
                          Từ {lvl.minXp.toLocaleString('vi-VN')} XP
                        </p>
                      </div>
                    </div>
                    {unlockItem && (
                      <p className="text-xs font-semibold text-violet-800 pt-1 border-t border-slate-100">
                        Quà mở khóa: {unlockItem.title}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: PER-SUBJECT MASTERY & CONQUERED EXAM SETS */}
      {activeTab === 'subjects_exams' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
              Thành tích theo {SUBJECTS.length} Vương quốc Kiến thức
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SUBJECTS.map((subj) => {
                const theme = getKingdomTheme(subj.id);
                const subjDone = completed.filter((c) => c.subjectId === subj.id);
                const avg =
                  subjDone.length > 0
                    ? Math.round(
                        subjDone.reduce((s, c) => s + c.accuracyPercent, 0) /
                          subjDone.length,
                      )
                    : 0;
                return (
                  <div key={subj.id} className="game-surface rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className={`text-sm font-bold ${subj.accentTextClass} truncate`}>
                          {subj.name}
                        </p>
                        <p className="text-xs font-semibold text-slate-500 truncate">
                          {theme.kingdomEnglish}
                        </p>
                      </div>
                      <CharacterAvatar
                        character={theme.guideCharacter}
                        mood={avg >= 80 ? 'happy' : 'idle'}
                        size="xs"
                        animated={false}
                        className="w-10 h-10 shrink-0"
                      />
                    </div>
                    <p className="font-mono text-3xl font-extrabold text-slate-950 tabular-nums">
                      {avg}%
                    </p>
                    <GameProgressBar percent={avg} barClassName={subj.accentBgClass} />
                    <p className="text-xs font-semibold text-slate-600 tabular-nums">
                      {subjDone.length} lượt hoàn thành
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sky-700" />
                <span>
                  Bộ đề đã chinh phục — {getSemesterFilterLabel(selectedSemester)} ({conqueredExams.length}/{scopedExams.length})
                </span>
              </h2>
            </div>

            {conqueredExams.length === 0 ? (
              <div className="game-surface rounded-2xl p-6 text-sm sm:text-base text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span>Con chưa hoàn thành bộ đề nào. Hãy chọn một bộ đề trong Mục lục để bắt đầu chinh phục!</span>
                <button
                  type="button"
                  onClick={onOpenCatalog}
                  className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold w-fit cursor-pointer"
                >
                  Mở Mục lục bộ đề
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {conqueredExams.map((ex) => {
                  const subj = getSubjectMeta(ex.subjectId as SavedSession['subjectId']);
                  return (
                    <div key={ex.id} className="game-surface rounded-2xl p-5 space-y-2.5">
                      <p className={`text-xs font-extrabold ${subj.accentTextClass}`}>
                        {subj.name} · {ex.attempts} lượt làm
                      </p>
                      <h3 className="font-display text-base font-extrabold text-slate-950">
                        {ex.title}
                      </h3>
                      <GameProgressBar
                        percent={ex.bestPercent}
                        barClassName={ex.bestPercent === 100 ? 'bg-emerald-600' : 'bg-sky-600'}
                        label="Điểm cao nhất"
                        valueText={`${ex.bestPercent}%`}
                      />
                      <p className="text-xs text-slate-500">
                        Lần gần nhất: {formatDateTime(ex.lastIso)}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 4B: ADMIN ESSAY GRADING & FEEDBACK */}
      {activeTab === 'essay_feedback' && (
        <section className="space-y-5">
          <div className="game-surface rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-gradient-to-br from-sky-50/70 via-white to-emerald-50/40 border-sky-200">
            <div className="space-y-1.5">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 flex items-center gap-2">
                <MessageSquareText className="w-5 h-5 text-sky-700" />
                <span>Bài Tự luận &amp; Nhận xét từ Admin Đội chiến binh</span>
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed max-w-2xl">
                Tất cả bài viết tự luận, giải toán có lời văn và bài tính thuận tiện con đã nộp sẽ hiển thị tại đây cùng điểm chấm và lời nhận xét chi tiết từ <strong>Admin Đội chiến binh</strong>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                disabled={loadingEssays || !user}
                onClick={() => void refreshCloud(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-sm font-bold text-slate-800 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loadingEssays ? 'animate-spin' : ''}`} />
                <span>Cập nhật nhận xét</span>
              </button>
            </div>
          </div>

          {!user ? (
            <div className="game-surface rounded-2xl p-6 text-sm sm:text-base text-slate-700">
              Hãy đăng nhập tài khoản học sinh để đồng bộ và xem điểm chấm, nhận xét tự luận từ Admin Đội chiến binh.
            </div>
          ) : loadingEssays && myEssayAnswers.length === 0 ? (
            <div className="game-surface rounded-2xl p-6 text-sm sm:text-base text-slate-700 flex items-center gap-2.5">
              <RefreshCw className="w-4 h-4 animate-spin text-sky-700" />
              <span>Đang tải danh sách bài tự luận và nhận xét từ Cloud...</span>
            </div>
          ) : myEssayAnswers.length === 0 ? (
            <div className="game-surface rounded-2xl p-6 text-sm sm:text-base text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span>
                Con chưa nộp bài tự luận, giải toán có lời văn hoặc tính thuận tiện nào lên Cloud. Hãy hoàn thành một bài học hoặc bộ đề có câu tự luận để nhận góp ý từ Admin Đội chiến binh nhé!
              </span>
              <button
                type="button"
                onClick={onOpenCatalog}
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold w-fit shrink-0 cursor-pointer"
              >
                Vào Bài học ngay
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Filter bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex flex-wrap items-center gap-2">
                  {[
                    { id: 'all' as const, label: `Tất cả (${myEssayAnswers.length})` },
                    { id: 'graded' as const, label: `Đã chấm (${gradedEssayCount})` },
                    { id: 'pending' as const, label: `Chờ chấm (${pendingEssayCount})` },
                  ].map((f) => {
                    const active = essayFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setEssayFilter(f.id)}
                        className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-sky-700 text-white'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  Hiển thị {filteredEssayAnswers.length} bài gần nhất
                </p>
              </div>

              {filteredEssayAnswers.length === 0 ? (
                <div className="game-surface rounded-2xl p-6 text-sm text-slate-700">
                  Không có bài tự luận nào trong mục lọc này.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredEssayAnswers.map((ans) => {
                    const subj = getSubjectMeta(ans.subjectId);
                    const qObj = questionMap[ans.questionId];
                    const linkedSession = sessions.find((s) => s.sessionId === ans.attemptId);
                    const showEssayPoints = shouldShowPointsForMode(linkedSession?.mode);
                    const isGraded = ans.status === 'teacher_graded';
                    const displayedScore =
                      typeof ans.teacherEarnedPoints === 'number'
                        ? ans.teacherEarnedPoints
                        : ans.autoScore;
                    const studentText = formatStudentAnswerPayload(ans.answerPayload);

                    return (
                      <article
                        key={ans.id}
                        className={`game-surface rounded-2xl p-5 sm:p-6 space-y-4 ${
                          isGraded ? 'border-emerald-300 bg-white' : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold">
                              <span className={subj.accentTextClass}>{subj.name}</span>
                              <span className="text-slate-300">·</span>
                              <span className="text-slate-600">
                                {getEssayKindLabel(ans.answerPayload)}
                              </span>
                              <span className="text-slate-300">·</span>
                              <span className="text-slate-500 font-medium tabular-nums">
                                {formatDateTime(ans.updatedAtIso)}
                              </span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-950 leading-snug">
                              {qObj?.prompt || `Câu hỏi mã ${ans.questionId}`}
                            </h3>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            {isGraded ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs sm:text-sm font-extrabold">
                                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                                <span>Admin đã chấm</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 text-xs sm:text-sm font-extrabold">
                                <Clock className="w-4 h-4 text-amber-700" />
                                <span>Chờ Admin chấm</span>
                              </span>
                            )}
                            {showEssayPoints && (
                              <span className="font-mono text-sm sm:text-base font-extrabold px-3 py-1.5 rounded-xl bg-slate-100 text-slate-950 tabular-nums">
                                {displayedScore}/{ans.maxPoints} điểm
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                          <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                            Bài làm của con
                          </p>
                          <p className="text-sm sm:text-[15px] text-slate-900 leading-relaxed whitespace-pre-wrap">
                            {studentText}
                          </p>
                        </div>

                        {isGraded ? (
                          <div className="rounded-xl bg-emerald-50/85 border-2 border-emerald-200 p-4 space-y-1.5">
                            <p className="text-xs sm:text-sm font-extrabold text-emerald-900 flex items-center gap-1.5">
                              <MessageSquareText className="w-4 h-4 text-emerald-700" />
                              <span>Nhận xét của Admin Đội chiến binh</span>
                            </p>
                            <p className="text-sm sm:text-[15px] text-emerald-950 leading-relaxed whitespace-pre-wrap">
                              {ans.teacherFeedback?.trim()
                                ? ans.teacherFeedback.trim()
                                : showEssayPoints
                                  ? 'Admin Đội chiến binh đã xem và xác nhận điểm cho bài làm này.'
                                  : 'Admin Đội chiến binh đã xem và nhận xét bài làm này.'}
                            </p>
                          </div>
                        ) : (
                          <p className="text-xs sm:text-sm font-medium text-slate-600">
                            {showEssayPoints
                              ? 'Bài làm đã được gửi lên Cloud. Khi Admin Đội chiến binh chấm điểm và ghi nhận xét, kết quả sẽ xuất hiện ngay tại đây.'
                              : 'Bài làm đã được gửi lên Cloud. Khi Admin Đội chiến binh xem và ghi nhận xét, kết quả sẽ xuất hiện ngay tại đây.'}
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* TAB 5: XP & REWARD TRANSACTION HISTORY */}
      {activeTab === 'xp_history' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 flex items-center gap-2">
                <History className="w-5 h-5 text-sky-700" />
                <span>Lịch sử nhận XP &amp; Phần thưởng ({gState.transactions.length})</span>
              </h2>
              <p className="text-sm text-slate-600">
                Mỗi giao dịch có mã sự kiện duy nhất chống cộng trùng khi tải lại trang hoặc bấm lặp.
              </p>
            </div>
          </div>

          {gState.transactions.length === 0 ? (
            <div className="game-surface rounded-2xl p-6 text-sm sm:text-base text-slate-700">
              Chưa có giao dịch XP nào. Hãy trả lời đúng câu hỏi hoặc hoàn thành bài luyện tập để bắt đầu tích lũy XP và Sao thưởng!
            </div>
          ) : (
            <div className="game-surface rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b-2 border-slate-200 bg-slate-50 text-xs sm:text-sm font-bold text-slate-700">
                      <th className="py-3.5 px-4">Thời điểm</th>
                      <th className="py-3.5 px-4">Hoạt động</th>
                      <th className="py-3.5 px-4 text-right">XP</th>
                      <th className="py-3.5 px-4 text-right">Sao</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {gState.transactions.slice(0, 80).map((tx) => (
                      <tr key={tx.eventId} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 text-slate-600 whitespace-nowrap tabular-nums">
                          {formatDateTime(tx.createdAtIso)}
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900">
                          <span>{tx.reason}</span>
                          {tx.adminNote && (
                            <span className="block text-xs font-medium text-slate-500 mt-0.5">
                              Ghi chú: {tx.adminNote}
                            </span>
                          )}
                        </td>
                        <td
                          className={`py-3 px-4 text-right font-mono font-extrabold tabular-nums whitespace-nowrap ${
                            tx.xpDelta > 0
                              ? 'text-sky-800'
                              : tx.xpDelta < 0
                                ? 'text-rose-700'
                                : 'text-slate-400'
                          }`}
                        >
                          {tx.xpDelta > 0 ? `+${tx.xpDelta}` : tx.xpDelta} XP
                        </td>
                        <td
                          className={`py-3 px-4 text-right font-mono font-extrabold tabular-nums whitespace-nowrap ${
                            tx.starDelta > 0
                              ? 'text-amber-700'
                              : tx.starDelta < 0
                                ? 'text-rose-700'
                                : 'text-slate-400'
                          }`}
                        >
                          {tx.starDelta !== 0
                            ? `${tx.starDelta > 0 ? `+${tx.starDelta}` : tx.starDelta} ★`
                            : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 6: SAVED DRAFTS & COMPLETED SESSIONS (100% PRESERVED) */}
      {activeTab === 'sessions' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
              Bài đang làm dở ({drafts.length})
            </h2>

            {drafts.length === 0 ? (
              <div className="rounded-2xl border-2 border-slate-200 bg-white p-6 text-base text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span>Hiện chưa có bài luyện tập nào đang tạm dừng.</span>
                <button
                  type="button"
                  onClick={onOpenCatalog}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm sm:text-base font-bold game-btn-primary w-fit cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>Chọn bài mới để luyện</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {drafts.map((draft) => {
                  const subj = getSubjectMeta(draft.subjectId);
                  const isMock = draft.studyMode === 'mock_exam';
                  const remSecs =
                    isMock && draft.timeLimitSeconds
                      ? Math.max(0, draft.timeLimitSeconds - draft.elapsedSeconds)
                      : null;
                  const remText =
                    remSecs !== null
                      ? ` · Còn ${String(Math.floor(remSecs / 60)).padStart(2, '0')}:${String(remSecs % 60).padStart(2, '0')}`
                      : '';
                  const flagCount = draft.flaggedQuestionIds?.length ?? 0;

                  return (
                    <div
                      key={draft.sessionId}
                      className={`game-surface rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                        isMock ? 'border-amber-300' : ''
                      }`}
                    >
                      <div className="space-y-1.5">
                        <p className="text-sm font-bold text-slate-600">
                          <span className={isMock ? 'text-amber-800' : 'text-sky-800'}>
                            {isMock ? 'Đấu trường thi thử' : 'Chế độ luyện tập'}
                          </span>{' '}
                          · {subj.name} · Lưu lúc {formatDateTime(draft.updatedAtIso)}
                        </p>
                        <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                          {draft.targetTitle}
                        </h3>
                        <p className="text-sm font-medium text-slate-700 tabular-nums">
                          Đang ở câu {draft.currentIndex + 1}/{draft.questionIds.length} · Đã trả lời{' '}
                          {Object.keys(draft.answers).length} câu
                          {remText}
                          {isMock && flagCount > 0 ? ` · ${flagCount} câu xem lại` : ''}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3.5 border-t border-slate-200 gap-2">
                        <button
                          type="button"
                          onClick={() => void onDeleteDraft(draft.sessionId)}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Xóa bản nháp</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onResumeSession(draft)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm sm:text-base font-bold game-btn-amber cursor-pointer"
                        >
                          <Play className="w-4 h-4" />
                          <span>Tiếp tục ngay</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
              Lịch sử bài đã hoàn thành ({completed.length})
            </h2>

            {completed.length === 0 ? (
              <div className="rounded-2xl border-2 border-slate-200 bg-white p-6 text-base text-slate-700">
                Chưa có bài hoàn thành nào. Hoàn tất một bộ đề hoặc bài học để xem bảng tổng kết và lịch sử tại đây.
              </div>
            ) : (
              <div className="game-surface rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm sm:text-base">
                    <thead>
                      <tr className="border-b-2 border-slate-200 bg-slate-50 text-sm font-bold text-slate-700">
                        <th className="py-4 px-4">Bài làm</th>
                        <th className="py-4 px-4">Chế độ</th>
                        <th className="py-4 px-4">Môn học</th>
                        <th className="py-4 px-4">Kết quả</th>
                        <th className="py-4 px-4">Chính xác</th>
                        <th className="py-4 px-4">Thời điểm</th>
                        <th className="py-4 px-4 text-right">Xem lại</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {completed.map((item) => {
                        const subj = getSubjectMeta(item.subjectId);
                        const isMock = item.studyMode === 'mock_exam';
                        const showPoints = shouldShowPointsForMode(item.mode);
                        const correctCount = Math.max(
                          0,
                          item.questionIds.length - item.wrongQuestionIds.length,
                        );
                        return (
                          <tr key={item.sessionId} className="hover:bg-slate-50/80">
                            <td className="py-4 px-4 font-bold text-slate-950">
                              {item.targetTitle}
                            </td>
                            <td className="py-4 px-4 text-sm font-bold whitespace-nowrap">
                              <span className={isMock ? 'text-amber-800' : 'text-sky-800'}>
                                {isMock ? 'Đấu trường thi thử' : 'Luyện tập'}
                              </span>
                              {item.submittedByTimeout && (
                                <span className="text-xs font-semibold text-rose-700 ml-1">
                                  (Hết giờ)
                                </span>
                              )}
                            </td>
                            <td className="py-4 px-4 text-sm font-bold text-slate-700 whitespace-nowrap">
                              {subj.name}
                            </td>
                            <td className="py-4 px-4 font-mono font-bold text-slate-950 tabular-nums whitespace-nowrap">
                              {showPoints
                                ? `${item.score}/${item.maxScore} điểm`
                                : `${correctCount}/${item.questionIds.length} câu`}
                            </td>
                            <td className="py-4 px-4 font-mono font-bold tabular-nums whitespace-nowrap">
                              <span
                                className={
                                  item.accuracyPercent === 100
                                    ? 'text-emerald-700'
                                    : item.accuracyPercent >= 70
                                      ? 'text-sky-800'
                                      : 'text-rose-700'
                                }
                              >
                                {item.accuracyPercent}%
                              </span>
                            </td>
                            <td className="py-4 px-4 text-sm text-slate-600 whitespace-nowrap">
                              {formatDateTime(item.updatedAtIso)}
                            </td>
                            <td className="py-4 px-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => onViewCompletedSummary(item)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-slate-300 bg-white hover:bg-sky-50 hover:border-sky-400 text-sm font-bold text-sky-800 cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                                <span>Xem tổng kết</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      <LearningReportModal
        report={learningReport}
        canSendViaGmail={isOwner}
        onClose={() => setShowReportModal(false)}
      />
    </div>
  );
};
