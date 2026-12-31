import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw,
  Compass,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Trophy,
  Sparkles,
  Timer,
  Flag,
  Mountain,
  FlaskConical,
  Lock,
  StickyNote,
  ChevronsUpDown,
  Trash2,
  Check,
  Flame,
  Clock,
  Star,
  TrendingUp,
  Eye,
  EyeOff,
  ArrowUp,
  Printer,
} from 'lucide-react';
import { getQuestionTypeLabel } from '../../data/questionBank';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { MathSimulationMeta } from '../../firebase/simulationService';
import { QuestionGradeResult, SavedSession, StudyMode, SubjectId } from '../../types/curriculum';
import { gradeQuestion, shouldShowPointsForMode } from '../../utils/gradingEngine';
import { audioManager } from '../../game/audioManager';
import {
  hasSessionBeenCelebrated,
  markSessionCelebrated,
  useGameSettings,
} from '../../game/gameSettingsContext';
import { useGamification } from '../../game/gamification/gamificationContext';
import {
  PerfectVictoryOverlay,
  shouldTriggerPerfectCelebration,
} from '../../game/animation/PerfectVictoryOverlay';
import { CharacterAvatar, CharacterMood } from '../../game/svg/CharacterAvatar';
import { TreasureChestSvg, Trophy3DSvg } from '../../game/svg/GameArtAssets';
import { ListeningAudioPlayer } from '../practice/ListeningAudioPlayer';
import { MathText } from '../practice/MathText';
import { hasMathFraction, isMathSubject } from '../../utils/mathFormat';
import { hasInlineRichFormatting } from '../../utils/questionDisplay';
import {
  MISTAKE_REASON_TAGS,
  MAX_MISTAKE_NOTE_LENGTH,
  MistakeNoteMap,
  MistakeReasonTagId,
  clearMistakeNote,
  hasMistakeNoteContent,
  loadMistakeNotes,
  saveMistakeNotes,
  toggleMistakeReasonTag,
  upsertMistakeNote,
} from '../../utils/mistakeNotes';
import {
  computeStudyHabitSummary,
  loadDailyGoalMinutes,
} from '../../utils/studyHabitTracker';
import {
  computePersonalComparison,
  computeSummaryStarTier,
  computeWeakFormatHighlights,
  formatSummaryDuration,
} from '../../utils/summaryInsightsHelper';
import { buildTargetedRetryIds } from '../../utils/practiceAssistHelper';
import { WorksheetPrintRequest } from '../../utils/worksheetPrintBuilder';

type ReviewFilterMode = 'all' | 'needs_review' | 'flagged' | 'correct' | 'noted';
type SolutionStepTab = 'step1' | 'step2' | 'step3';

interface SummaryViewProps {
  session: SavedSession;
  allSessions?: SavedSession[];
  soundEnabled: boolean;
  isFreshCompletion?: boolean;
  valleyUpdateSummary?: {
    newlyAddedCount: number;
    newlyMasteredCount: number;
  } | null;
  onRetryWrongOnly: (wrongIds: string[]) => void;
  onRetryAll: (overrideStudyMode?: StudyMode) => void;
  onOpenValley: (subjectId?: SubjectId) => void;
  linkedSimulation?: MathSimulationMeta | null;
  onOpenLinkedSimulation?: (sim: MathSimulationMeta) => void;
  onOpenPrintWorksheet?: (request: WorksheetPrintRequest) => void;
  onBackToCatalog: () => void;
  onBackToMap: () => void;
}

const AccuracyProgressRing: React.FC<{
  percent: number;
  isPerfect: boolean;
  isMockExam: boolean;
  stars: 0 | 1 | 2 | 3;
  tierLabel: string;
  reduceMotion: boolean;
}> = ({ percent, isPerfect, isMockExam, stars, tierLabel, reduceMotion }) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);

  const strokeColor = isPerfect
    ? '#059669'
    : clamped >= 80
      ? '#0284c7'
      : clamped >= 60
        ? '#d97706'
        : '#e11d48';

  const trackColor = isPerfect
    ? '#d1fae5'
    : isMockExam
      ? '#fef3c7'
      : '#e2e8f0';

  return (
    <div className="flex flex-col items-center gap-1.5 shrink-0">
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth="8.5"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className={reduceMotion ? '' : 'transition-[stroke-dashoffset] duration-700 ease-out'}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums leading-none">
            {clamped}%
          </span>
          <span className="text-[11px] font-bold text-slate-500 mt-0.5">
            Chính xác
          </span>
        </div>
      </div>

      {/* 3-Star Visual Tier */}
      <div className="flex items-center gap-1" aria-label={`Đạt ${stars} trên 3 sao: ${tierLabel}`}>
        {[1, 2, 3].map((idx) => {
          const earned = idx <= stars;
          return (
            <Star
              key={idx}
              className={`w-4 h-4 ${
                earned
                  ? 'text-amber-500 fill-amber-400'
                  : 'text-slate-300 fill-slate-100'
              }`}
            />
          );
        })}
      </div>
      <span
        className={`text-xs font-extrabold text-center leading-tight ${
          isPerfect
            ? 'text-emerald-700'
            : clamped >= 80
              ? 'text-sky-700'
              : clamped >= 60
                ? 'text-amber-700'
                : 'text-slate-700'
        }`}
      >
        {tierLabel}
      </span>
    </div>
  );
};

