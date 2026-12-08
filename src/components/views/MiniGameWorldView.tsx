import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Car,
  Clock,
  Crown,
  Gamepad2,
  Play,
  RotateCcw,
  Sparkles,
  Sprout,
  Star,
  Trash2,
} from 'lucide-react';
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
import { KnowledgeCrystalSvg } from '../../game/svg/GameArtAssets';
import { GameButton } from '../../game/ui/GameDesignSystem';
import { useMiniGames } from '../../game/minigames/miniGameContext';
import {
  createMiniGameRun,
  filterCompatibleQuestions,
} from '../../game/minigames/miniGameEngine';
import {
  getMiniGameTemplateById,
  LIVE_MINI_GAME_TEMPLATES,
  PLANNED_MINI_GAME_TEMPLATES,
} from '../../game/minigames/miniGameRegistry';
import {
  LiveMiniGameTemplateId,
  MiniGameBotSpeed,
  MiniGameConfigRecord,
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
}

const QUESTION_TYPE_LABELS: Record<string, string> = {
  multiple_choice: 'Trắc nghiệm',
  multi_part_choice: 'Đúng / Sai',
  vertical_math: 'Điền đáp số',
};

function renderGameEmblem(kind: 'car' | 'bell' | 'crown' | 'carrot' | 'planned') {
  switch (kind) {
    case 'car':
      return <Car className="w-6 h-6 text-white" />;
    case 'bell':
      return <Bell className="w-6 h-6 text-white" />;
    case 'crown':
      return <Crown className="w-6 h-6 text-white" />;
    case 'carrot':
      return <Sprout className="w-6 h-6 text-white" />;
    default:
      return <Gamepad2 className="w-6 h-6 text-white" />;
  }
}

/**
 * Cohesive mini-stage vector banner rendered on each of the 4 live game template cards
 * so Mini Game cards match the 3D-cartoon illustration richness of the Kingdom Islands.
 */
