import React, { useEffect, useMemo, useState, useCallback, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Save,
  Send,
  Volume2,
  VolumeX,
  AlertCircle,
  Flag,
  Timer,
  AlertTriangle,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  Trophy,
  SlidersHorizontal,
  ZoomIn,
  FlaskConical,
  Headphones,
  Keyboard,
  Lightbulb,
  LayoutGrid,
  X,
  ChevronDown,
  ChevronUp,
  Pencil,
  PanelRightClose,
  PanelRightOpen,
} from 'lucide-react';
import { getQuestionTypeLabel } from '../../data/questionBank';
import {
  hasInlineLetterBlanks,
  parsePromptDisplay,
  shouldShowImageCaption,
} from '../../utils/questionDisplay';
import { shouldHideExternalContextPassage } from '../../utils/inlinePassageBlanks';
import { useAuth } from '../../firebase/authContext';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { MathSimulationMeta } from '../../firebase/simulationService';
import {
  MultipleChoiceAnswer,
  Question,
  QuestionGradeResult,
  SavedSession,
  UserAnswer,
} from '../../types/curriculum';
import {
  getGradeSummaryFeedback,
  gradeQuestion,
  hasAttemptedQuestion,
  shouldShowPointsForMode,
} from '../../utils/gradingEngine';
import {
  playCorrectSound,
  playLowTimeWarningSound,
  playPartialSound,
  playWrongSound,
} from '../../utils/soundEffects';
import { audioManager } from '../../game/audioManager';
import { useGameSettings } from '../../game/gameSettingsContext';
import { getKingdomTheme } from '../../game/kingdomThemes';
import { CharacterAvatar, CharacterMood } from '../../game/svg/CharacterAvatar';
import {
  GameControlPanelDialog,
  GameProgressBar,
} from '../../game/ui/GameDesignSystem';
import { QuestionRenderer } from '../practice/QuestionRenderer';
import { HintAndRubricDeck } from '../practice/HintAndRubricDeck';
import { MathGeometryDiagram } from '../practice/MathGeometryDiagram';
import { ListeningAudioPlayer } from '../practice/ListeningAudioPlayer';
import { ImageZoomModal } from '../practice/ImageZoomModal';
import { MathScratchpadDrawer } from '../practice/MathScratchpadDrawer';
import { MathPromptDisplay } from '../practice/MathPromptDisplay';
import { MathText } from '../practice/MathText';
import { hasMathFraction, isMathSubject } from '../../utils/mathFormat';
import { shouldUseMultiPartEssay } from '../../utils/essaySubparts';
import { getSafeMediaUrl } from '../../utils/safeUrl';

interface PracticeArenaProps {
  session: SavedSession;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onUpdateSession: (next: SavedSession) => void;
  onQuestionChecked?: (
    sessionId: string,
    sourceTitle: string,
    question: Question,
    grade: QuestionGradeResult,
  ) => void;
  onMathLabInteract?: (questionId: string) => void;
  onSimulationInteract?: (questionId: string) => void;
  linkedSimulation?: MathSimulationMeta | null;
  onOpenLinkedSimulation?: (sim: MathSimulationMeta) => void;
  onSaveAndExit: (session: SavedSession) => Promise<void>;
  onFinishSession: (
    completedSession: SavedSession,
    grades: Record<string, QuestionGradeResult>,
  ) => Promise<void>;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const PracticeArena: React.FC<PracticeArenaProps> = ({
  session,
  soundEnabled,
  onToggleSound,
  onUpdateSession,
  onQuestionChecked,
  onMathLabInteract,
  onSimulationInteract,
  linkedSimulation = null,
  onOpenLinkedSimulation,
  onSaveAndExit,
  onFinishSession,
}) => {
  const isMockExam = session.studyMode === 'mock_exam';
  const showPoints = shouldShowPointsForMode(session.mode);
  const timeLimitSeconds = isMockExam ? (session.timeLimitSeconds ?? 2400) : null;

  const [elapsed, setElapsed] = useState(session.elapsedSeconds);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showShortcutsPopover, setShowShortcutsPopover] = useState(false);
  const [showNavigatorGrid, setShowNavigatorGrid] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [navFilter, setNavFilter] = useState<'all' | 'unanswered' | 'flagged' | 'wrong'>('all');
  const [showHintDrawer, setShowHintDrawer] = useState(false);
  const [scratchpadOpen, setScratchpadOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<{ url: string; caption?: string } | null>(null);
  const [figureAspectRatio, setFigureAspectRatio] = useState<number | null>(null);
  const [figureLoadError, setFigureLoadError] = useState(false);
  const [passageExpanded, setPassageExpanded] = useState(false);
  const { settings } = useGameSettings();

  const hasAutoSubmittedRef = useRef(false);
  const warnedLowRef = useRef(false);
  const warnedCriticalRef = useRef(false);
  const clockAnchorRef = useRef<{ baseElapsed: number; startedAtMs: number }>({
    baseElapsed: session.elapsedSeconds,
    startedAtMs: Date.now(),
  });

  // Reset local timer/warning refs and wall-clock anchor if session changes
  useEffect(() => {
    clockAnchorRef.current = {
      baseElapsed: session.elapsedSeconds,
      startedAtMs: Date.now(),
    };
    setElapsed(session.elapsedSeconds);
    setShowSubmitConfirm(false);
    setShowNavigatorGrid(false);
    setShowHintDrawer(false);
    setNavFilter('all');
    setSaveNotice(null);
    hasAutoSubmittedRef.current = false;
    warnedLowRef.current = false;
    warnedCriticalRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.sessionId]);

  const { isOwner, isRegisteredMember, enrollment } = useAuth();
  const { questionMap, appSettings, getSubjectMetaById: getSubjectMeta } = useSharedCurriculum();
  void getSubjectMeta;
  const aiTutorAllowed =
    Boolean(appSettings?.aiTutorEnabled) &&
    (isOwner || (isRegisteredMember && Boolean(enrollment?.aiTutorEnabled)));
  const questions = useMemo(
    () =>
      session.questionIds
        .map((id) => questionMap[id])
        .filter((q): q is NonNullable<typeof q> => Boolean(q)),
    [questionMap, session.questionIds],
  );

  const flaggedSet = useMemo(
    () => new Set(session.flaggedQuestionIds ?? []),
    [session.flaggedQuestionIds],
  );

  const currentQuestion = questions[session.currentIndex] ?? questions[0];

  useEffect(() => {
    setFigureAspectRatio(null);
    setFigureLoadError(false);
    setPassageExpanded(false);
  }, [currentQuestion?.id, currentQuestion?.imageUrl]);

  const currentAnswer = currentQuestion
    ? session.answers[currentQuestion.id]
    : undefined;
  const isCurrentChecked =
    !isMockExam && currentQuestion
      ? Boolean(session.checkedMap[currentQuestion.id])
      : false;
  const isCurrentFlagged = currentQuestion
    ? flaggedSet.has(currentQuestion.id)
    : false;
  const currentHintLevel = currentQuestion
    ? session.hintLevels[currentQuestion.id] ?? 0
    : 0;

  // Live per-question grades for all checked questions (only used in practice mode)
  const checkedGrades = useMemo(() => {
    if (isMockExam) return {} as Record<string, QuestionGradeResult>;
    const map: Record<string, QuestionGradeResult> = {};
    for (const q of questions) {
      if (session.checkedMap[q.id]) {
        map[q.id] = gradeQuestion(q, session.answers[q.id]);
      }
    }
    return map;
  }, [isMockExam, questions, session.answers, session.checkedMap]);

  const currentGrade = currentQuestion
    ? checkedGrades[currentQuestion.id]
    : undefined;

  const canUnlockHint =
    !isMockExam && currentQuestion
      ? isCurrentChecked || hasAttemptedQuestion(currentQuestion, currentAnswer)
      : false;

  // Remaining time & low-time warning thresholds for Mock Exam mode
  const remainingSeconds =
    timeLimitSeconds !== null ? Math.max(0, timeLimitSeconds - elapsed) : null;
  const lowWarnThreshold =
    timeLimitSeconds !== null
      ? Math.min(300, Math.max(60, Math.floor(timeLimitSeconds * 0.2)))
      : 0;
  const isCriticalTime =
    isMockExam && remainingSeconds !== null && remainingSeconds > 0 && remainingSeconds <= 60;
  const isLowTime =
    isMockExam &&
    remainingSeconds !== null &&
    remainingSeconds > 0 &&
    remainingSeconds <= lowWarnThreshold;

  // Wall-clock live timer: stays accurate even when Safari/Chrome tab is backgrounded on iPad/mobile
  useEffect(() => {
    const syncWallClock = () => {
      if (hasAutoSubmittedRef.current) return;
      const { baseElapsed, startedAtMs } = clockAnchorRef.current;
      const deltaSeconds = Math.max(0, Math.floor((Date.now() - startedAtMs) / 1000));
      const nextElapsed = baseElapsed + deltaSeconds;
      setElapsed(
        timeLimitSeconds !== null ? Math.min(timeLimitSeconds, nextElapsed) : nextElapsed,
      );
    };

    syncWallClock();
    const interval = window.setInterval(syncWallClock, 1000);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncWallClock();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', syncWallClock);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('focus', syncWallClock);
    };
  }, [session.sessionId, timeLimitSeconds]);

