import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Car,
  Check,
  ChevronDown,
  ChevronUp,
  Crown,
  Gamepad2,
  Lock,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  Star,
  Trash2,
} from 'lucide-react';
import { MINI_GAME_WORLD_HERO_URL } from '../../data/subjects';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import {
  Question,
  QuestionGradeResult,
  SavedSession,
  SubjectId,
} from '../../types/curriculum';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { audioManager } from '../../game/audioManager';
import { useGameSettings } from '../../game/gameSettingsContext';
import { useGamification } from '../../game/gamification/gamificationContext';
import { CharacterAvatar } from '../../game/svg/CharacterAvatar';
import { GameButton } from '../../game/ui/GameDesignSystem';
import { useMiniGames } from '../../game/minigames/miniGameContext';
import {
  createMiniGameRun,
  filterCompatibleQuestions,
} from '../../game/minigames/miniGameEngine';
import {
  getMiniGameTemplateById,
  LIVE_MINI_GAME_TEMPLATES,
} from '../../game/minigames/miniGameRegistry';
import {
  LiveMiniGameTemplateId,
  MiniGameBotSpeed,
  MiniGameDifficultyFilter,
  MiniGameLaunchSetup,
  MiniGameResultSummary,
  MiniGameRunSnapshot,
  MiniGameSourceScope,
  MiniGameTimerMode,
} from '../../game/minigames/miniGameTypes';
import { LazyMiniGameRunner } from '../../game/minigames/shared/LazyMiniGameRunner';
import { MiniGameResultScreen } from '../../game/minigames/shared/MiniGameResultScreen';

interface MiniGameWorldViewProps {
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  onQuestionGraded: (
    runId: string,
    sourceTitle: string,
    question: Question,
    grade: QuestionGradeResult,
  ) => void;
  onRetryWrongQuestions: (params: {
    subjectId: SubjectId;
    title: string;
    wrongIds: string[];
  }) => void;
  onBackToMap: () => void;
  onRequireMember?: (label: string) => void;
}

function renderGameEmblem(
  kind: 'car' | 'bell' | 'crown' | 'carrot' | 'planned',
  tone: 'light' | 'colored' = 'light',
) {
  const isLight = tone === 'light';
  switch (kind) {
    case 'car':
      return <Car className={isLight ? 'w-5 h-5 text-white' : 'w-4 h-4 text-sky-700'} />;
    case 'bell':
      return <Bell className={isLight ? 'w-5 h-5 text-white' : 'w-4 h-4 text-amber-600'} />;
    case 'crown':
      return <Crown className={isLight ? 'w-5 h-5 text-white' : 'w-4 h-4 text-indigo-700'} />;
    case 'carrot':
      return <Sprout className={isLight ? 'w-5 h-5 text-white' : 'w-4 h-4 text-emerald-700'} />;
    default:
      return <Gamepad2 className={isLight ? 'w-5 h-5 text-white' : 'w-4 h-4 text-slate-700'} />;
  }
}

/**
 * Renders the 3D miniature diorama artwork for each Mini Game card,
 * falling back cleanly to the custom vector illustration if an image fails to load.
 */
