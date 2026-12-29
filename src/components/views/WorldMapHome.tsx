import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  FolderClock,
  Play,
  Lock,
  Pencil,
  Mountain,
  SlidersHorizontal,
  Star,
  Target,
  Gamepad2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  MINI_GAME_WORLD_ISLAND_URL,
  TRAINING_VALLEY_HERO_URL,
  getWarriorAvatarUrl,
  WORLD_MAP_BACKDROP_URL,
} from '../../data/subjects';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import {
  LessonMeta,
  PracticeMode,
  Question,
  SavedSession,
  SemesterId,
  StudyMode,
  SubjectId,
} from '../../types/curriculum';
import { WrongBankStats, WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { buildDailyStudyPlan } from '../../utils/dailyStudyPlan';
import {
  computeStudyHabitSummary,
  loadDailyGoalMinutes,
  saveDailyGoalMinutes,
} from '../../utils/studyHabitTracker';
import {
  buildSemesterLookupMaps,
  getSemesterFilterLabel,
  ReportSemesterFilter,
  resolveAttemptSemester,
} from '../../utils/semesterUtils';
import { getAvailableViolympicLevels } from '../../utils/violympicLevelUtils';
import { DailySmartPlanCard } from './DailySmartPlanCard';
import {
  SubjectCardCounts,
  SubjectCardMastery,
  SubjectIslandCard,
} from './home/SubjectIslandCard';
import { SavedDraftsModal } from './home/SavedDraftsModal';
import { audioManager } from '../../game/audioManager';
import { useGameSettings } from '../../game/gameSettingsContext';
import { useGamification } from '../../game/gamification/gamificationContext';
import { useMiniGames } from '../../game/minigames/miniGameContext';
import { LIVE_MINI_GAME_TEMPLATES } from '../../game/minigames/miniGameRegistry';
import { CharacterAvatar } from '../../game/svg/CharacterAvatar';
import { KnowledgeCrystalSvg } from '../../game/svg/GameArtAssets';
import {
  GameButton,
  GameControlPanelDialog,
} from '../../game/ui/GameDesignSystem';
import { useQuests } from '../../game/quests/questContext';

interface WorldMapHomeProps {
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  wrongBankStats: WrongBankStats;
  selectedSemester?: ReportSemesterFilter;
  onChangeSemester?: (semester: ReportSemesterFilter) => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  onResumeSession: (session: SavedSession) => void;
  onDeleteDraft?: (sessionId: string) => void;
  onStartPractice?: (params: {
    mode: PracticeMode;
    studyMode?: StudyMode;
    subjectId: SubjectId;
    targetId: string;
    targetTitle: string;
    questionIds: string[];
    shuffleQuestions?: boolean;
    forceShuffleOptions?: boolean;
  }) => void;
  onOpenQuests: () => void;
  onOpenMiniGames: () => void;
  onOpenCatalog: () => void;
  onOpenValley: (subjectId?: SubjectId) => void;
  onOpenProgress: () => void;
  onRequireMember?: (label: string) => void;
}

const MiniGameWorldDioramaSvg: React.FC = () => (
  <svg
    viewBox="0 0 480 260"
    className="w-full h-full object-cover"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mgSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1e1b4b" />
        <stop offset="52%" stopColor="#3730a3" />
        <stop offset="100%" stopColor="#0284c7" />
      </linearGradient>
      <radialGradient id="mgGlow" cx="50%" cy="38%" r="54%">
        <stop offset="0%" stopColor="#fde68a" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="mgIsland" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4f46e5" />
        <stop offset="100%" stopColor="#1e1b4b" />
      </linearGradient>
      <linearGradient id="mgGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="55%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#b45309" />
      </linearGradient>
    </defs>

    <rect width="480" height="260" fill="url(#mgSky)" />
    <ellipse cx="240" cy="108" rx="190" ry="110" fill="url(#mgGlow)" />
    <circle cx="72" cy="48" r="3" fill="#fef08a" opacity="0.85" />
    <circle cx="136" cy="30" r="2.2" fill="#e0f2fe" opacity="0.8" />
    <circle cx="348" cy="36" r="3.2" fill="#fde68a" opacity="0.9" />
    <circle cx="412" cy="64" r="2.4" fill="#bae6fd" opacity="0.75" />
    <ellipse cx="95" cy="148" rx="64" ry="18" fill="#ffffff" opacity="0.12" />
    <ellipse cx="395" cy="136" rx="58" ry="16" fill="#ffffff" opacity="0.12" />
    <path
      d="M110 156 Q240 120 370 156 L338 205 Q240 228 142 205 Z"
      fill="url(#mgIsland)"
      stroke="#818cf8"
      strokeWidth="2.5"
    />
    <ellipse cx="240" cy="154" rx="130" ry="26" fill="#38bdf8" opacity="0.28" />
    <ellipse cx="240" cy="150" rx="116" ry="20" fill="#e0f2fe" opacity="0.9" />
    <g transform="translate(132, 108)">
      <rect x="0" y="18" width="58" height="22" rx="10" fill="#0284c7" stroke="#e0f2fe" strokeWidth="2" />
      <path d="M12 18 L20 6 L40 6 L48 18 Z" fill="#38bdf8" />
      <circle cx="15" cy="40" r="7" fill="#0f172a" stroke="#bae6fd" strokeWidth="2" />
      <circle cx="43" cy="40" r="7" fill="#0f172a" stroke="#bae6fd" strokeWidth="2" />
      <path d="M-12 26 L-2 26 M-16 32 L-4 32" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
    </g>
    <g transform="translate(212, 54)">
      <path
        d="M28 10 C12 10 8 24 8 44 L2 56 L54 56 L48 44 C48 24 44 10 28 10 Z"
        fill="url(#mgGold)"
        stroke="#fef9c3"
        strokeWidth="2.5"
      />
      <circle cx="28" cy="60" r="6" fill="#b45309" />
      <path d="M14 24 Q20 16 28 16" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
    </g>
    <g transform="translate(302, 100)">
      <path d="M18 16 C12 2 22 0 24 14 C28 0 38 4 30 16" fill="#10b981" stroke="#a7f3d0" strokeWidth="1.8" />
      <path
        d="M12 16 Q24 12 36 16 L26 52 Q24 58 22 52 Z"
        fill="#f97316"
        stroke="#ffedd5"
        strokeWidth="2"
      />
    </g>
  </svg>
);

export const WorldMapHome: React.FC<WorldMapHomeProps> = ({
  sessions,
  wrongBank,
  wrongBankStats,
  selectedSemester = 'all',
  onChangeSemester,
  onSelectSubject,
  onResumeSession,
  onDeleteDraft,
  onStartPractice,
  onOpenQuests,
  onOpenMiniGames,
  onOpenValley,
  onOpenProgress,
  onRequireMember,
}) => {
  const [valleyImgFailed, setValleyImgFailed] = useState(false);
  const [miniGameImgFailed, setMiniGameImgFailed] = useState(false);
  const [warriorAvatarFailed, setWarriorAvatarFailed] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draftsModalOpen, setDraftsModalOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(() =>
    loadDailyGoalMinutes(),
  );

  const { settings, isSoundEffectivelyOn, toggleMuteAll } = useGameSettings();
  const {
    state: gState,
    levelProgress,
    availableStars,
    achievementDefinitions,
    getMissions,
    updateNickname,
  } = useGamification();
  const { evaluateQuests } = useQuests();
  const { recentRuns, templateEnabledMap } = useMiniGames();
  const missions = getMissions(sessions, wrongBank);
  const { claimableCount } = useMemo(
    () => evaluateQuests(sessions, wrongBank),
    [evaluateQuests, sessions, wrongBank],
  );
  const {
    subjects: SUBJECTS,
    topics: ALL_TOPICS,
    lessons: ALL_LESSONS,
    questionMap,
    getFeatureAccess,
    getKingdomAccess,
    getMiniGameAccess,
    getExamsBySubject,
    getLessonsBySubject,
    getQuestionsBySubject,
    getTopicsBySubject,
  } = useSharedCurriculum();

  const allExams = useMemo(
    () => SUBJECTS.flatMap((s) => getExamsBySubject(s.id)),
    [SUBJECTS, getExamsBySubject],
  );

  const topicMap = useMemo(() => new Map(ALL_TOPICS.map((t) => [t.id, t])), [ALL_TOPICS]);
  const lessonMap = useMemo(() => new Map(ALL_LESSONS.map((l) => [l.id, l])), [ALL_LESSONS]);

  const semesterLookup = useMemo(
    () =>
      buildSemesterLookupMaps({
        exams: allExams,
        topics: ALL_TOPICS,
        lessons: ALL_LESSONS,
      }),
    [ALL_LESSONS, ALL_TOPICS, allExams],
  );

  const dailyStudyPlan = useMemo(() => {
    const allowedSet = new Set(
      SUBJECTS.filter((s) => getKingdomAccess(s.id) === 'allowed').map((s) => s.id),
    );
    return buildDailyStudyPlan({
      sessions,
      wrongBank,
      subjects: SUBJECTS,
      topics: ALL_TOPICS,
      lessons: ALL_LESSONS,
      exams: allExams,
      questionMap,
      allowedSubjectIds: allowedSet,
      semester: selectedSemester,
    });
  }, [
    ALL_LESSONS,
    ALL_TOPICS,
    SUBJECTS,
    allExams,
    getKingdomAccess,
    questionMap,
    selectedSemester,
    sessions,
    wrongBank,
  ]);

  const studyHabit = useMemo(
    () => computeStudyHabitSummary(sessions, dailyGoalMinutes),
    [sessions, dailyGoalMinutes],
  );

  const handleChangeDailyGoalMinutes = (nextMinutes: number) => {
    audioManager.play('click');
    setDailyGoalMinutes(saveDailyGoalMinutes(nextMinutes));
  };

  const handleStartFirstDailyTask = () => {
    const firstTask = dailyStudyPlan.tasks[0];
    if (!firstTask) return;
    audioManager.play('click');
    if (firstTask.resumeSession) {
      onResumeSession(firstTask.resumeSession);
      return;
    }
    if (firstTask.launchParams && onStartPractice) {
      onStartPractice({
        ...firstTask.launchParams,
        studyMode: 'practice',
      });
    }
  };

  const questsAccess = getFeatureAccess('quests');
  const miniGamesAccess = getFeatureAccess('minigames');
  const valleyAccess = getFeatureAccess('valley');
  const progressAccess = getFeatureAccess('progress');

  const handleOpenProgress = () => {
    if (progressAccess === 'hidden') return;
    audioManager.play('click');
    if (progressAccess === 'locked_member_only') {
      onRequireMember?.('Hồ sơ & Thành tích');
      return;
    }
    onOpenProgress();
  };

  const draftSessions = useMemo(
    () =>
      sessions
        .filter((s) => s.status === 'in_progress')
        .slice()
        .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso)),
    [sessions],
  );
  const draftCount = draftSessions.length;
  const completedSessions = useMemo(
    () => sessions.filter((s) => s.status === 'completed'),
    [sessions],
  );

  const unlockedBadgesCount = Object.keys(gState.playerAchievements).length;
  const totalBadgesCount = achievementDefinitions.filter(
    (a) => a.isActive && a.status === 'published',
  ).length;
  const cleanDailyMissionLabel = missions.daily.title
    .replace(/^Nhiệm vụ hôm nay:\s*/i, '')
    .trim();
  const cleanRankTitle =
    levelProgress.currentLevelDef.title.replace(/^Chiến binh\s+/i, '').trim() ||
    levelProgress.currentLevelDef.title;

  const startEditingName = () => {
    audioManager.play('click');
    setNameDraft(gState.profile.displayName);
    setEditingName(true);
  };

  const commitEditingName = () => {
    const trimmed = nameDraft.trim();
    if (trimmed) {
      updateNickname(trimmed);
    }
    setEditingName(false);
  };

  const liveMiniGameTemplates = useMemo(
    () =>
      LIVE_MINI_GAME_TEMPLATES.filter(
        (t) =>
          templateEnabledMap[t.gameTemplateId] !== false &&
          getMiniGameAccess(t.gameTemplateId) !== 'hidden',
      ),
    [getMiniGameAccess, templateEnabledMap],
  );
  const liveMiniGameCount = liveMiniGameTemplates.length;
  const liveTemplateIdSet = useMemo(
    () => new Set(liveMiniGameTemplates.map((t) => t.gameTemplateId)),
    [liveMiniGameTemplates],
  );
  const playedMiniGameTemplatesCount = useMemo(() => {
    const unique = new Set<string>();
    for (const run of recentRuns) {
      if (liveTemplateIdSet.has(run.gameTemplateId)) {
        unique.add(run.gameTemplateId);
      }
    }
    return unique.size;
  }, [liveTemplateIdSet, recentRuns]);
  const miniGameExplorationPercent =
    liveMiniGameCount > 0
      ? Math.round((playedMiniGameTemplatesCount / liveMiniGameCount) * 100)
      : 0;

  const arenaSubject = SUBJECTS.find((s) => s.id === 'toan_violympic') ?? null;
  const coreSubjects = arenaSubject
    ? SUBJECTS.filter((s) => s.id !== 'toan_violympic')
    : SUBJECTS;

  // Pre-compute filtered counts & mastery for ALL subjects once per curriculum/semester/session update
  // so typing in rename input or toggling modals causes ZERO redundant scans over thousands of questions.
  const { subjectCountsById, allSubjectStats } = useMemo(() => {
    const matchesSem = (sem?: SemesterId): boolean => {
      if (selectedSemester === 'all') return true;
      return (sem ?? 'hk1') === selectedSemester;
    };
    const resolveLessonSem = (lesson: LessonMeta): SemesterId => {
      if (lesson.semester === 'hk1' || lesson.semester === 'hk2') return lesson.semester;
      const topicSem = topicMap.get(lesson.topicId)?.semester;
      if (topicSem === 'hk1' || topicSem === 'hk2') return topicSem;
      return 'hk1';
    };
    const resolveQuestionSem = (q: Question): SemesterId => {
      const lesson = q.lessonId ? lessonMap.get(q.lessonId) : undefined;
      if (lesson) return resolveLessonSem(lesson);
      const topic = q.topicId ? topicMap.get(q.topicId) : undefined;
      if (topic?.semester === 'hk1' || topic?.semester === 'hk2') return topic.semester;
      return 'hk1';
    };

    const byId = {} as Record<SubjectId, SubjectCardCounts>;
    let totalExams = 0;
    let totalTopics = 0;
    let totalLessons = 0;

    for (const subject of SUBJECTS) {
      if (subject.id === 'toan_violympic') {
        const exams = getExamsBySubject(subject.id);
        const entry: SubjectCardCounts = {
          examCount: exams.length,
          topicCount: getTopicsBySubject(subject.id).length,
          lessonCount: getLessonsBySubject(subject.id).length,
          questionCount: getQuestionsBySubject(subject.id).length,
          violympicLevelSummary: getAvailableViolympicLevels(exams)
            .map((lvl) => lvl.shortLabel)
            .join(' · '),
        };
        byId[subject.id] = entry;
        totalExams += entry.examCount;
        totalTopics += entry.topicCount;
        totalLessons += entry.lessonCount;
      } else {
        const exams = getExamsBySubject(subject.id).filter((e) => matchesSem(e.semester));
        const topics = getTopicsBySubject(subject.id).filter((t) => matchesSem(t.semester));
        const lessons = getLessonsBySubject(subject.id).filter((l) =>
          matchesSem(resolveLessonSem(l)),
        );
        const questions = getQuestionsBySubject(subject.id).filter((q) =>
          matchesSem(resolveQuestionSem(q)),
        );
        const entry: SubjectCardCounts = {
          examCount: exams.length,
          topicCount: topics.length,
          lessonCount: lessons.length,
          questionCount: questions.length,
        };
        byId[subject.id] = entry;
        totalExams += entry.examCount;
        totalTopics += entry.topicCount;
        totalLessons += entry.lessonCount;
      }
    }

    return {
      subjectCountsById: byId,
      allSubjectStats: { exams: totalExams, topics: totalTopics, lessons: totalLessons },
    };
  }, [
    SUBJECTS,
    getExamsBySubject,
    getLessonsBySubject,
    getQuestionsBySubject,
    getTopicsBySubject,
    lessonMap,
    selectedSemester,
    topicMap,
  ]);

  const subjectMasteryById = useMemo(() => {
    const map = {} as Record<SubjectId, SubjectCardMastery>;
    for (const subject of SUBJECTS) {
      const subjCompleted = completedSessions.filter((s) => {
        if (s.subjectId !== subject.id) return false;
        if (subject.id === 'toan_violympic' || selectedSemester === 'all') return true;
        const resolved = resolveAttemptSemester(
          { targetId: s.targetId, targetType: s.mode, title: s.targetTitle },
          semesterLookup,
        );
        return resolved === selectedSemester;
      });
      const uniqueTargets = new Set(subjCompleted.map((s) => s.targetId));
      const counts = subjectCountsById[subject.id] ?? {
        examCount: 0,
        topicCount: 0,
        lessonCount: 0,
        questionCount: 0,
      };
      const totalTargets = counts.examCount + counts.topicCount + counts.lessonCount;
      const bestPercent =
        subjCompleted.length > 0
          ? Math.max(...subjCompleted.map((s) => s.accuracyPercent))
          : 0;
      const progressPercent =
        totalTargets > 0
          ? Math.min(100, Math.round((uniqueTargets.size / totalTargets) * 100))
          : 0;
      map[subject.id] = {
        completedCount: subjCompleted.length,
        bestPercent,
        progressPercent,
      };
    }
    return map;
  }, [SUBJECTS, completedSessions, selectedSemester, semesterLookup, subjectCountsById]);

  const pendingWrongBySubject = useMemo(() => {
    if (selectedSemester === 'all') {
      const map: Record<string, number> = {};
      for (const [subjId, st] of Object.entries(wrongBankStats.bySubject)) {
        map[subjId] = st.pending;
      }
      return map;
    }
    const resolveLessonSem = (lesson: LessonMeta): SemesterId => {
      if (lesson.semester === 'hk1' || lesson.semester === 'hk2') return lesson.semester;
      const topicSem = topicMap.get(lesson.topicId)?.semester;
      if (topicSem === 'hk1' || topicSem === 'hk2') return topicSem;
      return 'hk1';
    };
    const resolveQuestionSem = (q: Question): SemesterId => {
      const lesson = q.lessonId ? lessonMap.get(q.lessonId) : undefined;
      if (lesson) return resolveLessonSem(lesson);
      const topic = q.topicId ? topicMap.get(q.topicId) : undefined;
      if (topic?.semester === 'hk1' || topic?.semester === 'hk2') return topic.semester;
      return 'hk1';
    };
    const map: Record<string, number> = {};
    for (const rec of Object.values(wrongBank)) {
      if (rec.status !== 'needs_review') continue;
      const liveQ = questionMap[rec.questionId];
      if (!liveQ) continue;
      if (liveQ.subjectId !== 'toan_violympic' && resolveQuestionSem(liveQ) !== selectedSemester) {
        continue;
      }
      map[liveQ.subjectId] = (map[liveQ.subjectId] ?? 0) + 1;
    }
    return map;
  }, [lessonMap, questionMap, selectedSemester, topicMap, wrongBank, wrongBankStats.bySubject]);

  const hasWrongRecords = wrongBankStats.totalRecords > 0;
  const valleyMasteryRate = hasWrongRecords
    ? Math.round((wrongBankStats.masteredCount / wrongBankStats.totalRecords) * 100)
    : 0;
  const showDailyPlan = Boolean(onStartPractice && dailyStudyPlan.tasks.length > 0);
  const semesterDisplayLabel = getSemesterFilterLabel(selectedSemester);

  return (
    <div className="space-y-4 sm:space-y-5 animate-page-reveal">
      {/* 1. Compact 2-Column Command Deck (Single Hero Focal CTA + Complementary Warrior Profile) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left (7 cols): Crisp Archipelago Hero Banner with Single Dominant Action */}
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden game-hero-frame bg-slate-900 flex flex-col justify-end min-h-[144px] sm:min-h-[156px]">
          <img
            src={WORLD_MAP_BACKDROP_URL}
            alt="Bản đồ Vương Quốc Tri Thức — Đội Chiến Binh Chinh Phục Điểm 10"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/20" />

          <div className="relative z-10 p-4 sm:p-5 space-y-1.5 max-w-xl">
            <p className="text-xs font-extrabold tracking-wide text-amber-200 drop-shadow-xs">
              Vương Quốc Tri Thức Lớp 4
            </p>
            <h1
              className="font-display text-xl sm:text-2xl font-extrabold text-white leading-snug tracking-tight drop-shadow-xs"
              style={{ textWrap: 'balance' }}
            >
              Chào {gState.profile.displayName} — Cùng chinh phục điểm 10 hôm nay!
            </h1>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed max-w-lg">
              {studyHabit.isTodayGoalMet
                ? `Tuyệt vời! Hôm nay con đã học ${studyHabit.todayMinutes}/${studyHabit.goalMinutes} phút và giữ vững chuỗi ${studyHabit.currentStreakDays} ngày.`
                : `Chỉ cần ${studyHabit.goalMinutes} phút tự học đều đặn mỗi ngày để nắm vững cả 2 học kì.`}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {showDailyPlan ? (
                <GameButton
                  variant={studyHabit.isTodayGoalMet ? 'emerald' : 'primary'}
                  size="sm"
                  onClick={handleStartFirstDailyTask}
                >
                  <Play className="w-4 h-4 shrink-0" />
                  <span>
                    {studyHabit.isTodayGoalMet
                      ? 'Luyện thêm bài tiếp theo'
                      : studyHabit.todayMinutes > 0
                        ? `Học tiếp (còn ${studyHabit.remainingMinutes} phút)`
                        : `Bắt đầu mục tiêu ${studyHabit.goalMinutes} phút`}
                  </span>
                </GameButton>
              ) : questsAccess !== 'hidden' ? (
                <GameButton
                  variant={questsAccess === 'allowed' && claimableCount > 0 ? 'amber' : 'primary'}
                  size="sm"
                  onClick={() => {
                    if (questsAccess === 'locked_member_only') {
                      onRequireMember?.('Trung tâm Nhiệm vụ');
                      return;
                    }
                    onOpenQuests();
                  }}
                >
                  <Target className="w-4 h-4 shrink-0" />
                  <span>Trung tâm Nhiệm vụ</span>
                </GameButton>
              ) : null}
            </div>
          </div>
        </div>

        {/* Right (5 cols): Streamlined Warrior Profile Card (Zero duplication with Habit/Streak strip) */}
        <aside className="lg:col-span-5 game-surface rounded-3xl p-4 flex flex-col justify-between gap-2.5 border-sky-200/90 bg-gradient-to-b from-sky-50/75 via-white to-white">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    setSettingsOpen(true);
                  }}
                  title="Đổi nhân vật & Cài đặt game"
                  className="relative w-12 h-12 rounded-2xl bg-sky-100 border-2 border-white ring-2 ring-sky-300/80 hover:ring-sky-500 flex items-center justify-center overflow-hidden shrink-0 cursor-pointer shadow-sm transition-all"
                >
                  {!warriorAvatarFailed ? (
                    <img
                      src={getWarriorAvatarUrl(settings.heroAvatar)}
                      alt={gState.profile.displayName}
                      referrerPolicy="no-referrer"
                      onError={() => setWarriorAvatarFailed(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <CharacterAvatar
                      character={settings.heroAvatar}
                      mood="happy"
                      size="xs"
                      outfitVariant={gState.profile.equippedOutfit}
                      accessorySlot={gState.profile.equippedAccessory}
                      petSlot={gState.profile.equippedPet}
                      animated={false}
                      className="w-10 h-10"
                    />
                  )}
                  <span className="absolute bottom-0 inset-x-0 bg-slate-950/75 text-[10px] font-mono font-extrabold text-amber-200 text-center leading-4 tabular-nums">
                    Cấp {levelProgress.currentLevelDef.level}
                  </span>
                </button>

                <div className="min-w-0 flex-1">
                  {editingName ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        commitEditingName();
                      }}
                      className="flex items-center gap-1"
                    >
                      <input
                        type="text"
                        value={nameDraft}
                        onChange={(e) => setNameDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Escape') setEditingName(false);
                        }}
                        maxLength={32}
                        autoFocus
                        placeholder="Nhập tên của con..."
                        aria-label="Nhập tên học sinh"
                        className="w-full min-w-0 px-2.5 py-1 rounded-lg border-2 border-sky-400 bg-white text-sm font-bold text-slate-900 focus:outline-none"
                      />
                      <button
                        type="submit"
                        title="Lưu tên"
                        aria-label="Lưu tên"
                        className="w-8 h-8 rounded-lg bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingName(false)}
                        title="Hủy"
                        aria-label="Hủy đổi tên"
                        className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </form>
                  ) : (
                    <div className="flex items-center gap-1.5 min-w-0">
                      <button
                        type="button"
                        onClick={handleOpenProgress}
                        className="font-display text-base sm:text-lg font-extrabold text-slate-900 truncate hover:text-sky-800 transition-colors cursor-pointer text-left"
                      >
                        {gState.profile.displayName}
                      </button>
                      <button
                        type="button"
                        onClick={startEditingName}
                        title="Đổi tên của con"
                        aria-label="Đổi tên học sinh"
                        className="w-7 h-7 rounded-lg text-slate-400 hover:text-sky-700 hover:bg-sky-100/80 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  <p className="text-xs font-bold text-sky-800 truncate">
                    Danh hiệu: {cleanRankTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={toggleMuteAll}
                  title={isSoundEffectivelyOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
                  aria-label={isSoundEffectivelyOn ? 'Tắt toàn bộ âm thanh' : 'Bật âm thanh'}
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-sky-50 text-slate-800 flex items-center justify-center cursor-pointer transition-colors"
                >
                  {isSoundEffectivelyOn ? (
                    <Volume2 className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-slate-600" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    setSettingsOpen(true);
                  }}
                  title="Cài đặt nhân vật, âm thanh và đồ họa"
                  aria-label="Tùy chỉnh game"
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-sky-50 text-sky-800 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* XP Progress Bar */}
            <button
              type="button"
              onClick={handleOpenProgress}
              className="block w-full text-left cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold tabular-nums mb-1">
                <span className="font-mono text-sky-900 font-extrabold">
                  {levelProgress.totalXp.toLocaleString('vi-VN')} XP
                </span>
                <span className="text-slate-600 group-hover:text-sky-800 transition-colors">
                  {levelProgress.isMaxLevel
                    ? 'Cấp tối đa'
                    : `Còn ${levelProgress.xpRemainingToNext.toLocaleString('vi-VN')} XP lên Cấp ${levelProgress.currentLevelDef.level + 1}`}
                </span>
              </div>
              <div className="h-2 rounded-full bg-sky-100 border border-sky-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600 transition-all duration-500"
                  style={{
                    width: `${Math.max(levelProgress.progressPercent > 0 ? 6 : 0, levelProgress.progressPercent)}%`,
                  }}
                />
              </div>
            </button>
          </div>

          {/* Layer 2: Complementary Metrics (No duplication with Daily Streak below) */}
          <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-extrabold tabular-nums">
            <button
              type="button"
              onClick={handleOpenProgress}
              className="inline-flex items-center gap-1.5 text-amber-800 hover:text-amber-700 cursor-pointer whitespace-nowrap"
            >
              <Star className="w-4 h-4 fill-amber-400 text-amber-500 shrink-0" />
              <span>{availableStars} Sao</span>
            </button>
            <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
            <button
              type="button"
              onClick={handleOpenProgress}
              className="inline-flex items-center gap-1.5 text-violet-900 hover:text-violet-700 cursor-pointer whitespace-nowrap"
            >
              <Award className="w-4 h-4 text-violet-700 shrink-0" />
              <span>
                {unlockedBadgesCount}/{totalBadgesCount} Huy hiệu
              </span>
            </button>
            <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
            <button
              type="button"
              onClick={handleOpenProgress}
              className="inline-flex items-center gap-1.5 text-sky-900 hover:text-sky-700 cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-sky-700 shrink-0" />
              <span>{completedSessions.length} bài xong</span>
            </button>
          </div>

          {/* Layer 3: Daily Mission + Claimable Notice + Drafts Manager */}
          {(draftCount > 0 || (questsAccess !== 'hidden' && cleanDailyMissionLabel)) && (
            <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
              {questsAccess !== 'hidden' && cleanDailyMissionLabel ? (
                <button
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    if (questsAccess === 'locked_member_only') {
                      onRequireMember?.('Trung tâm Nhiệm vụ');
                      return;
                    }
                    onOpenQuests();
                  }}
                  className="inline-flex items-center gap-1.5 font-bold text-slate-700 hover:text-sky-800 cursor-pointer text-left min-w-0 flex-1"
                >
                  {questsAccess === 'locked_member_only' ? (
                    <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  ) : missions.daily.progressPercent >= 100 ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  ) : (
                    <Target className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  )}
                  <span className="truncate">
                    <span className="text-emerald-800 font-extrabold">
                      {questsAccess === 'allowed' && claimableCount > 0
                        ? `Nhận ${claimableCount} thưởng:`
                        : 'Nhiệm vụ:'}
                    </span>{' '}
                    {cleanDailyMissionLabel}
                  </span>
                  <span className="font-mono font-extrabold text-sky-800 shrink-0 tabular-nums">
                    {missions.daily.progressPercent >= 100
                      ? 'Xong'
                      : `${missions.daily.progressPercent}%`}
                  </span>
                </button>
              ) : (
                <span aria-hidden="true" />
              )}

              {draftCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    setDraftsModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 font-extrabold text-amber-800 hover:text-amber-950 underline decoration-amber-300 underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FolderClock className="w-3.5 h-3.5 shrink-0" />
                  <span>{draftCount} bài đang dở</span>
                </button>
              )}
            </div>
          )}
        </aside>
      </section>

      <GameControlPanelDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <SavedDraftsModal
        open={draftsModalOpen}
        draftSessions={draftSessions}
        subjects={SUBJECTS}
        semesterLookup={semesterLookup}
        onClose={() => setDraftsModalOpen(false)}
        onResumeSession={onResumeSession}
        onDeleteDraft={onDeleteDraft}
      />

      {/* 1.5 Compact Daily Self-Study Goal & Single Priority Action */}
      {showDailyPlan && onStartPractice && (
        <DailySmartPlanCard
          plan={dailyStudyPlan}
          habit={studyHabit}
          onChangeGoalMinutes={handleChangeDailyGoalMinutes}
          onResumeSession={onResumeSession}
          onStartPractice={onStartPractice}
        />
      )}

      {/* 2. Core Knowledge Kingdoms (6 Core Subjects — Clean GDPT 2018 Curriculum Cards) */}
      {coreSubjects.length > 0 && (
        <section id="zone-core-subjects" className="space-y-3.5 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <KnowledgeCrystalSvg color="sky" className="w-7 h-7 shrink-0 hidden sm:block" />
              <div className="min-w-0">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 leading-tight">
                  Chọn môn học để bắt đầu ôn luyện
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums mt-0.5">
                  Phạm vi: {semesterDisplayLabel} · {coreSubjects.length} môn học chính ·{' '}
                  {allSubjectStats.exams} bộ đề · {allSubjectStats.lessons} bài học
                </p>
              </div>
            </div>

            {/* Dedicated Semester Switcher for the Curriculum Subjects & Daily Plan */}
            {onChangeSemester && (
              <div
                role="group"
                aria-label="Lọc chương trình theo học kì"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200/90 shadow-xs self-start lg:self-end shrink-0"
              >
                {(
                  [
                    { id: 'all', label: 'Cả năm' },
                    { id: 'hk1', label: 'Học kì 1' },
                    { id: 'hk2', label: 'Học kì 2' },
                  ] as const
                ).map((item) => {
                  const active = selectedSemester === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        audioManager.play('click');
                        onChangeSemester(item.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'text-slate-700 hover:text-sky-800 hover:bg-sky-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {coreSubjects.map((subject, idx) => (
              <SubjectIslandCard
                key={subject.id}
                subject={subject}
                idx={idx}
                counts={
                  subjectCountsById[subject.id] ?? {
                    examCount: 0,
                    topicCount: 0,
                    lessonCount: 0,
                    questionCount: 0,
                  }
                }
                mastery={
                  subjectMasteryById[subject.id] ?? {
                    completedCount: 0,
                    bestPercent: 0,
                    progressPercent: 0,
                  }
                }
                pendingWrong={pendingWrongBySubject[subject.id] ?? 0}
                isLocked={getKingdomAccess(subject.id) === 'locked_member_only'}
                canOpenValley={valleyAccess !== 'hidden'}
                reduceMotion={settings.reduceMotion}
                onSelectSubject={onSelectSubject}
                onOpenValley={onOpenValley}
                onRequireMember={onRequireMember}
              />
            ))}
          </div>
        </section>
      )}

      {/* 3. Distinct Compact 3-Hub Adventure Row (Toán Violympic · Thế giới Mini Game · Ôn tập câu sai) */}
      {(arenaSubject || miniGamesAccess !== 'hidden' || valleyAccess !== 'hidden') && (
        <section className="space-y-3.5 pt-1">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="flex items-center gap-3">
              <KnowledgeCrystalSvg color="emerald" className="w-7 h-7 shrink-0 hidden sm:block" />
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 leading-tight">
                  Thử thách nâng cao, Mini Game &amp; Ôn câu sai
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums mt-0.5">
                  Rèn tư duy thi đấu, ôn kiến thức qua {liveMiniGameCount} trò chơi và khắc phục lỗi sai riêng
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {/* Hub 1: Đảo Toán Violympic (Compact Rhythm) */}
            {arenaSubject && (
              <SubjectIslandCard
                subject={arenaSubject}
                idx={coreSubjects.length}
                counts={
                  subjectCountsById[arenaSubject.id] ?? {
                    examCount: 0,
                    topicCount: 0,
                    lessonCount: 0,
                    questionCount: 0,
                  }
                }
                mastery={
                  subjectMasteryById[arenaSubject.id] ?? {
                    completedCount: 0,
                    bestPercent: 0,
                    progressPercent: 0,
                  }
                }
                pendingWrong={pendingWrongBySubject[arenaSubject.id] ?? 0}
                isLocked={getKingdomAccess(arenaSubject.id) === 'locked_member_only'}
                canOpenValley={valleyAccess !== 'hidden'}
                reduceMotion={settings.reduceMotion}
                compact
                extraClassName="border-rose-300"
                onSelectSubject={onSelectSubject}
                onOpenValley={onOpenValley}
                onRequireMember={onRequireMember}
              />
            )}

            {/* Hub 2: Thế giới Mini Game (Honest Distinct-Games Exploration Progress) */}
            {miniGamesAccess !== 'hidden' && (() => {
              const isLocked = miniGamesAccess === 'locked_member_only';
              return (
                <motion.article
                  initial={settings.reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: 0.16 }}
                  onClick={() => {
                    if (isLocked) {
                      audioManager.play('click');
                      onRequireMember?.('Thế giới Mini Game');
                      return;
                    }
                    audioManager.play('portal');
                    onOpenMiniGames();
                  }}
                  className={`group game-surface-interactive rounded-3xl overflow-hidden bg-white flex flex-col cursor-pointer h-full ${
                    isLocked ? 'border-amber-300/80' : 'border-indigo-300'
                  }`}
                >
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-sky-100 shrink-0">
                    {!miniGameImgFailed ? (
                      <img
                        src={MINI_GAME_WORLD_ISLAND_URL}
                        alt="Thế giới Mini Game — Học vui kiến thức Lớp 4"
                        referrerPolicy="no-referrer"
                        onError={() => setMiniGameImgFailed(true)}
                        className={`w-full h-full object-cover object-center animate-island-float group-hover:scale-[1.04] transition-transform duration-300 ${
                          isLocked ? 'brightness-75 saturate-75' : ''
                        }`}
                        style={{ animationDelay: '0.6s' }}
                      />
                    ) : (
                      <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300">
                        <MiniGameWorldDioramaSvg />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/80 via-slate-950/32 to-transparent" />

                    {isLocked && (
                      <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md">
                        <Lock className="w-3.5 h-3.5 shrink-0" />
                        <span>Thành viên</span>
                      </div>
                    )}

                    <div
                      className="absolute top-2.5 right-2.5 w-9 h-9 rounded-xl bg-white/92 backdrop-blur-xs border border-white/95 shadow-sm flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
                      title="Thế giới Mini Game"
                    >
                      <Gamepad2 className="w-4 h-4 text-indigo-700" />
                    </div>

                    <div className="absolute bottom-2.5 left-4 right-4 text-white">
                      <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-tight drop-shadow-xs">
                        Thế giới Mini Game
                      </h3>
                    </div>
                  </div>

                  <div className="px-4 py-3 flex-1 flex flex-col justify-between gap-2.5">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-[13px] sm:text-sm font-bold text-slate-800 leading-snug truncate">
                        Vừa chơi vừa ôn kiến thức, nhận XP và Sao thưởng
                      </p>
                      <p className="text-xs font-semibold text-slate-500 tabular-nums truncate">
                        {liveMiniGameCount} trò chơi · Đua xe · Chuông vàng · Triệu phú nhí
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                        <span className="font-semibold text-slate-600">Đã khám phá</span>
                        <span className="font-bold text-slate-900">
                          {playedMiniGameTemplatesCount}/{liveMiniGameCount} trò
                          {recentRuns.length > 0 && (
                            <span className="font-semibold text-slate-500">
                              {' '}
                              · {recentRuns.length.toLocaleString('vi-VN')} lượt
                            </span>
                          )}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        {miniGameExplorationPercent > 0 && (
                          <div
                            className="h-full rounded-full bg-indigo-600 transition-all duration-500 ease-out"
                            style={{ width: `${Math.max(6, miniGameExplorationPercent)}%` }}
                          />
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 min-h-[34px]">
                      <span className="text-xs font-semibold text-slate-500">
                        Học mà chơi
                      </span>
                      {isLocked ? (
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-amber-800 whitespace-nowrap shrink-0">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Dành cho thành viên</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-sm font-extrabold text-indigo-800 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                          <span>Vào chơi</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })()}

            {/* Hub 3: Thung lũng Ôn câu sai (Aligned 65/35 Compact Rhythm) */}
            {valleyAccess !== 'hidden' && (() => {
              const isLocked = valleyAccess === 'locked_member_only';
              return (
                <motion.article
                  initial={settings.reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: 0.2 }}
                  onClick={() => {
                    if (isLocked) {
                      audioManager.play('click');
                      onRequireMember?.('Thung lũng Ôn câu sai');
                      return;
                    }
                    onOpenValley();
                  }}
                  className={`group game-surface-interactive rounded-3xl overflow-hidden bg-white flex flex-col cursor-pointer h-full md:col-span-2 lg:col-span-1 ${
                    isLocked ? 'border-amber-300/80' : 'border-emerald-300'
                  }`}
                >
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-emerald-900 shrink-0">
                    {!valleyImgFailed ? (
                      <img
                        src={TRAINING_VALLEY_HERO_URL}
                        alt="Thung lũng Ôn câu sai — Ngân hàng câu sai riêng"
                        referrerPolicy="no-referrer"
                        onError={() => setValleyImgFailed(true)}
                        className={`w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 ${
                          isLocked ? 'brightness-75 saturate-75' : ''
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-emerald-700 via-teal-700 to-sky-800 flex items-center justify-center text-white">
                        <Mountain className="w-12 h-12 opacity-80" />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/80 via-slate-950/32 to-transparent" />

                    {isLocked && (
                      <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md">
                        <Lock className="w-3.5 h-3.5 shrink-0" />
                        <span>Thành viên</span>
                      </div>
                    )}

                    <div
                      className="absolute top-2.5 right-2.5 w-9 h-9 rounded-xl bg-white/92 backdrop-blur-xs border border-white/95 shadow-sm flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
                      title="Robot Trợ Lý đồng hành rèn luyện câu sai"
                    >
                      <CharacterAvatar
                        character="robot_helper"
                        mood="encouraging"
                        size="xs"
                        animated={false}
                      />
                    </div>

                    <div className="absolute bottom-2.5 left-4 right-4 text-white">
                      <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-tight drop-shadow-xs">
                        Thung lũng Ôn câu sai
                      </h3>
                    </div>
                  </div>

                  <div className="px-4 py-3 flex-1 flex flex-col justify-between gap-2.5">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-[13px] sm:text-sm font-bold text-slate-800 leading-snug truncate">
                        {wrongBankStats.pendingCount > 0
                          ? `Có ${wrongBankStats.pendingCount.toLocaleString('vi-VN')} câu chưa đúng đang chờ con ôn lại`
                          : 'Tự động lưu câu sai và ghi chú rút kinh nghiệm'}
                      </p>
                      <p className="text-xs font-semibold text-slate-500 tabular-nums truncate">
                        {wrongBankStats.pendingCount.toLocaleString('vi-VN')} câu cần ôn ·{' '}
                        {wrongBankStats.masteredCount.toLocaleString('vi-VN')} câu đã vững
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                        <span className="font-semibold text-slate-600">Tỉ lệ khắc phục</span>
                        <span className="font-bold text-slate-900">
                          {hasWrongRecords ? `${valleyMasteryRate}%` : 'Chưa có câu sai'}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        {hasWrongRecords && valleyMasteryRate > 0 && (
                          <div
                            className="h-full rounded-full bg-emerald-600 transition-all duration-500 ease-out"
                            style={{ width: `${Math.max(6, valleyMasteryRate)}%` }}
                          />
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 min-h-[34px]">
                      <span className="text-xs font-semibold text-slate-500">
                        Ôn nhắc lại thông minh
                      </span>
                      {isLocked ? (
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-amber-800 whitespace-nowrap shrink-0">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Dành cho thành viên</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-sm font-extrabold text-emerald-800 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                          <span>Ôn câu sai</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })()}
          </div>
        </section>
      )}
    </div>
  );
};