const MiniGameCardArt: React.FC<{ kind: 'car' | 'bell' | 'crown' | 'carrot' | 'planned' }> = ({
  kind,
}) => {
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
}) => {
  const { settings } = useGameSettings();
  const { state: gState } = useGamification();
  const {
    subjects,
    questions,
    questionMap,
    getExamsBySubject,
    getTopicsBySubject,
    getLessonsBySubject,
  } = useSharedCurriculum();
  const {
    publishedConfigs,
    templateEnabledMap,
    activeRun,
    recentRuns,
    persistActiveRun,
    finalizeMiniGameRun,
  } = useMiniGames();

  const liveEnabledTemplates = useMemo(
    () =>
      LIVE_MINI_GAME_TEMPLATES.filter(
        (t) => templateEnabledMap[t.gameTemplateId] !== false,
      ),
    [templateEnabledMap],
  );

  // View phase: hub -> playing -> result
  const [phase, setPhase] = useState<'hub' | 'playing' | 'result'>('hub');
  const [currentRun, setCurrentRun] = useState<MiniGameRunSnapshot | null>(null);
  const [lastResult, setLastResult] = useState<MiniGameResultSummary | null>(null);
  const [completedSnapshot, setCompletedSnapshot] = useState<MiniGameRunSnapshot | null>(null);

  // Run Setup Form State
  const [selectedTemplateId, setSelectedTemplateId] = useState<LiveMiniGameTemplateId>(
    liveEnabledTemplates[0]?.gameTemplateId ?? 'racing_knowledge',
  );
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>(
    subjects.find((s) => questions.some((q) => q.subjectId === s.id))?.id ?? 'toan',
  );
  const [sourceScope, setSourceScope] = useState<MiniGameSourceScope>('subject');
  const [targetId, setTargetId] = useState<string>('');
  const [difficulty, setDifficulty] = useState<MiniGameDifficultyFilter>('all');
  const [questionCount, setQuestionCount] = useState<number>(8);
  const [timerMode, setTimerMode] = useState<MiniGameTimerMode>('off');
  const [botSpeed, setBotSpeed] = useState<MiniGameBotSpeed>('normal');
  const [strictNoLifelines, setStrictNoLifelines] = useState<boolean>(false);
  const [launchError, setLaunchError] = useState<string | null>(null);

  const selectedTemplate =
    getMiniGameTemplateById(selectedTemplateId) ?? LIVE_MINI_GAME_TEMPLATES[0];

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
        'Nguồn học liệu này chưa có câu hỏi phù hợp với dạng câu của trò chơi. Con hãy chọn môn học, chuyên đề hoặc bộ đề khác nhé!',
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

  const handleLaunchPreset = (cfg: MiniGameConfigRecord) => {
    const poolRes = filterCompatibleQuestions({
      allQuestions: questions,
      templateId: cfg.gameTemplateId,
      subjectId: cfg.subjectId,
      sourceScope: cfg.sourceScope,
      targetId: cfg.targetId,
      difficulty: cfg.difficulty,
    });
    const setup: MiniGameLaunchSetup = {
      gameTemplateId: cfg.gameTemplateId,
      configId: cfg.configId,
      title: cfg.title,
      subjectId: cfg.subjectId,
      sourceScope: cfg.sourceScope,
      targetId: cfg.targetId,
      targetTitle: resolveScopeTitle(cfg.subjectId, cfg.sourceScope, cfg.targetId),
      difficulty: cfg.difficulty,
      questionCount: Math.min(cfg.questionCount, poolRes.questions.length),
      timerMode: cfg.timerMode,
      secondsPerQuestion: cfg.secondsPerQuestion,
      winAccuracyPercent: cfg.winAccuracyPercent,
      botSpeed: cfg.botSpeed ?? 'normal',
      strictNoLifelines: Boolean(cfg.strictNoLifelines),
      xpReward: cfg.xpReward,
      victoryBonusXp: cfg.victoryBonusXp,
      starReward: cfg.starReward,
      victoryBonusStars: cfg.victoryBonusStars,
      badgeLabel: cfg.badgeLabel,
      isAdminPreview: false,
    };
    launchWithSetup(setup, poolRes.questions);
  };

  const handleResumeSavedRun = () => {
    if (!activeRun) return;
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

  // Main Mini Game World Hub (Synchronized with Phase 3A 3D Tactile Design System)
  return (
    <div className="space-y-8 animate-page-reveal">
      {/* Unified Top Return Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            audioManager.play('click');
            onBackToMap();
          }}
          className="inline-flex items-center gap-2 text-base font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Quay lại Bản đồ Vương quốc</span>
        </button>

        <div className="flex items-center gap-3 text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
          <span>{liveEnabledTemplates.length} trò chơi sẵn sàng</span>
          <span aria-hidden="true">·</span>
          <span>{recentRuns.length} lượt đã chơi</span>
        </div>
      </div>

      {/* 1. Cohesive 3D Fantasy Hero Banner (Matches WorldMapHome & QuestCenterView) */}
      <section className="relative rounded-3xl overflow-hidden game-hero-frame bg-gradient-to-br from-indigo-950 via-indigo-900 to-sky-800 text-white p-6 sm:p-8">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-200">
              <Gamepad2 className="w-4 h-4 shrink-0" />
              <span>Mini Game World · Thế giới trò chơi kiến thức Lớp 4</span>
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Vừa chơi vừa ôn chắc kiến thức từ ngân hàng đề chuẩn
            </h1>
            <p className="text-sm sm:text-base text-sky-100 leading-relaxed max-w-xl">
              Chọn 1 trong {liveEnabledTemplates.length} trò chơi hoạt hình bên dưới và ghép với bất kỳ môn học, bộ đề, chuyên đề hay bài học nào. Điểm trò chơi tách biệt với điểm kiểm tra và mọi câu sai đều có giải thích chi tiết.
            </p>
          </div>

          <div className="hidden lg:flex items-end gap-2 shrink-0 pr-1">
            <CharacterAvatar
              character={settings.heroAvatar}
              mood="happy"
              size="md"
              outfitVariant={gState.profile.equippedOutfit}
              accessorySlot={gState.profile.equippedAccessory}
              petSlot={gState.profile.equippedPet}
              animated={!settings.reduceMotion}
            />
            <div className="-ml-3 mb-1">
              <CharacterAvatar
                character="robot_helper"
                mood="greeting"
                size="sm"
                animated={!settings.reduceMotion}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Resume Unfinished Run Banner (Preserves locked question & option order!) */}
      {activeRun && (
        <section className="game-surface rounded-2xl bg-amber-50/90 border-amber-300 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5 min-w-0">
            <p className="text-xs font-bold text-amber-800">
              Lượt chơi đang dở · Giữ nguyên thứ tự câu hỏi và đáp án đã khóa
            </p>
            <h2 className="font-display text-base sm:text-lg font-extrabold text-amber-950 truncate">
              {activeRun.setup.title} (Đang ở câu {activeRun.currentIndex + 1}/{activeRun.questionIds.length})
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <GameButton variant="amber" size="sm" onClick={handleResumeSavedRun}>
              <RotateCcw className="w-4 h-4" />
              <span>Chơi tiếp lượt này</span>
            </GameButton>
            <button
              type="button"
              onClick={() => persistActiveRun(null)}
              aria-label="Hủy lượt đang dở"
              className="w-10 h-10 rounded-xl bg-white border-2 border-amber-300 hover:bg-amber-100 text-amber-900 flex items-center justify-center cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* 3. Primary Workspace: 4 Tactile 3D Game Cards + Custom Setup Panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 4 Live Playable Game Template Cards */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            <KnowledgeCrystalSvg color="sky" className="w-8 h-8 shrink-0 hidden sm:block" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-sky-800">
                Bước 1 · Chọn trò chơi ({liveEnabledTemplates.length} game đang mở)
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
                Chọn chế độ trò chơi yêu thích
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {liveEnabledTemplates.map((tpl) => {
              const isSelected = selectedTemplateId === tpl.gameTemplateId;
              return (
                <button
                  key={tpl.gameTemplateId}
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    setSelectedTemplateId(tpl.gameTemplateId);
                    setQuestionCount(tpl.defaultQuestionCount);
                    setTimerMode(tpl.defaultSecondsPerQuestion > 0 ? 'relaxed' : 'off');
                    setLaunchError(null);
                  }}
                  className={`text-left game-surface-interactive rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'border-sky-600 ring-2 ring-sky-200'
                      : 'border-slate-300 hover:border-sky-400'
                  }`}
                >
                  {/* Custom 3D-Cartoon Mini Stage Header */}
                  <div className="relative h-28 w-full overflow-hidden shrink-0">
                    <MiniGameCardArt kind={tpl.visualTheme.emblemKind} />
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/85 to-transparent" />
                    <div className="absolute top-2.5 right-2.5 w-9 h-9 rounded-xl bg-slate-950/45 backdrop-blur-xs border border-white/30 flex items-center justify-center">
                      {renderGameEmblem(tpl.visualTheme.emblemKind)}
                    </div>
                    <div className="absolute bottom-2.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                      <h3 className="font-display text-lg font-extrabold leading-tight">
                        {tpl.name}
                      </h3>
                      <span className="font-mono text-xs font-bold text-amber-200 shrink-0">
                        0{tpl.orderNumber}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {tpl.tagline}
                    </p>

                    <div className="pt-3 border-t border-slate-200 space-y-1 text-xs text-slate-600">
                      <p className="truncate">
                        <span className="font-bold text-slate-800">Dạng câu:</span>{' '}
                        {tpl.supportedQuestionTypes
                          .map((qt) => QUESTION_TYPE_LABELS[qt] ?? qt)
                          .join(' · ')}
                      </p>
                      <p className="flex items-center gap-2 font-bold text-amber-800 tabular-nums">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>
                          +{tpl.rewardConfig.completionXp}–
                          {tpl.rewardConfig.completionXp + tpl.rewardConfig.victoryBonusXp} XP
                        </span>
                        <span aria-hidden="true">·</span>
                        <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>
                          +{tpl.rewardConfig.completionStars}–
                          {tpl.rewardConfig.completionStars + tpl.rewardConfig.victoryBonusStars} Sao
                        </span>
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Custom Run Setup Panel */}
        <div className="lg:col-span-5 game-surface rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="space-y-1 pb-3 border-b border-slate-200">
            <p className="text-xs font-bold text-sky-800">Bước 2 · Thiết lập lượt chơi</p>
            <h3 className="font-display text-xl font-extrabold text-slate-950">
              {selectedTemplate.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {selectedTemplate.howToPlay}
            </p>
          </div>

          <div className="space-y-3.5 text-sm">
            {/* Subject Select */}
            <label className="block space-y-1">
              <span className="font-bold text-slate-800">1. Chọn môn học</span>
              <select
                value={selectedSubjectId}
                onChange={(e) => {
                  setSelectedSubjectId(e.target.value);
                  setSourceScope('subject');
                  setTargetId('');
                  setLaunchError(null);
                }}
                className="w-full min-h-[44px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-900 focus:bg-white focus:border-sky-600 focus:outline-none"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Source Scope Tabs */}
            <div className="space-y-1.5">
              <span className="block font-bold text-slate-800">
                2. Nguồn câu hỏi từ ngân hàng thực tế
              </span>
              <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-slate-100">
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
                        ? 'bg-white text-sky-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {sourceScope === 'exam' && (
              <select
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-600 focus:outline-none"
              >
                {subjectExams.length === 0 ? (
                  <option value="">Môn này chưa có bộ đề</option>
                ) : (
                  subjectExams.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.title}
                    </option>
                  ))
                )}
              </select>
            )}

            {sourceScope === 'topic' && (
              <select
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-600 focus:outline-none"
              >
                {subjectTopics.length === 0 ? (
                  <option value="">Môn này chưa có chuyên đề</option>
                ) : (
                  subjectTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))
                )}
              </select>
            )}

            {sourceScope === 'lesson' && (
              <select
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:bg-white focus:border-sky-600 focus:outline-none"
              >
                {subjectLessons.length === 0 ? (
                  <option value="">Môn này chưa có bài học</option>
                ) : (
                  subjectLessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title}
                    </option>
                  ))
                )}
              </select>
            )}

            {/* Difficulty & Question Count */}
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-bold text-slate-800 text-xs sm:text-sm">
                  3. Mức độ thử thách
                </span>
                <select
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(e.target.value as MiniGameDifficultyFilter)
                  }
                  className="w-full min-h-[42px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900"
                >
                  <option value="all">Tổng hợp</option>
                  <option value="co_ban">Cơ bản</option>
                  <option value="van_dung">Vận dụng</option>
                  <option value="nang_cao">Nâng cao</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-bold text-slate-800 text-xs sm:text-sm">
                  4. Số câu hỏi
                </span>
                <select
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 tabular-nums"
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
            </div>

            {/* Timer Mode */}
            <div className="space-y-1.5">
              <span className="flex items-center gap-1.5 font-bold text-slate-800 text-xs sm:text-sm">
                <Clock className="w-4 h-4 text-sky-600" />
                <span>5. Chế độ thời gian</span>
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100">
                {(
                  [
                    { id: 'off', label: 'Không giới hạn' },
                    { id: 'relaxed', label: '30 giây/câu' },
                    { id: 'challenge', label: '18 giây/câu' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTimerMode(t.id)}
                    className={`min-h-[36px] rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      timerMode === t.id
                        ? 'bg-white text-sky-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              {compatiblePool.hasLongPassage && timerMode !== 'off' && (
                <p className="text-xs text-sky-800 bg-sky-50 border border-sky-200 rounded-xl px-3 py-2">
                  Nguồn câu này có bài đọc dài — hệ thống sẽ tự tắt đếm ngược ngắn khi gặp bài đọc để con đọc kỹ.
                </p>
              )}
            </div>

            {selectedTemplateId === 'racing_knowledge' && (
              <label className="block space-y-1">
                <span className="font-bold text-slate-800 text-xs sm:text-sm">
                  Tốc độ đối thủ Robot máy (AI)
                </span>
                <select
                  value={botSpeed}
                  onChange={(e) => setBotSpeed(e.target.value as MiniGameBotSpeed)}
                  className="w-full min-h-[42px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900"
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
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Chế độ tự lực (khóa quyền hỗ trợ):</strong>{' '}
                  Tắt 50:50, Gợi ý và Khảo sát Robot để rèn luyện như kiểm tra thực thụ.
                </span>
              </label>
            )}

            <div className="rounded-2xl bg-sky-50/70 border border-sky-200 px-4 py-3 text-xs text-slate-700 space-y-1 tabular-nums">
              <p className="font-bold text-slate-900">
                Ngân hàng câu phù hợp: {compatiblePool.questions.length} câu
              </p>
              {compatiblePool.excludedEssayCount > 0 && (
                <p className="text-slate-600">
                  Giữ riêng {compatiblePool.excludedEssayCount} câu tự luận / toán nhiều bước cho Phòng luyện tập đầy đủ.
                </p>
              )}
            </div>

            {launchError && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-bold text-rose-800"
              >
                {launchError}
              </div>
            )}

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
          </div>
        </div>
      </section>

      {/* 4. Featured Teacher-Configured Quick-Play Presets (Clean Secondary Section) */}
      {publishedConfigs.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="flex items-center gap-3">
              <KnowledgeCrystalSvg color="amber" className="w-8 h-8 shrink-0 hidden sm:block" />
              <div>
                <p className="text-xs sm:text-sm font-bold text-amber-800">
                  Gợi ý chơi nhanh · Do giáo viên thiết lập
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
                  Bộ thử thách chọn lọc sẵn sàng vào chơi ngay
                </h2>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-500">
              {publishedConfigs.length} bộ thử thách đang mở
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {publishedConfigs.map((cfg) => {
              const tpl = getMiniGameTemplateById(cfg.gameTemplateId);
              if (!tpl) return null;
              const subjName =
                subjects.find((s) => s.id === cfg.subjectId)?.name ?? cfg.subjectId;
              return (
                <article
                  key={cfg.configId}
                  className="game-surface-interactive rounded-3xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${tpl.visualTheme.gradientClass} flex items-center justify-center shrink-0 shadow-xs`}
                      >
                        {renderGameEmblem(tpl.visualTheme.emblemKind)}
                      </div>
                      <span className="text-xs font-bold text-slate-600 tabular-nums">
                        {cfg.questionCount} câu · +{cfg.xpReward} XP
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-sky-800">
                        {tpl.name} · {subjName}
                      </p>
                      <h3 className="font-display text-base font-extrabold text-slate-950 leading-snug mt-0.5">
                        {cfg.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1 line-clamp-2">
                        {cfg.description}
                      </p>
                    </div>
                  </div>

                  <GameButton
                    variant="primary"
                    size="sm"
                    onClick={() => handleLaunchPreset(cfg)}
                    className="w-full"
                  >
                    <Play className="w-4 h-4" />
                    <span>Chơi ngay</span>
                  </GameButton>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. Transparent Roadmap Note for Games 05–12 (NO fake play buttons!) */}
      <section className="game-surface rounded-3xl p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900">
            Lộ trình mở rộng trên cùng Game Template Engine (8 trò chơi đợt tiếp theo)
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Đang hoàn thiện — chưa mở nút chơi
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm text-slate-700">
          {PLANNED_MINI_GAME_TEMPLATES.map((tpl) => (
            <div key={tpl.gameTemplateId} className="py-1.5 border-b border-slate-200/70">
              <p className="font-bold text-slate-900">
                {String(tpl.orderNumber).padStart(2, '0')}. {tpl.name}
              </p>
              <p className="text-xs text-slate-600 mt-0.5 leading-snug">{tpl.tagline}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
