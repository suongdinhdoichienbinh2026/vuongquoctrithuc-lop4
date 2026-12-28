import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  FolderClock,
  Play,
  Lock,
  Pencil,
  RotateCcw,
  Mountain,
  SlidersHorizontal,
  Star,
  Target,
  Trash2,
  Gamepad2,
  Volume2,
  VolumeX,
  X,
  Flame,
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
  SubjectMeta,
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
  getSemesterShortLabel,
  ReportSemesterFilter,
  resolveAttemptSemester,
} from '../../utils/semesterUtils';
import { getAvailableViolympicLevels } from '../../utils/violympicLevelUtils';
import { DailySmartPlanCard } from './DailySmartPlanCard';
import { audioManager } from '../../game/audioManager';
import { useGameSettings } from '../../game/gameSettingsContext';
import { useGamification } from '../../game/gamification/gamificationContext';
import { getKingdomTheme } from '../../game/kingdomThemes';
import { useMiniGames } from '../../game/minigames/miniGameContext';
import { LIVE_MINI_GAME_TEMPLATES } from '../../game/minigames/miniGameRegistry';
import { CharacterAvatar } from '../../game/svg/CharacterAvatar';
import { KnowledgeCrystalSvg } from '../../game/svg/GameArtAssets';
import {
  GameButton,
  GameControlPanelDialog,
  GameProgressBar,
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

/**
 * Custom cohesive 3D-cartoon SVG diorama artwork for the Mini Game World Hub card
 * so all 3 cards in Khu vực 2 share identical visual weight and framing.
 */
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

    {/* Floating stars & clouds */}
    <circle cx="72" cy="48" r="3" fill="#fef08a" opacity="0.85" />
    <circle cx="136" cy="30" r="2.2" fill="#e0f2fe" opacity="0.8" />
    <circle cx="348" cy="36" r="3.2" fill="#fde68a" opacity="0.9" />
    <circle cx="412" cy="64" r="2.4" fill="#bae6fd" opacity="0.75" />
    <ellipse cx="95" cy="148" rx="64" ry="18" fill="#ffffff" opacity="0.12" />
    <ellipse cx="395" cy="136" rx="58" ry="16" fill="#ffffff" opacity="0.12" />

    {/* Floating 3D Arcade Island Platform */}
    <path
      d="M110 156 Q240 120 370 156 L338 205 Q240 228 142 205 Z"
      fill="url(#mgIsland)"
      stroke="#818cf8"
      strokeWidth="2.5"
    />
    <ellipse cx="240" cy="154" rx="130" ry="26" fill="#38bdf8" opacity="0.28" />
    <ellipse cx="240" cy="150" rx="116" ry="20" fill="#e0f2fe" opacity="0.9" />

    {/* Left: Racing Car Track Motif */}
    <g transform="translate(132, 108)">
      <rect x="0" y="18" width="58" height="22" rx="10" fill="#0284c7" stroke="#e0f2fe" strokeWidth="2" />
      <path d="M12 18 L20 6 L40 6 L48 18 Z" fill="#38bdf8" />
      <circle cx="15" cy="40" r="7" fill="#0f172a" stroke="#bae6fd" strokeWidth="2" />
      <circle cx="43" cy="40" r="7" fill="#0f172a" stroke="#bae6fd" strokeWidth="2" />
      <path d="M-12 26 L-2 26 M-16 32 L-4 32" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
    </g>

    {/* Center: Golden Bell & Crown */}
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

    {/* Right: Garden Carrot Motif */}
    <g transform="translate(302, 100)">
      <path d="M18 16 C12 2 22 0 24 14 C28 0 38 4 30 16" fill="#10b981" stroke="#a7f3d0" strokeWidth="1.8" />
      <path
        d="M12 16 Q24 12 36 16 L26 52 Q24 58 22 52 Z"
        fill="#f97316"
        stroke="#ffedd5"
        strokeWidth="2"
      />
      <line x1="17" y1="26" x2="25" y2="26" stroke="#fed7aa" strokeWidth="2" strokeLinecap="round" />
      <line x1="21" y1="36" x2="29" y2="36" stroke="#fed7aa" strokeWidth="2" strokeLinecap="round" />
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

  const liveMiniGameCount = LIVE_MINI_GAME_TEMPLATES.filter(
    (t) =>
      templateEnabledMap[t.gameTemplateId] !== false &&
      getMiniGameAccess(t.gameTemplateId) !== 'hidden',
  ).length;

  // 6 Core Kingdoms in balanced 3x2 grid; Violympic Arena joins Mini Game World & Training Valley in a balanced 3-hub Zone 2
  const arenaSubject = SUBJECTS.find((s) => s.id === 'toan_violympic') ?? null;
  const coreSubjects = arenaSubject
    ? SUBJECTS.filter((s) => s.id !== 'toan_violympic')
    : SUBJECTS;

  const getSubjectFilteredCounts = (subjectId: SubjectId) => {
    if (subjectId === 'toan_violympic') {
      return {
        examCount: getExamsBySubject(subjectId).length,
        topicCount: getTopicsBySubject(subjectId).length,
        lessonCount: getLessonsBySubject(subjectId).length,
        questionCount: getQuestionsBySubject(subjectId).length,
      };
    }
    const exams = getExamsBySubject(subjectId).filter((e) => matchesSem(e.semester));
    const topics = getTopicsBySubject(subjectId).filter((t) => matchesSem(t.semester));
    const lessons = getLessonsBySubject(subjectId).filter((l) => matchesSem(resolveLessonSem(l)));
    const questions = getQuestionsBySubject(subjectId).filter((q) =>
      matchesSem(resolveQuestionSem(q)),
    );
    return {
      examCount: exams.length,
      topicCount: topics.length,
      lessonCount: lessons.length,
      questionCount: questions.length,
    };
  };

  const allSubjectStats = useMemo(() => {
    let exams = 0;
    let topics = 0;
    let lessons = 0;
    for (const s of SUBJECTS) {
      const c = getSubjectFilteredCounts(s.id);
      exams += c.examCount;
      topics += c.topicCount;
      lessons += c.lessonCount;
    }
    return { exams, topics, lessons };
  }, [SUBJECTS, getExamsBySubject, getLessonsBySubject, getQuestionsBySubject, getTopicsBySubject, selectedSemester, topicMap, lessonMap]);

  const pendingWrongBySubject = useMemo(() => {
    if (selectedSemester === 'all') {
      const map: Record<string, number> = {};
      for (const [subjId, st] of Object.entries(wrongBankStats.bySubject)) {
        map[subjId] = st.pending;
      }
      return map;
    }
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

  const getSubjectMastery = (subjectId: SubjectId) => {
    const subjCompleted = completedSessions.filter((s) => {
      if (s.subjectId !== subjectId) return false;
      if (subjectId === 'toan_violympic' || selectedSemester === 'all') return true;
      const resolved = resolveAttemptSemester(
        { targetId: s.targetId, targetType: s.mode, title: s.targetTitle },
        semesterLookup,
      );
      return resolved === selectedSemester;
    });
    const uniqueTargets = new Set(subjCompleted.map((s) => s.targetId));
    const counts = getSubjectFilteredCounts(subjectId);
    const totalTargets = counts.examCount + counts.topicCount + counts.lessonCount;
    const bestPercent =
      subjCompleted.length > 0
        ? Math.max(...subjCompleted.map((s) => s.accuracyPercent))
        : 0;
    const progressPercent =
      totalTargets > 0
        ? Math.min(100, Math.round((uniqueTargets.size / totalTargets) * 100))
        : 0;
    return {
      completedCount: subjCompleted.length,
      bestPercent,
      progressPercent,
    };
  };

  const renderIslandCard = (
    subject: SubjectMeta,
    idx: number,
    options?: { artworkHeightClass?: string; extraClassName?: string },
  ) => {
    const theme = getKingdomTheme(subject.id);
    const mastery = getSubjectMastery(subject.id);
    const { examCount, lessonCount, questionCount } = getSubjectFilteredCounts(subject.id);
    const violympicLevelSummary =
      subject.id === 'toan_violympic'
        ? getAvailableViolympicLevels(getExamsBySubject(subject.id))
            .map((lvl) => lvl.shortLabel)
            .join(' · ')
        : '';
    const pendingWrong = pendingWrongBySubject[subject.id] ?? 0;
    const kingdomAccess = getKingdomAccess(subject.id);
    const isLocked = kingdomAccess === 'locked_member_only';

    return (
      <motion.article
        key={subject.id}
        initial={settings.reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: idx * 0.035 }}
        onClick={() => {
          if (isLocked) {
            audioManager.play('click');
            onRequireMember?.(`${subject.islandName} (${subject.name})`);
            return;
          }
          onSelectSubject(subject.id);
        }}
        className={`group game-surface-interactive rounded-3xl overflow-hidden flex flex-col cursor-pointer h-full ${
          isLocked ? 'border-amber-300/80' : ''
        } ${options?.extraClassName ?? ''}`}
      >
        {/* 3D Diorama Kingdom Artwork + Unique Guide Character Medallion */}
        <div
          className={`relative overflow-hidden bg-sky-100 shrink-0 ${
            options?.artworkHeightClass ?? 'h-44 sm:h-48'
          }`}
        >
          <img
            src={subject.imageUrl}
            alt={`Minh họa môn ${subject.name}`}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover animate-island-float group-hover:scale-[1.04] transition-transform duration-300 ${
              isLocked ? 'brightness-75 saturate-75' : ''
            }`}
            style={{ animationDelay: `${idx * 0.45}s` }}
          />
          <div className="absolute inset-x-0 bottom-0 h-22 bg-gradient-to-t from-slate-950/88 via-slate-950/45 to-transparent" />

          {isLocked && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>Thành viên</span>
            </div>
          )}

          {/* Floating Kingdom Guide Character Badge */}
          <div
            className="absolute top-3 right-3 w-12 h-12 rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white shadow-md flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
            title={`Nhân vật dẫn đường môn ${subject.name}`}
          >
            <CharacterAvatar
              character={theme.guideCharacter}
              mood="greeting"
              size="xs"
              animated={false}
            />
          </div>

          <div className="absolute bottom-3 left-4 right-4 text-white">
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight drop-shadow-xs">
              {subject.name}
            </h3>
          </div>
        </div>

        {/* Streamlined Uniform 3-Block Card Body */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
          <div className="space-y-2">
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed line-clamp-2">
              {subject.description}
            </p>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
              {questionCount > 0 || examCount > 0 || lessonCount > 0
                ? subject.id === 'toan_violympic' && violympicLevelSummary
                  ? `${violympicLevelSummary} · ${examCount} bộ đề · ${questionCount} câu hỏi`
                  : `${examCount} bộ đề · ${lessonCount} bài học · ${questionCount} câu hỏi`
                : 'Đang cập nhật câu hỏi'}
            </p>
          </div>

          {/* Real-Data Mastery Bar & Action Row */}
          <div className="space-y-3 pt-3 border-t border-slate-200">
            <GameProgressBar
              percent={mastery.progressPercent}
              barClassName={subject.accentBgClass}
              label="Tiến độ"
              valueText={`${mastery.progressPercent}%${mastery.bestPercent > 0 ? ` · Cao nhất ${mastery.bestPercent}%` : ''}`}
            />

            <div className="flex items-center justify-between gap-2 pt-0.5">
              {!isLocked && valleyAccess !== 'hidden' && pendingWrong > 0 ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioManager.play('click');
                    onOpenValley(subject.id);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-rose-800 hover:text-rose-950 underline decoration-rose-300 underline-offset-2 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ôn {pendingWrong} câu sai</span>
                </button>
              ) : (
                <span aria-hidden="true" />
              )}

              {isLocked ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-800 whitespace-nowrap shrink-0">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Dành cho thành viên</span>
                </span>
              ) : (
                <span
                  className={`inline-flex items-center gap-1 text-[15px] font-extrabold ${subject.accentTextClass} group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0`}
                >
                  <span>Vào học</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    );
  };

  const hasWrongRecords = wrongBankStats.totalRecords > 0;
  const valleyMasteryRate = hasWrongRecords
    ? Math.round((wrongBankStats.masteredCount / wrongBankStats.totalRecords) * 100)
    : 0;

  return (
    <div className="space-y-5 animate-page-reveal">
      {/* 1. Compact 2-Column Top Command Deck (keeps first row of subjects visible above the fold) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left (7 cols): Crisp Archipelago Hero Banner with Single Focal Action */}
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden game-hero-frame bg-slate-900 flex flex-col justify-end min-h-[164px] sm:min-h-[180px]">
          <img
            src={WORLD_MAP_BACKDROP_URL}
            alt="Bản đồ Vương Quốc Tri Thức — Đội Chiến Binh Chinh Phục Điểm 10"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/68 to-slate-900/20" />

          <div className="relative z-10 p-4 sm:p-5 space-y-1.5 max-w-xl">
            <p className="text-xs font-extrabold tracking-wide text-amber-200 drop-shadow-xs">
              Vương Quốc Tri Thức Lớp 4 · Học vui mỗi ngày
            </p>
            <h1
              className="font-display text-xl sm:text-2xl font-extrabold text-white leading-snug tracking-tight drop-shadow-xs"
              style={{ textWrap: 'balance' }}
            >
              Đội Chiến Binh — Chinh phục điểm 10 mỗi ngày
            </h1>
            <p className="text-sm text-slate-100 leading-relaxed max-w-lg">
              {studyHabit.isTodayGoalMet
                ? `Hôm nay con đã đạt mục tiêu ${studyHabit.goalMinutes} phút (${studyHabit.todayMinutes} phút) · Chuỗi ${studyHabit.currentStreakDays} ngày liên tiếp!`
                : `Tự học đều đặn ${studyHabit.goalMinutes} phút mỗi ngày để giữ chuỗi thói quen và nắm vững kiến thức HK1 & HK2.`}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {onStartPractice && dailyStudyPlan.tasks.length > 0 && (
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
              )}

              {questsAccess !== 'hidden' ? (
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
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                    questsAccess === 'allowed' && claimableCount > 0
                      ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-xs'
                      : 'bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-xs'
                  }`}
                >
                  {questsAccess === 'locked_member_only' ? (
                    <Lock className="w-4 h-4 text-amber-200" />
                  ) : (
                    <Target
                      className={`w-4 h-4 ${
                        questsAccess === 'allowed' && claimableCount > 0
                          ? 'text-slate-950'
                          : 'text-white'
                      }`}
                    />
                  )}
                  <span>
                    {questsAccess === 'allowed' && claimableCount > 0
                      ? `Nhận ${claimableCount} thưởng`
                      : 'Nhiệm vụ'}
                  </span>
                </button>
              ) : valleyAccess === 'allowed' && wrongBankStats.pendingCount > 0 ? (
                <button
                  type="button"
                  onClick={() => onOpenValley()}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ôn {wrongBankStats.pendingCount} câu sai</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Right (5 cols): Streamlined Warrior Profile Card (No duplicated draft banner) */}
        <aside className="lg:col-span-5 game-surface rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-2.5 border-sky-200/90 bg-gradient-to-b from-sky-50/75 via-white to-white">
          {/* Layer 1: Avatar + Editable Student Name + Audio/Settings + Full-Width XP Bar */}
          <div className="space-y-2.5">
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
                        placeholder="Nhập tên của em..."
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
                        title="Đổi tên của em"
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

            {/* Full-Width XP Progress Bar */}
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

          {/* Layer 2: Compact Habit Streak & Achievement Summary */}
          <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold tabular-nums">
            <button
              type="button"
              onClick={handleOpenProgress}
              title={`Chuỗi ${studyHabit.currentStreakDays} ngày liên tiếp · Kỷ lục ${studyHabit.bestStreakDays} ngày`}
              className="inline-flex items-center gap-1.5 text-orange-700 hover:text-orange-800 cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 text-orange-500 shrink-0" />
              <span>Chuỗi {studyHabit.currentStreakDays} ngày</span>
            </button>
            <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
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
          </div>

          {/* Layer 3: Compact Daily Mission & Drafts Manager Link (Zero duplication with Daily Plan Card 02) */}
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
                    <span className="text-emerald-800 font-extrabold">Nhiệm vụ:</span>{' '}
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

      {/* Compact Modal to Resume or Clean Up Saved Drafts */}
      {draftsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4"
          onClick={() => setDraftsModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Danh sách bài đang lưu dở"
            className="w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-extrabold text-slate-900">
                  Bài đang lưu dở ({draftCount})
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Chọn bài để làm tiếp hoặc xóa bớt các bài cũ không cần giữ nữa.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDraftsModalOpen(false)}
                aria-label="Đóng danh sách bài đang dở"
                className="w-9 h-9 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-2.5">
              {draftSessions.length === 0 ? (
                <p className="text-sm text-slate-600 text-center py-8">
                  Hiện không còn bài nào đang lưu dở.
                </p>
              ) : (
                draftSessions.map((draft) => {
                  const subj = SUBJECTS.find((s) => s.id === draft.subjectId);
                  const sem = resolveAttemptSemester(
                    { targetId: draft.targetId, targetType: draft.mode, title: draft.targetTitle },
                    semesterLookup,
                  );
                  const semShort = getSemesterShortLabel(sem);
                  const totalQ = Math.max(1, draft.questionIds.length);
                  const answeredQ = Object.keys(draft.answers ?? {}).length;
                  return (
                    <div
                      key={draft.sessionId}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-500 truncate">
                          {subj?.name ?? draft.subjectId}
                          {semShort ? ` · ${semShort}` : ''}
                          {' · '}
                          Đã làm {answeredQ}/{totalQ} câu
                        </p>
                        <p
                          className="font-display text-sm font-extrabold text-slate-900 truncate mt-0.5"
                          title={draft.targetTitle}
                        >
                          {draft.targetTitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            audioManager.play('click');
                            setDraftsModalOpen(false);
                            onResumeSession(draft);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold whitespace-nowrap cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>{draft.studyMode === 'mock_exam' ? 'Thi tiếp' : 'Làm tiếp'}</span>
                        </button>
                        {onDeleteDraft && (
                          <button
                            type="button"
                            onClick={() => {
                              audioManager.play('click');
                              onDeleteDraft(draft.sessionId);
                            }}
                            title="Xóa bài lưu dở này"
                            aria-label={`Xóa bài lưu dở ${draft.targetTitle}`}
                            className="w-8 h-8 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-700 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* 1.5 Smart Daily Self-Learning Plan & 15-Minute Goal Tracker */}
      {onStartPractice && dailyStudyPlan.tasks.length > 0 && (
        <DailySmartPlanCard
          plan={dailyStudyPlan}
          habit={studyHabit}
          onChangeGoalMinutes={handleChangeDailyGoalMinutes}
          selectedSemester={selectedSemester}
          onResumeSession={onResumeSession}
          onStartPractice={onStartPractice}
          onOpenValley={() => onOpenValley()}
        />
      )}

      {/* 2. Core Knowledge Kingdoms with Synchronized HK1 / HK2 Switcher */}
      {coreSubjects.length > 0 && (
        <section id="zone-core-subjects" className="space-y-4 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <KnowledgeCrystalSvg color="sky" className="w-8 h-8 shrink-0 hidden sm:block mt-1" />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-sky-800">
                  Vương Quốc Tri Thức Lớp 4
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 leading-tight">
                  Chọn môn học để bắt đầu ôn luyện
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums mt-1">
                  {coreSubjects.length} môn học chính
                  {arenaSubject ? ' + 1 Đấu trường Violympic' : ''} · {allSubjectStats.exams} bộ đề ·{' '}
                  {allSubjectStats.topics} chuyên đề · {allSubjectStats.lessons} bài học
                </p>
              </div>
            </div>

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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreSubjects.map((subject, idx) => renderIslandCard(subject, idx))}
          </div>
        </section>
      )}

      {/* 3. Balanced 3-Hub Adventure Row (Toán Violympic · Thế giới Mini Game · Thung lũng Rèn luyện) */}
      {(arenaSubject || miniGamesAccess !== 'hidden' || valleyAccess !== 'hidden') && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="flex items-center gap-3">
              <KnowledgeCrystalSvg color="emerald" className="w-8 h-8 shrink-0 hidden sm:block" />
              <div>
                <p className="text-xs sm:text-sm font-bold text-emerald-800">
                  Đấu trường, Trò chơi &amp; Rèn luyện chuyên sâu
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
                  Thử thách tư duy, chơi Mini Game và sửa câu sai
                </h2>
              </div>
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
              {liveMiniGameCount} trò chơi · Đấu trường &amp; Ôn lại câu sai
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {/* Hub 1: Đảo Toán Violympic */}
            {arenaSubject &&
              renderIslandCard(arenaSubject, coreSubjects.length, {
                artworkHeightClass: 'h-44 sm:h-48',
                extraClassName: 'border-rose-300',
              })}

            {/* Hub 2: Thế giới Mini Game */}
            {miniGamesAccess !== 'hidden' && (() => {
              const isLocked = miniGamesAccess === 'locked_member_only';
              return (
                <motion.article
                  initial={settings.reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: 0.24 }}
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
                  <div className="relative h-44 sm:h-48 overflow-hidden bg-sky-100 shrink-0">
                    {!miniGameImgFailed ? (
                      <img
                        src={MINI_GAME_WORLD_ISLAND_URL}
                        alt="Thế giới Mini Game — Học vui kiến thức Lớp 4"
                        referrerPolicy="no-referrer"
                        onError={() => setMiniGameImgFailed(true)}
                        className={`w-full h-full object-cover animate-island-float group-hover:scale-[1.04] transition-transform duration-300 ${
                          isLocked ? 'brightness-75 saturate-75' : ''
                        }`}
                        style={{ animationDelay: `${(coreSubjects.length + 1) * 0.45}s` }}
                      />
                    ) : (
                      <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300">
                        <MiniGameWorldDioramaSvg />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-22 bg-gradient-to-t from-slate-950/88 via-slate-950/45 to-transparent" />

                    {isLocked && (
                      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md">
                        <Lock className="w-3.5 h-3.5 shrink-0" />
                        <span>Thành viên</span>
                      </div>
                    )}

                    <div
                      className="absolute top-3 right-3 w-12 h-12 rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white shadow-md flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
                      title="Thế giới Mini Game"
                    >
                      <Gamepad2 className="w-6 h-6 text-indigo-700" />
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight drop-shadow-xs">
                        Thế giới Mini Game
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                    <div className="space-y-2">
                      <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed line-clamp-2">
                        Vừa chơi vừa ôn kiến thức qua 4 trò chơi tương tác sinh động để nhận XP và Sao thưởng.
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-indigo-800 tabular-nums">
                        {liveMiniGameCount} trò chơi · Đua xe · Chuông vàng · Triệu phú nhí · Thỏ đào cà rốt
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-200">
                      <GameProgressBar
                        percent={Math.min(100, recentRuns.length * 20)}
                        barClassName="bg-indigo-600"
                        label="Hoạt động Mini Game"
                        valueText={`${recentRuns.length} lượt đã chơi`}
                      />

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <span className="text-xs sm:text-sm text-slate-600 font-semibold">
                          Vừa chơi vừa nhận Sao
                        </span>
                        {isLocked ? (
                          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-800 whitespace-nowrap shrink-0">
                            <Lock className="w-3.5 h-3.5" />
                            <span>Dành cho thành viên</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[15px] font-extrabold text-indigo-800 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                            <span>Vào chơi</span>
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })()}

            {/* Hub 3: Thung lũng Rèn luyện */}
            {valleyAccess !== 'hidden' && (() => {
              const isLocked = valleyAccess === 'locked_member_only';
              return (
                <motion.article
                  initial={settings.reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: 0.28 }}
                  onClick={() => {
                    if (isLocked) {
                      audioManager.play('click');
                      onRequireMember?.('Thung lũng Rèn luyện');
                      return;
                    }
                    onOpenValley();
                  }}
                  className={`group game-surface-interactive rounded-3xl overflow-hidden bg-white flex flex-col cursor-pointer h-full md:col-span-2 lg:col-span-1 ${
                    isLocked ? 'border-amber-300/80' : 'border-emerald-300'
                  }`}
                >
                  <div className="relative h-44 sm:h-48 overflow-hidden bg-emerald-900 shrink-0">
                    {!valleyImgFailed ? (
                      <img
                        src={TRAINING_VALLEY_HERO_URL}
                        alt="Thung lũng Rèn luyện — Ngân hàng câu sai riêng"
                        referrerPolicy="no-referrer"
                        onError={() => setValleyImgFailed(true)}
                        className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ${
                          isLocked ? 'brightness-75 saturate-75' : ''
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-emerald-700 via-teal-700 to-sky-800 flex items-center justify-center text-white">
                        <Mountain className="w-14 h-14 opacity-80" />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-22 bg-gradient-to-t from-slate-950/88 via-slate-950/45 to-transparent" />

                    {isLocked && (
                      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md">
                        <Lock className="w-3.5 h-3.5 shrink-0" />
                        <span>Thành viên</span>
                      </div>
                    )}

                    <div
                      className="absolute top-3 right-3 w-12 h-12 rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white shadow-md flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
                      title="Robot Trợ Lý đồng hành rèn luyện câu sai"
                    >
                      <CharacterAvatar
                        character="robot_helper"
                        mood="encouraging"
                        size="xs"
                        animated={false}
                      />
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight drop-shadow-xs">
                        Thung lũng Rèn luyện
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                    <div className="space-y-2">
                      <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed line-clamp-2">
                        {wrongBankStats.pendingCount > 0
                          ? `Có ${wrongBankStats.pendingCount} câu chưa đúng đang chờ em ôn lại đúng phần còn yếu để nắm chắc bài.`
                          : 'Tự động lưu các câu làm chưa đúng để em luyện lại riêng cho tới khi vững hoàn toàn.'}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-emerald-800 tabular-nums">
                        {wrongBankStats.pendingCount} câu cần ôn · {wrongBankStats.masteredCount} câu đã vững
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-200">
                      <GameProgressBar
                        percent={valleyMasteryRate}
                        barClassName="bg-emerald-600"
                        label="Tỉ lệ khắc phục"
                        valueText={
                          hasWrongRecords ? `${valleyMasteryRate}%` : 'Chưa có câu sai · 0%'
                        }
                      />

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <span className="text-xs sm:text-sm text-slate-600 font-semibold">
                          Luyện riêng câu sai
                        </span>
                        {isLocked ? (
                          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-800 whitespace-nowrap shrink-0">
                            <Lock className="w-3.5 h-3.5" />
                            <span>Dành cho thành viên</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[15px] font-extrabold text-emerald-800 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                            <span>Mở thung lũng</span>
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        )}
                      </div>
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
