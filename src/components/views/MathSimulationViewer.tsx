import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  fetchSimulationHtmlBody,
  MathSimulationMeta,
} from '../../firebase/simulationService';
import { audioManager } from '../../game/audioManager';
import { useGamification } from '../../game/gamification/gamificationContext';
import { SavedSession } from '../../types/curriculum';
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

  const alreadyExplored = hasExploredSimulation(simulation.id);
  const [secondsLeft, setSecondsLeft] = useState<number>(
    alreadyExplored || isAdminPreview ? 0 : EXPLORE_REWARD_DELAY_SECONDS,
  );
  const [justAwarded, setJustAwarded] = useState<{ xp: number; stars: number } | null>(null);

  // Keep latest sessions/wrongBank in refs so timer doesn't restart unnecessarily
  const sessionsRef = useRef(sessions);
  sessionsRef.current = sessions;
  const wrongBankRef = useRef(wrongBank);
  wrongBankRef.current = wrongBank;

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

  // Close on Escape + Alt+Arrow prev/next navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose();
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
  }, [nextSim, onClose, onSelectSimulation, prevSim]);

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

  const isExploredNow = alreadyExplored || Boolean(justAwarded);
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
      {/* Compact Single-Row Top Toolbar (~50px) */}
      <header className="shrink-0 bg-slate-900 border-b border-slate-800 px-2.5 sm:px-4 py-2 flex items-center justify-between gap-2">
        {/* Left: Back Button + Single-line Title */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              onClose();
            }}
            className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{backLabel}</span>
          </button>

          <h2 className="font-display text-xs sm:text-sm md:text-base font-extrabold text-white truncate">
            {simulation.title}
          </h2>
        </div>

        {/* Right: Reward Chip + Primary Practice CTA + Compact Nav & View Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Compact Reward / Preview Status */}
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
              className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-extrabold whitespace-nowrap tabular-nums"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>
                +{justAwarded.xp} XP
                {justAwarded.stars > 0 ? ` · +${justAwarded.stars} Sao` : ''}
              </span>
            </div>
          ) : isExploredNow ? (
            <span
              title="Em đã khám phá và nhận thưởng bài mô phỏng này"
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 px-1.5 whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">Đã khám phá</span>
            </span>
          ) : (
            <span
              title={`Khám phá ${secondsLeft} giây để nhận +${simulation.xpReward} XP`}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-sky-200 bg-slate-800/90 px-2.5 h-8 rounded-lg whitespace-nowrap tabular-nums"
            >
              <Star className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>
                {secondsLeft > 0
                  ? `${secondsLeft}s · +${simulation.xpReward} XP`
                  : `+${simulation.xpReward} XP`}
              </span>
            </span>
          )}

          {/* Direct Jump to Matching Lesson Practice */}
          {canLaunchLinkedPractice && linkedPractice && (
            <button
              type="button"
              onClick={() => void handleLaunchPractice()}
              title={`Chuyển sang làm bài tập thực hành: ${linkedPractice.lessonTitle} (${linkedPractice.questionCount} câu)`}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <BookOpenCheck className="w-4 h-4 shrink-0" />
              <span>
                {linkedPractice.hasDraft ? 'Tiếp tục' : 'Làm bài tập'}
                {effectivePracticeLessonNumber > 0 ? ` Bài ${effectivePracticeLessonNumber}` : ''}
              </span>
              <span className="hidden lg:inline text-[11px] font-bold bg-slate-950/15 px-1.5 py-0.5 rounded-md tabular-nums">
                {linkedPractice.questionCount} câu
              </span>
            </button>
          )}

          {/* Compact Prev / Next Arrows (Visible on ALL screen sizes including mobile & iPad) */}
          {onSelectSimulation && (prevSim || nextSim) && (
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
              {allSimulations.length > 1 && currentIndex >= 0 && (
                <span className="hidden sm:inline-block text-[11px] font-bold text-slate-400 px-1 tabular-nums whitespace-nowrap">
                  {currentIndex + 1}/{allSimulations.length}
                </span>
              )}
              <button
                type="button"
                disabled={!nextSim}
                onClick={() => {
                  if (!nextSim) return;
                  audioManager.play('click');
                  onSelectSimulation(nextSim);
                }}
                title={nextSim ? `Bài tiếp theo: ${nextSim.title} (Alt + →)` : 'Đây là bài cuối cùng'}
                aria-label={nextSim ? `Bài tiếp theo: ${nextSim.title}` : 'Bài cuối cùng'}
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed text-slate-100 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Reload & Fullscreen Controls */}
          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              setIframeKey((k) => k + 1);
            }}
            title="Làm mới bài mô phỏng"
            aria-label="Làm mới bài mô phỏng"
            className="hidden sm:flex w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 items-center justify-center cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            title={isFullscreen ? 'Thoát toàn màn hình' : 'Mở toàn màn hình'}
            aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Mở toàn màn hình'}
            className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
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
      </div>
    </div>,
    document.body,
  );
};