  // Browser tab-close / refresh guard while actively doing a practice or mock exam session
  useEffect(() => {
    if (session.status !== 'in_progress') return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasAutoSubmittedRef.current) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [session.status]);

  // Low-time sound warning trigger (once at low threshold, once at 60s)
  useEffect(() => {
    if (!isMockExam || remainingSeconds === null) return;
    if (remainingSeconds <= 60 && remainingSeconds > 0 && !warnedCriticalRef.current) {
      warnedCriticalRef.current = true;
      warnedLowRef.current = true;
      playLowTimeWarningSound(soundEnabled);
    } else if (
      remainingSeconds <= lowWarnThreshold &&
      remainingSeconds > 60 &&
      !warnedLowRef.current
    ) {
      warnedLowRef.current = true;
      playLowTimeWarningSound(soundEnabled);
    }
  }, [isMockExam, lowWarnThreshold, remainingSeconds, soundEnabled]);

  const handleChangeAnswer = useCallback(
    (nextAnswer: UserAnswer) => {
      if (!currentQuestion || (!isMockExam && isCurrentChecked)) return;
      if (
        currentQuestion.angleDiagram ||
        currentQuestion.type === 'vertical_math' ||
        currentQuestion.type === 'convenient_calc'
      ) {
        onMathLabInteract?.(currentQuestion.id);
      }
      if (
        currentQuestion.angleDiagram ||
        currentQuestion.type === 'drag_drop' ||
        currentQuestion.type === 'matching_pairs' ||
        currentQuestion.type === 'sentence_order' ||
        currentQuestion.audioUrl ||
        currentQuestion.audioScript
      ) {
        onSimulationInteract?.(currentQuestion.id);
      }
      onUpdateSession({
        ...session,
        answers: { ...session.answers, [currentQuestion.id]: nextAnswer },
        elapsedSeconds: elapsed,
        updatedAtIso: new Date().toISOString(),
      });
    },
    [
      currentQuestion,
      elapsed,
      isCurrentChecked,
      isMockExam,
      onMathLabInteract,
      onSimulationInteract,
      onUpdateSession,
      session,
    ],
  );

  const handleToggleFlagCurrent = useCallback(() => {
    if (!currentQuestion) return;
    const currentFlags = session.flaggedQuestionIds ?? [];
    const exists = currentFlags.includes(currentQuestion.id);
    const nextFlags = exists
      ? currentFlags.filter((id) => id !== currentQuestion.id)
      : [...currentFlags, currentQuestion.id];

    onUpdateSession({
      ...session,
      flaggedQuestionIds: nextFlags,
      elapsedSeconds: elapsed,
      updatedAtIso: new Date().toISOString(),
    });
  }, [currentQuestion, elapsed, onUpdateSession, session]);

  const handleCheckCurrent = useCallback(() => {
    if (isMockExam || !currentQuestion || isCurrentChecked) return;
    const grade = gradeQuestion(currentQuestion, session.answers[currentQuestion.id]);
    if (grade.status === 'correct') {
      playCorrectSound(soundEnabled);
    } else if (grade.status === 'partial') {
      playPartialSound(soundEnabled);
    } else {
      playWrongSound(soundEnabled);
    }

    onQuestionChecked?.(
      session.sessionId,
      session.targetTitle,
      currentQuestion,
      grade,
    );

    onUpdateSession({
      ...session,
      checkedMap: { ...session.checkedMap, [currentQuestion.id]: true },
      elapsedSeconds: elapsed,
      updatedAtIso: new Date().toISOString(),
    });
  }, [
    currentQuestion,
    elapsed,
    isCurrentChecked,
    isMockExam,
    onQuestionChecked,
    onUpdateSession,
    session,
    soundEnabled,
  ]);

  const handleUnlockNextHint = useCallback(() => {
    if (isMockExam || !currentQuestion || !canUnlockHint) return;
    const nextLevel = Math.min(3, currentHintLevel + 1);
    onUpdateSession({
      ...session,
      hintLevels: { ...session.hintLevels, [currentQuestion.id]: nextLevel },
      elapsedSeconds: elapsed,
      updatedAtIso: new Date().toISOString(),
    });
  }, [
    canUnlockHint,
    currentHintLevel,
    currentQuestion,
    elapsed,
    isMockExam,
    onUpdateSession,
    session,
  ]);

