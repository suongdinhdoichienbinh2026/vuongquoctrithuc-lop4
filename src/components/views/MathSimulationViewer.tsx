import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  List,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  StickyNote,
  X,
} from 'lucide-react';
import {
  fetchSimulationHtmlBody,
  MathSimulationMeta,
} from '../../firebase/simulationService';
import { audioManager } from '../../game/audioManager';
import { useGamification } from '../../game/gamification/gamificationContext';
import { SavedSession } from '../../types/curriculum';
import {
  filterSimulationsForWorkshop,
  loadBookmarkedSimulationIds,
  loadMathSimulationNotes,
  saveMathSimulationNote,
  SIMULATION_NOTE_MAX_LENGTH,
  SimulationStatusFilter,
  toggleBookmarkedSimulationId,
} from '../../utils/mathSimulationWorkshopHelper';
import { recordRecentMathSimulation } from '../../utils/resourceLibraryHelper';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';

export interface LinkedSimulationPractice {
  lessonId: string;
  lessonTitle: string;
  lessonNumber?: number;
  questionCount: number;
  hasDraft?: boolean;
}

interface MathSimulationViewerProps {
  simulation: MathSimulationMeta;
  allSimulations?: MathSimulationMeta[];
  preloadedHtml?: string;
  isAdminPreview?: boolean;
  backLabel?: string;
  sessions?: SavedSession[];
  wrongBank?: WrongQuestionBankMap;
  linkedPractice?: LinkedSimulationPractice | null;
  onLaunchLinkedPractice?: (lessonId: string) => void;
  onSelectSimulation?: (nextSim: MathSimulationMeta) => void;
  onClose: () => void;
}

const EXPLORE_REWARD_DELAY_SECONDS = 8;

