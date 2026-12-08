import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Play,
  Compass,
  Award,
  RotateCcw,
  Mountain,
  Sparkles,
  Target,
  Gamepad2,
} from 'lucide-react';
import {
  MINI_GAME_WORLD_ISLAND_URL,
  TRAINING_VALLEY_HERO_URL,
  WORLD_MAP_BACKDROP_URL,
} from '../../data/subjects';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { SavedSession, SubjectId, SubjectMeta } from '../../types/curriculum';
import { WrongBankStats, WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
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
  GameHUD,
  GameProgressBar,
} from '../../game/ui/GameDesignSystem';
import { useQuests } from '../../game/quests/questContext';

interface WorldMapHomeProps {
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  wrongBankStats: WrongBankStats;
  onSelectSubject: (subjectId: SubjectId) => void;
  onResumeSession: (session: SavedSession) => void;
  onOpenQuests: () => void;
  onOpenMiniGames: () => void;
  onOpenCatalog: () => void;
  onOpenValley: (subjectId?: SubjectId) => void;
  onOpenProgress: () => void;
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
  onSelectSubject,
  onResumeSession,
  onOpenQuests,
  onOpenMiniGames,
  onOpenCatalog,
  onOpenValley,
  onOpenProgress,
}) => {
  const [valleyImgFailed, setValleyImgFailed] = useState(false);
  const [miniGameImgFailed, setMiniGameImgFailed] = useState(false);
  const { settings } = useGameSettings();
  const { state: gState, getMissions } = useGamification();
  const { evaluateQuests } = useQuests();
  const { recentRuns, templateEnabledMap } = useMiniGames();
  const missions = getMissions(sessions, wrongBank);
  const { claimableCount } = React.useMemo(
    () => evaluateQuests(sessions, wrongBank),
    [evaluateQuests, sessions, wrongBank],
  );
  const {
    subjects: SUBJECTS,
    exams: EXAMS,
    topics: TOPICS,
    lessons: LESSONS,
    getExamsBySubject,
    getLessonsBySubject,
    getQuestionsBySubject,
    getTopicsBySubject,
  } = useSharedCurriculum();

  const latestDraft = sessions.find((s) => s.status === 'in_progress');
  const draftCount = sessions.filter((s) => s.status === 'in_progress').length;
  const completedSessions = sessions.filter((s) => s.status === 'completed');
  const perfectCount = completedSessions.filter((s) => s.accuracyPercent === 100).length;

  const liveMiniGameCount = LIVE_MINI_GAME_TEMPLATES.filter(
    (t) => templateEnabledMap[t.gameTemplateId] !== false,
  ).length;

  // 6 Core Kingdoms in balanced 3x2 grid; Violympic Arena joins Mini Game World & Training Valley in a balanced 3-hub Zone 2
  const arenaSubject = SUBJECTS.find((s) => s.id === 'toan_violympic') ?? null;
  const coreSubjects = arenaSubject
    ? SUBJECTS.filter((s) => s.id !== 'toan_violympic')
    : SUBJECTS;

  const getSubjectMastery = (subjectId: SubjectId) => {
    const subjCompleted = completedSessions.filter((s) => s.subjectId === subjectId);
    const uniqueTargets = new Set(subjCompleted.map((s) => s.targetId));
    const totalTargets =
      getExamsBySubject(subjectId).length +
      getTopicsBySubject(subjectId).length +
      getLessonsBySubject(subjectId).length;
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
    const examCount = getExamsBySubject(subject.id).length;
    const topicCount = getTopicsBySubject(subject.id).length;
    const lessonCount = getLessonsBySubject(subject.id).length;
    const questionCount = getQuestionsBySubject(subject.id).length;
    const pendingWrong = wrongBankStats.bySubject[subject.id]?.pending ?? 0;

    return (
      <motion.article
        key={subject.id}
        initial={settings.reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: idx * 0.035 }}
        onClick={() => onSelectSubject(subject.id)}
        className={`group game-surface-interactive rounded-3xl overflow-hidden flex flex-col cursor-pointer h-full ${
          options?.extraClassName ?? ''
        }`}
      >
        {/* 3D Diorama Kingdom Artwork + Floating Guide Character Medallion */}
        <div
          className={`relative overflow-hidden bg-sky-100 shrink-0 ${
            options?.artworkHeightClass ?? 'h-48 sm:h-52'
          }`}
        >
          <img
            src={subject.imageUrl}
            alt={`${theme.kingdomVietnamese} — ${subject.name}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover animate-island-float group-hover:scale-[1.04] transition-transform duration-300"
            style={{ animationDelay: `${idx * 0.45}s` }}
          />
          <div className="absolute inset-x-0 bottom-0 h-26 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-transparent" />

          {/* Floating Kingdom Guide Character Badge */}
          <div
            className="absolute top-3 right-3 w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white shadow-md flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
            title={`Nhân vật dẫn đường: ${theme.kingdomVietnamese}`}
          >
            <CharacterAvatar
              character={theme.guideCharacter}
              mood="greeting"
              size="xs"
              animated={false}
            />
          </div>

          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
            <div className="min-w-0">
              <p className="text-xs font-bold text-amber-200 tracking-wide truncate">
                {theme.kingdomVietnamese}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                {subject.name}
              </h3>
            </div>
            <span className="font-mono text-xs sm:text-sm font-bold text-sky-100 tabular-nums shrink-0">
              {questionCount > 0 ? `${questionCount} câu` : 'Sẵn sàng'}
            </span>
          </div>
        </div>

        {/* Clean Content Body */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-slate-600 tabular-nums">
              {questionCount > 0 || examCount > 0 || topicCount > 0
                ? `${examCount} bộ đề · ${topicCount} chuyên đề · ${lessonCount} bài học`
                : 'Đã sẵn sàng · Chờ nạp ngân hàng câu hỏi'}
            </p>
            <p className="text-sm text-slate-700 leading-relaxed line-clamp-2">
              {subject.description}
            </p>
          </div>

          {/* Real-Data Mastery Bar & Action Row */}
          <div className="space-y-2.5 pt-3 border-t border-slate-200">
            <GameProgressBar
              percent={mastery.progressPercent}
              barClassName={subject.accentBgClass}
              label="Tiến độ"
              valueText={`${mastery.progressPercent}%${mastery.bestPercent > 0 ? ` · Cao nhất ${mastery.bestPercent}%` : ''}`}
            />

            <div className="flex items-center justify-between gap-2 pt-0.5">
              {pendingWrong > 0 ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioManager.play('click');
                    onOpenValley(subject.id);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-rose-700 hover:text-rose-900 underline decoration-rose-300 underline-offset-2 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ôn {pendingWrong} câu sai</span>
                </button>
              ) : (
                <span className="text-xs sm:text-sm text-slate-500 font-semibold truncate">
                  {theme.landmarkLabel}
                </span>
              )}

              <span
                className={`inline-flex items-center gap-1 text-sm font-extrabold ${subject.accentTextClass} group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0`}
              >
                <span>Mở cổng</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    );
  };

  const valleyMasteryRate =
    wrongBankStats.totalRecords > 0
      ? Math.round((wrongBankStats.masteredCount / wrongBankStats.totalRecords) * 100)
      : 100;

  return (
    <div className="space-y-8 animate-page-reveal">
      {/* 0. Streamlined Warrior HUD Bar */}
      <GameHUD
        completedCount={completedSessions.length}
        perfectCount={perfectCount}
        pendingWrongCount={wrongBankStats.pendingCount}
        dailyMissionLabel={missions.daily.title}
        dailyMissionPercent={missions.daily.progressPercent}
        onOpenQuests={onOpenQuests}
        onOpenValley={() => onOpenValley()}
        onOpenProgress={onOpenProgress}
      />

      {/* 1. Focused Hero World Banner (Single Dominant Primary CTA + 1 Quiet Secondary CTA) */}
      <section className="relative rounded-3xl overflow-hidden game-hero-frame bg-slate-900">
        <div className="relative min-h-[250px] sm:min-h-[295px] flex items-end">
          <img
            src={WORLD_MAP_BACKDROP_URL}
            alt="Bản đồ Vương Quốc Tri Thức — Đội Chiến Binh Chinh Phục Điểm 10"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-sky-950/35" />

          <div className="relative z-10 w-full p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-200">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Đội Chiến Binh – Chinh Phục Điểm 10 · Ôn tập Lớp 4</span>
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Khám phá Vương Quốc Tri Thức và chinh phục điểm 10
              </h1>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-xl">
                Chọn một vương quốc bên dưới để ôn luyện theo bài học, bộ đề, đấu trường Mini Game hoặc rèn lại câu sai cùng Robot Trợ Lý.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {latestDraft ? (
                  <GameButton
                    variant="amber"
                    size="lg"
                    onClick={() => onResumeSession(latestDraft)}
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>Tiếp tục bài đang dở</span>
                  </GameButton>
                ) : (
                  <GameButton
                    variant="primary"
                    size="lg"
                    onClick={onOpenCatalog}
                  >
                    <Compass className="w-5 h-5" />
                    <span>Bắt đầu hành trình</span>
                  </GameButton>
                )}

                <GameButton
                  variant="secondary"
                  size="lg"
                  onClick={onOpenQuests}
                >
                  <Target className="w-5 h-5 text-sky-700" />
                  <span>
                    {claimableCount > 0
                      ? `Nhiệm vụ (${claimableCount} thưởng)`
                      : 'Trung tâm Nhiệm vụ'}
                  </span>
                </GameButton>
              </div>
            </div>

            {/* Layered 3D Hero Warrior + Robot Assistant Showcase */}
            <div className="hidden lg:flex items-end gap-2 shrink-0 pr-2">
              <CharacterAvatar
                character={settings.heroAvatar}
                mood="greeting"
                size="lg"
                outfitVariant={gState.profile.equippedOutfit}
                accessorySlot={gState.profile.equippedAccessory}
                petSlot={gState.profile.equippedPet}
                animated={!settings.reduceMotion}
              />
              <div className="-ml-4 mb-1">
                <CharacterAvatar
                  character="robot_helper"
                  mood="happy"
                  size="md"
                  animated={!settings.reduceMotion}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Resume Paused Session Banner (Compact & High-Clarity) */}
      {latestDraft && (() => {
        const isMock = latestDraft.studyMode === 'mock_exam';
        const remSecs =
          isMock && latestDraft.timeLimitSeconds
            ? Math.max(0, latestDraft.timeLimitSeconds - latestDraft.elapsedSeconds)
            : null;
        const remText =
          remSecs !== null
            ? ` · Còn ${String(Math.floor(remSecs / 60)).padStart(2, '0')}:${String(remSecs % 60).padStart(2, '0')}`
            : '';

        return (
          <section
            className={`game-surface rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isMock ? 'bg-amber-50/90 border-amber-300' : 'bg-sky-50/90 border-sky-300'
            }`}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <CharacterAvatar
                character="robot_helper"
                mood="encouraging"
                size="xs"
                animated={false}
                className="hidden sm:block shrink-0"
              />
              <div className="min-w-0">
                <p className={`text-xs font-bold ${isMock ? 'text-amber-900' : 'text-sky-800'}`}>
                  {isMock ? 'Bài thi thử đang tạm dừng' : 'Bài luyện tập đang lưu dở'} · Câu {latestDraft.currentIndex + 1}/{latestDraft.questionIds.length}
                  {remText}
                </p>
                <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-950 truncate">
                  {latestDraft.targetTitle}
                </h2>
              </div>
            </div>
            <GameButton
              variant="amber"
              size="sm"
              onClick={() => onResumeSession(latestDraft)}
            >
              <Play className="w-4 h-4" />
              <span>{isMock ? 'Thi tiếp' : 'Làm tiếp'}</span>
            </GameButton>
          </section>
        );
      })()}

      {/* Mobile Quick-Jump Strip */}
      <section className="md:hidden space-y-2" aria-label="Điều hướng nhanh các vương quốc">
        <p className="text-xs font-bold text-sky-900">Chọn nhanh vương quốc</p>
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
          {SUBJECTS.map((subj) => {
            const theme = getKingdomTheme(subj.id);
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onSelectSubject(subj.id)}
                className="game-surface rounded-2xl px-3 py-2 flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <CharacterAvatar
                  character={theme.guideCharacter}
                  mood="idle"
                  size="xs"
                  animated={false}
                  className="w-8 h-8"
                />
                <span className="font-display text-sm font-extrabold text-slate-950 whitespace-nowrap">
                  {subj.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Zone 1: 6 Core Knowledge Kingdoms (Balanced 3x2 Desktop Grid — High Viewport Presence) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex items-center gap-3">
            <KnowledgeCrystalSvg color="sky" className="w-8 h-8 shrink-0 hidden sm:block" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-sky-800">
                Khu vực 1 · Vương quốc Kiến thức Lớp 4
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
                Chọn môn học để bắt đầu ôn luyện
              </h2>
            </div>
          </div>
          <p className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
            {SUBJECTS.length} môn học · {EXAMS.length} bộ đề · {TOPICS.length} chuyên đề · {LESSONS.length} bài học
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreSubjects.map((subject, idx) => renderIslandCard(subject, idx))}
        </div>
      </section>

      {/* 3. Zone 2: Balanced 3-Hub Adventure Row (Violympic Arena · Mini Game World · Thung lũng Rèn luyện) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex items-center gap-3">
            <KnowledgeCrystalSvg color="emerald" className="w-8 h-8 shrink-0 hidden sm:block" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-emerald-800">
                Khu vực 2 · Đấu trường, Trò chơi &amp; Rèn luyện chuyên sâu
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
                Thử thách tư duy, chơi Mini Game và sửa câu sai
              </h2>
            </div>
          </div>
          <p className="text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
            {liveMiniGameCount} Mini Game mở · {wrongBankStats.pendingCount} câu cần ôn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {/* Hub 1: Đảo Toán Violympic */}
          {arenaSubject &&
            renderIslandCard(arenaSubject, coreSubjects.length, {
              artworkHeightClass: 'h-48 sm:h-52',
              extraClassName: 'border-rose-300',
            })}

          {/* Hub 2: Mini Game World (Identical 3D Diorama Card Anatomy) */}
          <motion.article
            initial={settings.reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.24 }}
            onClick={() => {
              audioManager.play('portal');
              onOpenMiniGames();
            }}
            className="group game-surface-interactive rounded-3xl overflow-hidden border-indigo-300 bg-white flex flex-col cursor-pointer h-full"
          >
            <div className="relative h-48 sm:h-52 overflow-hidden bg-sky-100 shrink-0">
              {!miniGameImgFailed ? (
                <img
                  src={MINI_GAME_WORLD_ISLAND_URL}
                  alt="Thế giới trò chơi kiến thức — Mini Game World"
                  referrerPolicy="no-referrer"
                  onError={() => setMiniGameImgFailed(true)}
                  className="w-full h-full object-cover animate-island-float group-hover:scale-[1.04] transition-transform duration-300"
                  style={{ animationDelay: `${(coreSubjects.length + 1) * 0.45}s` }}
                />
              ) : (
                <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300">
                  <MiniGameWorldDioramaSvg />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-26 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-transparent" />

              <div
                className="absolute top-3 right-3 w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white shadow-md flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
                title="Thế giới trò chơi kiến thức"
              >
                <Gamepad2 className="w-6 h-6 text-indigo-700" />
              </div>

              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-amber-200 tracking-wide truncate">
                    Thế giới trò chơi kiến thức
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                    Mini Game World
                  </h3>
                </div>
                <span className="font-mono text-xs sm:text-sm font-bold text-sky-100 tabular-nums shrink-0">
                  {liveMiniGameCount} game
                </span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-indigo-800 tabular-nums">
                  Đua xe · Chuông vàng · Triệu phú nhí · Thỏ đào cà rốt
                </p>
                <p className="text-sm text-slate-700 leading-relaxed line-clamp-2">
                  Chơi trò chơi ôn tập trực tiếp từ ngân hàng đề chuẩn 7 môn học, nhận XP và Sao thưởng vui nhộn.
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-slate-200">
                <GameProgressBar
                  percent={Math.min(100, recentRuns.length * 20)}
                  barClassName="bg-indigo-600"
                  label="Hoạt động Mini Game"
                  valueText={`${recentRuns.length} lượt đã chơi`}
                />

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-xs sm:text-sm text-slate-500 font-semibold truncate">
                    Tách biệt điểm kiểm tra
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-extrabold text-indigo-700 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                    <span>Vào chơi</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Hub 3: Thung lũng Rèn luyện (Identical 3D Diorama Card Anatomy) */}
          <motion.article
            initial={settings.reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.28 }}
            onClick={() => onOpenValley()}
            className="group game-surface-interactive rounded-3xl overflow-hidden border-emerald-300 bg-white flex flex-col cursor-pointer h-full md:col-span-2 lg:col-span-1"
          >
            <div className="relative h-48 sm:h-52 overflow-hidden bg-emerald-900 shrink-0">
              {!valleyImgFailed ? (
                <img
                  src={TRAINING_VALLEY_HERO_URL}
                  alt="Thung lũng Rèn luyện — Ngân hàng câu sai riêng"
                  referrerPolicy="no-referrer"
                  onError={() => setValleyImgFailed(true)}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-emerald-700 via-teal-700 to-sky-800 flex items-center justify-center text-white">
                  <Mountain className="w-14 h-14 opacity-80" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-26 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-transparent" />

              <div
                className="absolute top-3 right-3 w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white shadow-md flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
                title="Robot Trợ Lý đồng hành rèn luyện câu sai"
              >
                <CharacterAvatar
                  character="robot_helper"
                  mood="encouraging"
                  size="xs"
                  animated={false}
                />
              </div>

              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-emerald-200 tracking-wide truncate">
                    Ngân hàng câu sai riêng
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                    Thung lũng Rèn luyện
                  </h3>
                </div>
                <span className="font-mono text-xs sm:text-sm font-bold text-amber-200 tabular-nums shrink-0">
                  {wrongBankStats.pendingCount} câu
                </span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-emerald-800 tabular-nums">
                  {wrongBankStats.pendingCount} cần ôn · {wrongBankStats.masteredCount} đã vững · Lọc theo môn &amp; bài
                </p>
                <p className="text-sm text-slate-700 leading-relaxed line-clamp-2">
                  {wrongBankStats.pendingCount > 0
                    ? `Có ${wrongBankStats.pendingCount} câu chưa đúng đang chờ con ôn lại theo đúng bài học để chuyển sang Đã chinh phục.`
                    : 'Mọi câu trả lời chưa đúng sẽ tự động lưu tại đây để con luyện lại cho tới khi vững hoàn toàn.'}
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-slate-200">
                <GameProgressBar
                  percent={valleyMasteryRate}
                  barClassName="bg-emerald-600"
                  label="Tỉ lệ khắc phục"
                  valueText={`${valleyMasteryRate}%`}
                />

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-xs sm:text-sm text-slate-500 font-semibold truncate">
                    Luyện riêng câu sai
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-extrabold text-emerald-700 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                    <span>Mở thung lũng</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* 4. Unified Compact 4-Metric Learning Summary Bar (Clean Hairline Dividers, Zero Clutter) */}
      <section
        aria-label="Tổng quan tiến độ học tập"
        className="game-surface rounded-3xl overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
      >
        <button
          type="button"
          onClick={() => {
            audioManager.play('click');
            onOpenProgress();
          }}
          className="p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:bg-sky-50/50 transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs font-bold text-slate-500">Bài đã hoàn thành</p>
            <p className="font-display text-2xl font-extrabold text-slate-950 tabular-nums mt-0.5">
              {completedSessions.length}
            </p>
          </div>
          <BookOpen className="w-5 h-5 text-sky-700 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => {
            audioManager.play('click');
            onOpenProgress();
          }}
          className="p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:bg-amber-50/50 transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs font-bold text-slate-500">Chinh phục 100%</p>
            <p className="font-display text-2xl font-extrabold text-slate-950 tabular-nums mt-0.5">
              {perfectCount}
            </p>
          </div>
          <Award className="w-5 h-5 text-amber-600 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onOpenValley()}
          className="p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:bg-rose-50/50 transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs font-bold text-slate-500">Câu sai cần ôn</p>
            <p
              className={`font-display text-2xl font-extrabold tabular-nums mt-0.5 ${
                wrongBankStats.pendingCount > 0 ? 'text-rose-700' : 'text-emerald-700'
              }`}
            >
              {wrongBankStats.pendingCount}
            </p>
          </div>
          <RotateCcw
            className={`w-5 h-5 shrink-0 ${
              wrongBankStats.pendingCount > 0 ? 'text-rose-600' : 'text-emerald-600'
            }`}
          />
        </button>

        <button
          type="button"
          onClick={() => {
            audioManager.play('click');
            if (latestDraft) onResumeSession(latestDraft);
            else onOpenProgress();
          }}
          className="p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:bg-emerald-50/50 transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs font-bold text-slate-500">Bài đang lưu dở</p>
            <p className="font-display text-2xl font-extrabold text-slate-950 tabular-nums mt-0.5">
              {draftCount}
            </p>
          </div>
          <Play className="w-5 h-5 text-emerald-700 shrink-0" />
        </button>
      </section>
    </div>
  );
};