export const SummaryView: React.FC<SummaryViewProps> = ({
  session,
  allSessions,
  soundEnabled,
  isFreshCompletion = false,
  valleyUpdateSummary,
  onRetryWrongOnly,
  onRetryAll,
  onOpenValley,
  linkedSimulation = null,
  onOpenLinkedSimulation,
  onOpenPrintWorksheet,
  onBackToCatalog,
  onBackToMap,
}) => {
  void soundEnabled;
  const { settings } = useGameSettings();
  const { state: gState, lastSessionReceipt } = useGamification();
  const { questionMap, getSubjectMetaById: getSubjectMeta, getFeatureAccess } = useSharedCurriculum();
  const mockExamAccess = getFeatureAccess('mock_exam');
  const valleyAccess = getFeatureAccess('valley');
  const simulationsAccess = getFeatureAccess('simulations');
  const sessionReceipt =
    lastSessionReceipt && lastSessionReceipt.sessionId === session.sessionId
      ? lastSessionReceipt
      : null;

  const [expandedSolutions, setExpandedSolutions] = useState<Record<string, boolean>>({});
  const [mobileSolutionStep, setMobileSolutionStep] = useState<Record<string, SolutionStepTab>>({});
  const [reviewFilter, setReviewFilter] = useState<ReviewFilterMode>('all');
  const [mistakeNotes, setMistakeNotes] = useState<MistakeNoteMap>(() => loadMistakeNotes());
  const [openNoteEditors, setOpenNoteEditors] = useState<Record<string, boolean>>({});
  const [showPerfectOverlay, setShowPerfectOverlay] = useState<boolean>(false);
  const [chestOpened, setChestOpened] = useState<boolean>(false);
  const [showRewardDetails, setShowRewardDetails] = useState<boolean>(false);
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<string | null>(null);
  const [blindReviewMode, setBlindReviewMode] = useState<boolean>(false);
  const [revealedInBlindMode, setRevealedInBlindMode] = useState<Record<string, boolean>>({});

  const studyHabit = useMemo(() => {
    const merged = allSessions?.length
      ? allSessions.some((s) => s.sessionId === session.sessionId)
        ? allSessions.map((s) => (s.sessionId === session.sessionId ? session : s))
        : [...allSessions, session]
      : [session];
    return computeStudyHabitSummary(merged, loadDailyGoalMinutes());
  }, [allSessions, session]);

  const subject = getSubjectMeta(session.subjectId);
  const isMockExam = session.studyMode === 'mock_exam';
  const showPoints = shouldShowPointsForMode(session.mode);
  const isPerfect = session.accuracyPercent === 100 && session.maxScore > 0;
  const usedStep3Hint = Object.values(session.hintLevels ?? {}).some((lvl) => lvl >= 3);
  const flaggedSet = useMemo(
    () => new Set(session.flaggedQuestionIds ?? []),
    [session.flaggedQuestionIds],
  );

  const starTier = useMemo(
    () => computeSummaryStarTier(session.accuracyPercent, isPerfect),
    [isPerfect, session.accuracyPercent],
  );

  const personalComparison = useMemo(
    () => computePersonalComparison(session, allSessions),
    [allSessions, session],
  );

  // Strictly guarded Perfect-Score Celebration:
  // Only fires once on fresh self-earned 100% completion (never on reload, history review, or if Step-3 solution was unlocked)
  useEffect(() => {
    setChestOpened(false);
    setShowRewardDetails(false);
    setExpandedSolutions({});
    setOpenNoteEditors({});
    setReviewFilter('all');
    setBlindReviewMode(false);
    setRevealedInBlindMode({});
    const eligible = shouldTriggerPerfectCelebration({
      session,
      isFreshCompletion,
      alreadyCelebrated: hasSessionBeenCelebrated(session.sessionId),
    });

    if (eligible) {
      markSessionCelebrated(session.sessionId);
      setShowPerfectOverlay(true);
    } else {
      setShowPerfectOverlay(false);
      if (isFreshCompletion && session.accuracyPercent >= 80) {
        audioManager.play('mission_complete');
      }
    }
  }, [isFreshCompletion, session]);

  const originalOrderGradedList = useMemo(() => {
    return session.questionIds
      .map((id, originalIndex) => {
        const q = questionMap[id];
        if (!q) return null;
        const grade: QuestionGradeResult = gradeQuestion(q, session.answers[id]);
        return { question: q, grade, originalIndex };
      })
      .filter((r): r is NonNullable<typeof r> => Boolean(r));
  }, [questionMap, session.answers, session.questionIds]);

  const gradedList = useMemo(() => {
    const priority = { wrong: 0, partial: 1, correct: 2 };
    return [...originalOrderGradedList].sort((a, b) => {
      const diff = priority[a.grade.status] - priority[b.grade.status];
      return diff !== 0 ? diff : a.originalIndex - b.originalIndex;
    });
  }, [originalOrderGradedList]);

  const wrongOrPartialIds = useMemo(
    () => gradedList.filter((r) => r.grade.status !== 'correct').map((r) => r.question.id),
    [gradedList],
  );
  const fullCorrectCount = useMemo(
    () => gradedList.filter((r) => r.grade.status === 'correct').length,
    [gradedList],
  );
  const orderedStatusItems = useMemo(
    () =>
      originalOrderGradedList.map(({ question, grade }) => ({
        questionId: question.id,
        status: grade.status,
      })),
    [originalOrderGradedList],
  );
  const flaggedQuestionIds = useMemo(
    () => buildTargetedRetryIds(orderedStatusItems, 'flagged', flaggedSet, mistakeNotes),
    [flaggedSet, mistakeNotes, orderedStatusItems],
  );
  const notedQuestionIds = useMemo(
    () => buildTargetedRetryIds(orderedStatusItems, 'noted', flaggedSet, mistakeNotes),
    [flaggedSet, mistakeNotes, orderedStatusItems],
  );
  const flaggedCount = flaggedQuestionIds.length;
  const notedCount = notedQuestionIds.length;

  const weakFormatHighlights = useMemo(
    () =>
      wrongOrPartialIds.length >= 2
        ? computeWeakFormatHighlights(gradedList, getQuestionTypeLabel)
        : [],
    [gradedList, wrongOrPartialIds.length],
  );

  const filteredGradedList = useMemo(() => {
    switch (reviewFilter) {
      case 'needs_review':
        return gradedList.filter((r) => r.grade.status !== 'correct');
      case 'flagged':
        return gradedList.filter((r) => flaggedSet.has(r.question.id));
      case 'correct':
        return gradedList.filter((r) => r.grade.status === 'correct');
      case 'noted':
        return gradedList.filter((r) =>
          hasMistakeNoteContent(mistakeNotes[r.question.id]),
        );
      default:
        return gradedList;
    }
  }, [flaggedSet, gradedList, mistakeNotes, reviewFilter]);

  // Auto-open solutions for wrong/partial only when there are <= 4 mistakes (keeps long reviews scannable)
  const defaultExpandMistakes = wrongOrPartialIds.length <= 4;

  const isQuestionSolutionExpanded = (qId: string, status: QuestionGradeResult['status']) => {
    if (expandedSolutions[qId] !== undefined) return expandedSolutions[qId];
    return defaultExpandMistakes && status !== 'correct';
  };

  const areAllVisibleSolutionsExpanded = useMemo(() => {
    if (filteredGradedList.length === 0) return false;
    return filteredGradedList.every(({ question, grade }) =>
      isQuestionSolutionExpanded(question.id, grade.status),
    );
  }, [expandedSolutions, filteredGradedList, defaultExpandMistakes]);

  const toggleAllVisibleSolutions = () => {
    const nextValue = !areAllVisibleSolutionsExpanded;
    setExpandedSolutions((prev) => {
      const next = { ...prev };
      for (const { question } of filteredGradedList) {
        next[question.id] = nextValue;
      }
      return next;
    });
  };

  const handleJumpToQuestion = (questionId: string) => {
    const isCurrentlyVisible = filteredGradedList.some((r) => r.question.id === questionId);
    if (!isCurrentlyVisible) {
      setReviewFilter('all');
    }
    setExpandedSolutions((prev) => ({ ...prev, [questionId]: true }));
    setHighlightedQuestionId(questionId);

    window.requestAnimationFrame(() => {
      const el = document.getElementById(`summary-question-${questionId}`);
      if (el) {
        el.scrollIntoView({ behavior: settings.reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });

    window.setTimeout(() => {
      setHighlightedQuestionId((curr) => (curr === questionId ? null : curr));
    }, 1800);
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
  };

  const toggleSolution = (qId: string, currentExpanded: boolean) => {
    setExpandedSolutions((prev) => ({ ...prev, [qId]: !currentExpanded }));
  };

  const heroMood: CharacterMood = isPerfect
    ? 'victory'
    : session.accuracyPercent >= 80
      ? 'happy'
      : 'encouraging';

  const handleOpenChest = () => {
    if (!chestOpened) {
      audioManager.play('treasure', true);
      setChestOpened(true);
    }
  };

  const hasXpRewards = Boolean(
    sessionReceipt && (sessionReceipt.xpEarned > 0 || sessionReceipt.starsEarned > 0),
  );

  const hasLinkedSimulation =
    session.mode === 'lesson' &&
    Boolean(linkedSimulation) &&
    Boolean(onOpenLinkedSimulation) &&
    simulationsAccess !== 'hidden';

  return (
    <div className="space-y-6 sm:space-y-8 animate-page-reveal">
      <PerfectVictoryOverlay
        open={showPerfectOverlay}
        score={session.score}
        maxScore={session.maxScore}
        showPoints={showPoints}
        correctCount={fullCorrectCount}
        totalQuestions={gradedList.length}
        subjectName={subject.name}
        targetTitle={session.targetTitle}
        onDismiss={() => setShowPerfectOverlay(false)}
      />

      {/* 1. Celebratory Hero Summary Card — Clean Single-Elevation Structure */}
      <section
        className={`game-surface rounded-3xl p-5 sm:p-7 ${
          isPerfect
            ? 'bg-gradient-to-br from-emerald-50/90 via-white to-amber-50/70 border-emerald-400'
            : isMockExam
              ? 'bg-gradient-to-br from-amber-50/40 via-white to-white border-amber-300'
              : 'bg-white'
        }`}
      >
        {/* Top Row: Companion + Message | Visual Accuracy Ring + Trophy/Chest */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
          <div className="flex items-start gap-3.5 sm:gap-4 max-w-2xl">
            <div className="shrink-0 pt-0.5">
              <div className="sm:hidden">
                <CharacterAvatar
                  character={settings.heroAvatar}
                  mood={heroMood}
                  size="sm"
                  outfitVariant={gState.profile.equippedOutfit}
                  accessorySlot={gState.profile.equippedAccessory}
                  petSlot={gState.profile.equippedPet}
                  animated={!settings.reduceMotion}
                />
              </div>
              <div className="hidden sm:block">
                <CharacterAvatar
                  character={settings.heroAvatar}
                  mood={heroMood}
                  size="md"
                  outfitVariant={gState.profile.equippedOutfit}
                  accessorySlot={gState.profile.equippedAccessory}
                  petSlot={gState.profile.equippedPet}
                  animated={!settings.reduceMotion}
                />
              </div>
            </div>

            <div className="space-y-1.5 min-w-0">
              <p className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600">
                {isMockExam ? (
                  <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                ) : (
                  <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
                )}
                <span className={isMockExam ? 'text-amber-800' : 'text-sky-800'}>
                  {isMockExam ? 'Đấu trường thi thử' : 'Chế độ luyện tập'}
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>{subject.name}</span>
              </p>

              <h1 className="font-display text-xl sm:text-3xl font-extrabold text-slate-950 text-balance leading-snug">
                {isPerfect
                  ? !showPoints
                    ? `Tuyệt vời! Con trả lời đúng tất cả ${fullCorrectCount}/${gradedList.length} câu!`
                    : Math.abs(session.maxScore - 10) < 0.01
                      ? 'Tuyệt vời! Con đã chinh phục điểm 10!'
                      : `Tuyệt vời! Đạt điểm tuyệt đối ${session.score}/${session.maxScore}!`
                  : session.accuracyPercent >= 80
                    ? 'Kết quả rất tốt! Cùng rà nhanh vài ý nhỏ nhé.'
                    : isMockExam
                      ? showPoints
                        ? 'Bài thi thử đã chấm xong! Xem lại các câu cần sửa bên dưới.'
                        : 'Hoàn thành bài thi thử! Xem lại các câu cần sửa bên dưới.'
                      : 'Hoàn thành bài luyện tập! Cùng xem lại để chắc kiến thức.'}
              </h1>

              <p className="text-sm sm:text-base font-medium text-slate-600">
                {session.targetTitle}
              </p>

              {/* Personal Record / Progress Delta (0 server reads) */}
              {personalComparison.label && (
                <p
                  className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold pt-0.5 ${
                    personalComparison.tone === 'celebrate'
                      ? 'text-emerald-700'
                      : personalComparison.tone === 'improved'
                        ? 'text-sky-700'
                        : 'text-slate-600'
                  }`}
                >
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  <span>{personalComparison.label}</span>
                </p>
              )}

              {isPerfect && usedStep3Hint && (
                <p className="text-xs sm:text-sm font-semibold text-amber-800 pt-0.5">
                  {showPoints
                    ? 'Mẹo nhỏ: Thử tự làm lại không mở lời giải Bước 3 để nhận pháo hoa chúc mừng Điểm 10 nhé!'
                    : 'Mẹo nhỏ: Thử tự làm lại không mở lời giải Bước 3 để nhận pháo hoa chúc mừng nhé!'}
                </p>
              )}

              {session.submittedByTimeout && (
                <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-900 pt-0.5">
                  <Timer className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Hết thời gian — Hệ thống đã tự động nộp bài.</span>
                </p>
              )}

              {valleyUpdateSummary && valleyUpdateSummary.newlyMasteredCount > 0 && (
                <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-800 pt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Vừa chinh phục thêm {valleyUpdateSummary.newlyMasteredCount} câu sai trong Thung lũng Rèn luyện!
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Right Visual Anchor: Animated Accuracy Ring + Interactive Reward */}
          <div className="flex items-center justify-center lg:justify-end gap-5 sm:gap-6 shrink-0 pt-2 lg:pt-0 border-t border-slate-100 lg:border-t-0">
            <AccuracyProgressRing
              percent={session.accuracyPercent}
              isPerfect={isPerfect}
              isMockExam={isMockExam}
              stars={starTier.stars}
              tierLabel={starTier.tierLabel}
              reduceMotion={settings.reduceMotion}
            />

            {isPerfect ? (
              <div className="flex flex-col items-center gap-1">
                <Trophy3DSvg className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-xs" />
                {hasXpRewards && sessionReceipt && (
                  <span className="text-xs font-extrabold text-amber-800 tabular-nums whitespace-nowrap">
                    +{sessionReceipt.xpEarned} XP
                    {sessionReceipt.starsEarned > 0 ? ` · +${sessionReceipt.starsEarned} Sao` : ''}
                  </span>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={handleOpenChest}
                title={chestOpened ? 'Đã mở rương tri thức!' : 'Bấm để mở Rương Tri Thức'}
                className="flex flex-col items-center justify-center min-w-[96px] min-h-[96px] p-2 rounded-2xl hover:bg-amber-50/70 active:scale-95 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <TreasureChestSvg opened={chestOpened} className="w-16 h-16 sm:w-20 sm:h-20" />
                <span className="text-xs font-extrabold text-amber-800 mt-1 text-center whitespace-nowrap">
                  {chestOpened
                    ? sessionReceipt && sessionReceipt.xpEarned > 0
                      ? `+${sessionReceipt.xpEarned} XP${sessionReceipt.starsEarned > 0 ? ` · +${sessionReceipt.starsEarned} Sao` : ''}`
                      : 'Đã nhận thưởng!'
                    : 'Bấm mở rương'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Clean Hairline KPI Strip — No Nested Box Sprawl */}
        <div
          className={`mt-5 pt-4 border-t border-slate-200/80 grid gap-y-3 ${
            showPoints
              ? 'grid-cols-2 lg:grid-cols-4 sm:divide-x divide-slate-200/80'
              : 'grid-cols-3 divide-x divide-slate-200/80'
          }`}
        >
          {showPoints && (
            <div className="px-2 sm:px-4 first:pl-0">
              <p className="text-xs sm:text-sm font-semibold text-slate-500">Tổng điểm</p>
              <p className="font-mono text-xl sm:text-2xl font-extrabold text-slate-950 tabular-nums mt-0.5">
                {session.score}
                <span className="text-sm sm:text-base font-bold text-slate-400">
                  /{session.maxScore}
                </span>
              </p>
            </div>
          )}

          <div className={`px-2 sm:px-4 ${!showPoints ? 'first:pl-0' : ''}`}>
            <p className="text-xs sm:text-sm font-semibold text-slate-500">
              {showPoints ? 'Đúng trọn vẹn' : 'Trả lời đúng'}
            </p>
            <p className="font-mono text-xl sm:text-2xl font-extrabold text-emerald-700 tabular-nums mt-0.5">
              {fullCorrectCount}
              <span className="text-sm sm:text-base font-bold text-slate-400">
                /{gradedList.length}
              </span>
            </p>
          </div>

          <div className="px-2 sm:px-4">
            <p className="text-xs sm:text-sm font-semibold text-slate-500">Cần ôn lại</p>
            <p
              className={`font-mono text-xl sm:text-2xl font-extrabold tabular-nums mt-0.5 ${
                wrongOrPartialIds.length > 0 ? 'text-rose-600' : 'text-emerald-700'
              }`}
            >
              {wrongOrPartialIds.length}
              <span className="text-xs sm:text-sm font-bold text-slate-400 ml-1">câu</span>
            </p>
          </div>

          <div className="px-2 sm:px-4">
            <p className="text-xs sm:text-sm font-semibold text-slate-500">Thời gian</p>
            <p className="font-mono text-lg sm:text-2xl font-extrabold text-slate-950 tabular-nums mt-0.5 whitespace-nowrap">
              <span className="sm:hidden">{formatSummaryDuration(session.elapsedSeconds, true)}</span>
              <span className="hidden sm:inline">{formatSummaryDuration(session.elapsedSeconds, false)}</span>
            </p>
            {isMockExam && session.timeLimitSeconds && (
              <p className="text-[11px] font-semibold text-slate-500 tabular-nums">
                Giới hạn {Math.round(session.timeLimitSeconds / 60)} phút
              </p>
            )}
          </div>
        </div>

        {/* Unified Motivation Ribbon: Daily Habit Streak + Collapsible XP Breakdown */}
        <div className="mt-4 pt-4 border-t border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-bold">
              <span
                className={`inline-flex items-center gap-1.5 ${
                  studyHabit.isTodayGoalMet ? 'text-emerald-800' : 'text-amber-900'
                }`}
              >
                {studyHabit.isTodayGoalMet ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                )}
                <span>
                  {studyHabit.isTodayGoalMet
                    ? `Đạt mục tiêu ${studyHabit.goalMinutes} phút hôm nay`
                    : `Hôm nay ${studyHabit.todayMinutes}/${studyHabit.goalMinutes} phút`}
                </span>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 text-orange-700 tabular-nums">
                <Flame className="w-4 h-4 text-orange-500 shrink-0" />
                <span>Chuỗi {studyHabit.currentStreakDays} ngày</span>
              </span>
              {hasXpRewards && sessionReceipt && (
                <>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <button
                    type="button"
                    onClick={() => setShowRewardDetails((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-sky-800 hover:text-sky-950 font-extrabold cursor-pointer tabular-nums"
                  >
                    <span>
                      +{sessionReceipt.xpEarned} XP
                      {sessionReceipt.starsEarned > 0 ? ` · +${sessionReceipt.starsEarned} Sao` : ''}
                    </span>
                    {sessionReceipt.breakdown.length > 0 &&
                      (showRewardDetails ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      ))}
                  </button>
                </>
              )}
            </div>

            {showRewardDetails && sessionReceipt && sessionReceipt.breakdown.length > 0 && (
              <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                {sessionReceipt.breakdown.join(' · ')}
              </p>
            )}
          </div>

          {/* Slim Daily Progress Meter */}
          <div className="flex items-center gap-2.5 w-full md:w-48 shrink-0">
            <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  studyHabit.isTodayGoalMet
                    ? 'bg-emerald-500'
                    : 'bg-gradient-to-r from-amber-500 to-orange-500'
                }`}
                style={{
                  width: `${Math.max(studyHabit.progressPercent > 0 ? 6 : 0, studyHabit.progressPercent)}%`,
                }}
              />
            </div>
            <span className="text-xs font-extrabold text-slate-600 tabular-nums shrink-0">
              {studyHabit.progressPercent}%
            </span>
          </div>
        </div>

        {/* Streamlined 2-Tier Touch-First Action Bar */}
        <div className="mt-5 pt-4 border-t border-slate-200/80 space-y-3">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
            {wrongOrPartialIds.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryWrongOnly(wrongOrPartialIds)}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm sm:text-base font-bold game-btn-amber cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>Luyện lại {wrongOrPartialIds.length} câu sai</span>
              </button>
            )}

            <div className="grid grid-cols-2 sm:contents gap-2.5">
              <button
                type="button"
                onClick={() => onRetryAll(isMockExam ? 'mock_exam' : 'practice')}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 sm:px-5 py-2.5 rounded-xl text-sm sm:text-base font-bold cursor-pointer whitespace-nowrap ${
                  wrongOrPartialIds.length > 0
                    ? 'bg-white border border-sky-300 hover:bg-sky-50 text-sky-900'
                    : 'bg-sky-600 hover:bg-sky-700 text-white game-btn-primary'
                }`}
              >
                {isMockExam ? (
                  <Trophy className="w-4 h-4 shrink-0" />
                ) : (
                  <Award className="w-4 h-4 shrink-0" />
                )}
                <span>{isMockExam ? 'Thi thử lại' : 'Làm lại tất cả'}</span>
              </button>

              <button
                type="button"
                onClick={onBackToCatalog}
                className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm sm:text-base font-bold cursor-pointer whitespace-nowrap truncate"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span className="truncate">Về {subject.name}</span>
              </button>
            </div>
          </div>

          {/* Quiet Secondary Utility Row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-bold text-slate-600">
            {isMockExam ? (
              <button
                type="button"
                onClick={() => onRetryAll('practice')}
                className="inline-flex items-center gap-1.5 min-h-[36px] text-sky-800 hover:text-sky-950 hover:underline cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Ôn lại chế độ Luyện tập</span>
              </button>
            ) : mockExamAccess !== 'hidden' ? (
              <button
                type="button"
                onClick={() => onRetryAll('mock_exam')}
                className="inline-flex items-center gap-1.5 min-h-[36px] text-amber-800 hover:text-amber-950 hover:underline cursor-pointer whitespace-nowrap"
              >
                {mockExamAccess === 'locked_member_only' ? (
                  <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                ) : (
                  <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                )}
                <span>
                  {mockExamAccess === 'locked_member_only'
                    ? 'Thi thử (Thành viên)'
                    : 'Thử sức Đấu trường thi thử'}
                </span>
              </button>
            ) : null}

            {valleyAccess !== 'hidden' && (
              <button
                type="button"
                onClick={() => onOpenValley(session.subjectId)}
                className="inline-flex items-center gap-1.5 min-h-[36px] text-emerald-800 hover:text-emerald-950 hover:underline cursor-pointer whitespace-nowrap"
              >
                {valleyAccess === 'locked_member_only' ? (
                  <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                ) : (
                  <Mountain className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
                <span>
                  {valleyAccess === 'locked_member_only'
                    ? 'Thung lũng (Thành viên)'
                    : wrongOrPartialIds.length > 0
                      ? 'Mở Thung lũng Rèn luyện (đã lưu câu sai)'
                      : 'Thung lũng Rèn luyện'}
                </span>
              </button>
            )}

            {onOpenPrintWorksheet && wrongOrPartialIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const wrongQs = wrongOrPartialIds
                    .map((id) => questionMap[id])
                    .filter((q): q is NonNullable<typeof q> => Boolean(q));
                  if (wrongQs.length === 0) return;
                  onOpenPrintWorksheet({
                    subjectId: session.subjectId,
                    subjectName: subject.name,
                    title: `Phiếu ôn câu sai — ${session.targetTitle}`,
                    subtitle: `${subject.name} · Lớp 4 · ${wrongQs.length} câu cần rèn lại`,
                    defaultTemplate: 'worksheet',
                    questions: wrongQs,
                  });
                }}
                className="inline-flex items-center gap-1.5 min-h-[36px] text-rose-700 hover:text-rose-900 hover:underline cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-4 h-4 shrink-0" />
                <span>In phiếu {wrongOrPartialIds.length} câu sai (PDF A4)</span>
              </button>
            )}

            {onOpenPrintWorksheet && (
              <button
                type="button"
                onClick={() => {
                  const allQs = session.questionIds
                    .map((id) => questionMap[id])
                    .filter((q): q is NonNullable<typeof q> => Boolean(q));
                  if (allQs.length === 0) return;
                  onOpenPrintWorksheet({
                    subjectId: session.subjectId,
                    subjectName: subject.name,
                    title: session.targetTitle,
                    subtitle: `${subject.name} · Lớp 4`,
                    durationMinutes: session.timeLimitSeconds
                      ? Math.round(session.timeLimitSeconds / 60)
                      : null,
                    defaultTemplate: isMockExam ? 'exam' : 'worksheet',
                    questions: allQs,
                  });
                }}
                className="inline-flex items-center gap-1.5 min-h-[36px] text-indigo-700 hover:text-indigo-950 hover:underline cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-4 h-4 shrink-0" />
                <span>In đề này (PDF A4)</span>
              </button>
            )}

            {hasLinkedSimulation && linkedSimulation && onOpenLinkedSimulation && (
              <button
                type="button"
                onClick={() => {
                  audioManager.play('portal');
                  onOpenLinkedSimulation(linkedSimulation);
                }}
                title={`Mở bài mô phỏng trực quan: ${linkedSimulation.title}`}
                className="inline-flex items-center gap-1.5 min-h-[36px] text-indigo-800 hover:text-indigo-950 hover:underline cursor-pointer whitespace-nowrap"
              >
                {simulationsAccess === 'locked_member_only' ? (
                  <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                ) : (
                  <FlaskConical className="w-4 h-4 text-indigo-600 shrink-0" />
                )}
                <span>Xem mô phỏng bài này</span>
              </button>
            )}

            <button
              type="button"
              onClick={onBackToMap}
              className="hidden lg:inline-flex items-center gap-1.5 min-h-[36px] text-slate-600 hover:text-slate-950 hover:underline cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>Về bản đồ</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Detailed Review List (Wrong & Partial First + Quick-Jump Answer Map) */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
            {showPoints ? 'Chi tiết chấm điểm từng câu' : 'Chi tiết đáp án từng câu'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {wrongOrPartialIds.length > 0
              ? 'Câu cần sửa được đưa lên đầu để con xem nhanh. Chạm số câu bên dưới để nhảy tới ngay.'
              : showPoints
                ? 'Tất cả các câu đều đạt điểm tối đa! Con có thể rà lại lời giải chuẩn bên dưới.'
                : 'Tất cả các câu đều chính xác! Con có thể rà lại lời giải chuẩn bên dưới.'}
          </p>
          {weakFormatHighlights.length > 0 && (
            <p className="text-xs sm:text-sm font-semibold text-rose-800">
              Dạng cần chú ý:{' '}
              {weakFormatHighlights.map((w, i) => (
                <React.Fragment key={w.type}>
                  {i > 0 && ' · '}
                  <span className="font-bold">
                    {w.label} ({w.count} câu)
                  </span>
                </React.Fragment>
              ))}
            </p>
          )}
        </div>

        {/* Interactive Quick-Jump Question Map (0 extra server reads, instant jump on mobile/tablet) */}
        {originalOrderGradedList.length >= 3 && (
          <div id="summary-question-map" className="scroll-mt-16 game-surface rounded-2xl p-3 sm:p-4 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
              <span>Bản đồ câu hỏi (chạm để nhảy tới)</span>
              <span className="hidden sm:inline tabular-nums">
                Đúng {fullCorrectCount}/{originalOrderGradedList.length}
              </span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap pb-0.5 sm:pb-0">
              {originalOrderGradedList.map(({ question, grade, originalIndex }) => {
                const isFlagged = flaggedSet.has(question.id);
                const statusStyle =
                  grade.status === 'correct'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                    : grade.status === 'partial'
                      ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                      : 'bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100';

                return (
                  <button
                    key={question.id}
                    type="button"
                    onClick={() => handleJumpToQuestion(question.id)}
                    title={`Câu ${originalIndex + 1}: ${
                      grade.status === 'correct'
                        ? 'Chính xác'
                        : grade.status === 'partial'
                          ? 'Đạt một phần'
                          : 'Chưa đúng'
                    }`}
                    className={`relative shrink-0 min-w-[40px] h-[40px] px-2 rounded-xl border text-xs sm:text-sm font-extrabold tabular-nums inline-flex items-center justify-center transition-colors cursor-pointer ${statusStyle}`}
                  >
                    <span>{originalIndex + 1}</span>
                    {isFlagged && (
                      <Flag
                        className="w-2.5 h-2.5 fill-amber-500 text-amber-600 absolute top-0.5 right-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Single-Row Scrollable Filter & Solution Expand Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 md:pb-0">
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                reviewFilter === 'all'
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Tất cả</span>
              <span className="font-mono tabular-nums opacity-85">({gradedList.length})</span>
            </button>

            {wrongOrPartialIds.length > 0 && (
              <button
                type="button"
                onClick={() => setReviewFilter('needs_review')}
                className={`shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  reviewFilter === 'needs_review'
                    ? 'bg-rose-600 border-rose-700 text-white'
                    : 'bg-rose-50/70 border-rose-200 text-rose-900 hover:bg-rose-100'
                }`}
              >
                <XCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Cần xem lại</span>
                <span className="font-mono tabular-nums">({wrongOrPartialIds.length})</span>
              </button>
            )}

            {flaggedCount > 0 && (
              <button
                type="button"
                onClick={() => setReviewFilter('flagged')}
                className={`shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  reviewFilter === 'flagged'
                    ? 'bg-amber-600 border-amber-700 text-white'
                    : 'bg-amber-50/70 border-amber-200 text-amber-950 hover:bg-amber-100'
                }`}
              >
                <Flag className="w-3.5 h-3.5 shrink-0" />
                <span>Đánh dấu</span>
                <span className="font-mono tabular-nums">({flaggedCount})</span>
              </button>
            )}

            {fullCorrectCount > 0 && (
              <button
                type="button"
                onClick={() => setReviewFilter('correct')}
                className={`shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  reviewFilter === 'correct'
                    ? 'bg-emerald-600 border-emerald-700 text-white'
                    : 'bg-emerald-50/60 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Đúng</span>
                <span className="font-mono tabular-nums">({fullCorrectCount})</span>
              </button>
            )}

            {notedCount > 0 && (
              <button
                type="button"
                onClick={() => setReviewFilter('noted')}
                className={`shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  reviewFilter === 'noted'
                    ? 'bg-indigo-600 border-indigo-700 text-white'
                    : 'bg-indigo-50/70 border-indigo-200 text-indigo-950 hover:bg-indigo-100'
                }`}
              >
                <StickyNote className="w-3.5 h-3.5 shrink-0" />
                <span>Ghi chú</span>
                <span className="font-mono tabular-nums">({notedCount})</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Targeted 1-Tap Drill for Flagged or Noted questions */}
            {reviewFilter === 'flagged' && flaggedQuestionIds.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryWrongOnly(flaggedQuestionIds)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Luyện {flaggedQuestionIds.length} câu đánh dấu</span>
              </button>
            )}
            {reviewFilter === 'noted' && notedQuestionIds.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryWrongOnly(notedQuestionIds)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Luyện {notedQuestionIds.length} câu có ghi chú</span>
              </button>
            )}

            {/* Active-Recall Self-Check Mode (hides answers until tapped) */}
            <button
              type="button"
              onClick={() => {
                setBlindReviewMode((prev) => !prev);
                setRevealedInBlindMode({});
              }}
              aria-pressed={blindReviewMode}
              title="Ẩn đáp án để con tự nhẩm lại trước khi đối chiếu — giúp nhớ bài lâu hơn"
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                blindReviewMode
                  ? 'bg-sky-600 border-sky-700 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-900'
              }`}
            >
              {blindReviewMode ? (
                <Eye className="w-4 h-4 shrink-0" />
              ) : (
                <EyeOff className="w-4 h-4 text-sky-700 shrink-0" />
              )}
              <span>{blindReviewMode ? 'Đang tự nhẩm' : 'Tự nhẩm lại'}</span>
            </button>

            {!blindReviewMode && (
              <button
                type="button"
                onClick={toggleAllVisibleSolutions}
                disabled={filteredGradedList.length === 0}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer shrink-0 disabled:opacity-50"
              >
                <ChevronsUpDown className="w-4 h-4 text-sky-700 shrink-0" />
                <span>
                  {areAllVisibleSolutionsExpanded ? 'Thu gọn lời giải' : 'Mở tất cả lời giải'}
                </span>
              </button>
            )}
          </div>
        </div>

        {blindReviewMode && (
          <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-sky-950">
            <span className="font-semibold">
              Chế độ tự nhẩm đang bật: Đáp án chuẩn và lời giải được tạm che để con tự nghĩ lại trước khi bấm xem.
            </span>
            <button
              type="button"
              onClick={() => {
                setBlindReviewMode(false);
                setRevealedInBlindMode({});
              }}
              className="font-extrabold text-sky-700 hover:text-sky-950 underline cursor-pointer whitespace-nowrap"
            >
              Hiện lại tất cả
            </button>
          </div>
        )}

        <div className="space-y-3.5">
          {filteredGradedList.length === 0 && (
            <div className="game-surface rounded-2xl p-7 text-center space-y-3">
              <p className="text-sm sm:text-base font-bold text-slate-800">
                Không có câu hỏi nào trong mục lọc này.
              </p>
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer"
              >
                Xem tất cả ({gradedList.length} câu)
              </button>
            </div>
          )}

          {filteredGradedList.map(({ question, grade, originalIndex }) => {
            const isMaskedForRecall = blindReviewMode && !revealedInBlindMode[question.id];
            const isExpanded = !isMaskedForRecall && isQuestionSolutionExpanded(question.id, grade.status);
            const activeMobileStep: SolutionStepTab = mobileSolutionStep[question.id] ?? 'step3';
            const noteRecord = mistakeNotes[question.id];
            const hasSavedNote = hasMistakeNoteContent(noteRecord);
            const showNoteBox = openNoteEditors[question.id] ?? false;
            const isHighlighted = highlightedQuestionId === question.id;

            const savedTagLabels = (noteRecord?.tags ?? [])
              .map((tagId) => MISTAKE_REASON_TAGS.find((t) => t.id === tagId)?.label)
              .filter((v): v is string => Boolean(v));

            return (
              <article
                id={`summary-question-${question.id}`}
                key={question.id}
                className={`scroll-mt-20 game-surface rounded-2xl p-4 sm:p-5 space-y-3.5 transition-shadow ${
                  grade.status === 'wrong'
                    ? 'border-rose-300 bg-white'
                    : grade.status === 'partial'
                      ? 'border-amber-300 bg-white'
                      : 'border-slate-200 bg-white'
                } ${isHighlighted ? 'ring-2 ring-sky-500 ring-offset-2' : ''}`}
              >
                {/* Clean Unboxed Metadata Header + Question Prompt */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-bold">
                      {grade.status === 'correct' ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Chính xác</span>
                        </span>
                      ) : grade.status === 'partial' ? (
                        <span className="inline-flex items-center gap-1 text-amber-700">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>Đạt một phần</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700">
                          <XCircle className="w-4 h-4 shrink-0" />
                          <span>Chưa đúng</span>
                        </span>
                      )}
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-600 tabular-nums">
                        Câu {originalIndex + 1}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500 font-semibold">
                        {getQuestionTypeLabel(question.type, question.subjectId)}
                      </span>
                      {flaggedSet.has(question.id) && (
                        <>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="inline-flex items-center gap-1 text-amber-800">
                            <Flag className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                            <span>Đã đánh dấu</span>
                          </span>
                        </>
                      )}
                    </div>

                    <h3
                      className={`font-display text-base sm:text-lg font-bold text-slate-950 whitespace-pre-line ${
                        isMathSubject(question.subjectId) && hasMathFraction(question.prompt)
                          ? 'leading-[2]'
                          : 'leading-snug'
                      }`}
                    >
                      {isMathSubject(question.subjectId) ? (
                        <MathText text={question.prompt} />
                      ) : (
                        question.prompt
                      )}
                    </h3>
                  </div>

                  {showPoints && (
                    <div className="font-mono text-sm sm:text-base font-extrabold text-slate-900 tabular-nums shrink-0">
                      {grade.earnedPoints} / {grade.maxPoints} điểm
                    </div>
                  )}
                </div>

                {/* Per-item Rubric Comparison (or Active-Recall Masked Prompt) */}
                {isMaskedForRecall ? (
                  <div className="rounded-xl bg-sky-50/60 border border-dashed border-sky-300 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs sm:text-sm font-semibold text-sky-950">
                      Hãy thử tự nhẩm lại cách giải và đáp án câu này trước khi xem nhé!
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedInBlindMode((prev) => ({
                          ...prev,
                          [question.id]: true,
                        }))
                      }
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer shrink-0 transition-colors"
                    >
                      <Eye className="w-4 h-4 shrink-0" />
                      <span>Hiện đáp án để đối chiếu</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {grade.items.map((item) => {
                      const isMath = isMathSubject(question.subjectId);
                      return (
                        <div
                          key={item.id}
                          className={`rounded-xl p-3.5 border text-sm sm:text-base ${
                            item.isCorrect
                              ? 'bg-emerald-50/50 border-emerald-200/90'
                              : 'bg-rose-50/50 border-rose-200/90'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 font-bold text-slate-950">
                            <span className="flex items-center gap-2 min-w-0">
                              {item.isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                              ) : (
                                <XCircle className="w-4 h-4 text-rose-700 shrink-0" />
                              )}
                              <span>
                                {isMath || hasInlineRichFormatting(item.label) ? (
                                  <MathText text={item.label} />
                                ) : (
                                  item.label
                                )}
                              </span>
                            </span>
                            <span
                              className={`font-mono text-xs sm:text-sm tabular-nums shrink-0 ${
                                !showPoints
                                  ? item.isCorrect
                                    ? 'text-emerald-700'
                                    : 'text-rose-700'
                                  : 'text-slate-700'
                              }`}
                            >
                              {showPoints
                                ? `${item.earned}/${item.max}đ`
                                : item.isCorrect
                                  ? 'Đúng'
                                  : 'Chưa đúng'}
                            </span>
                          </div>
                          <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3 text-sm text-slate-700 leading-relaxed">
                            <p>
                              Bài làm:{' '}
                              <span className="font-bold text-slate-950">
                                {isMath || hasInlineRichFormatting(item.userDisplay) ? (
                                  <MathText text={item.userDisplay} />
                                ) : (
                                  item.userDisplay
                                )}
                              </span>
                            </p>
                            <p>
                              Đáp án:{' '}
                              <span className="font-bold text-emerald-900">
                                {isMath || hasInlineRichFormatting(item.expectedDisplay) ? (
                                  <MathText text={item.expectedDisplay} />
                                ) : (
                                  item.expectedDisplay
                                )}
                              </span>
                            </p>
                          </div>
                          {item.note && (
                            <p className="mt-1 text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                              {isMath || hasInlineRichFormatting(item.note) ? (
                                <MathText text={item.note} />
                              ) : (
                                item.note
                              )}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Compact Saved Mistake Note Preview when editor is closed */}
                {hasSavedNote && !showNoteBox && (
                  <div className="flex items-start justify-between gap-2 text-xs sm:text-sm text-indigo-900 bg-indigo-50/50 border border-indigo-200/80 rounded-xl px-3.5 py-2">
                    <div className="flex items-start gap-2 min-w-0">
                      <StickyNote className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <p className="leading-snug break-words">
                        {savedTagLabels.length > 0 && (
                          <span className="font-bold">{savedTagLabels.join(' · ')}</span>
                        )}
                        {savedTagLabels.length > 0 && noteRecord?.note ? ' — ' : ''}
                        {noteRecord?.note && <span>{noteRecord.note}</span>}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenNoteEditors((prev) => ({ ...prev, [question.id]: true }))
                      }
                      className="text-xs font-bold text-indigo-700 hover:text-indigo-950 shrink-0 cursor-pointer"
                    >
                      Sửa
                    </button>
                  </div>
                )}

                {/* Expandable 3-Step Solution & Collapsible Mistake Note Controls */}
                <div className="pt-2.5 border-t border-slate-100 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {!isMaskedForRecall ? (
                      <button
                        type="button"
                        onClick={() => toggleSolution(question.id, isExpanded)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-bold text-sky-800 hover:text-sky-950 cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 shrink-0" />
                        )}
                        <span>
                          {isExpanded ? 'Thu gọn hướng dẫn giải' : 'Xem hướng dẫn giải 3 bước'}
                        </span>
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-slate-500">
                        Đang ẩn lời giải để tự nhẩm
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setOpenNoteEditors((prev) => ({
                          ...prev,
                          [question.id]: !showNoteBox,
                        }))
                      }
                      className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                        showNoteBox || hasSavedNote
                          ? 'bg-indigo-50/70 border-indigo-200 text-indigo-900 hover:bg-indigo-100'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-indigo-50/60 hover:border-indigo-200 hover:text-indigo-900'
                      }`}
                    >
                      <StickyNote className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {showNoteBox
                          ? 'Đóng ghi chú'
                          : hasSavedNote
                            ? 'Sửa ghi chú'
                            : 'Ghi chú rút kinh nghiệm'}
                      </span>
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="space-y-3">
                      {(question.audioUrl || question.audioScript) && (
                        <ListeningAudioPlayer
                          questionId={question.id}
                          audioUrl={question.audioUrl}
                          audioScript={question.audioScript}
                          audioLang={question.audioLang}
                          caption={question.audioTranscriptCaption}
                          allowTranscript={true}
                        />
                      )}

                      {/* Mobile Compact 3-Step Switcher (saves vertical scrolling on phones) */}
                      <div className="md:hidden space-y-2.5">
                        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100">
                          {(
                            [
                              { id: 'step1', label: 'Bước 1' },
                              { id: 'step2', label: 'Bước 2' },
                              { id: 'step3', label: 'Lời giải' },
                            ] as const
                          ).map((tab) => (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() =>
                                setMobileSolutionStep((prev) => ({
                                  ...prev,
                                  [question.id]: tab.id,
                                }))
                              }
                              className={`min-h-[36px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                                activeMobileStep === tab.id
                                  ? tab.id === 'step3'
                                    ? 'bg-emerald-600 text-white shadow-xs'
                                    : 'bg-white text-slate-900 shadow-xs'
                                  : 'text-slate-600'
                              }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>

                        <div
                          className={`rounded-xl p-3.5 text-sm text-slate-800 border ${
                            activeMobileStep === 'step3'
                              ? 'bg-emerald-50/70 border-emerald-200'
                              : 'reading-paper-surface border-amber-200/80'
                          }`}
                        >
                          <p
                            className={`text-xs font-extrabold mb-1 ${
                              activeMobileStep === 'step3' ? 'text-emerald-900' : 'text-amber-900'
                            }`}
                          >
                            {activeMobileStep === 'step1'
                              ? 'Bước 1: Định hướng'
                              : activeMobileStep === 'step2'
                                ? 'Bước 2: Phương pháp'
                                : 'Bước 3: Lời giải chi tiết'}
                          </p>
                          <p
                            className={
                              isMathSubject(question.subjectId) &&
                              hasMathFraction(question.hints[activeMobileStep])
                                ? 'leading-[2.05]'
                                : 'leading-relaxed'
                            }
                          >
                            {isMathSubject(question.subjectId) ? (
                              <MathText text={question.hints[activeMobileStep]} />
                            ) : (
                              question.hints[activeMobileStep]
                            )}
                          </p>
                        </div>
                      </div>

                      {/* Tablet / Desktop 3-Column Solution Grid */}
                      <div className="hidden md:grid md:grid-cols-3 gap-3 text-sm sm:text-base text-slate-800">
                        <div className="reading-paper-surface rounded-xl p-3.5 border border-amber-200/70">
                          <p className="text-sm font-bold text-amber-950 mb-1">Bước 1: Định hướng</p>
                          <p
                            className={
                              isMathSubject(question.subjectId) &&
                              hasMathFraction(question.hints.step1)
                                ? 'leading-[2.05]'
                                : 'leading-relaxed'
                            }
                          >
                            {isMathSubject(question.subjectId) ? (
                              <MathText text={question.hints.step1} />
                            ) : (
                              question.hints.step1
                            )}
                          </p>
                        </div>
                        <div className="reading-paper-surface rounded-xl p-3.5 border border-amber-200/70">
                          <p className="text-sm font-bold text-amber-950 mb-1">Bước 2: Phương pháp</p>
                          <p
                            className={
                              isMathSubject(question.subjectId) &&
                              hasMathFraction(question.hints.step2)
                                ? 'leading-[2.05]'
                                : 'leading-relaxed'
                            }
                          >
                            {isMathSubject(question.subjectId) ? (
                              <MathText text={question.hints.step2} />
                            ) : (
                              question.hints.step2
                            )}
                          </p>
                        </div>
                        <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5">
                          <p className="text-sm font-bold text-emerald-950 mb-1">Bước 3: Lời giải chi tiết</p>
                          <p
                            className={
                              isMathSubject(question.subjectId) &&
                              hasMathFraction(question.hints.step3)
                                ? 'leading-[2.05]'
                                : 'leading-relaxed'
                            }
                          >
                            {isMathSubject(question.subjectId) ? (
                              <MathText text={question.hints.step3} />
                            ) : (
                              question.hints.step3
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Inline Personal Mistake-Reflection Note Panel (opened on demand) */}
                  {showNoteBox && (
                    <div className="rounded-2xl bg-indigo-50/50 border border-indigo-200 p-3.5 sm:p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-indigo-950 font-bold text-xs sm:text-sm">
                          <StickyNote className="w-4 h-4 text-indigo-700 shrink-0" />
                          <span>Ghi chú rút kinh nghiệm (tự lưu trên máy)</span>
                        </div>
                        {hasSavedNote && (
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                              <Check className="w-3.5 h-3.5" />
                              <span>Đã lưu</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => handleClearMistakeNote(question.id)}
                              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Xóa</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {MISTAKE_REASON_TAGS.map((tag) => {
                          const isSelected = Boolean(noteRecord?.tags.includes(tag.id));
                          return (
                            <button
                              key={tag.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleToggleMistakeTag(question.id, tag.id)}
                              className={`inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-indigo-600 border-indigo-700 text-white'
                                  : 'bg-white border-indigo-200 text-indigo-950 hover:border-indigo-400 hover:bg-indigo-50'
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                              <span>{tag.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div>
                        <label
                          htmlFor={`mistake-note-${question.id}`}
                          className="sr-only"
                        >
                          Ghi chú rút kinh nghiệm cho câu số {originalIndex + 1}
                        </label>
                        <textarea
                          id={`mistake-note-${question.id}`}
                          rows={2}
                          maxLength={MAX_MISTAKE_NOTE_LENGTH}
                          value={noteRecord?.note ?? ''}
                          onChange={(e) =>
                            handleChangeMistakeNoteText(question.id, e.target.value)
                          }
                          placeholder="Ghi ngắn điều cần nhớ lần sau (ví dụ: Đọc kỹ đơn vị đo, kiểm tra lại phép tính...)"
                          className="w-full rounded-xl border border-indigo-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 resize-y leading-relaxed"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Quick Back-to-Map Jump for Long Reviews (especially helpful on mobile & tablet) */}
        {filteredGradedList.length >= 5 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                const mapEl = document.getElementById('summary-question-map');
                if (mapEl) {
                  mapEl.scrollIntoView({
                    behavior: settings.reduceMotion ? 'auto' : 'smooth',
                    block: 'start',
                  });
                } else {
                  window.scrollTo({ top: 0, behavior: settings.reduceMotion ? 'auto' : 'smooth' });
                }
              }}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer shadow-xs"
            >
              <ArrowUp className="w-4 h-4 text-sky-700" />
              <span>Về bản đồ câu hỏi</span>
            </button>
            {wrongOrPartialIds.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryWrongOnly(wrongOrPartialIds)}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Luyện lại {wrongOrPartialIds.length} câu cần sửa</span>
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