export const MathSimulationViewer: React.FC<MathSimulationViewerProps> = ({
  simulation,
  allSimulations = [],
  preloadedHtml,
  isAdminPreview = false,
  backLabel = 'Quay lại',
  sessions = [],
  wrongBank = {},
  linkedPractice = null,
  onLaunchLinkedPractice,
  onSelectSimulation,
  onClose,
}) => {
  const { awardSimulationExplored, hasExploredSimulation } = useGamification();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [htmlContent, setHtmlContent] = useState<string>(preloadedHtml ?? '');
  const [loading, setLoading] = useState<boolean>(!preloadedHtml);
  const [error, setError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState<number>(0);
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Local client-side utilities (0 Firestore reads/writes)
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadBookmarkedSimulationIds(),
  );
  const [notesMap, setNotesMap] = useState<Record<string, string>>(() =>
    loadMathSimulationNotes(),
  );
  const [noteOpen, setNoteOpen] = useState<boolean>(false);
  const [noteDraft, setNoteDraft] = useState<string>(() => notesMap[simulation.id] ?? '');
  const [noteSavedToast, setNoteSavedToast] = useState<boolean>(false);

  const [switcherOpen, setSwitcherOpen] = useState<boolean>(false);
  const [switcherQuery, setSwitcherQuery] = useState<string>('');
  const [switcherFilter, setSwitcherFilter] = useState<SimulationStatusFilter>('all');

  const alreadyExplored = hasExploredSimulation(simulation.id);
  const [secondsLeft, setSecondsLeft] = useState<number>(
    alreadyExplored || isAdminPreview ? 0 : EXPLORE_REWARD_DELAY_SECONDS,
  );
  const [justAwarded, setJustAwarded] = useState<{ xp: number; stars: number } | null>(null);
  const [dismissedRewardToast, setDismissedRewardToast] = useState<boolean>(false);

  // Keep latest sessions/wrongBank in refs so timer doesn't restart unnecessarily
  const sessionsRef = useRef(sessions);
  sessionsRef.current = sessions;
  const wrongBankRef = useRef(wrongBank);
  wrongBankRef.current = wrongBank;

  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);
  const isBookmarked = bookmarkedSet.has(simulation.id);
  const savedNote = notesMap[simulation.id] ?? '';

  // Sync note draft when switching simulations
  useEffect(() => {
    setNoteDraft(notesMap[simulation.id] ?? '');
    setNoteSavedToast(false);
    setDismissedRewardToast(false);
  }, [notesMap, simulation.id]);

  // Fetch simulation HTML body on-demand when switching simulations
  useEffect(() => {
    let cancelled = false;
    setJustAwarded(null);
    setError(null);

    if (!isAdminPreview && simulation.subjectId) {
      recordRecentMathSimulation(simulation.subjectId, simulation.id);
    }

    if (preloadedHtml) {
      setHtmlContent(preloadedHtml);
      setLoading(false);
      return;
    }

    setLoading(true);
    setHtmlContent('');

    fetchSimulationHtmlBody(simulation)
      .then((html) => {
        if (!cancelled) {
          setHtmlContent(html);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Không thể tải bài mô phỏng này. Vui lòng thử lại.',
          );
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isAdminPreview, preloadedHtml, retryNonce, simulation]);

  // Exploration reward timer: auto-awards XP & Star once student explores for 8 seconds
  useEffect(() => {
    if (isAdminPreview || loading || error || !htmlContent) return;
    if (hasExploredSimulation(simulation.id)) {
      setSecondsLeft(0);
      return;
    }

    setSecondsLeft(EXPLORE_REWARD_DELAY_SECONDS);
    let remaining = EXPLORE_REWARD_DELAY_SECONDS;

    const timer = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
        return;
      }
      remaining -= 1;
      setSecondsLeft(Math.max(0, remaining));
      if (remaining <= 0) {
        window.clearInterval(timer);
        const res = awardSimulationExplored({
          simulationId: simulation.id,
          title: simulation.title,
          xpAmount: simulation.xpReward,
          starAmount: simulation.starReward,
          subjectId: simulation.subjectId,
          allSessions: sessionsRef.current,
          wrongBank: wrongBankRef.current,
          isAdminPreview: false,
        });
        if (res.granted) {
          audioManager.play('star', true);
          setJustAwarded({ xp: res.xpAwarded, stars: res.starsAwarded });
        }
      }
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    awardSimulationExplored,
    error,
    hasExploredSimulation,
    htmlContent,
    isAdminPreview,
    loading,
    simulation.id,
    simulation.starReward,
    simulation.subjectId,
    simulation.title,
    simulation.xpReward,
  ]);

  const currentIndex = allSimulations.findIndex((s) => s.id === simulation.id);
  const prevSim = currentIndex > 0 ? allSimulations[currentIndex - 1] : null;
  const nextSim =
    currentIndex >= 0 && currentIndex < allSimulations.length - 1
      ? allSimulations[currentIndex + 1]
      : null;

  const switcherSimulations = useMemo(
    () =>
      filterSimulationsForWorkshop({
        simulations: allSimulations,
        searchQuery: switcherQuery,
        statusFilter: switcherFilter,
        topicFilter: 'all',
        sortBy: 'default',
        isExplored: hasExploredSimulation,
        bookmarkedIds: bookmarkedSet,
      }),
    [allSimulations, bookmarkedSet, hasExploredSimulation, switcherFilter, switcherQuery],
  );

  // Close overlays first on Escape, then viewer + Alt+Arrow prev/next navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (switcherOpen) {
          setSwitcherOpen(false);
          return;
        }
        if (noteOpen) {
          setNoteOpen(false);
          return;
        }
        if (!document.fullscreenElement) {
          onClose();
        }
        return;
      }
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.altKey && e.key === 'ArrowLeft' && prevSim && onSelectSimulation) {
        e.preventDefault();
        audioManager.play('click');
        onSelectSimulation(prevSim);
      } else if (e.altKey && e.key === 'ArrowRight' && nextSim && onSelectSimulation) {
        e.preventDefault();
        audioManager.play('click');
        onSelectSimulation(nextSim);
      }
    };
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [nextSim, noteOpen, onClose, onSelectSimulation, prevSim, switcherOpen]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted inside nested preview iframes — ignore gracefully
    }
  };

  const handleToggleBookmark = () => {
    audioManager.play('click');
    const next = toggleBookmarkedSimulationId(simulation.id);
    setBookmarkedIds(next);
  };

  const handleSaveNote = () => {
    audioManager.play('click');
    const updated = saveMathSimulationNote(simulation.id, noteDraft);
    setNotesMap(updated);
    setNoteDraft(updated[simulation.id] ?? '');
    setNoteSavedToast(true);
    window.setTimeout(() => setNoteSavedToast(false), 1800);
  };

  const handleClearNote = () => {
    audioManager.play('click');
    const updated = saveMathSimulationNote(simulation.id, '');
    setNotesMap(updated);
    setNoteDraft('');
  };

  const isExploredNow = alreadyExplored || Boolean(justAwarded);
  const countdownProgressPercent =
    !isAdminPreview && !isExploredNow && !loading && !error && secondsLeft > 0
      ? Math.round(
          ((EXPLORE_REWARD_DELAY_SECONDS - secondsLeft) / EXPLORE_REWARD_DELAY_SECONDS) * 100,
        )
      : 0;

  const parsedLinkedTitleNumber = (() => {
    const m = linkedPractice?.lessonTitle.match(/bài\s*0*(\d{1,3})(?!\d)/i);
    return m ? Number.parseInt(m[1], 10) : 0;
  })();
  const effectivePracticeLessonNumber =
    parsedLinkedTitleNumber > 0
      ? parsedLinkedTitleNumber
      : linkedPractice?.lessonNumber && linkedPractice.lessonNumber > 0
        ? linkedPractice.lessonNumber
        : simulation.lessonNumber > 0
          ? simulation.lessonNumber
          : 0;
  const canLaunchLinkedPractice =
    !isAdminPreview &&
    Boolean(linkedPractice) &&
    (linkedPractice?.questionCount ?? 0) > 0 &&
    Boolean(onLaunchLinkedPractice);

  const handleLaunchPractice = async () => {
    if (!linkedPractice || !onLaunchLinkedPractice) return;
    audioManager.play('portal');
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen exit failures in nested preview frames
    }
    onLaunchLinkedPractice(linkedPractice.lessonId);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Mô phỏng: ${simulation.title}`}
      className="fixed inset-0 z-[60] h-[100dvh] bg-slate-950 flex flex-col"
    >
      {/* Compact Single-Row Top Toolbar + Subtle 2px Exploration Progress Hairline */}
      <header className="relative shrink-0 bg-slate-900 border-b border-slate-800 px-2.5 sm:px-4 py-2 flex items-center justify-between gap-2">
        {/* Left: Back Button + Single-line Title */}
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              onClose();
            }}
            className="inline-flex items-center gap-1.5 h-10 sm:h-9 px-2.5 sm:px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="hidden xs:inline sm:inline">{backLabel}</span>
          </button>

          <h2 className="font-display text-xs sm:text-sm md:text-base font-extrabold text-white truncate">
            {simulation.title}
          </h2>
        </div>

        {/* Right: Reward Cue + Primary Practice CTA + Study Utilities + Nav & View Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Compact Reward / Preview Status (now visible on mobile too!) */}
          {isAdminPreview ? (
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 px-1.5 whitespace-nowrap">
              Xem trước
              {linkedPractice && (
                <span className="hidden lg:inline text-emerald-300 font-bold">
                  · Gắn{' '}
                  {effectivePracticeLessonNumber > 0
                    ? `Bài ${effectivePracticeLessonNumber}`
                    : linkedPractice.lessonTitle}
                </span>
              )}
            </span>
          ) : justAwarded ? (
            <div
              role="status"
              className="inline-flex items-center gap-1 px-2 sm:px-2.5 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-extrabold whitespace-nowrap tabular-nums"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>+{justAwarded.xp} XP</span>
              {justAwarded.stars > 0 && (
                <span className="hidden md:inline">· +{justAwarded.stars} Sao</span>
              )}
            </div>
          ) : isExploredNow ? (
            <span
              title="Em đã khám phá và nhận thưởng bài mô phỏng này"
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 px-1 whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">Đã khám phá</span>
            </span>
          ) : (
            <span
              title={`Khám phá ${secondsLeft} giây để nhận +${simulation.xpReward} XP`}
              className="inline-flex items-center gap-1 text-xs font-bold text-sky-200 bg-slate-800/90 px-2 sm:px-2.5 h-8 rounded-lg whitespace-nowrap tabular-nums"
            >
              <Star className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>{secondsLeft > 0 ? `${secondsLeft}s` : `+${simulation.xpReward} XP`}</span>
              {secondsLeft > 0 && (
                <span className="hidden md:inline text-slate-300">
                  · +{simulation.xpReward} XP
                </span>
              )}
            </span>
          )}

          {/* Direct Jump to Matching Lesson Practice */}
          {canLaunchLinkedPractice && linkedPractice && (
            <button
              type="button"
              onClick={() => void handleLaunchPractice()}
              title={`Chuyển sang làm bài tập thực hành: ${linkedPractice.lessonTitle} (${linkedPractice.questionCount} câu)`}
              className="inline-flex items-center gap-1.5 h-10 sm:h-9 px-2.5 sm:px-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <BookOpenCheck className="w-4 h-4 shrink-0" />
              <span>
                {linkedPractice.hasDraft ? 'Tiếp tục' : 'Bài tập'}
                {effectivePracticeLessonNumber > 0 ? ` B.${effectivePracticeLessonNumber}` : ''}
              </span>
              <span className="hidden lg:inline text-[11px] font-bold bg-slate-950/15 px-1.5 py-0.5 rounded-md tabular-nums">
                {linkedPractice.questionCount} câu
              </span>
            </button>
          )}

          {/* Local Bookmark & Quick Note Utilities (Student mode only — 0 Firestore reads/writes) */}
          {!isAdminPreview && (
            <div className="flex items-center gap-1 border-l border-slate-700/80 pl-1.5">
              <button
                type="button"
                onClick={handleToggleBookmark}
                aria-pressed={isBookmarked}
                aria-label={isBookmarked ? 'Bỏ ghim bài mô phỏng' : 'Ghim bài để ôn lại'}
                title={isBookmarked ? 'Đã ghim ôn lại (bấm để bỏ)' : 'Ghim bài để ôn lại'}
                className={`w-10 h-10 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                  isBookmarked
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40 hover:bg-amber-500/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-300' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  setSwitcherOpen(false);
                  setNoteOpen((v) => !v);
                }}
                aria-expanded={noteOpen}
                aria-label="Mở ghi nhớ nhanh"
                title={savedNote ? 'Xem / sửa ghi nhớ nhanh' : 'Viết ghi nhớ nhanh'}
                className={`w-10 h-10 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                  noteOpen || savedNote
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40 hover:bg-sky-500/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                <StickyNote className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Compact Prev / Quick-Switcher / Next Controls */}
          {onSelectSimulation && allSimulations.length > 1 && (
            <div className="flex items-center gap-1 border-l border-slate-700/80 pl-1.5">
              <button
                type="button"
                disabled={!prevSim}
                onClick={() => {
                  if (!prevSim) return;
                  audioManager.play('click');
                  onSelectSimulation(prevSim);
                }}
                title={prevSim ? `Bài trước: ${prevSim.title} (Alt + ←)` : 'Đây là bài đầu tiên'}
                aria-label={prevSim ? `Bài trước: ${prevSim.title}` : 'Bài đầu tiên'}
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed text-slate-100 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {currentIndex >= 0 && (
                <button
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    setNoteOpen(false);
                    setSwitcherOpen((v) => !v);
                  }}
                  aria-expanded={switcherOpen}
                  title="Mở danh sách chuyển nhanh bài mô phỏng"
                  className={`inline-flex items-center gap-1 h-9 px-2 rounded-lg text-xs font-bold tabular-nums whitespace-nowrap cursor-pointer transition-colors ${
                    switcherOpen
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <List className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">
                    {currentIndex + 1}/{allSimulations.length}
                  </span>
                </button>
              )}

              <button
                type="button"
                disabled={!nextSim}
                onClick={() => {
                  if (!nextSim) return;
                  audioManager.play('click');
                  onSelectSimulation(nextSim);
                }}
                title={
                  nextSim ? `Bài tiếp theo: ${nextSim.title} (Alt + →)` : 'Đây là bài cuối cùng'
                }
                aria-label={nextSim ? `Bài tiếp theo: ${nextSim.title}` : 'Bài cuối cùng'}
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed text-slate-100 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Reload (now accessible on mobile & desktop!) & Fullscreen Controls */}
          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              setIframeKey((k) => k + 1);
            }}
            title="Làm mới bài mô phỏng"
            aria-label="Làm mới bài mô phỏng"
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            title={isFullscreen ? 'Thoát toàn màn hình' : 'Mở toàn màn hình'}
            aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Mở toàn màn hình'}
            className="hidden sm:flex w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 items-center justify-center cursor-pointer transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* 2px Smooth Exploration Countdown Hairline (visible on mobile & desktop) */}
        {countdownProgressPercent > 0 && (
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-800 overflow-hidden"
          >
            <div
              className="h-full bg-sky-400 transition-all duration-1000 ease-linear"
              style={{ width: `${countdownProgressPercent}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Sandboxed Simulation Stage */}
      <div className="flex-1 min-h-0 relative bg-slate-900">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-200 p-6">
            <Loader2 className="w-8 h-8 animate-spin text-sky-400" />
            <p className="text-sm font-semibold">Đang mở mô phỏng trực quan...</p>
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="max-w-md w-full rounded-2xl bg-slate-800 border border-slate-700 p-6 text-center space-y-4">
              <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
              <div className="space-y-1">
                <h3 className="font-display text-lg font-extrabold text-white">
                  Không tải được bài mô phỏng
                </h3>
                <p className="text-sm text-slate-300">{error}</p>
              </div>
              <div className="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    setRetryNonce((n) => n + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Thử lại</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-sm font-bold cursor-pointer transition-colors"
                >
                  Quay lại danh sách
                </button>
              </div>
            </div>
          </div>
        ) : (
          <iframe
            key={`${simulation.id}_${iframeKey}`}
            title={simulation.title}
            srcDoc={htmlContent}
            sandbox="allow-scripts allow-modals"
            className="w-full h-full border-0 bg-white"
          />
        )}

        {/* Local Quick Note Popover (top-right, zero Firestore reads/writes) */}
        {noteOpen && !isAdminPreview && (
          <div
            role="region"
            aria-label="Ghi nhớ nhanh cho bài mô phỏng"
            className="absolute top-3 right-3 z-20 w-[min(92vw,340px)] rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 space-y-3 animate-page-reveal"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-slate-900">
                <StickyNote className="w-4 h-4 text-indigo-600 shrink-0" />
                <h3 className="font-display text-sm font-extrabold">Ghi nhớ nhanh của em</h3>
              </div>
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                aria-label="Đóng ghi nhớ"
                className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {simulation.description && (
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                {simulation.description}
              </p>
            )}

            <div className="space-y-1.5">
              <textarea
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value.slice(0, SIMULATION_NOTE_MAX_LENGTH))}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                    e.preventDefault();
                    handleSaveNote();
                  }
                }}
                rows={3}
                placeholder="Ghi lại 1 công thức hoặc mẹo hay em vừa rút ra..."
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 resize-none"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                <span>Lưu ngay trên máy</span>
                <span>
                  {noteDraft.length}/{SIMULATION_NOTE_MAX_LENGTH}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              {savedNote ? (
                <button
                  type="button"
                  onClick={handleClearNote}
                  className="text-xs font-bold text-rose-600 hover:underline px-1 py-1 cursor-pointer"
                >
                  Xóa ghi nhớ
                </button>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-2">
                {noteSavedToast && (
                  <span className="text-xs font-bold text-emerald-700">Đã lưu!</span>
                )}
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold cursor-pointer transition-colors"
                >
                  Lưu ghi nhớ
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Slide-over Quick Simulation Switcher Drawer (uses in-memory allSimulations — 0 reads) */}
        {switcherOpen && onSelectSimulation && allSimulations.length > 1 && (
          <div className="absolute inset-0 z-20 flex justify-end bg-slate-950/40" onClick={() => setSwitcherOpen(false)}>
            <div
              role="region"
              aria-label="Chuyển nhanh bài mô phỏng"
              onClick={(e) => e.stopPropagation()}
              className="w-[min(92vw,360px)] h-full bg-white border-l border-slate-200 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-extrabold text-slate-950 truncate">
                    Chuyển nhanh bài mô phỏng
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500 tabular-nums">
                    Đang xem bài {currentIndex + 1}/{allSimulations.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSwitcherOpen(false)}
                  aria-label="Đóng danh sách chuyển nhanh"
                  className="w-9 h-9 rounded-xl hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-3.5 py-2.5 border-b border-slate-200 bg-slate-50 space-y-2 shrink-0">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={switcherQuery}
                    onChange={(e) => setSwitcherQuery(e.target.value)}
                    placeholder="Tìm nhanh số bài, tên bài..."
                    className="w-full min-h-[38px] pl-8 pr-7 py-1.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                  />
                  {switcherQuery && (
                    <button
                      type="button"
                      onClick={() => setSwitcherQuery('')}
                      aria-label="Xóa từ khóa"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-200/75">
                  {(
                    [
                      { id: 'all' as SimulationStatusFilter, label: 'Tất cả' },
                      { id: 'unexplored' as SimulationStatusFilter, label: 'Chưa xem' },
                      { id: 'bookmarked' as SimulationStatusFilter, label: 'Đã ghim' },
                    ] as const
                  ).map((tab) => {
                    const active = switcherFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          audioManager.play('click');
                          setSwitcherFilter(tab.id);
                        }}
                        className={`flex-1 min-h-[30px] px-2 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                          active
                            ? 'bg-white text-indigo-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
                {switcherSimulations.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-8">
                    Không có bài mô phỏng nào khớp bộ lọc.
                  </p>
                ) : (
                  switcherSimulations.map((item) => {
                    const isCurrent = item.id === simulation.id;
                    const explored = hasExploredSimulation(item.id);
                    const pinned = bookmarkedSet.has(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          audioManager.play('click');
                          setSwitcherOpen(false);
                          if (!isCurrent) {
                            onSelectSimulation(item);
                          }
                        }}
                        className={`w-full rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors ${
                          isCurrent
                            ? 'bg-indigo-50 border-indigo-400 text-indigo-950'
                            : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <span
                            className={`w-7 h-7 rounded-lg font-mono text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${
                              isCurrent
                                ? 'bg-indigo-600 text-white'
                                : explored
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {item.lessonNumber > 0
                              ? String(item.lessonNumber).padStart(2, '0')
                              : '·'}
                          </span>
                          <span className="text-xs font-bold leading-snug line-clamp-2">
                            {item.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {pinned && (
                            <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                          )}
                          {explored && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {/* Non-intrusive Post-Exploration Celebration & Next-Step Toast */}
        {justAwarded && !dismissedRewardToast && !isAdminPreview && (
          <div
            role="status"
            className="absolute bottom-4 right-4 z-10 max-w-xs rounded-2xl bg-slate-900/95 border border-emerald-400/40 text-white shadow-2xl px-3.5 py-3 flex items-center gap-3 animate-page-reveal"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
              <Sparkles className="w-4.5 h-4.5 text-amber-300" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-xs font-extrabold text-white leading-tight tabular-nums">
                Tuyệt vời! +{justAwarded.xp} XP
                {justAwarded.stars > 0 ? ` · +${justAwarded.stars} Sao` : ''}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {canLaunchLinkedPractice && linkedPractice ? (
                  <button
                    type="button"
                    onClick={() => void handleLaunchPractice()}
                    className="text-xs font-extrabold text-emerald-300 hover:text-emerald-200 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Làm bài tập ngay →
                  </button>
                ) : nextSim && onSelectSimulation ? (
                  <button
                    type="button"
                    onClick={() => {
                      audioManager.play('click');
                      onSelectSimulation(nextSim);
                    }}
                    className="text-xs font-extrabold text-sky-300 hover:text-sky-200 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Mở bài tiếp theo →
                  </button>
                ) : null}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDismissedRewardToast(true)}
              aria-label="Đóng thông báo nhận thưởng"
              className="w-7 h-7 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
};