const MiniGameCardArt: React.FC<{
  kind: 'car' | 'bell' | 'crown' | 'carrot' | 'planned';
  imageUrl?: string;
  title: string;
}> = ({ kind, imageUrl, title }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={`Ảnh bìa trò chơi ${title}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
      />
    );
  }

  if (kind === 'car') {
    return (
      <svg viewBox="0 0 320 110" className="w-full h-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="cardRaceBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>
        <rect width="320" height="110" fill="url(#cardRaceBg)" />
        <path d="M0 110 L95 46 L225 46 L320 110 Z" fill="#1e293b" opacity="0.85" />
        <line x1="160" y1="50" x2="160" y2="108" stroke="#facc15" strokeWidth="4" strokeDasharray="10 8" />
        <g transform="translate(118, 52)">
          <rect x="0" y="14" width="66" height="22" rx="10" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
          <path d="M14 14 L22 4 L44 4 L52 14 Z" fill="#bae6fd" />
          <circle cx="16" cy="36" r="7" fill="#0f172a" stroke="#fff" strokeWidth="2" />
          <circle cx="50" cy="36" r="7" fill="#0f172a" stroke="#fff" strokeWidth="2" />
          <path d="M-16 20 L-4 20 M-22 27 L-5 27" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    );
  }
  if (kind === 'bell') {
    return (
      <svg viewBox="0 0 320 110" className="w-full h-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="cardBellBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c2d12" />
            <stop offset="55%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
        </defs>
        <rect width="320" height="110" fill="url(#cardBellBg)" />
        <polygon points="85,0 145,110 35,110" fill="#fef08a" opacity="0.16" />
        <polygon points="235,0 285,110 175,110" fill="#fef08a" opacity="0.16" />
        <g transform="translate(132, 18)">
          <path
            d="M28 8 C12 8 8 22 8 44 L2 58 L54 58 L48 44 C48 22 44 8 28 8 Z"
            fill="#fbbf24"
            stroke="#fef9c3"
            strokeWidth="2.5"
          />
          <circle cx="28" cy="63" r="6" fill="#78350f" />
          <path d="M15 24 Q20 15 28 15" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      </svg>
    );
  }
  if (kind === 'crown') {
    return (
      <svg viewBox="0 0 320 110" className="w-full h-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="cardMilBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="60%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>
        <rect width="320" height="110" fill="url(#cardMilBg)" />
        <circle cx="160" cy="56" r="46" fill="none" stroke="#818cf8" strokeWidth="2" opacity="0.45" />
        <circle cx="160" cy="56" r="32" fill="none" stroke="#fde68a" strokeWidth="2" opacity="0.5" />
        <g transform="translate(128, 28)">
          <path
            d="M6 42 L12 14 L26 28 L32 8 L38 28 L52 14 L58 42 Z"
            fill="#fbbf24"
            stroke="#fef9c3"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="6" y="44" width="52" height="8" rx="4" fill="#f59e0b" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 110" className="w-full h-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="cardGardenBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <rect width="320" height="110" fill="url(#cardGardenBg)" />
      <ellipse cx="160" cy="108" rx="180" ry="34" fill="#15803d" />
      <g transform="translate(118, 24)">
        <ellipse cx="26" cy="44" rx="18" ry="20" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
        <ellipse cx="18" cy="14" rx="5.5" ry="15" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
        <ellipse cx="34" cy="14" rx="5.5" ry="15" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
        <ellipse cx="18" cy="15" rx="2.5" ry="9" fill="#fbcfe8" />
        <ellipse cx="34" cy="15" rx="2.5" ry="9" fill="#fbcfe8" />
        <circle cx="20" cy="40" r="2.6" fill="#0f172a" />
        <circle cx="32" cy="40" r="2.6" fill="#0f172a" />
        <circle cx="26" cy="45" r="2" fill="#fb7185" />
      </g>
      <g transform="translate(178, 34)">
        <path d="M14 14 C8 2 18 0 20 12 C24 0 32 4 24 14" fill="#4ade80" />
        <path d="M10 14 Q20 10 30 14 L22 48 Q20 52 18 48 Z" fill="#f97316" stroke="#ffedd5" strokeWidth="2" />
      </g>
    </svg>
  );
};

export const MiniGameWorldView: React.FC<MiniGameWorldViewProps> = ({
  sessions,
  wrongBank,
  onQuestionGraded,
  onRetryWrongQuestions,
  onBackToMap,
  onRequireMember,
}) => {
  const { settings } = useGameSettings();
  const { state: gState } = useGamification();
  const {
    subjects,
    questions,
    questionMap,
    getKingdomAccess,
    getMiniGameAccess,
    getExamsBySubject,
    getTopicsBySubject,
    getLessonsBySubject,
  } = useSharedCurriculum();
  const {
    templateEnabledMap,
    activeRun,
    recentRuns,
    persistActiveRun,
    finalizeMiniGameRun,
    ensureMiniGamesCloudLoaded,
  } = useMiniGames();

  useEffect(() => {
    ensureMiniGamesCloudLoaded('student');
  }, [ensureMiniGamesCloudLoaded]);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const visibleTemplates = useMemo(
    () =>
      LIVE_MINI_GAME_TEMPLATES.filter(
        (t) =>
          templateEnabledMap[t.gameTemplateId] !== false &&
          getMiniGameAccess(t.gameTemplateId) !== 'hidden',
      ),
    [getMiniGameAccess, templateEnabledMap],
  );

  const allowedTemplates = useMemo(
    () => visibleTemplates.filter((t) => getMiniGameAccess(t.gameTemplateId) === 'allowed'),
    [getMiniGameAccess, visibleTemplates],
  );

  const allowedSubjects = useMemo(
    () => subjects.filter((s) => getKingdomAccess(s.id) === 'allowed'),
    [getKingdomAccess, subjects],
  );

  // View phase: hub -> playing -> result
  const [phase, setPhase] = useState<'hub' | 'playing' | 'result'>('hub');
  const [currentRun, setCurrentRun] = useState<MiniGameRunSnapshot | null>(null);
  const [lastResult, setLastResult] = useState<MiniGameResultSummary | null>(null);
  const [completedSnapshot, setCompletedSnapshot] = useState<MiniGameRunSnapshot | null>(null);

  // Run Setup Form State
  const [selectedTemplateId, setSelectedTemplateId] = useState<LiveMiniGameTemplateId>(
    allowedTemplates[0]?.gameTemplateId ??
      visibleTemplates[0]?.gameTemplateId ??
      'racing_knowledge',
  );
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>(
    allowedSubjects.find((s) => questions.some((q) => q.subjectId === s.id))?.id ??
      allowedSubjects[0]?.id ??
      'toan',
  );
  const [sourceScope, setSourceScope] = useState<MiniGameSourceScope>('subject');
  const [targetId, setTargetId] = useState<string>('');
  const [difficulty, setDifficulty] = useState<MiniGameDifficultyFilter>('all');
  const [questionCount, setQuestionCount] = useState<number>(8);
  const [timerMode, setTimerMode] = useState<MiniGameTimerMode>('off');
  const [botSpeed, setBotSpeed] = useState<MiniGameBotSpeed>('normal');
  const [strictNoLifelines, setStrictNoLifelines] = useState<boolean>(false);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState<boolean>(false);
  const [confirmDiscardRun, setConfirmDiscardRun] = useState<boolean>(false);
  const [launchError, setLaunchError] = useState<string | null>(null);

  // Keep selected game & subject strictly aligned with current viewer's allowed list
  React.useEffect(() => {
    if (
      allowedTemplates.length > 0 &&
      !allowedTemplates.some((t) => t.gameTemplateId === selectedTemplateId)
    ) {
      setSelectedTemplateId(allowedTemplates[0].gameTemplateId);
    }
  }, [allowedTemplates, selectedTemplateId]);

  React.useEffect(() => {
    if (
      allowedSubjects.length > 0 &&
      !allowedSubjects.some((s) => s.id === selectedSubjectId)
    ) {
      setSelectedSubjectId(allowedSubjects[0].id);
      setSourceScope('subject');
      setTargetId('');
    }
  }, [allowedSubjects, selectedSubjectId]);

  const selectedTemplate =
    getMiniGameTemplateById(selectedTemplateId) ?? LIVE_MINI_GAME_TEMPLATES[0];
  const selectedTemplateAccess = getMiniGameAccess(selectedTemplateId);
  const selectedSubjectAllowed = allowedSubjects.some((s) => s.id === selectedSubjectId);

  const subjectExams = useMemo(
    () => getExamsBySubject(selectedSubjectId),
    [getExamsBySubject, selectedSubjectId],
  );
  const subjectTopics = useMemo(
    () => getTopicsBySubject(selectedSubjectId),
    [getTopicsBySubject, selectedSubjectId],
  );
  const subjectLessons = useMemo(
    () => getLessonsBySubject(selectedSubjectId),
    [getLessonsBySubject, selectedSubjectId],
  );

  // Live compatible question pool from the real approved/published bank
  const compatiblePool = useMemo(
    () =>
      filterCompatibleQuestions({
        allQuestions: questions,
        templateId: selectedTemplateId,
        subjectId: selectedSubjectId,
        sourceScope,
        targetId: sourceScope === 'subject' ? undefined : targetId || undefined,
        difficulty,
      }),
    [difficulty, questions, selectedSubjectId, selectedTemplateId, sourceScope, targetId],
  );

  const resolveScopeTitle = (
    subjId: SubjectId,
    scope: MiniGameSourceScope,
    tId?: string,
  ): string => {
    const subjName = subjects.find((s) => s.id === subjId)?.name ?? 'Lớp 4';
    if (scope === 'exam' && tId) {
      return getExamsBySubject(subjId).find((e) => e.id === tId)?.title ?? subjName;
    }
    if (scope === 'topic' && tId) {
      return getTopicsBySubject(subjId).find((t) => t.id === tId)?.title ?? subjName;
    }
    if (scope === 'lesson' && tId) {
      return getLessonsBySubject(subjId).find((l) => l.id === tId)?.title ?? subjName;
    }
    return `Toàn môn ${subjName}`;
  };

  const launchWithSetup = (setup: MiniGameLaunchSetup, pool: Question[]) => {
    if (pool.length === 0) {
      setLaunchError(
        'Nguồn học liệu này chưa có câu hỏi phù hợp với dạng câu của trò chơi. Em hãy chọn môn học, chuyên đề hoặc bộ đề khác nhé!',
      );
      return;
    }
    setLaunchError(null);
    const snapshot = createMiniGameRun({
      setup,
      compatibleQuestions: pool,
    });
    persistActiveRun(snapshot);
    setCurrentRun(snapshot);
    setLastResult(null);
    setCompletedSnapshot(null);
    audioManager.play('portal', true);
    setPhase('playing');
  };

  const handleStartCustomRun = () => {
    const tpl = getMiniGameTemplateById(selectedTemplateId);
    if (!tpl) return;
    if (getMiniGameAccess(selectedTemplateId) !== 'allowed') {
      onRequireMember?.(tpl.name);
      return;
    }
    if (!selectedSubjectAllowed) {
      onRequireMember?.('Vương quốc học');
      return;
    }
    const secPerQ =
      timerMode === 'off' ? 0 : timerMode === 'relaxed' ? 30 : 18;
    const resolvedTargetId = sourceScope === 'subject' ? undefined : targetId || undefined;
    const targetTitle = resolveScopeTitle(selectedSubjectId, sourceScope, resolvedTargetId);

    const setup: MiniGameLaunchSetup = {
      gameTemplateId: selectedTemplateId,
      title: `${tpl.name} · ${subjects.find((s) => s.id === selectedSubjectId)?.name ?? ''}`,
      subjectId: selectedSubjectId,
      sourceScope,
      targetId: resolvedTargetId,
      targetTitle,
      difficulty,
      questionCount: Math.min(questionCount, compatiblePool.questions.length),
      timerMode,
      secondsPerQuestion: secPerQ,
      winAccuracyPercent: tpl.winCondition.minAccuracyPercent,
      botSpeed,
      strictNoLifelines,
      xpReward: tpl.rewardConfig.completionXp,
      victoryBonusXp: tpl.rewardConfig.victoryBonusXp,
      starReward: tpl.rewardConfig.completionStars,
      victoryBonusStars: tpl.rewardConfig.victoryBonusStars,
      badgeLabel: tpl.rewardConfig.badgeLabel,
      isAdminPreview: false,
    };

    launchWithSetup(setup, compatiblePool.questions);
  };

  const handleResumeSavedRun = () => {
    if (!activeRun) return;
    if (getMiniGameAccess(activeRun.setup.gameTemplateId) !== 'allowed') {
      const tpl = getMiniGameTemplateById(activeRun.setup.gameTemplateId);
      onRequireMember?.(tpl?.name ?? 'Trò chơi trí tuệ');
      return;
    }
    if (getKingdomAccess(activeRun.setup.subjectId) !== 'allowed') {
      onRequireMember?.('Vương quốc học');
      return;
    }
    setCurrentRun(activeRun);
    audioManager.play('click');
    setPhase('playing');
  };

  const handleCompleteRun = (doneRun: MiniGameRunSnapshot) => {
    const summary = finalizeMiniGameRun({
      completedRun: doneRun,
      allSessions: sessions,
      wrongBank,
    });
    setCompletedSnapshot(doneRun);
    setLastResult(summary);
    setCurrentRun(null);
    setPhase('result');
  };

  // Active Game Arena View
  if (phase === 'playing' && currentRun) {
    return (
      <LazyMiniGameRunner
        initialRun={currentRun}
        questionMap={questionMap}
        onPersistRun={persistActiveRun}
        onQuestionGraded={(q, grade) =>
          onQuestionGraded(currentRun.runId, currentRun.setup.title, q, grade)
        }
        onCompleteRun={handleCompleteRun}
        onExitArena={() => setPhase('hub')}
      />
    );
  }

  // Completed Result Screen View
  if (phase === 'result' && lastResult && completedSnapshot) {
    return (
      <MiniGameResultScreen
        result={lastResult}
        completedRun={completedSnapshot}
        questionMap={questionMap}
        onRetryWrongQuestions={(wrongIds) =>
          onRetryWrongQuestions({
            subjectId: lastResult.subjectId,
            title: `Ôn câu sai — ${lastResult.title}`,
            wrongIds,
          })
        }
        onPlayAgain={() => {
          const prevSetup = completedSnapshot.setup;
          const poolRes = filterCompatibleQuestions({
            allQuestions: questions,
            templateId: prevSetup.gameTemplateId,
            subjectId: prevSetup.subjectId,
            sourceScope: prevSetup.sourceScope,
            targetId: prevSetup.targetId,
            difficulty: prevSetup.difficulty,
          });
          launchWithSetup(prevSetup, poolRes.questions);
        }}
        onBackToHub={() => setPhase('hub')}
      />
    );
  }

  // Check if any non-default advanced setting is active so the toggle can show a subtle cue
  const hasCustomAdvanced =
    difficulty !== 'all' ||
    (selectedTemplateId === 'racing_knowledge' && botSpeed !== 'normal') ||
    (selectedTemplateId === 'junior_millionaire' && strictNoLifelines);

  return (
    <div className="space-y-5 animate-page-reveal">
      {/* Unified Top Return Breadcrumb */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            audioManager.play('click');
            onBackToMap();
          }}
          className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Quay lại Bản đồ Vương quốc</span>
        </button>
      </div>

      {/* 1. Compact 3D Fantasy Hero Banner (~145px) with Cohesive Smoked-Glass Status Panel */}
      <section className="relative rounded-3xl overflow-hidden game-hero-frame bg-slate-900 text-white">
        <div className="relative min-h-[140px] sm:min-h-[155px] flex items-center">
          {!heroImgFailed ? (
            <img
              src={MINI_GAME_WORLD_HERO_URL}
              alt="Thế giới Mini Game — Học vui kiến thức Lớp 4"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-indigo-900 to-sky-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/68 to-sky-950/30" />

          <div className="relative z-10 w-full px-5 py-4 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
                <Gamepad2 className="w-3.5 h-3.5 shrink-0" />
                <span>Thế giới Mini Game · Học vui kiến thức Lớp 4</span>
              </p>
              <h1
                className="font-display text-xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Vừa chơi vừa ôn chắc kiến thức
              </h1>
              <p className="text-xs sm:text-sm text-sky-100/95 font-medium">
                Chọn trò chơi yêu thích và ghép môn học bất kỳ để ôn bài, nhận XP và Sao thưởng.
              </p>
            </div>

            {/* Cohesive Smoked-Glass Status & Hero Avatar Panel (Clean, no nested boxes) */}
            <div className="rounded-2xl bg-[#0B1B36]/75 backdrop-blur-md border border-sky-300/35 ring-1 ring-white/10 shadow-[0_12px_30px_-10px_rgba(2,6,23,0.75)] px-4 py-2.5 flex items-center gap-4 shrink-0 w-fit">
              <div className="flex items-center gap-3.5 text-center">
                <div className="min-w-[62px]">
                  <p className="text-[11px] font-bold text-sky-100/90">Trò chơi</p>
                  <p className="font-display text-2xl font-extrabold text-amber-300 tabular-nums leading-tight">
                    {allowedTemplates.length}
                  </p>
                </div>
                <div className="h-8 w-px bg-white/15" aria-hidden="true" />
                <div className="min-w-[62px]">
                  <p className="text-[11px] font-bold text-sky-100/90">Đã chơi</p>
                  <p className="font-display text-2xl font-extrabold text-emerald-300 tabular-nums leading-tight">
                    {recentRuns.length}
                  </p>
                </div>
              </div>

              <div className="hidden sm:block h-9 w-px bg-white/15" aria-hidden="true" />

              <div className="hidden sm:flex items-center shrink-0">
                <CharacterAvatar
                  character={settings.heroAvatar}
                  mood="happy"
                  size="sm"
                  outfitVariant={gState.profile.equippedOutfit}
                  accessorySlot={gState.profile.equippedAccessory}
                  petSlot={gState.profile.equippedPet}
                  animated={!settings.reduceMotion}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Resume Unfinished Run Banner (Warm amber surface + visual progress + 2-step discard) */}
      {activeRun && (() => {
        const activeTemplate = getMiniGameTemplateById(activeRun.setup.gameTemplateId);
        const totalQuestions = Math.max(1, activeRun.questionIds.length);
        const currentStep = Math.min(totalQuestions, activeRun.currentIndex + 1);
        const progressPercent = Math.round((activeRun.currentIndex / totalQuestions) * 100);

        return (
          <section className="rounded-2xl bg-gradient-to-r from-amber-50 via-amber-50/95 to-orange-50/85 border-2 border-amber-300 shadow-[0_4px_0_0_#fcd34d,0_10px_22px_-12px_rgba(180,83,9,0.2)] px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0">
                {renderGameEmblem(activeTemplate?.visualTheme.emblemKind ?? 'planned', 'colored')}
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-amber-800">
                    Lượt chơi đang dở
                  </span>
                  <span className="text-xs font-bold text-amber-700 tabular-nums">
                    · Câu {currentStep}/{totalQuestions}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <h2 className="font-display text-sm sm:text-base font-extrabold text-amber-950 truncate">
                    {activeRun.setup.title}
                  </h2>
                  <div className="flex items-center gap-2 shrink-0 sm:w-36">
                    <div className="flex-1 h-2 rounded-full bg-amber-200/90 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-500 transition-all duration-300"
                        style={{ width: `${Math.max(12, progressPercent)}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-extrabold text-amber-900 tabular-nums">
                      {progressPercent}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {!confirmDiscardRun ? (
                <>
                  <GameButton
                    variant="amber"
                    size="sm"
                    onClick={() => {
                      setConfirmDiscardRun(false);
                      handleResumeSavedRun();
                    }}
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Chơi tiếp</span>
                  </GameButton>
                  <button
                    type="button"
                    onClick={() => setConfirmDiscardRun(true)}
                    aria-label="Xóa lượt đang dở"
                    title="Xóa lượt đang dở"
                    className="w-9 h-9 rounded-xl bg-white/90 border border-amber-300 hover:bg-amber-100 text-amber-900 flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-1.5 bg-white/90 border border-rose-200 rounded-xl px-2 py-1">
                  <span className="text-xs font-bold text-rose-800 px-1">Xóa lượt này?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmDiscardRun(false);
                      persistActiveRun(null);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer"
                  >
                    Xóa
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDiscardRun(false)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              )}
            </div>
          </section>
        );
      })()}

      {/* 3. Primary 2-Column Workspace: Aligned Step 1 & Step 2 Headers */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left (7/12): 4 Compact Playable Game Cards (2x2) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-baseline justify-between gap-2 px-0.5">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
              Bước 1 · Chọn trò chơi yêu thích
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleTemplates.map((tpl) => {
              const gameAccess = getMiniGameAccess(tpl.gameTemplateId);
              const isLocked = gameAccess === 'locked_member_only';
              const isSelected = !isLocked && selectedTemplateId === tpl.gameTemplateId;
              const isMultipleChoiceOnly =
                tpl.supportedQuestionTypes.length === 1 &&
                tpl.supportedQuestionTypes[0] === 'multiple_choice';

              return (
                <button
                  key={tpl.gameTemplateId}
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    if (isLocked) {
                      onRequireMember?.(tpl.name);
                      return;
                    }
                    setSelectedTemplateId(tpl.gameTemplateId);
                    setQuestionCount(tpl.defaultQuestionCount);
                    setTimerMode(tpl.defaultSecondsPerQuestion > 0 ? 'relaxed' : 'off');
                    setLaunchError(null);
                  }}
                  className={`group text-left game-surface-interactive rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer transition-all ${
                    isLocked
                      ? 'border-slate-300 bg-slate-50/90 opacity-90 hover:border-amber-400'
                      : isSelected
                        ? 'border-sky-600 ring-2 ring-sky-200 bg-sky-50/25'
                        : 'border-slate-200 hover:border-sky-400 bg-white'
                  }`}
                >
                  {/* Compact 3D Game Cover Artwork */}
                  <div className="relative h-32 sm:h-36 w-full overflow-hidden bg-slate-900 shrink-0">
                    <MiniGameCardArt
                      kind={tpl.visualTheme.emblemKind}
                      imageUrl={tpl.visualTheme.imageUrl}
                      title={tpl.name}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/92 via-slate-950/55 to-transparent" />

                    {/* Selected OR Locked Indicator Badge */}
                    {isLocked ? (
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-[11px] font-extrabold shadow-sm">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Chỉ thành viên</span>
                      </span>
                    ) : isSelected ? (
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-600 text-white text-[11px] font-extrabold shadow-sm">
                        <Check className="w-3.5 h-3.5" />
                        <span>Đang chọn</span>
                      </span>
                    ) : null}

                    {/* Top-Right Game Emblem */}
                    <div className="absolute top-2.5 right-2.5 w-9 h-9 rounded-xl bg-white/94 backdrop-blur-xs border border-white shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
                      {isLocked ? (
                        <Lock className="w-4 h-4 text-amber-700" />
                      ) : (
                        renderGameEmblem(tpl.visualTheme.emblemKind, 'colored')
                      )}
                    </div>

                    <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-white leading-tight drop-shadow-xs">
                        {tpl.name}
                      </h3>
                      <span className="font-mono text-xs font-bold text-amber-200 tabular-nums shrink-0 drop-shadow-xs">
                        0{tpl.orderNumber}
                      </span>
                    </div>
                  </div>

                  {/* Clean Concise Card Body (No truncated text) */}
                  <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5">
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {tpl.tagline}
                    </p>

                    <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs font-bold tabular-nums">
                      {isLocked ? (
                        <span className="inline-flex items-center gap-1.5 text-amber-800">
                          <Lock className="w-3.5 h-3.5 shrink-0" />
                          <span>Đăng nhập tài khoản học sinh để chơi</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-amber-900">
                          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>
                            +{tpl.rewardConfig.completionXp}–
                            {tpl.rewardConfig.completionXp + tpl.rewardConfig.victoryBonusXp} XP
                          </span>
                          <span className="text-slate-300" aria-hidden="true">·</span>
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0" />
                          <span>
                            +{tpl.rewardConfig.completionStars}–
                            {tpl.rewardConfig.completionStars + tpl.rewardConfig.victoryBonusStars} Sao
                          </span>
                        </span>
                      )}

                      {!isLocked && isMultipleChoiceOnly && (
                        <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                          Trắc nghiệm
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right (5/12): Streamlined 2-Tier Setup Panel with Aligned Step 2 Header */}
        <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-20">
          <div className="flex items-baseline justify-between gap-2 px-0.5">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
              Bước 2 · Thiết lập lượt chơi
            </h2>
          </div>

          <div className="game-surface rounded-3xl p-5 space-y-4 bg-white">
            <div className="flex items-start gap-3 pb-3 border-b border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                {renderGameEmblem(selectedTemplate.visualTheme.emblemKind, 'colored')}
              </div>
              <div className="min-w-0 space-y-0.5">
                <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                  {selectedTemplate.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                  {selectedTemplate.winCondition.label}
                </p>
              </div>
            </div>

          <div className="space-y-3.5 text-sm">
            {/* 1. Subject Select */}
            <label className="block space-y-1">
              <span className="font-bold text-slate-900 text-xs sm:text-sm">1. Chọn môn học</span>
              <select
                value={selectedSubjectId}
                onChange={(e) => {
                  setSelectedSubjectId(e.target.value);
                  setSourceScope('subject');
                  setTargetId('');
                  setLaunchError(null);
                }}
                className="w-full min-h-[42px] rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-1.5 font-semibold text-slate-900 focus:bg-white focus:border-sky-600 focus:outline-none"
              >
                {allowedSubjects.length === 0 ? (
                  <option value="">Chưa có môn học được mở</option>
                ) : (
                  allowedSubjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))
                )}
              </select>
            </label>

            {/* 2. Source Scope */}
            <div className="space-y-1.5">
              <span className="block font-bold text-slate-900 text-xs sm:text-sm">
                2. Nguồn câu hỏi
              </span>
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-200/75">
                {(
                  [
                    { id: 'subject', label: 'Toàn môn' },
                    { id: 'exam', label: 'Bộ đề' },
                    { id: 'topic', label: 'Chuyên đề' },
                    { id: 'lesson', label: 'Bài học' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSourceScope(tab.id);
                      if (tab.id === 'exam') setTargetId(subjectExams[0]?.id ?? '');
                      else if (tab.id === 'topic') setTargetId(subjectTopics[0]?.id ?? '');
                      else if (tab.id === 'lesson') setTargetId(subjectLessons[0]?.id ?? '');
                      else setTargetId('');
                      setLaunchError(null);
                    }}
                    className={`min-h-[36px] rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      sourceScope === tab.id
                        ? 'bg-white text-sky-800 shadow-xs'
                        : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {sourceScope === 'exam' && (
                <select
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-600 focus:outline-none"
                >
                  {subjectExams.length === 0 ? (
                    <option value="">Môn này chưa có bộ đề</option>
                  ) : (
                    subjectExams.map((ex) => {
                      const cnt = filterCompatibleQuestions({
                        allQuestions: questions,
                        templateId: selectedTemplateId,
                        subjectId: selectedSubjectId,
                        sourceScope: 'exam',
                        targetId: ex.id,
                        difficulty,
                      }).questions.length;
                      return (
                        <option key={ex.id} value={ex.id}>
                          {ex.title} ({cnt} câu)
                        </option>
                      );
                    })
                  )}
                </select>
              )}

              {sourceScope === 'topic' && (
                <select
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-600 focus:outline-none"
                >
                  {subjectTopics.length === 0 ? (
                    <option value="">Môn này chưa có chuyên đề</option>
                  ) : (
                    subjectTopics.map((t) => {
                      const cnt = filterCompatibleQuestions({
                        allQuestions: questions,
                        templateId: selectedTemplateId,
                        subjectId: selectedSubjectId,
                        sourceScope: 'topic',
                        targetId: t.id,
                        difficulty,
                      }).questions.length;
                      return (
                        <option key={t.id} value={t.id}>
                          {t.title} ({cnt} câu)
                        </option>
                      );
                    })
                  )}
                </select>
              )}

              {sourceScope === 'lesson' && (
                <select
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-600 focus:outline-none"
                >
                  {subjectLessons.length === 0 ? (
                    <option value="">Môn này chưa có bài học</option>
                  ) : (
                    subjectLessons.map((l) => {
                      const cnt = filterCompatibleQuestions({
                        allQuestions: questions,
                        templateId: selectedTemplateId,
                        subjectId: selectedSubjectId,
                        sourceScope: 'lesson',
                        targetId: l.id,
                        difficulty,
                      }).questions.length;
                      return (
                        <option key={l.id} value={l.id}>
                          {l.title} ({cnt} câu)
                        </option>
                      );
                    })
                  )}
                </select>
              )}
            </div>

            {/* 3. Question Count & Timer Mode Side-by-Side */}
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-bold text-slate-900 text-xs sm:text-sm">
                  3. Số câu hỏi
                </span>
                <select
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full min-h-[40px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 tabular-nums focus:bg-white focus:border-sky-600 focus:outline-none"
                >
                  {[5, 8, 10, 12, 15]
                    .filter(
                      (n) =>
                        n >= selectedTemplate.minQuestionCount &&
                        n <= selectedTemplate.maxQuestionCount,
                    )
                    .map((n) => (
                      <option key={n} value={n}>
                        {n} câu hỏi
                      </option>
                    ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-bold text-slate-900 text-xs sm:text-sm">
                  4. Thời gian
                </span>
                <select
                  value={timerMode}
                  onChange={(e) => setTimerMode(e.target.value as MiniGameTimerMode)}
                  className="w-full min-h-[40px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-600 focus:outline-none"
                >
                  <option value="off">Không giới hạn</option>
                  <option value="relaxed">30 giây/câu</option>
                  <option value="challenge">18 giây/câu</option>
                </select>
              </label>
            </div>

            {compatiblePool.hasLongPassage && timerMode !== 'off' && (
              <p className="text-xs text-sky-900 bg-sky-50 border border-sky-200 rounded-xl px-3 py-2 leading-relaxed">
                Nguồn câu này có bài đọc dài — hệ thống tự tắt đếm ngược khi gặp bài đọc để em đọc kỹ.
              </p>
            )}

            {/* Compact Pool Readiness Status + Immediate Launch Button */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between gap-2 text-xs font-bold tabular-nums px-1">
                <span className="text-slate-600">Ngân hàng câu phù hợp</span>
                <span
                  className={
                    compatiblePool.questions.length > 0
                      ? 'text-emerald-700'
                      : 'text-amber-700'
                  }
                >
                  {compatiblePool.questions.length} câu sẵn sàng
                </span>
              </div>

              {compatiblePool.questions.length === 0 &&
                selectedTemplateId === 'junior_millionaire' && (
                  <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 font-semibold leading-relaxed">
                    “Ai là triệu phú nhí” chỉ dùng câu trắc nghiệm. Với bài điền từ / sắp xếp câu / nối cặp, em hãy chọn Đua xe Tri thức, Rung chuông vàng hoặc Thỏ đào cà rốt nhé!
                  </p>
                )}

              {launchError && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-rose-900"
                >
                  {launchError}
                </div>
              )}

              {selectedTemplateAccess !== 'allowed' || !selectedSubjectAllowed ? (
                <GameButton
                  variant="amber"
                  size="lg"
                  onClick={() =>
                    onRequireMember?.(
                      selectedTemplateAccess !== 'allowed'
                        ? selectedTemplate.name
                        : 'Khu Trò chơi trí tuệ',
                    )
                  }
                  className="w-full"
                >
                  <Lock className="w-5 h-5" />
                  <span>Đăng nhập tài khoản học sinh để chơi</span>
                </GameButton>
              ) : (
                <GameButton
                  variant="primary"
                  size="lg"
                  disabled={compatiblePool.questions.length === 0}
                  onClick={handleStartCustomRun}
                  className="w-full"
                >
                  <Play className="w-5 h-5" />
                  <span>
                    Bắt đầu chơi ({Math.min(questionCount, compatiblePool.questions.length)} câu)
                  </span>
                </GameButton>
              )}
            </div>

            {/* Collapsible Advanced Options & Rules Toggle */}
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAdvancedOptions((prev) => !prev)}
                aria-expanded={showAdvancedOptions}
                className="w-full flex items-center justify-between gap-2 py-1 text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-950 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-sky-700" />
                  <span>
                    Tùy chỉnh thêm &amp; Luật chơi
                    {hasCustomAdvanced ? ' · Đã chỉnh' : ''}
                  </span>
                </span>
                {showAdvancedOptions ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {showAdvancedOptions && (
                <div className="mt-3 space-y-3 pt-2.5 border-t border-slate-100 text-xs sm:text-sm">
                  <label className="block space-y-1">
                    <span className="font-bold text-slate-800">Mức độ thử thách</span>
                    <select
                      value={difficulty}
                      onChange={(e) =>
                        setDifficulty(e.target.value as MiniGameDifficultyFilter)
                      }
                      className="w-full min-h-[40px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900"
                    >
                      <option value="all">Tổng hợp</option>
                      <option value="co_ban">Cơ bản</option>
                      <option value="van_dung">Vận dụng</option>
                      <option value="nang_cao">Nâng cao</option>
                    </select>
                  </label>

                  {selectedTemplateId === 'racing_knowledge' && (
                    <label className="block space-y-1">
                      <span className="font-bold text-slate-800">
                        Tốc độ đối thủ Robot máy
                      </span>
                      <select
                        value={botSpeed}
                        onChange={(e) => setBotSpeed(e.target.value as MiniGameBotSpeed)}
                        className="w-full min-h-[40px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900"
                      >
                        <option value="slow">Chậm rãi (dễ vượt qua)</option>
                        <option value="normal">Cân bằng (tiêu chuẩn)</option>
                        <option value="fast">Thử thách (tốc độ cao)</option>
                      </select>
                    </label>
                  )}

                  {selectedTemplateId === 'junior_millionaire' && (
                    <label className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200 p-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={strictNoLifelines}
                        onChange={(e) => setStrictNoLifelines(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-indigo-600"
                      />
                      <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <strong className="text-slate-900">Chế độ tự lực:</strong> Tắt 50:50, Gợi ý và Khảo sát Robot.
                      </span>
                    </label>
                  )}

                  <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2.5 leading-relaxed">
                    <strong className="text-slate-800">Cách chơi: </strong>
                    {selectedTemplate.howToPlay}
                  </p>

                  {compatiblePool.excludedEssayCount > 0 && (
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Giữ riêng {compatiblePool.excludedEssayCount} câu tự luận / toán nhiều bước cho Phòng luyện tập đầy đủ.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};
