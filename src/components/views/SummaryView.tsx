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
  Filter,
  Flame,
  Clock,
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

type ReviewFilterMode = 'all' | 'needs_review' | 'flagged' | 'correct' | 'noted';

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
  onBackToCatalog: () => void;
  onBackToMap: () => void;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m} phút ${s} giây` : `${s} giây`;
}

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
  const [reviewFilter, setReviewFilter] = useState<ReviewFilterMode>('all');
  const [mistakeNotes, setMistakeNotes] = useState<MistakeNoteMap>(() => loadMistakeNotes());
  const [openNoteEditors, setOpenNoteEditors] = useState<Record<string, boolean>>({});
  const [showPerfectOverlay, setShowPerfectOverlay] = useState<boolean>(false);
  const [chestOpened, setChestOpened] = useState<boolean>(false);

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

  // Strictly guarded Perfect-Score Celebration:
  // Only fires once on fresh self-earned 100% completion (never on reload, history review, or if Step-3 solution was unlocked)
  useEffect(() => {
    setChestOpened(false);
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

  const gradedList = useMemo(() => {
    const rows = session.questionIds
      .map((id, originalIndex) => {
        const q = questionMap[id];
        if (!q) return null;
        const grade: QuestionGradeResult = gradeQuestion(q, session.answers[id]);
        return { question: q, grade, originalIndex };
      })
      .filter((r): r is NonNullable<typeof r> => Boolean(r));

    const priority = { wrong: 0, partial: 1, correct: 2 };
    return rows.sort((a, b) => {
      const diff = priority[a.grade.status] - priority[b.grade.status];
      return diff !== 0 ? diff : a.originalIndex - b.originalIndex;
    });
  }, [questionMap, session.answers, session.questionIds]);

  const wrongOrPartialIds = gradedList
    .filter((r) => r.grade.status !== 'correct')
    .map((r) => r.question.id);
  const fullCorrectCount = gradedList.filter(
    (r) => r.grade.status === 'correct',
  ).length;
  const flaggedCount = useMemo(
    () => gradedList.filter((r) => flaggedSet.has(r.question.id)).length,
    [flaggedSet, gradedList],
  );
  const notedCount = useMemo(
    () =>
      gradedList.filter((r) => hasMistakeNoteContent(mistakeNotes[r.question.id]))
        .length,
    [gradedList, mistakeNotes],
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

  const areAllVisibleSolutionsExpanded = useMemo(() => {
    if (filteredGradedList.length === 0) return false;
    return filteredGradedList.every(
      ({ question, grade }) =>
        expandedSolutions[question.id] ?? grade.status !== 'correct',
    );
  }, [expandedSolutions, filteredGradedList]);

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

  return (
    <div className="space-y-8 animate-page-reveal">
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

      {/* 1. Celebratory Hero Summary Card */}
      <section
        className={`game-surface rounded-3xl p-6 sm:p-8 ${
          isPerfect
            ? 'bg-gradient-to-br from-emerald-50 via-white to-amber-50 border-emerald-400'
            : isMockExam
              ? 'bg-gradient-to-br from-amber-50/40 via-white to-white border-amber-300'
              : 'bg-white'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="hidden sm:flex flex-col items-center shrink-0">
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

            <div className="space-y-2">
              <p
                className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                  isMockExam ? 'text-amber-800' : 'text-sky-800'
                }`}
              >
                {isMockExam ? (
                  <Trophy className="w-4 h-4 text-amber-600" />
                ) : (
                  <Sparkles className="w-4 h-4 text-sky-600" />
                )}
                <span>
                  {isMockExam
                    ? `Kết quả Đấu trường thi thử · ${subject.name}`
                    : `Tổng kết chế độ luyện tập · ${subject.name}`}
                </span>
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-950">
                {isPerfect
                  ? !showPoints
                    ? `Tuyệt vời! Chiến binh đã trả lời đúng tất cả ${fullCorrectCount}/${gradedList.length} câu!`
                    : Math.abs(session.maxScore - 10) < 0.01
                      ? 'Tuyệt vời! Chiến binh đã chinh phục điểm 10!'
                      : `Tuyệt vời! Chiến binh đã đạt điểm tuyệt đối ${session.score}/${session.maxScore}!`
                  : session.accuracyPercent >= 80
                    ? 'Kết quả rất tốt! Cùng rà soát lại các ý cần củng cố.'
                    : isMockExam
                      ? showPoints
                        ? 'Bài thi thử đã được chấm điểm! Hãy xem lại các câu sai ở ngay phía dưới.'
                        : 'Bài thi thử đã hoàn thành! Hãy xem lại các câu sai ở ngay phía dưới.'
                      : 'Con đã hoàn thành bài luyện tập! Hãy ôn lại các câu sai ở ngay phía dưới.'}
              </h1>
              <p className="text-base font-medium text-slate-700">{session.targetTitle}</p>

              {isPerfect && usedStep3Hint && (
                <p className="text-xs sm:text-sm font-semibold text-amber-800">
                  {showPoints
                    ? 'Mẹo nhỏ: Lượt này con có mở xem lời giải chi tiết Bước 3 — hãy thử tự làm lại không mở lời giải để nhận pháo hoa chúc mừng Điểm 10 nhé!'
                    : 'Mẹo nhỏ: Lượt này con có mở xem lời giải chi tiết Bước 3 — hãy thử tự làm lại không mở lời giải để nhận pháo hoa chúc mừng hoàn thành xuất sắc nhé!'}
                </p>
              )}

              {session.submittedByTimeout && (
                <div className="mt-2 inline-flex items-center gap-2 rounded-xl bg-amber-100 border border-amber-300 px-3.5 py-2 text-sm font-bold text-amber-950">
                  <Timer className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Hết thời gian làm bài — Hệ thống đã tự động nộp bài và công bố kết quả.</span>
                </div>
              )}

              {valleyUpdateSummary && valleyUpdateSummary.newlyMasteredCount > 0 && (
                <div className="mt-2 inline-flex items-center gap-2 rounded-xl bg-emerald-100 border border-emerald-300 px-3.5 py-2 text-sm font-bold text-emerald-950">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    Chúc mừng! Con vừa chinh phục thành công{' '}
                    {valleyUpdateSummary.newlyMasteredCount} câu sai trong Thung lũng Rèn luyện.
                  </span>
                </div>
              )}

              {wrongOrPartialIds.length > 0 && (
                <p className="text-sm font-semibold text-slate-600 pt-1">
                  {wrongOrPartialIds.length} câu chưa đúng đã được lưu tự động vào{' '}
                  <button
                    type="button"
                    onClick={() => onOpenValley(session.subjectId)}
                    className="text-emerald-800 underline hover:text-emerald-950 font-bold cursor-pointer"
                  >
                    Thung lũng Rèn luyện
                  </button>{' '}
                  để con chọn ôn lại theo môn học và bài học bất cứ lúc nào.
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Interactive Knowledge Treasure Chest OR 3D Trophy */}
            {isPerfect ? (
              <div className="flex flex-col items-center">
                <Trophy3DSvg className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-sm" />
              </div>
            ) : (
              <button
                type="button"
                onClick={handleOpenChest}
                title={chestOpened ? 'Đã mở rương tri thức!' : 'Bấm để mở Rương Tri Thức'}
                className="flex flex-col items-center p-2 rounded-2xl hover:bg-amber-50/70 transition-colors cursor-pointer"
              >
                <TreasureChestSvg opened={chestOpened} className="w-20 h-20" />
                <span className="text-xs font-extrabold text-amber-800 mt-0.5 text-center">
                  {chestOpened
                    ? sessionReceipt && sessionReceipt.xpEarned > 0
                      ? `+${sessionReceipt.xpEarned} XP${sessionReceipt.starsEarned > 0 ? ` · +${sessionReceipt.starsEarned} Sao` : ''}`
                      : 'Đã ghi nhận vào Hồ sơ Chiến binh!'
                    : 'Mở rương thưởng'}
                </span>
              </button>
            )}

            <div
              className={`w-28 h-28 rounded-3xl flex flex-col items-center justify-center border-2 ${
                isPerfect
                  ? 'bg-emerald-600 border-emerald-700 text-white'
                  : isMockExam
                    ? 'bg-amber-50 border-amber-400 text-amber-950'
                    : 'bg-sky-50 border-sky-300 text-sky-950'
              }`}
            >
              <span className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums">
                {session.accuracyPercent}%
              </span>
              <span className="text-xs font-bold opacity-90">
                Chính xác
              </span>
            </div>
          </div>
        </div>

        {/* Verified XP & Star Reward Breakdown (Strict separation: never modifies test score) */}
        {sessionReceipt && (sessionReceipt.xpEarned > 0 || sessionReceipt.starsEarned > 0) && (
          <div className="mt-5 rounded-2xl bg-sky-50/90 border-2 border-sky-200 px-5 py-4 space-y-1.5">
            <p className="text-sm font-extrabold text-sky-950">
              {showPoints
                ? 'Phần thưởng kinh nghiệm (độc lập với điểm kiểm tra): '
                : 'Phần thưởng kinh nghiệm (độc lập với kết quả làm bài): '}
              <span className="font-mono text-sky-800">+{sessionReceipt.xpEarned} XP</span>
              {sessionReceipt.starsEarned > 0 && (
                <span className="font-mono text-amber-700">
                  {' '}
                  · +{sessionReceipt.starsEarned} Sao thưởng
                </span>
              )}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm font-semibold text-slate-700">
              {sessionReceipt.breakdown.map((line, i) => (
                <span key={i}>• {line}</span>
              ))}
            </div>
          </div>
        )}

        {/* Daily Self-Study Goal & Live Streak Feedback */}
        <div
          className={`mt-5 rounded-2xl border-2 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            studyHabit.isTodayGoalMet
              ? 'bg-emerald-50/80 border-emerald-300'
              : 'bg-amber-50/60 border-amber-200'
          }`}
        >
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base font-extrabold">
              <span
                className={`inline-flex items-center gap-1.5 ${
                  studyHabit.isTodayGoalMet ? 'text-emerald-900' : 'text-amber-950'
                }`}
              >
                {studyHabit.isTodayGoalMet ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <Clock className="w-5 h-5 text-amber-600 shrink-0" />
                )}
                <span>
                  {studyHabit.isTodayGoalMet
                    ? `Hoàn thành mục tiêu ${studyHabit.goalMinutes} phút hôm nay!`
                    : `Mục tiêu hôm nay: ${studyHabit.todayMinutes}/${studyHabit.goalMinutes} phút`}
                </span>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 text-orange-700 tabular-nums">
                <Flame className="w-4 h-4 text-orange-500 shrink-0" />
                <span>Chuỗi {studyHabit.currentStreakDays} ngày liên tiếp</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-700">
              {studyHabit.encouragementMessage}
            </p>
          </div>

          <div className="w-full md:w-52 shrink-0 space-y-1">
            <div className="flex items-center justify-between text-xs font-bold tabular-nums text-slate-700">
              <span>Tiến độ ngày</span>
              <span>{studyHabit.progressPercent}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/90 border border-slate-200 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  studyHabit.isTodayGoalMet
                    ? 'bg-emerald-600'
                    : 'bg-gradient-to-r from-amber-500 to-orange-500'
                }`}
                style={{
                  width: `${Math.max(studyHabit.progressPercent > 0 ? 6 : 0, studyHabit.progressPercent)}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Quantitative KPI Strip (Points shown ONLY in Exam Set mode) */}
        <div
          className={`grid gap-4 mt-6 pt-6 border-t-2 border-slate-200 ${
            showPoints ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'
          }`}
        >
          {showPoints && (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-sm font-bold text-slate-600">Tổng điểm đạt được</p>
              <p className="font-mono text-2xl font-extrabold text-slate-950 tabular-nums mt-1">
                {session.score} / {session.maxScore}
              </p>
            </div>
          )}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <p className="text-sm font-bold text-slate-600">
              {showPoints ? 'Số câu đúng trọn vẹn' : 'Số câu trả lời đúng'}
            </p>
            <p className="font-mono text-2xl font-extrabold text-emerald-700 tabular-nums mt-1">
              {fullCorrectCount} / {gradedList.length} câu
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <p className="text-sm font-bold text-slate-600">Câu cần ôn lại</p>
            <p className="font-mono text-2xl font-extrabold text-rose-700 tabular-nums mt-1">
              {wrongOrPartialIds.length} câu
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <p className="text-sm font-bold text-slate-600">Thời gian làm bài</p>
            <p className="font-mono text-xl font-extrabold text-slate-950 tabular-nums mt-1">
              {formatDuration(session.elapsedSeconds)}
            </p>
            {isMockExam && session.timeLimitSeconds && (
              <p className="text-xs font-semibold text-slate-600 mt-0.5 tabular-nums">
                Giới hạn: {Math.round(session.timeLimitSeconds / 60)} phút
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons — Clear 2-Tier Hierarchy (Primary vs Secondary) */}
        <div className="mt-5 pt-5 border-t border-slate-200/80 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {wrongOrPartialIds.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryWrongOnly(wrongOrPartialIds)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm sm:text-base font-bold game-btn-amber cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>Luyện lại {wrongOrPartialIds.length} câu sai</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onRetryAll(isMockExam ? 'mock_exam' : 'practice')}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm sm:text-base font-bold cursor-pointer ${
                wrongOrPartialIds.length > 0
                  ? 'bg-white border-2 border-sky-300 hover:bg-sky-50 text-sky-900'
                  : 'bg-sky-600 hover:bg-sky-700 text-white game-btn-primary'
              }`}
            >
              {isMockExam ? (
                <Trophy className="w-4 h-4 shrink-0" />
              ) : (
                <Award className="w-4 h-4 shrink-0" />
              )}
              <span>{isMockExam ? 'Thi thử lại toàn bộ' : 'Làm lại toàn bộ'}</span>
            </button>
            <button
              type="button"
              onClick={onBackToCatalog}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-white border-2 border-slate-200 hover:bg-slate-50 text-slate-800 text-sm sm:text-base font-bold cursor-pointer"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Về môn {subject.name}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isMockExam ? (
              <button
                type="button"
                onClick={() => onRetryAll('practice')}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-sky-50 hover:border-sky-300 text-slate-700 hover:text-sky-900 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Ôn toàn bộ (Luyện tập)</span>
              </button>
            ) : mockExamAccess !== 'hidden' ? (
              <button
                type="button"
                onClick={() => onRetryAll('mock_exam')}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-amber-50/70 border border-amber-200 hover:bg-amber-100 text-amber-900 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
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
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                  valleyAccess === 'locked_member_only'
                    ? 'bg-amber-50/70 border-amber-200 hover:bg-amber-100 text-amber-900'
                    : 'bg-emerald-50/70 border-emerald-200 hover:bg-emerald-100 text-emerald-900'
                }`}
              >
                {valleyAccess === 'locked_member_only' ? (
                  <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                ) : (
                  <Mountain className="w-4 h-4 text-emerald-700 shrink-0" />
                )}
                <span>
                  {valleyAccess === 'locked_member_only'
                    ? 'Thung lũng (Thành viên)'
                    : 'Thung lũng Rèn luyện'}
                </span>
              </button>
            )}

            {session.mode === 'lesson' &&
              linkedSimulation &&
              onOpenLinkedSimulation &&
              simulationsAccess !== 'hidden' && (
                <button
                  type="button"
                  onClick={() => {
                    audioManager.play('portal');
                    onOpenLinkedSimulation(linkedSimulation);
                  }}
                  title={`Mở bài mô phỏng trực quan: ${linkedSimulation.title}`}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                    simulationsAccess === 'locked_member_only'
                      ? 'bg-amber-50/70 border-amber-200 hover:bg-amber-100 text-amber-900'
                      : 'bg-indigo-50/70 border-indigo-200 hover:bg-indigo-100 text-indigo-900'
                  }`}
                >
                  {simulationsAccess === 'locked_member_only' ? (
                    <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  ) : (
                    <FlaskConical className="w-4 h-4 text-indigo-700 shrink-0" />
                  )}
                  <span>Xem mô phỏng</span>
                </button>
              )}

            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>Về bản đồ</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Detailed Review List (Wrong & Partial Questions Automatically First) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
              {showPoints ? 'Chi tiết chấm điểm từng câu, từng ý' : 'Chi tiết đáp án từng câu, từng ý'}
            </h2>
            <p className="text-base text-slate-700 mt-1">
              {wrongOrPartialIds.length > 0
                ? 'Các câu làm sai hoặc thiếu ý đã được ưu tiên đưa lên đầu danh sách để con sửa lỗi nhanh nhất.'
                : showPoints
                  ? 'Tất cả các câu đều đạt điểm tối đa! Con có thể xem lại lời giải chuẩn bên dưới.'
                  : 'Tất cả các câu đều trả lời chính xác! Con có thể xem lại lời giải chuẩn bên dưới.'}
            </p>
          </div>
        </div>

        {/* Post-Submit Quick Filter & Solution Control Toolbar */}
        <div className="game-surface rounded-2xl p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 mr-1">
              <Filter className="w-4 h-4 text-sky-700" />
              <span>Lọc nhanh:</span>
            </span>

            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                reviewFilter === 'all'
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span>Tất cả</span>
              <span className="font-mono tabular-nums">({gradedList.length})</span>
            </button>

            {wrongOrPartialIds.length > 0 && (
              <button
                type="button"
                onClick={() => setReviewFilter('needs_review')}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  reviewFilter === 'needs_review'
                    ? 'bg-rose-600 border-rose-700 text-white'
                    : 'bg-rose-50/80 border-rose-300 text-rose-900 hover:bg-rose-100'
                }`}
              >
                <XCircle className="w-4 h-4 shrink-0" />
                <span>Cần xem lại</span>
                <span className="font-mono tabular-nums">({wrongOrPartialIds.length})</span>
              </button>
            )}

            {isMockExam && flaggedCount > 0 && (
              <button
                type="button"
                onClick={() => setReviewFilter('flagged')}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  reviewFilter === 'flagged'
                    ? 'bg-amber-600 border-amber-700 text-white'
                    : 'bg-amber-50/80 border-amber-300 text-amber-950 hover:bg-amber-100'
                }`}
              >
                <Flag className="w-4 h-4 shrink-0" />
                <span>Đã đánh dấu</span>
                <span className="font-mono tabular-nums">({flaggedCount})</span>
              </button>
            )}

            {fullCorrectCount > 0 && (
              <button
                type="button"
                onClick={() => setReviewFilter('correct')}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  reviewFilter === 'correct'
                    ? 'bg-emerald-600 border-emerald-700 text-white'
                    : 'bg-emerald-50/70 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Đúng hoàn toàn</span>
                <span className="font-mono tabular-nums">({fullCorrectCount})</span>
              </button>
            )}

            {notedCount > 0 && (
              <button
                type="button"
                onClick={() => setReviewFilter('noted')}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  reviewFilter === 'noted'
                    ? 'bg-indigo-600 border-indigo-700 text-white'
                    : 'bg-indigo-50/80 border-indigo-300 text-indigo-950 hover:bg-indigo-100'
                }`}
              >
                <StickyNote className="w-4 h-4 shrink-0" />
                <span>Có ghi chú</span>
                <span className="font-mono tabular-nums">({notedCount})</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={toggleAllVisibleSolutions}
            disabled={filteredGradedList.length === 0}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold whitespace-nowrap cursor-pointer shrink-0 disabled:opacity-50"
          >
            <ChevronsUpDown className="w-4 h-4 text-sky-700 shrink-0" />
            <span>
              {areAllVisibleSolutionsExpanded
                ? 'Thu gọn tất cả lời giải'
                : 'Mở tất cả lời giải'}
            </span>
          </button>
        </div>

        <div className="space-y-4">
          {filteredGradedList.length === 0 && (
            <div className="game-surface rounded-2xl p-8 text-center space-y-3">
              <p className="text-base font-bold text-slate-800">
                Không có câu hỏi nào trong mục lọc này.
              </p>
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer"
              >
                Xem lại tất cả ({gradedList.length} câu)
              </button>
            </div>
          )}

          {filteredGradedList.map(({ question, grade, originalIndex }) => {
            const isExpanded =
              expandedSolutions[question.id] ?? grade.status !== 'correct';
            const noteRecord = mistakeNotes[question.id];
            const hasSavedNote = hasMistakeNoteContent(noteRecord);
            const showNoteBox =
              openNoteEditors[question.id] ??
              (grade.status !== 'correct' || hasSavedNote);

            return (
              <article
                key={question.id}
                className={`game-surface rounded-2xl p-5 sm:p-6 space-y-4 ${
                  grade.status === 'wrong'
                    ? 'border-rose-400 bg-rose-50/25'
                    : grade.status === 'partial'
                      ? 'border-amber-400 bg-amber-50/25'
                      : 'border-emerald-300 bg-white'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
                      {grade.status === 'correct' ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Chính xác</span>
                        </span>
                      ) : grade.status === 'partial' ? (
                        <span className="inline-flex items-center gap-1.5 text-amber-700">
                          <AlertCircle className="w-4 h-4" />
                          <span>Đạt một phần — Cần bổ sung</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-rose-700">
                          <XCircle className="w-4 h-4" />
                          <span>Chưa đúng — Ưu tiên ôn lại</span>
                        </span>
                      )}
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-600">
                        Câu số {originalIndex + 1} · {getQuestionTypeLabel(question.type, question.subjectId)}
                      </span>
                      {isMockExam && flaggedSet.has(question.id) && (
                        <>
                          <span className="text-slate-400">·</span>
                          <span className="inline-flex items-center gap-1 text-amber-800">
                            <Flag className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                            <span>Đã đánh dấu xem lại</span>
                          </span>
                        </>
                      )}
                    </div>

                    <h3
                      className={`font-display text-lg sm:text-xl font-bold text-slate-950 whitespace-pre-line ${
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
                    <div className="font-mono text-base font-extrabold text-slate-950 tabular-nums shrink-0">
                      {grade.earnedPoints} / {grade.maxPoints} điểm
                    </div>
                  )}
                </div>

                {/* Per-item rubric table */}
                <div className="space-y-2.5">
                  {grade.items.map((item) => {
                    const isMath = isMathSubject(question.subjectId);
                    return (
                      <div
                        key={item.id}
                        className={`rounded-xl p-4 border-2 text-sm sm:text-base ${
                          item.isCorrect
                            ? 'bg-emerald-50/70 border-emerald-300'
                            : 'bg-rose-50/70 border-rose-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 font-bold text-slate-950">
                          <span className="flex items-center gap-2">
                            {item.isCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                            ) : (
                              <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                            )}
                            <span>{isMath ? <MathText text={item.label} /> : item.label}</span>
                          </span>
                          <span
                            className={`font-mono tabular-nums shrink-0 ${
                              !showPoints
                                ? item.isCorrect
                                  ? 'text-emerald-700'
                                  : 'text-rose-700'
                                : ''
                            }`}
                          >
                            {showPoints
                              ? `${item.earned}/${item.max}đ`
                              : item.isCorrect
                                ? 'Đúng'
                                : 'Chưa đúng'}
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base text-slate-800 leading-relaxed">
                          <p>
                            Bài làm của con:{' '}
                            <span className="font-bold text-slate-950">
                              {isMath ? <MathText text={item.userDisplay} /> : item.userDisplay}
                            </span>
                          </p>
                          <p>
                            Đáp án chuẩn:{' '}
                            <span className="font-bold text-emerald-900">
                              {isMath ? <MathText text={item.expectedDisplay} /> : item.expectedDisplay}
                            </span>
                          </p>
                        </div>
                        {item.note && (
                          <p className="mt-1.5 text-sm text-slate-700 italic leading-relaxed">
                            {isMath ? <MathText text={item.note} /> : item.note}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Expandable 3-step Solution & Mistake Reflection Note Toggle */}
                <div className="pt-3 border-t border-slate-200 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleSolution(question.id, isExpanded)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] text-sm sm:text-base font-bold text-sky-800 hover:text-sky-950 cursor-pointer"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                      <span>
                        {isExpanded
                          ? 'Thu gọn hướng dẫn giải 3 bước'
                          : 'Xem hướng dẫn giải 3 bước'}
                      </span>
                    </button>

                    {!showNoteBox ? (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenNoteEditors((prev) => ({
                            ...prev,
                            [question.id]: true,
                          }))
                        }
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-indigo-50 hover:border-indigo-300 text-slate-700 hover:text-indigo-900 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
                      >
                        <StickyNote className="w-4 h-4 shrink-0" />
                        <span>Thêm ghi chú rút kinh nghiệm</span>
                      </button>
                    ) : grade.status === 'correct' && !hasSavedNote ? (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenNoteEditors((prev) => ({
                            ...prev,
                            [question.id]: false,
                          }))
                        }
                        className="text-xs sm:text-sm font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                      >
                        Ẩn khung ghi chú
                      </button>
                    ) : null}
                  </div>

                  {isExpanded && (
                    <div className="mt-3.5 space-y-3.5">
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
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-base text-slate-800">
                        <div className="reading-paper-surface rounded-xl p-4">
                          <p className="font-bold text-amber-950 mb-1.5">Bước 1: Định hướng</p>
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
                        <div className="reading-paper-surface rounded-xl p-4">
                          <p className="font-bold text-amber-950 mb-1.5">Bước 2: Phương pháp</p>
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
                        <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-4">
                          <p className="font-bold text-emerald-950 mb-1.5">Bước 3: Lời giải chi tiết</p>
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

                  {/* Inline Personal Mistake-Reflection Note Panel */}
                  {showNoteBox && (
                    <div className="rounded-2xl bg-indigo-50/60 border-2 border-indigo-200/90 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-indigo-950 font-bold text-sm sm:text-base">
                          <StickyNote className="w-4 h-4 text-indigo-700 shrink-0" />
                          <span>Sổ ghi chú rút kinh nghiệm của con</span>
                        </div>
                        <div className="flex items-center gap-3">
                          {hasSavedNote && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                              <Check className="w-3.5 h-3.5" />
                              <span>Đã tự lưu · Hiện lại khi ôn</span>
                            </span>
                          )}
                          {hasSavedNote && (
                            <button
                              type="button"
                              onClick={() => handleClearMistakeNote(question.id)}
                              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Xóa ghi chú</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Quick 1-Tap Grade-4 Error Reason Tags */}
                      <div className="flex flex-wrap items-center gap-2">
                        {MISTAKE_REASON_TAGS.map((tag) => {
                          const isSelected = Boolean(
                            noteRecord?.tags.includes(tag.id),
                          );
                          return (
                            <button
                              key={tag.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() =>
                                handleToggleMistakeTag(question.id, tag.id)
                              }
                              className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border-2 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-indigo-600 border-indigo-700 text-white shadow-xs'
                                  : 'bg-white border-indigo-200 text-indigo-950 hover:border-indigo-400 hover:bg-indigo-50'
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                              <span>{tag.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Free-Text Personal Reflection Input */}
                      <div className="space-y-1">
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
                          placeholder="Ghi ngắn điều cần nhớ lần sau (ví dụ: Đọc kỹ đơn vị đo trước khi đổi, nhớ kiểm tra dấu câu...)"
                          className="w-full rounded-xl border-2 border-indigo-200 bg-white px-3.5 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 resize-y leading-relaxed"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