  const goToIndex = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(questions.length - 1, idx));
      setShowSubmitConfirm(false);
      const nextQ = questions[clamped];
      setShowHintDrawer(nextQ ? (session.hintLevels[nextQ.id] ?? 0) > 0 : false);
      onUpdateSession({
        ...session,
        currentIndex: clamped,
        elapsedSeconds: elapsed,
        updatedAtIso: new Date().toISOString(),
      });
    },
    [elapsed, onUpdateSession, questions, session],
  );

  const handleFinishAll = useCallback(
    async (byTimeout = false) => {
      setIsSaving(true);
      setShowSubmitConfirm(false);
      const allGrades: Record<string, QuestionGradeResult> = {};
      const allChecked: Record<string, boolean> = {};
      let totalScore = 0;
      let totalMax = 0;
      const wrongIds: string[] = [];

      for (const q of questions) {
        const g = gradeQuestion(q, session.answers[q.id]);
        allGrades[q.id] = g;
        allChecked[q.id] = true;
        totalScore += g.earnedPoints;
        totalMax += g.maxPoints;
        if (g.status !== 'correct') {
          wrongIds.push(q.id);
        }
      }

      const accuracyPercent =
        totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

      const finalElapsed =
        timeLimitSeconds !== null ? Math.min(elapsed, timeLimitSeconds) : elapsed;

      const completedSession: SavedSession = {
        ...session,
        status: 'completed',
        checkedMap: allChecked,
        score: Math.round(totalScore * 100) / 100,
        maxScore: Math.round(totalMax * 100) / 100,
        accuracyPercent,
        wrongQuestionIds: wrongIds,
        elapsedSeconds: finalElapsed,
        submittedByTimeout: byTimeout,
        updatedAtIso: new Date().toISOString(),
      };

      try {
        await onFinishSession(completedSession, allGrades);
      } finally {
        setIsSaving(false);
      }
    },
    [elapsed, onFinishSession, questions, session, timeLimitSeconds],
  );

  // Auto-submit when countdown hits 00:00 in Mock Exam mode
  useEffect(() => {
    if (
      isMockExam &&
      remainingSeconds === 0 &&
      !hasAutoSubmittedRef.current &&
      questions.length > 0
    ) {
      hasAutoSubmittedRef.current = true;
      void handleFinishAll(true);
    }
  }, [handleFinishAll, isMockExam, questions.length, remainingSeconds]);

  const handleRequestSubmit = () => {
    if (isMockExam) {
      setShowSubmitConfirm(true);
    } else {
      void handleFinishAll(false);
    }
  };

  const handleSavePauseClick = async () => {
    setIsSaving(true);
    setSaveNotice(null);
    const snapshot: SavedSession = {
      ...session,
      elapsedSeconds: elapsed,
      updatedAtIso: new Date().toISOString(),
    };
    try {
      await onSaveAndExit(snapshot);
      setSaveNotice('Đã lưu tiến độ bài làm!');
    } finally {
      setIsSaving(false);
    }
  };

  // Unanswered and flagged indices for quick jump
  const unansweredIndices = useMemo(() => {
    const indices: number[] = [];
    questions.forEach((q, idx) => {
      if (!hasAttemptedQuestion(q, session.answers[q.id])) {
        indices.push(idx);
      }
    });
    return indices;
  }, [questions, session.answers]);

  const flaggedIndices = useMemo(() => {
    const indices: number[] = [];
    questions.forEach((q, idx) => {
      if (flaggedSet.has(q.id)) {
        indices.push(idx);
      }
    });
    return indices;
  }, [flaggedSet, questions]);

  const jumpToNextUnanswered = useCallback(() => {
    if (unansweredIndices.length === 0) return;
    const afterCurrent = unansweredIndices.find((idx) => idx > session.currentIndex);
    goToIndex(afterCurrent !== undefined ? afterCurrent : unansweredIndices[0]);
  }, [goToIndex, session.currentIndex, unansweredIndices]);

  const jumpToNextFlagged = useCallback(() => {
    if (flaggedIndices.length === 0) return;
    const afterCurrent = flaggedIndices.find((idx) => idx > session.currentIndex);
    goToIndex(afterCurrent !== undefined ? afterCurrent : flaggedIndices[0]);
  }, [flaggedIndices, goToIndex, session.currentIndex]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (isTyping) {
        if (
          !isMockExam &&
          e.key === 'Enter' &&
          target.tagName === 'INPUT' &&
          !isCurrentChecked
        ) {
          e.preventDefault();
          handleCheckCurrent();
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToIndex(session.currentIndex + 1);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToIndex(session.currentIndex - 1);
        return;
      }
      if (isMockExam && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        handleToggleFlagCurrent();
        return;
      }
      if (
        !isMockExam &&
        e.key.toLowerCase() === 'h' &&
        canUnlockHint &&
        currentHintLevel < 3
      ) {
        e.preventDefault();
        setShowHintDrawer(true);
        handleUnlockNextHint();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (isMockExam) {
          if (session.currentIndex < questions.length - 1) {
            goToIndex(session.currentIndex + 1);
          }
        } else if (!isCurrentChecked) {
          handleCheckCurrent();
        } else if (session.currentIndex < questions.length - 1) {
          goToIndex(session.currentIndex + 1);
        }
        return;
      }

      // Multiple-choice quick keys (1-6 or A-F)
      if (currentQuestion?.type === 'multiple_choice' && (isMockExam || !isCurrentChecked)) {
        const keyLower = e.key.toLowerCase();
        const keyMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          '5': 4,
          '6': 5,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
          e: 4,
          f: 5,
        };
        const optIdx = keyMap[keyLower];
        if (optIdx !== undefined) {
          const order =
            session.optionOrderMap[currentQuestion.id] ??
            currentQuestion.options.map((o) => o.id);
          const chosenId = order[optIdx];
          if (chosenId) {
            e.preventDefault();
            handleChangeAnswer({
              kind: 'multiple_choice',
              selectedOptionId: chosenId,
            } as MultipleChoiceAnswer);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    canUnlockHint,
    currentHintLevel,
    currentQuestion,
    goToIndex,
    handleChangeAnswer,
    handleCheckCurrent,
    handleToggleFlagCurrent,
    handleUnlockNextHint,
    isCurrentChecked,
    isMockExam,
    questions.length,
    session.currentIndex,
    session.optionOrderMap,
  ]);

  const wrongIndices = useMemo(() => {
    if (isMockExam) return [] as number[];
    const indices: number[] = [];
    questions.forEach((q, idx) => {
      const g = checkedGrades[q.id];
      if (g && g.status !== 'correct') {
        indices.push(idx);
      }
    });
    return indices;
  }, [checkedGrades, isMockExam, questions]);

  // Windowed indices for long exams (> 16 questions)
  const useCompactNavigator = questions.length > 16;
  const windowedNavItems = useMemo(() => {
    if (!useCompactNavigator) {
      return questions.map((_, idx) => idx);
    }
    const total = questions.length;
    const cur = session.currentIndex;
    const radius = 5;
    let start = Math.max(0, cur - radius);
    let end = Math.min(total - 1, start + radius * 2);
    if (end - start < radius * 2) {
      start = Math.max(0, end - radius * 2);
    }
    const items: (number | 'ellipsis-left' | 'ellipsis-right')[] = [];
    if (start > 0) {
      items.push(0);
      if (start > 1) items.push('ellipsis-left');
    }
    for (let i = start; i <= end; i += 1) {
      items.push(i);
    }
    if (end < total - 1) {
      if (end < total - 2) items.push('ellipsis-right');
      items.push(total - 1);
    }
    return items;
  }, [questions, session.currentIndex, useCompactNavigator]);

  const filteredDrawerIndices = useMemo(() => {
    return questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => {
        if (navFilter === 'unanswered') {
          return !hasAttemptedQuestion(q, session.answers[q.id]);
        }
        if (navFilter === 'flagged') {
          return flaggedSet.has(q.id);
        }
        if (navFilter === 'wrong') {
          const g = checkedGrades[q.id];
          return Boolean(g && g.status !== 'correct');
        }
        return true;
      })
      .map(({ idx }) => idx);
  }, [checkedGrades, flaggedSet, navFilter, questions, session.answers]);

  if (!currentQuestion) {
    return null;
  }

  const subject = getSubjectMeta(session.subjectId);
  const kingdomTheme = getKingdomTheme(session.subjectId);
  const answeredCount = questions.length - unansweredIndices.length;
  const answeredPercent =
    questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  // Non-punitive live companion mood & coaching message
  let companionMood: CharacterMood = 'idle';
  let companionMessage =
    'Đọc kỹ đề bài và chọn đáp án chắc chắn nhất nhé Chiến binh!';

  if (isMockExam) {
    if (isCriticalTime) {
      companionMood = 'encouraging';
      companionMessage =
        'Sắp hết giờ rồi! Hãy kiểm tra nhanh các câu chưa làm rồi nộp bài nhé!';
    } else if (isLowTime) {
      companionMood = 'thinking';
      companionMessage =
        'Thời gian không còn nhiều — rà soát nhanh các câu đánh dấu xem lại nhé!';
    } else {
      companionMood = 'thinking';
      companionMessage =
        'Đấu trường thi thử đang diễn ra. Giữ bình tĩnh, đọc kỹ từng chi tiết nhé!';
    }
  } else if (isCurrentChecked && currentGrade) {
    if (currentGrade.status === 'correct') {
      companionMood = 'correct';
      companionMessage =
        'Xuất sắc! Con đã giải chính xác hoàn toàn câu hỏi này!';
    } else if (currentGrade.status === 'partial') {
      companionMood = 'encouraging';
      companionMessage =
        'Gần đúng rồi! Xem bảng chấm từng ý ở bên dưới để hoàn thiện trọn vẹn nhé!';
    } else {
      companionMood = 'try_again';
      companionMessage =
        'Không sao cả! Sai giúp mình nhớ lâu hơn — mở hướng dẫn từng bước để hiểu rõ nhé!';
    }
  } else if (hasAttemptedQuestion(currentQuestion, currentAnswer)) {
    companionMood = 'thinking';
    companionMessage =
      'Con đã điền câu trả lời. Bấm "Kiểm tra câu này" hoặc nhấn Enter để xem kết quả!';
  }

  // Derived display attributes for the current question
  const { sectionTag, cleanPrompt } = parsePromptDisplay(currentQuestion.prompt);
  const safeQuestionImg = getSafeMediaUrl(currentQuestion.imageUrl);
  const showImageCaption = shouldShowImageCaption(
    currentQuestion,
    !isMockExam && isCurrentChecked,
  );
  const isWideChartImg = Boolean(
    safeQuestionImg &&
      /timetable_chart|clothes_catalogue|park_scene|road_signs|clock_8_/i.test(
        safeQuestionImg,
      ),
  );
  const isMathVisualFigure = Boolean(
    safeQuestionImg &&
      (currentQuestion.subjectId === 'toan' ||
        currentQuestion.subjectId === 'toan_violympic' ||
        /\/toan-ptnl\/|\/toan_vbt_nc\//i.test(safeQuestionImg)),
  );
  const isWideHorizontalStrip = Boolean(
    safeQuestionImg &&
      (/p31_b1_midterm_frac|p36_b6_one_third|p62_b1_final_frac|bieu_do|bar_chart|o_chu|chuoi|hang_rao|dat_tinh|so_sanh|que_tinh|bang_kiem|strip|toan_vbt_nc/i.test(
        safeQuestionImg,
      ) ||
        (figureAspectRatio !== null && figureAspectRatio >= 1.32)),
  );
  const hasWideAnswerControl =
    currentQuestion.type === 'essay' ||
    currentQuestion.type === 'word_problem' ||
    currentQuestion.type === 'matching_pairs' ||
    currentQuestion.type === 'drag_drop' ||
    currentQuestion.type === 'vertical_math' ||
    (currentQuestion.type === 'convenient_calc' && currentQuestion.steps.length >= 4);
  const isCompactPictureLetterBlank = Boolean(
    safeQuestionImg &&
      currentQuestion.type === 'convenient_calc' &&
      currentQuestion.inlineLetterBlanks &&
      currentQuestion.steps.length === 1 &&
      hasInlineLetterBlanks(currentQuestion.expression) &&
      !currentQuestion.contextPassage,
  );
  const hideExternalPassage = shouldHideExternalContextPassage(currentQuestion);
  const isVietnameseSubject = currentQuestion.subjectId === 'tieng_viet';
  const passageText = currentQuestion.contextPassage?.trim() ?? '';
  const hasVisiblePassage = Boolean(!hideExternalPassage && passageText.length > 0);
  const isVietnameseStackedReadingLayout = Boolean(isVietnameseSubject && hasVisiblePassage);
  const isLongVietnamesePassage = Boolean(
    isVietnameseStackedReadingLayout &&
      (passageText.length > 280 || passageText.split(/\r?\n/).length >= 6),
  );
  const isVietnameseScrollableAnswerList = Boolean(
    isVietnameseSubject &&
      !hasVisiblePassage &&
      (currentQuestion.type === 'matching_pairs' ||
        currentQuestion.type === 'drag_drop' ||
        currentQuestion.type === 'multi_part_choice' ||
        (currentQuestion.type === 'convenient_calc' && currentQuestion.steps.length >= 3) ||
        (currentQuestion.type === 'essay' && currentQuestion.prompt.includes('\n'))),
  );
  const isSplitReadingLayout = Boolean(
    !isVietnameseSubject && hasVisiblePassage && passageText.length >= 160,
  );
  const isSplitMathDiagramLayout = Boolean(
    isMathVisualFigure &&
      !isWideHorizontalStrip &&
      !hasWideAnswerControl &&
      !currentQuestion.contextPassage,
  );

  const renderQuestionNavButton = (idx: number, compact = false) => {
    const q = questions[idx];
    if (!q) return null;
    const isCurrent = idx === session.currentIndex;
    const g = checkedGrades[q.id];
    const attempted = hasAttemptedQuestion(q, session.answers[q.id]);
    const flagged = flaggedSet.has(q.id);

    let style = 'bg-white border-slate-300 text-slate-800 hover:border-sky-500';
    if (!isMockExam && g) {
      if (g.status === 'correct') {
        style = 'bg-emerald-600 border-emerald-700 text-white';
      } else if (g.status === 'partial') {
        style = 'bg-amber-500 border-amber-600 text-white';
      } else {
        style = 'bg-rose-600 border-rose-700 text-white';
      }
    } else if (isMockExam && flagged) {
      style = attempted
        ? 'bg-amber-100 border-amber-500 text-amber-950'
        : 'bg-amber-50 border-amber-500 text-amber-900';
    } else if (attempted) {
      style = 'bg-sky-100 border-sky-500 text-sky-950';
    }

    return (
      <button
        key={q.id}
        type="button"
        onClick={() => {
          goToIndex(idx);
          if (compact) setShowNavigatorGrid(false);
        }}
        className={`relative rounded-xl border-2 font-mono text-sm font-bold tabular-nums transition-all shrink-0 cursor-pointer inline-flex items-center justify-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
          compact ? 'min-h-[42px] w-full px-1.5' : 'min-w-[44px] min-h-[42px] px-2.5'
        } ${style} ${isCurrent ? 'ring-2 ring-offset-1 ring-sky-600' : ''}`}
        title={
          isMockExam
            ? `Câu ${idx + 1}${q.audioUrl || q.audioScript ? ' (Bài nghe)' : ''}${attempted ? ' — Đã làm' : ' — Chưa làm'}${flagged ? ' — Đánh dấu xem lại' : ''}`
            : `Câu ${idx + 1}${q.audioUrl || q.audioScript ? ' (Bài nghe)' : ''}`
        }
      >
        {(q.audioUrl || q.audioScript) && <Headphones className="w-3 h-3 shrink-0 opacity-85" />}
        <span>{idx + 1}</span>
        {isMockExam && flagged && (
          <span
            aria-label="Đã đánh dấu xem lại"
            className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-xs"
          >
            <Flag className="w-2 h-2 fill-current" />
          </span>
        )}
      </button>
    );
  };

  const renderFigure = (compactSide = false) => {
    if (!safeQuestionImg) return null;

    if (isMathVisualFigure) {
      const mathImgSizeClass = isSplitMathDiagramLayout
        ? 'max-h-[380px] sm:max-h-[440px] w-auto max-w-full object-contain'
        : 'max-h-[420px] sm:max-h-[500px] w-auto max-w-full object-contain';

      return (
        <figure
          className={`rounded-2xl bg-white border border-slate-200/95 shadow-xs overflow-hidden ${
            isSplitMathDiagramLayout ? '' : 'w-full max-w-4xl mx-auto'
          }`}
        >
          <div className="flex items-start sm:items-center justify-between gap-3 px-4 py-2.5 bg-slate-50/90 border-b border-slate-200/80">
            <figcaption className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
              {showImageCaption && currentQuestion.imageCaption ? (
                isMathSubject(currentQuestion.subjectId) ? (
                  <MathText text={currentQuestion.imageCaption} />
                ) : (
                  currentQuestion.imageCaption
                )
              ) : (
                'Hình vẽ / Biểu đồ minh họa'
              )}
            </figcaption>
            <button
              type="button"
              onClick={() =>
                setZoomedImage({
                  url: safeQuestionImg,
                  caption: showImageCaption ? currentQuestion.imageCaption : undefined,
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-sky-500 hover:bg-sky-50 text-sky-800 text-xs font-bold shrink-0 cursor-pointer transition-colors"
              title="Phóng to hình toàn màn hình"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Phóng to hình</span>
            </button>
          </div>
          {figureLoadError ? (
            <div className="p-6 text-center text-sm font-semibold text-slate-500 bg-slate-50/50">
              Không thể tải hình minh họa. Con hãy bấm &ldquo;Phóng to hình&rdquo; hoặc làm mới trang.
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                setZoomedImage({
                  url: safeQuestionImg,
                  caption: showImageCaption ? currentQuestion.imageCaption : undefined,
                })
              }
              className="group w-full px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-center bg-white cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-inset focus:ring-sky-500"
              title="Bấm vào hình để phóng to xem chi tiết"
            >
              <img
                src={safeQuestionImg}
                alt={
                  showImageCaption && currentQuestion.imageCaption
                    ? currentQuestion.imageCaption
                    : 'Hình minh họa câu hỏi Toán'
                }
                referrerPolicy="no-referrer"
                onLoad={(e) => {
                  const img = e.currentTarget;
                  if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                    setFigureAspectRatio(img.naturalWidth / img.naturalHeight);
                  }
                }}
                onError={() => setFigureLoadError(true)}
                className={`${mathImgSizeClass} transition-transform duration-200 group-hover:scale-[1.01]`}
              />
            </button>
          )}
        </figure>
      );
    }

    const imgSizeClass = compactSide
      ? 'h-[170px] sm:h-[190px] w-full object-contain'
      : isWideChartImg
        ? 'min-h-[180px] max-h-[340px] w-auto max-w-full object-contain'
        : 'min-h-[150px] sm:min-h-[180px] max-h-[240px] w-auto max-w-full object-contain';

    return (
      <figure
        className={`rounded-2xl bg-slate-50/90 border-2 border-slate-200 flex flex-col items-center justify-center gap-2 ${
          compactSide ? 'p-3' : 'p-3.5 sm:p-4'
        }`}
      >
        <button
          type="button"
          onClick={() =>
            setZoomedImage({
              url: safeQuestionImg,
              caption: showImageCaption ? currentQuestion.imageCaption : undefined,
            })
          }
          className="group relative inline-flex items-center justify-center rounded-xl overflow-hidden cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-sky-500 w-full"
          title="Bấm vào hình để phóng to"
        >
          <img
            src={safeQuestionImg}
            alt={
              showImageCaption && currentQuestion.imageCaption
                ? currentQuestion.imageCaption
                : 'Hình minh họa câu hỏi'
            }
            referrerPolicy="no-referrer"
            className={`${imgSizeClass} rounded-xl bg-white transition-transform group-hover:scale-[1.015]`}
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2 right-2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900/65 text-white shadow-xs group-hover:bg-sky-600 transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </span>
        </button>
        {showImageCaption && currentQuestion.imageCaption && (
          <figcaption className="text-xs sm:text-sm font-semibold text-slate-700 text-center">
            {currentQuestion.subjectId === 'tieng_anh' && !isWideChartImg ? (
              `Nghĩa minh họa: ${currentQuestion.imageCaption}`
            ) : isMathSubject(currentQuestion.subjectId) ? (
              <MathText text={currentQuestion.imageCaption} />
            ) : (
              currentQuestion.imageCaption
            )}
          </figcaption>
        )}
      </figure>
    );
  };

  const useDesktopTwoColumn = desktopSidebarOpen && questions.length >= 2;

  return (
    <div className="space-y-4 animate-page-reveal">
      <GameControlPanelDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      {/* Top Bar — Clean & Compact */}
      <div
        className={`game-surface rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
          isMockExam ? 'border-amber-400 bg-gradient-to-r from-amber-50/70 via-white to-white' : ''
        }`}
      >
        <div className="space-y-0.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold">
            <span
              className={`inline-flex items-center gap-1.5 ${
                isMockExam ? 'text-amber-800' : 'text-sky-800'
              }`}
            >
              {isMockExam ? (
                <Trophy className="w-4 h-4 text-amber-600" />
              ) : (
                <Sparkles className="w-4 h-4 text-sky-600" />
              )}
              <span>{isMockExam ? 'Đấu trường thi thử' : 'Chế độ luyện tập'}</span>
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-700">{subject.name}</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-600">
              {session.shuffleOptions ? 'Đã đảo đáp án' : 'Thứ tự gốc'}
            </span>
          </div>
          <h1 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 truncate">
            {session.targetTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Timer */}
          {isMockExam && remainingSeconds !== null ? (
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 font-mono text-sm sm:text-base font-extrabold tabular-nums transition-colors ${
                isCriticalTime
                  ? 'bg-rose-600 border-rose-700 text-white animate-pulse'
                  : isLowTime
                    ? 'bg-amber-100 border-amber-500 text-amber-950'
                    : 'bg-slate-900 border-slate-900 text-white'
              }`}
              title="Thời gian còn lại của bài thi thử"
            >
              <Timer className="w-4 h-4" />
              <span>Còn {formatTimer(remainingSeconds)}</span>
            </div>
          ) : (
            <div
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 border border-slate-300 text-slate-900 font-mono text-sm font-bold tabular-nums"
              title="Thời gian đã làm"
            >
              <Clock className="w-4 h-4 text-sky-700" />
              <span>{formatTimer(elapsed)}</span>
            </div>
          )}

          {session.mode === 'lesson' && linkedSimulation && onOpenLinkedSimulation && (
            <button
              type="button"
              onClick={() => {
                audioManager.play('portal');
                onOpenLinkedSimulation(linkedSimulation);
              }}
              title={`Mở bài mô phỏng trực quan: ${linkedSimulation.title}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold whitespace-nowrap cursor-pointer shadow-xs transition-colors"
            >
              <FlaskConical className="w-4 h-4 shrink-0" />
              <span>Mô phỏng</span>
            </button>
          )}

          {/* Keyboard Shortcuts Popover Toggle */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowShortcutsPopover((prev) => !prev)}
              aria-label="Xem phím tắt bàn phím"
              title="Phím tắt bàn phím"
              className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border-2 transition-colors cursor-pointer ${
                showShortcutsPopover
                  ? 'border-sky-500 bg-sky-50 text-sky-800'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Keyboard className="w-4 h-4" />
            </button>
            {showShortcutsPopover && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border-2 border-slate-200 bg-white shadow-xl p-4 z-40 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-slate-900">Phím tắt bàn phím</span>
                  <button
                    type="button"
                    onClick={() => setShowShortcutsPopover(false)}
                    className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                    aria-label="Đóng"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-center justify-between bg-slate-50 rounded-lg px-2.5 py-1.5">
                    <span>Chọn đáp án</span>
                    <kbd className="font-mono font-bold text-slate-900">1–4 / A–D</kbd>
                  </div>
                  <div className="flex items-center justify-between bg-slate-50 rounded-lg px-2.5 py-1.5">
                    <span>Chuyển câu</span>
                    <kbd className="font-mono font-bold text-slate-900">← / →</kbd>
                  </div>
                  <div className="flex items-center justify-between bg-slate-50 rounded-lg px-2.5 py-1.5">
                    <span>{isMockExam ? 'Câu tiếp theo' : 'Kiểm tra / Tiếp'}</span>
                    <kbd className="font-mono font-bold text-slate-900">Enter</kbd>
                  </div>
                  <div className="flex items-center justify-between bg-slate-50 rounded-lg px-2.5 py-1.5">
                    <span>{isMockExam ? 'Đánh dấu xem lại' : 'Mở gợi ý'}</span>
                    <kbd className="font-mono font-bold text-slate-900">
                      {isMockExam ? 'F' : 'H'}
                    </kbd>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border-2 border-slate-300 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-700" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              setSettingsOpen(true);
            }}
            aria-label="Tùy chỉnh âm thanh và đồ họa"
            title="Cài đặt âm thanh & đồ họa"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border-2 border-slate-300 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-sky-700" />
          </button>

          {questions.length >= 2 && (
            <button
              type="button"
              onClick={() => setDesktopSidebarOpen((prev) => !prev)}
              aria-pressed={desktopSidebarOpen}
              title={
                desktopSidebarOpen
                  ? 'Thu gọn bản đồ câu bên phải để mở rộng khung đề'
                  : 'Mở bản đồ câu 2 cột bên phải'
              }
              className={`hidden lg:inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                desktopSidebarOpen
                  ? 'border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              {desktopSidebarOpen ? (
                <PanelRightClose className="w-4 h-4 shrink-0" />
              ) : (
                <PanelRightOpen className="w-4 h-4 shrink-0" />
              )}
              <span>{desktopSidebarOpen ? 'Ẩn bản đồ câu' : 'Hiện bản đồ câu'}</span>
            </button>
          )}

          <button
            type="button"
            disabled={isSaving}
            onClick={() => void handleSavePauseClick()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-bold whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            <span>Lưu & tạm dừng</span>
          </button>

          <button
            type="button"
            disabled={isSaving}
            onClick={handleRequestSubmit}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-bold whitespace-nowrap cursor-pointer disabled:opacity-60 ${
              isMockExam
                ? 'bg-amber-600 hover:bg-amber-700 game-btn-amber'
                : 'bg-emerald-600 hover:bg-emerald-700 game-btn-emerald'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>
              {isMockExam
                ? `Nộp bài thi (${answeredCount}/${questions.length})`
                : `Nộp bài (${answeredCount}/${questions.length})`}
            </span>
          </button>
        </div>
      </div>

      {/* Low-Time Warning Banner (Mock Exam Only) */}
      {isMockExam && isLowTime && remainingSeconds !== null && (
        <div
          role="alert"
          className={`rounded-2xl px-5 py-3.5 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isCriticalTime
              ? 'bg-rose-50 border-rose-500 text-rose-950'
              : 'bg-amber-50 border-amber-400 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className={`w-5 h-5 shrink-0 mt-0.5 ${
                isCriticalTime ? 'text-rose-600' : 'text-amber-600'
              }`}
            />
            <div className="text-sm sm:text-base">
              <p className="font-extrabold">
                {isCriticalTime
                  ? `Cảnh báo khẩn: Chỉ còn ${formatTimer(remainingSeconds)} trước khi hết giờ!`
                  : `Sắp hết thời gian làm bài (còn ${formatTimer(remainingSeconds)}).`}
              </p>
              <p className="font-medium text-sm mt-0.5">
                Rà soát nhanh các câu chưa làm hoặc câu đánh dấu xem lại. Hệ thống tự nộp khi hết giờ.
              </p>
            </div>
          </div>
          {unansweredIndices.length > 0 && (
            <button
              type="button"
              onClick={jumpToNextUnanswered}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white border-2 border-slate-300 hover:bg-slate-50 text-slate-900 text-sm font-bold whitespace-nowrap cursor-pointer shrink-0"
            >
              <span>Đến câu chưa làm ({unansweredIndices.length})</span>
            </button>
          )}
        </div>
      )}

      {/* Inline Submit Confirmation Panel (Mock Exam Only) */}
      {isMockExam && showSubmitConfirm && (
        <div
          role="region"
          aria-label="Xác nhận nộp bài thi thử"
          className="rounded-2xl bg-white border-2 border-amber-500 shadow-md p-5 space-y-4"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                Xác nhận nộp bài Đấu trường thi thử?
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Con đã trả lời{' '}
                <strong className="text-slate-950">
                  {answeredCount}/{questions.length}
                </strong>{' '}
                câu hỏi
                {unansweredIndices.length > 0 ? (
                  <>
                    , còn{' '}
                    <strong className="text-rose-700">
                      {unansweredIndices.length} câu chưa làm
                    </strong>
                  </>
                ) : (
                  ' (đã hoàn thành tất cả các câu)'
                )}
                {flaggedIndices.length > 0 ? (
                  <>
                    {' '}
                    và{' '}
                    <strong className="text-amber-700">
                      {flaggedIndices.length} câu đang đánh dấu xem lại
                    </strong>
                  </>
                ) : null}
                {showPoints
                  ? '. Sau khi nộp bài, hệ thống sẽ chấm điểm và công bố đáp án chi tiết.'
                  : '. Sau khi nộp bài, hệ thống sẽ kiểm tra và công bố đáp án chi tiết.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {unansweredIndices.length > 0 && (
              <button
                type="button"
                onClick={jumpToNextUnanswered}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 border-2 border-rose-300 hover:bg-rose-100 text-rose-900 text-sm font-bold cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Quay lại câu chưa làm</span>
              </button>
            )}
            {flaggedIndices.length > 0 && (
              <button
                type="button"
                onClick={jumpToNextFlagged}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border-2 border-amber-300 hover:bg-amber-100 text-amber-900 text-sm font-bold cursor-pointer"
              >
                <Flag className="w-4 h-4" />
                <span>Xem câu đánh dấu ({flaggedIndices.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border-2 border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-bold cursor-pointer"
            >
              <span>Tiếp tục làm bài</span>
            </button>
            <button
              type="button"
              disabled={isSaving}
              onClick={() => void handleFinishAll(false)}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold game-btn-emerald cursor-pointer disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              <span>Xác nhận nộp bài ngay</span>
            </button>
          </div>
        </div>
      )}

      {saveNotice && (
        <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 px-4 py-2.5 text-sm font-bold text-emerald-900">
          {saveNotice}
        </div>
      )}

      {/* Smart Question Navigator Bar + Expandable Filterable Drawer (Always visible on tablet portrait/mobile, or on desktop when sidebar is collapsed) */}
      <div className={`space-y-2.5 ${useDesktopTwoColumn ? 'lg:hidden' : ''}`}>
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 flex-1 min-w-0">
            {windowedNavItems.map((item) => {
              if (item === 'ellipsis-left' || item === 'ellipsis-right') {
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setShowNavigatorGrid(true)}
                    className="px-1.5 text-slate-400 hover:text-sky-700 font-bold text-sm shrink-0 cursor-pointer"
                    title="Mở toàn bộ danh sách câu"
                  >
                    …
                  </button>
                );
              }
              return renderQuestionNavButton(item, false);
            })}
          </div>

          {(useCompactNavigator || isMockExam) && (
            <button
              type="button"
              onClick={() => setShowNavigatorGrid((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl border-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                showNavigatorGrid
                  ? 'bg-sky-600 border-sky-700 text-white'
                  : 'bg-white border-slate-300 text-slate-800 hover:border-sky-500'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Danh sách ({answeredCount}/{questions.length})</span>
            </button>
          )}
        </div>

        {/* Filterable Full Question Drawer */}
        {showNavigatorGrid && (
          <div className="game-surface rounded-2xl p-4 space-y-3 border-sky-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all' as const, label: `Tất cả (${questions.length})` },
                  { id: 'unanswered' as const, label: `Chưa làm (${unansweredIndices.length})` },
                  ...(isMockExam
                    ? [{ id: 'flagged' as const, label: `Đánh dấu (${flaggedIndices.length})` }]
                    : [{ id: 'wrong' as const, label: `Cần xem lại (${wrongIndices.length})` }]),
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setNavFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      navFilter === tab.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {unansweredIndices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      jumpToNextUnanswered();
                      setShowNavigatorGrid(false);
                    }}
                    className="text-xs sm:text-sm font-bold text-sky-700 hover:text-sky-900 whitespace-nowrap cursor-pointer"
                  >
                    Đến câu chưa làm →
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowNavigatorGrid(false)}
                  aria-label="Đóng danh sách câu"
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {filteredDrawerIndices.length === 0 ? (
              <p className="text-sm text-slate-600 font-medium py-3 text-center">
                Không có câu hỏi nào trong mục này.
              </p>
            ) : (
              <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-1.5 max-h-[220px] overflow-y-auto pr-1">
                {filteredDrawerIndices.map((idx) => renderQuestionNavButton(idx, true))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Responsive Workspace: 2-Column Cockpit on Laptop & Landscape Tablet, Single Column When Collapsed */}
      <div
        className={
          useDesktopTwoColumn
            ? 'grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_284px] xl:grid-cols-[minmax(0,1fr)_312px] gap-5 items-start'
            : 'space-y-4'
        }
      >
        <div className="min-w-0 space-y-4">
      {/* Slim Companion + Progress + Hint/Status Action Strip */}
      <div className="space-y-3">
        <div className="game-surface rounded-2xl px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-gradient-to-r from-sky-50/75 via-white to-white">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-11 h-11 rounded-xl bg-sky-100/80 border border-sky-200 flex items-center justify-center shrink-0 overflow-hidden">
              <CharacterAvatar
                character={isMockExam ? 'robot_helper' : kingdomTheme.guideCharacter}
                mood={companionMood}
                size="xs"
                animated={!settings.reduceMotion}
                className="w-11 h-11"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                  {companionMessage}
                </p>
                <span className="font-mono text-xs font-bold text-slate-600 tabular-nums shrink-0">
                  {answeredCount}/{questions.length} câu ({answeredPercent}%)
                </span>
              </div>
              <GameProgressBar
                percent={answeredPercent}
                barClassName={isMockExam ? 'bg-amber-500' : 'bg-sky-600'}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setScratchpadOpen((prev) => !prev)}
              title="Mở bảng nháp vẽ tay / đặt tính tính toán"
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                scratchpadOpen
                  ? 'bg-sky-600 border-sky-700 text-white'
                  : session.subjectId === 'toan' || session.subjectId === 'toan_violympic'
                    ? 'bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-100'
                    : 'bg-white border-slate-300 text-slate-800 hover:border-sky-400 hover:text-sky-900'
              }`}
            >
              <Pencil className="w-4 h-4" />
              <span>Bảng nháp</span>
            </button>

            {!isMockExam ? (
              <button
                type="button"
                onClick={() => setShowHintDrawer((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  showHintDrawer
                    ? 'bg-amber-500 border-amber-600 text-white'
                    : currentHintLevel > 0
                      ? 'bg-amber-50 border-amber-400 text-amber-950 hover:bg-amber-100'
                      : 'bg-white border-slate-300 text-slate-800 hover:border-amber-400 hover:text-amber-900'
                }`}
              >
                <Lightbulb className="w-4 h-4" />
                <span>
                  {aiTutorAllowed
                    ? `Gợi ý & AI (${currentHintLevel}/3)`
                    : `Gợi ý (${currentHintLevel}/3)`}
                </span>
                {showHintDrawer ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            ) : (
              <>
                {unansweredIndices.length > 0 && (
                  <button
                    type="button"
                    onClick={jumpToNextUnanswered}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4 text-sky-700" />
                    <span>Chưa làm ({unansweredIndices.length})</span>
                  </button>
                )}
                {flaggedIndices.length > 0 && (
                  <button
                    type="button"
                    onClick={jumpToNextFlagged}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                  >
                    <Flag className="w-4 h-4 text-amber-600" />
                    <span>Xem lại ({flaggedIndices.length})</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Collapsible 3-Step Hint & Optional AI Tutor Drawer (Practice Mode Only) */}
        {!isMockExam && showHintDrawer && (
          <HintAndRubricDeck
            question={currentQuestion}
            subjectName={subject.name}
            studentEssayText={currentAnswer?.kind === 'essay' ? currentAnswer.text : ''}
            canUnlockHint={canUnlockHint}
            unlockedHintLevel={currentHintLevel}
            isChecked={isCurrentChecked}
            gradeResult={currentGrade}
            onUnlockNextHint={handleUnlockNextHint}
            showRubric={false}
            showPoints={showPoints}
            aiTutorAllowed={aiTutorAllowed}
          />
        )}
      </div>

      {/* Main Spacious Question Stage (Full Width, Prompt-First, Format-Adaptive) */}
      <div className="game-surface rounded-3xl p-5 sm:p-7 space-y-5">
        {/* Question Header Metadata — Clean Inline Typography (Zero Pills) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-bold text-slate-600">
            <span className="text-slate-900">
              Câu {session.currentIndex + 1}/{questions.length}
            </span>
            {sectionTag && (
              <>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-sky-800">{sectionTag}</span>
              </>
            )}
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span>
              {getQuestionTypeLabel(
                currentQuestion.type,
                currentQuestion.subjectId,
                currentQuestion,
              )}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {isMockExam && (
              <button
                type="button"
                onClick={handleToggleFlagCurrent}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrentFlagged
                    ? 'bg-amber-100 border-amber-500 text-amber-950'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-amber-400 hover:text-amber-900'
                }`}
              >
                <Flag
                  className={`w-3.5 h-3.5 ${
                    isCurrentFlagged ? 'text-amber-600 fill-amber-500' : 'text-slate-500'
                  }`}
                />
                <span>{isCurrentFlagged ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}</span>
              </button>
            )}

            {showPoints && (
              <div className="font-mono text-sm sm:text-base font-extrabold text-sky-800 tabular-nums">
                {currentQuestion.points} điểm
              </div>
            )}
          </div>
        </div>

        {/* Prompt ALWAYS First so students immediately read what is asked */}
        <MathPromptDisplay
          prompt={cleanPrompt}
          subjectId={currentQuestion.subjectId}
          hideSubparts={shouldUseMultiPartEssay(currentQuestion)}
        />

        {/* Optional Listening Audio Player */}
        {(currentQuestion.audioUrl || currentQuestion.audioScript) && (
          <ListeningAudioPlayer
            questionId={currentQuestion.id}
            audioUrl={currentQuestion.audioUrl}
            audioScript={currentQuestion.audioScript}
            audioLang={currentQuestion.audioLang}
            caption={currentQuestion.audioTranscriptCaption}
            allowTranscript={!isMockExam && isCurrentChecked}
          />
        )}

        {/* Adaptive Body Layout:
            1) Compact Side-by-Side for Picture + Inline Letter-Blanks
            2) Full-Width Stacked Reading Layout for ALL Tiếng Việt passages (passage horizontal on top, answers scroll below)
            3) Split 2-Column Reading Layout for non-Tiếng Việt long passages (e.g. Tiếng Anh)
            4) Split 2-Column Math Diagram Layout
            5) Standard Vertical Flow (with bounded scroll on multi-item Tiếng Việt questions so prompt stays visible) */}
        {isCompactPictureLetterBlank ? (
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] items-center gap-5">
            {renderFigure(true)}
            <QuestionRenderer
              question={currentQuestion}
              answer={currentAnswer}
              optionOrder={session.optionOrderMap[currentQuestion.id]}
              isChecked={isMockExam ? false : isCurrentChecked}
              gradeResult={isMockExam ? undefined : currentGrade}
              showPoints={showPoints}
              onChangeAnswer={handleChangeAnswer}
              onZoomImage={(url, caption) => setZoomedImage({ url, caption })}
            />
          </div>
        ) : isVietnameseStackedReadingLayout ? (
          <div className="space-y-4">
            {/* Full-width horizontal passage — always visible while scrolling answers below */}
            <div className="reading-paper-surface rounded-2xl overflow-hidden">
              {isLongVietnamesePassage && (
                <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-2 border-b border-amber-200/70 bg-amber-50/70">
                  <span className="text-xs sm:text-sm font-bold text-amber-950">
                    Đoạn văn / Ngữ liệu
                  </span>
                  <button
                    type="button"
                    onClick={() => setPassageExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-1 min-h-[30px] px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white border border-amber-300/80 text-xs font-bold text-amber-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {passageExpanded ? (
                      <>
                        <span>Thu gọn bài đọc</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <span>Mở rộng bài đọc</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              )}
              <div
                className={`px-4 py-3.5 sm:px-5 sm:py-4 text-base sm:text-[17px] whitespace-pre-line ${
                  isMathSubject(currentQuestion.subjectId) &&
                  hasMathFraction(currentQuestion.contextPassage)
                    ? 'leading-[2.1]'
                    : 'leading-relaxed'
                } ${
                  isLongVietnamesePassage
                    ? passageExpanded
                      ? 'max-h-[46vh] overflow-y-auto'
                      : 'max-h-[25vh] sm:max-h-[28vh] overflow-y-auto'
                    : ''
                }`}
              >
                {isMathSubject(currentQuestion.subjectId) ? (
                  <MathText text={currentQuestion.contextPassage ?? ''} />
                ) : (
                  currentQuestion.contextPassage
                )}
              </div>
            </div>

            {renderFigure(false)}

            {/* Independently scrollable full-width answer area directly underneath */}
            <div className="border-t border-slate-200/80 pt-3.5">
              <div className="max-h-[46vh] sm:max-h-[52vh] overflow-y-auto pr-1.5 pb-1">
                <QuestionRenderer
                  question={currentQuestion}
                  answer={currentAnswer}
                  optionOrder={session.optionOrderMap[currentQuestion.id]}
                  isChecked={isMockExam ? false : isCurrentChecked}
                  gradeResult={isMockExam ? undefined : currentGrade}
                  showPoints={showPoints}
                  onChangeAnswer={handleChangeAnswer}
                  onZoomImage={(url, caption) => setZoomedImage({ url, caption })}
                />
              </div>
            </div>
          </div>
        ) : isSplitReadingLayout ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-4 space-y-4">
              <div className="reading-paper-surface rounded-2xl p-4 sm:p-5 text-base sm:text-[17px] leading-relaxed whitespace-pre-line max-h-[58vh] overflow-y-auto">
                {isMathSubject(currentQuestion.subjectId) ? (
                  <MathText text={currentQuestion.contextPassage ?? ''} />
                ) : (
                  currentQuestion.contextPassage
                )}
              </div>
              {renderFigure(false)}
            </div>
            <div className="lg:col-span-7">
              <QuestionRenderer
                question={currentQuestion}
                answer={currentAnswer}
                optionOrder={session.optionOrderMap[currentQuestion.id]}
                isChecked={isMockExam ? false : isCurrentChecked}
                gradeResult={isMockExam ? undefined : currentGrade}
                showPoints={showPoints}
                onChangeAnswer={handleChangeAnswer}
                onZoomImage={(url, caption) => setZoomedImage({ url, caption })}
              />
            </div>
          </div>
        ) : isSplitMathDiagramLayout ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 lg:sticky lg:top-4">
              {renderFigure(false)}
            </div>
            <div className="lg:col-span-6">
              <QuestionRenderer
                question={currentQuestion}
                answer={currentAnswer}
                optionOrder={session.optionOrderMap[currentQuestion.id]}
                isChecked={isMockExam ? false : isCurrentChecked}
                gradeResult={isMockExam ? undefined : currentGrade}
                showPoints={showPoints}
                onChangeAnswer={handleChangeAnswer}
                onZoomImage={(url, caption) => setZoomedImage({ url, caption })}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {currentQuestion.contextPassage && !hideExternalPassage && (
              <div
                className={`reading-paper-surface rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 text-base sm:text-lg whitespace-pre-line ${
                  isMathSubject(currentQuestion.subjectId) &&
                  hasMathFraction(currentQuestion.contextPassage)
                    ? 'leading-[2.1]'
                    : 'leading-relaxed'
                }`}
              >
                {isMathSubject(currentQuestion.subjectId) ? (
                  <MathText text={currentQuestion.contextPassage} />
                ) : (
                  currentQuestion.contextPassage
                )}
              </div>
            )}

            {renderFigure(false)}

            {currentQuestion.angleDiagram && (
              <div
                onClick={() => {
                  onMathLabInteract?.(currentQuestion.id);
                  onSimulationInteract?.(currentQuestion.id);
                }}
              >
                <MathGeometryDiagram spec={currentQuestion.angleDiagram} />
              </div>
            )}

            {isVietnameseScrollableAnswerList ? (
              <div className="max-h-[56vh] overflow-y-auto pr-1.5 pb-1">
                <QuestionRenderer
                  question={currentQuestion}
                  answer={currentAnswer}
                  optionOrder={session.optionOrderMap[currentQuestion.id]}
                  isChecked={isMockExam ? false : isCurrentChecked}
                  gradeResult={isMockExam ? undefined : currentGrade}
                  showPoints={showPoints}
                  onChangeAnswer={handleChangeAnswer}
                  onZoomImage={(url, caption) => setZoomedImage({ url, caption })}
                />
              </div>
            ) : (
              <QuestionRenderer
                question={currentQuestion}
                answer={currentAnswer}
                optionOrder={session.optionOrderMap[currentQuestion.id]}
                isChecked={isMockExam ? false : isCurrentChecked}
                gradeResult={isMockExam ? undefined : currentGrade}
                showPoints={showPoints}
                onChangeAnswer={handleChangeAnswer}
                onZoomImage={(url, caption) => setZoomedImage({ url, caption })}
              />
            )}
          </div>
        )}

        {/* Immediate Feedback & Detailed Rubric Breakdown after checking (Practice Mode Only) */}
        {!isMockExam && isCurrentChecked && currentGrade && (
          <div className="space-y-3">
            <div
              className={`rounded-2xl p-4 border-2 flex items-start gap-3 ${
                currentGrade.status === 'correct'
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                  : currentGrade.status === 'partial'
                    ? 'bg-amber-50 border-amber-400 text-amber-950'
                    : 'bg-rose-50 border-rose-400 text-rose-950'
              }`}
            >
              {currentGrade.status === 'correct' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    currentGrade.status === 'partial'
                      ? 'text-amber-700'
                      : 'text-rose-700'
                  }`}
                />
              )}
              <div className="space-y-0.5 text-sm sm:text-base flex-1">
                <p className="font-extrabold">
                  {currentGrade.status === 'correct'
                    ? 'Chính xác hoàn toàn'
                    : currentGrade.status === 'partial'
                      ? showPoints
                        ? 'Đạt một phần điểm'
                        : 'Đúng một phần'
                      : 'Cần xem lại câu này'}
                  {showPoints ? ` (${currentGrade.earnedPoints}/${currentGrade.maxPoints} điểm)` : ''}
                </p>
                <p className="font-medium">{getGradeSummaryFeedback(currentGrade, showPoints)}</p>
              </div>
            </div>

            {(() => {
              const isMath = isMathSubject(currentQuestion.subjectId);
              const detailText = showPoints
                ? currentQuestion.rubricGuide
                : currentQuestion.type === 'multiple_choice'
                  ? currentQuestion.explanation
                  : currentQuestion.hints.step3;
              const showBreakdown =
                currentGrade.status !== 'correct' || currentGrade.items.length > 1;
              if (!detailText && !showBreakdown) return null;
              return (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                  {detailText && (
                    <p
                      className={`text-sm sm:text-base font-bold text-slate-900 ${
                        isMath && hasMathFraction(detailText) ? 'leading-[2]' : 'leading-relaxed'
                      }`}
                    >
                      {showPoints ? 'Hướng dẫn chấm: ' : 'Giải thích đáp án: '}
                      <span className="font-medium text-slate-800 whitespace-pre-line">
                        {isMath ? <MathText text={detailText} /> : detailText}
                      </span>
                    </p>
                  )}
                  {showBreakdown && (
                    <>
                      {!showPoints && (
                        <p className="text-sm font-bold text-slate-900 leading-relaxed pt-1 border-t border-slate-200/80">
                          Chi tiết đáp án từng ý:
                        </p>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {currentGrade.items.map((item) => (
                          <div
                            key={item.id}
                            className={`rounded-xl px-3 py-2.5 border text-sm leading-relaxed ${
                              item.isCorrect
                                ? 'bg-emerald-50/75 border-emerald-300 text-emerald-950'
                                : 'bg-rose-50/75 border-rose-300 text-rose-950'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-bold">
                                {isMath ? <MathText text={item.label} /> : item.label}
                              </span>
                              <span className="font-mono font-bold tabular-nums shrink-0">
                                {showPoints
                                  ? `${item.earned}/${item.max}đ`
                                  : item.isCorrect
                                    ? 'Đúng'
                                    : 'Chưa đúng'}
                              </span>
                            </div>
                            <p className="text-slate-800 mt-0.5">
                              Bài làm:{' '}
                              <span className="font-semibold">
                                {isMath ? <MathText text={item.userDisplay} /> : item.userDisplay}
                              </span>
                            </p>
                            {!item.isCorrect && (
                              <p className="text-emerald-900 mt-0.5">
                                Đáp án đúng:{' '}
                                <span className="font-bold">
                                  {isMath ? (
                                    <MathText text={item.expectedDisplay} />
                                  ) : (
                                    item.expectedDisplay
                                  )}
                                </span>
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* Action Footer Controls */}
        <div className="pt-4 border-t-2 border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={session.currentIndex === 0}
            onClick={() => goToIndex(session.currentIndex - 1)}
            className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm sm:text-base font-bold disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Câu trước</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {!isMockExam && !isCurrentChecked && (
              <button
                type="button"
                onClick={handleCheckCurrent}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm sm:text-base font-bold game-btn-primary cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Kiểm tra câu này</span>
              </button>
            )}

            {session.currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => goToIndex(session.currentIndex + 1)}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm sm:text-base font-bold cursor-pointer whitespace-nowrap"
              >
                <span>Câu tiếp theo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isSaving}
                onClick={handleRequestSubmit}
                className={`inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl text-white text-sm sm:text-base font-bold cursor-pointer disabled:opacity-60 whitespace-nowrap ${
                  isMockExam
                    ? 'bg-amber-600 hover:bg-amber-700 game-btn-amber'
                    : 'bg-emerald-600 hover:bg-emerald-700 game-btn-emerald'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>
                  {isMockExam
                    ? 'Nộp bài & Công bố kết quả'
                    : 'Hoàn thành & Xem tổng kết'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
        </div>

        {/* Sticky Right Question-Map & Study Tools Sidebar (Laptop & Landscape Tablet) */}
        {useDesktopTwoColumn && (
          <aside
            aria-label="Bản đồ câu hỏi và công cụ làm bài"
            className="hidden lg:flex flex-col gap-3.5 lg:sticky lg:top-4"
          >
            <div className="game-surface rounded-3xl p-4 space-y-3.5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-slate-950 font-display font-extrabold text-base">
                    <LayoutGrid className="w-4 h-4 text-sky-700 shrink-0" />
                    <span>Bản đồ câu hỏi</span>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-slate-800 tabular-nums">
                    {answeredCount}/{questions.length}
                  </span>
                </div>
                <GameProgressBar
                  percent={answeredPercent}
                  barClassName={isMockExam ? 'bg-amber-500' : 'bg-sky-600'}
                />
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all' as const, label: `Tất cả (${questions.length})` },
                  { id: 'unanswered' as const, label: `Chưa làm (${unansweredIndices.length})` },
                  ...(isMockExam
                    ? [{ id: 'flagged' as const, label: `Đánh dấu (${flaggedIndices.length})` }]
                    : [{ id: 'wrong' as const, label: `Cần xem (${wrongIndices.length})` }]),
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setNavFilter(tab.id)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      navFilter === tab.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Scrollable 5-Column Question Grid */}
              {filteredDrawerIndices.length === 0 ? (
                <p className="text-sm text-slate-600 font-medium py-5 text-center bg-slate-50 rounded-2xl">
                  Không có câu nào trong mục này.
                </p>
              ) : (
                <div className="grid grid-cols-5 gap-2 max-h-[42vh] overflow-y-auto pr-1 py-0.5">
                  {filteredDrawerIndices.map((idx) => renderQuestionNavButton(idx, true))}
                </div>
              )}

              {/* Compact Dual-Coded Legend */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-sky-100 border border-sky-500" />
                  <span>Đã làm</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-white border border-slate-300" />
                  <span>Chưa làm</span>
                </span>
                {isMockExam ? (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-amber-100 border border-amber-500" />
                    <span>Đánh dấu</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-emerald-600 border border-emerald-700" />
                    <span>Đúng</span>
                  </span>
                )}
              </div>

              {/* Quick Jump Controls */}
              {(unansweredIndices.length > 0 || (isMockExam && flaggedIndices.length > 0)) && (
                <div className="space-y-2 pt-1">
                  {unansweredIndices.length > 0 && (
                    <button
                      type="button"
                      onClick={jumpToNextUnanswered}
                      className="w-full inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 rounded-xl border-2 border-sky-200 bg-sky-50/75 hover:bg-sky-100 text-sky-950 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
                    >
                      <HelpCircle className="w-4 h-4 text-sky-700 shrink-0" />
                      <span>Đến câu chưa làm ({unansweredIndices.length})</span>
                    </button>
                  )}
                  {isMockExam && flaggedIndices.length > 0 && (
                    <button
                      type="button"
                      onClick={jumpToNextFlagged}
                      className="w-full inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 rounded-xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
                    >
                      <Flag className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Xem câu đánh dấu ({flaggedIndices.length})</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Quick Study Tools & Submit Card */}
            <div className="game-surface rounded-2xl p-3.5 space-y-2.5">
              <button
                type="button"
                onClick={() => setScratchpadOpen((prev) => !prev)}
                className={`w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  scratchpadOpen
                    ? 'bg-sky-600 border-sky-700 text-white'
                    : 'bg-white border-slate-300 text-slate-800 hover:border-sky-400 hover:bg-sky-50/50'
                }`}
              >
                <Pencil className="w-4 h-4 shrink-0" />
                <span>{scratchpadOpen ? 'Đang mở Bảng nháp' : 'Mở Bảng nháp điện tử'}</span>
              </button>

              {!isMockExam && (
                <button
                  type="button"
                  onClick={() => setShowHintDrawer((prev) => !prev)}
                  className={`w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    showHintDrawer
                      ? 'bg-amber-500 border-amber-600 text-white'
                      : 'bg-amber-50/70 border-amber-300 text-amber-950 hover:bg-amber-100'
                  }`}
                >
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  <span>
                    {aiTutorAllowed
                      ? `Gợi ý & AI (${currentHintLevel}/3)`
                      : `Mở Gợi ý (${currentHintLevel}/3)`}
                  </span>
                </button>
              )}

              <button
                type="button"
                disabled={isSaving}
                onClick={handleRequestSubmit}
                className={`w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl text-white text-sm font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-60 ${
                  isMockExam
                    ? 'bg-amber-600 hover:bg-amber-700 game-btn-amber'
                    : 'bg-emerald-600 hover:bg-emerald-700 game-btn-emerald'
                }`}
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>
                  {isMockExam
                    ? `Nộp bài thi (${answeredCount}/${questions.length})`
                    : `Nộp bài (${answeredCount}/${questions.length})`}
                </span>
              </button>
            </div>
          </aside>
        )}
      </div>

      <MathScratchpadDrawer
        open={scratchpadOpen}
        questionKey={`${session.sessionId}:${currentQuestion.id}`}
        questionTitle={`Câu ${session.currentIndex + 1}/${questions.length} · ${subject.name}`}
        onClose={() => setScratchpadOpen(false)}
      />

      <ImageZoomModal
        imageUrl={zoomedImage?.url ?? null}
        caption={zoomedImage?.caption}
        onClose={() => setZoomedImage(null)}
      />
    </div>
  );
};
