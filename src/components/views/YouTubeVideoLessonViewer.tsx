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
  Clock,
  ExternalLink,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  Star,
  StickyNote,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { LearningResourceRecord } from '../../firebase/learningResourceService';
import { audioManager } from '../../game/audioManager';
import { useGamification } from '../../game/gamification/gamificationContext';
import { SavedSession } from '../../types/curriculum';
import {
  getLearningResourceNote,
  isLearningResourceBookmarked,
  recordRecentLearningResource,
  saveLearningResourceNote,
  toggleBookmarkedLearningResource,
} from '../../utils/resourceLibraryHelper';
import {
  extractYouTubeVideoId,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
} from '../../utils/youtubeUrl';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { LinkedResourcePractice } from './HeyzineLessonViewer';

interface YouTubeVideoLessonViewerProps {
  resource: LearningResourceRecord;
  allResources?: LearningResourceRecord[];
  isAdminPreview?: boolean;
  backLabel?: string;
  sessions?: SavedSession[];
  wrongBank?: WrongQuestionBankMap;
  linkedPractice?: LinkedResourcePractice | null;
  onLaunchLinkedPractice?: (lessonId: string) => void;
  onSelectResource?: (nextRes: LearningResourceRecord) => void;
  onClose: () => void;
}

const WATCH_REWARD_DELAY_SECONDS = 25;

export const YouTubeVideoLessonViewer: React.FC<YouTubeVideoLessonViewerProps> = ({
  resource,
  allResources = [],
  isAdminPreview = false,
  backLabel = 'Quay lại',
  sessions = [],
  wrongBank = {},
  linkedPractice = null,
  onLaunchLinkedPractice,
  onSelectResource,
  onClose,
}) => {
  const { awardLearningResourceCompleted, hasCompletedLearningResource } = useGamification();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const videoId = useMemo(() => extractYouTubeVideoId(resource.youtubeUrl), [resource.youtubeUrl]);
  const embedUrl = useMemo(() => (videoId ? getYouTubeEmbedUrl(videoId) : null), [videoId]);
  const watchUrl = useMemo(() => (videoId ? getYouTubeWatchUrl(videoId) : null), [videoId]);

  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(() =>
    isLearningResourceBookmarked(resource.id),
  );
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState<string>(() => getLearningResourceNote(resource.id));
  const [awardBannerDismissed, setAwardBannerDismissed] = useState(false);

  const alreadyCompleted = hasCompletedLearningResource(resource.id);
  const [secondsLeft, setSecondsLeft] = useState<number>(
    alreadyCompleted || isAdminPreview ? 0 : WATCH_REWARD_DELAY_SECONDS,
  );
  const [justAwarded, setJustAwarded] = useState<{ xp: number; stars: number } | null>(null);

  const sessionsRef = useRef(sessions);
  sessionsRef.current = sessions;
  const wrongBankRef = useRef(wrongBank);
  wrongBankRef.current = wrongBank;

  useEffect(() => {
    setIframeLoaded(false);
    setJustAwarded(null);
    setAwardBannerDismissed(false);
    setIsBookmarked(isLearningResourceBookmarked(resource.id));
    setNoteText(getLearningResourceNote(resource.id));
    if (!isAdminPreview && resource.subjectId) {
      recordRecentLearningResource(resource.subjectId, resource.id);
    }
  }, [isAdminPreview, resource.id, resource.subjectId, iframeKey]);

  // Active-tab watch timer: counts down only while the student keeps this tab visible
  useEffect(() => {
    if (isAdminPreview || !embedUrl) return;
    if (hasCompletedLearningResource(resource.id)) {
      setSecondsLeft(0);
      return;
    }

    setSecondsLeft(WATCH_REWARD_DELAY_SECONDS);
    let remaining = WATCH_REWARD_DELAY_SECONDS;

    const timer = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
        return;
      }
      remaining -= 1;
      setSecondsLeft(Math.max(0, remaining));
      if (remaining <= 0) {
        window.clearInterval(timer);
        const res = awardLearningResourceCompleted({
          resourceId: resource.id,
          category: 'video_lesson',
          title: resource.title,
          xpAmount: resource.xpReward,
          starAmount: resource.starReward,
          subjectId: resource.subjectId,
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

    return () => window.clearInterval(timer);
  }, [
    awardLearningResourceCompleted,
    embedUrl,
    hasCompletedLearningResource,
    isAdminPreview,
    resource.id,
    resource.starReward,
    resource.subjectId,
    resource.title,
    resource.xpReward,
  ]);

  const currentIndex = allResources.findIndex((r) => r.id === resource.id);
  const prevRes = currentIndex > 0 ? allResources[currentIndex - 1] : null;
  const nextRes =
    currentIndex >= 0 && currentIndex < allResources.length - 1
      ? allResources[currentIndex + 1]
      : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) {
        if (noteOpen) {
          setNoteOpen(false);
          return;
        }
        onClose();
        return;
      }
      if (
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'INPUT'
      ) {
        return;
      }
      if (e.altKey && e.key === 'ArrowLeft' && prevRes && onSelectResource) {
        e.preventDefault();
        audioManager.play('click');
        onSelectResource(prevRes);
      } else if (e.altKey && e.key === 'ArrowRight' && nextRes && onSelectResource) {
        e.preventDefault();
        audioManager.play('click');
        onSelectResource(nextRes);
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
  }, [nextRes, noteOpen, onClose, onSelectResource, prevRes]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen restrictions inside nested preview frames
    }
  };

  const handleLaunchPractice = async () => {
    if (!linkedPractice || !onLaunchLinkedPractice) return;
    audioManager.play('portal');
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore
    }
    onLaunchLinkedPractice(linkedPractice.lessonId);
  };

  const isCompletedNow = alreadyCompleted || Boolean(justAwarded);
  const canLaunchLinkedPractice =
    !isAdminPreview &&
    Boolean(linkedPractice) &&
    (linkedPractice?.questionCount ?? 0) > 0 &&
    Boolean(onLaunchLinkedPractice);
  const hasSavedNote = noteText.trim().length > 0;
  const rewardProgressPercent = Math.min(
    100,
    Math.max(
      0,
      Math.round(((WATCH_REWARD_DELAY_SECONDS - secondsLeft) / WATCH_REWARD_DELAY_SECONDS) * 100),
    ),
  );

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Xem video bài giảng: ${resource.title}`}
      className="fixed inset-0 z-[60] h-[100dvh] bg-slate-950 flex flex-col"
    >
      {/* Compact Single-Row Top Toolbar + Slim Reward Progress Line */}
      <header className="relative shrink-0 bg-slate-900 border-b border-slate-800 px-2.5 sm:px-4 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              onClose();
            }}
            className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{backLabel}</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <span className="hidden sm:inline-flex w-7 h-7 rounded-lg bg-violet-600/25 border border-violet-400/40 text-violet-300 items-center justify-center shrink-0">
              <Video className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-xs sm:text-sm md:text-base font-extrabold text-white truncate">
                {resource.title}
              </h2>
            </div>
            {resource.videoDurationMinutes && resource.videoDurationMinutes > 0 && (
              <span className="hidden md:inline-flex items-center gap-1 text-xs font-semibold text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {resource.videoDurationMinutes} phút
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {isAdminPreview ? (
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 px-1.5 whitespace-nowrap">
              Xem trước giáo viên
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
          ) : isCompletedNow ? (
            <span
              title="Em đã xem và nhận thưởng video bài giảng này"
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 px-1.5 whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">Đã hoàn thành</span>
            </span>
          ) : (
            <span
              title={`Xem tập trung ${secondsLeft} giây để nhận +${resource.xpReward} XP`}
              className="inline-flex items-center gap-1 text-xs font-bold text-violet-200 bg-slate-800/90 px-2 sm:px-2.5 h-8 rounded-lg whitespace-nowrap tabular-nums"
            >
              <Star className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>
                {secondsLeft > 0 ? (
                  <>
                    {secondsLeft}s
                    <span className="hidden sm:inline"> · +{resource.xpReward} XP</span>
                  </>
                ) : (
                  `+${resource.xpReward} XP`
                )}
              </span>
            </span>
          )}

          {!isAdminPreview && (
            <>
              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  const nextSaved = toggleBookmarkedLearningResource(resource.id);
                  setIsBookmarked(nextSaved);
                }}
                aria-label={isBookmarked ? 'Bỏ lưu video' : 'Lưu video để xem lại'}
                aria-pressed={isBookmarked}
                title={isBookmarked ? 'Đã lưu — bấm để bỏ lưu' : 'Lưu vào danh sách xem nhanh'}
                className={`hidden sm:flex w-9 h-9 rounded-lg items-center justify-center cursor-pointer transition-colors ${
                  isBookmarked
                    ? 'bg-amber-400/20 text-amber-300 hover:bg-amber-400/30 border border-amber-400/40'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-amber-300'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  setNoteOpen((prev) => !prev);
                }}
                aria-expanded={noteOpen}
                aria-label="Mở ghi chú cá nhân"
                title="Ghi chú cá nhân (lưu trên thiết bị)"
                className={`hidden sm:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  noteOpen || hasSavedNote
                    ? 'bg-violet-500/25 border border-violet-400/50 text-violet-200 hover:bg-violet-500/35'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                <StickyNote className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden lg:inline">Ghi chú</span>
              </button>
            </>
          )}

          {canLaunchLinkedPractice && linkedPractice && (
            <button
              type="button"
              onClick={() => void handleLaunchPractice()}
              title={`Làm bài tập: ${linkedPractice.lessonTitle} (${linkedPractice.questionCount} câu)`}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <BookOpenCheck className="w-4 h-4 shrink-0" />
              <span className="sm:hidden">Bài tập</span>
              <span className="hidden sm:inline">Làm bài tập</span>
              <span className="hidden lg:inline text-[11px] font-bold bg-slate-950/15 px-1.5 py-0.5 rounded-md tabular-nums">
                {linkedPractice.questionCount} câu
              </span>
            </button>
          )}

          {onSelectResource && (prevRes || nextRes) && (
            <div className="flex items-center gap-1 border-l border-slate-700/80 pl-1.5">
              <button
                type="button"
                disabled={!prevRes}
                onClick={() => {
                  if (!prevRes) return;
                  audioManager.play('click');
                  onSelectResource(prevRes);
                }}
                title={prevRes ? `Mục trước: ${prevRes.title} (Alt + ←)` : 'Đây là mục đầu tiên'}
                aria-label="Mục trước"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed text-slate-100 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {allResources.length > 1 && currentIndex >= 0 && (
                <span className="hidden sm:inline-block text-[11px] font-bold text-slate-400 px-1 tabular-nums whitespace-nowrap">
                  {currentIndex + 1}/{allResources.length}
                </span>
              )}
              <button
                type="button"
                disabled={!nextRes}
                onClick={() => {
                  if (!nextRes) return;
                  audioManager.play('click');
                  onSelectResource(nextRes);
                }}
                title={nextRes ? `Mục tiếp theo: ${nextRes.title} (Alt + →)` : 'Đây là mục cuối cùng'}
                aria-label="Mục tiếp theo"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed text-slate-100 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {watchUrl && (
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Mở video trên YouTube"
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold whitespace-nowrap transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span>YouTube</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              setIframeKey((k) => k + 1);
            }}
            title="Tải lại video"
            aria-label="Tải lại video"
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
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Slim 2px Real-Time Watch Reward Progress Strip (visible on mobile & desktop) */}
        {!isAdminPreview && !isCompletedNow && embedUrl && (
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-800 overflow-hidden"
          >
            <div
              className="h-full bg-violet-400 transition-all duration-700 ease-linear"
              style={{ width: `${rewardProgressPercent}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Responsive 16:9 Cinema Stage */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 bg-slate-950 overflow-hidden">
        {!embedUrl ? (
          <div className="max-w-md w-full rounded-2xl bg-slate-900 border border-slate-800 p-6 text-center space-y-4">
            <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
            <div className="space-y-1">
              <h3 className="font-display text-lg font-extrabold text-white">
                Đường dẫn video YouTube chưa hợp lệ
              </h3>
              <p className="text-sm text-slate-300">
                Video bài giảng này chưa có liên kết YouTube hợp lệ. Vui lòng báo Admin cập nhật lại đường dẫn.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold cursor-pointer"
            >
              Quay lại thư viện
            </button>
          </div>
        ) : (
          <div className="w-full h-full max-w-6xl flex flex-col items-center justify-center gap-3 min-h-0">
            <div className="relative w-full max-h-full aspect-video rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-2xl">
              {!iframeLoaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 text-slate-200 bg-slate-900/95 p-6">
                  <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
                  <p className="text-sm font-semibold">Đang tải video bài giảng...</p>
                  {watchUrl && (
                    <a
                      href={watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-violet-300 hover:underline mt-1"
                    >
                      Nếu mạng tải chậm, bấm vào đây để mở trực tiếp trên YouTube
                    </a>
                  )}
                </div>
              )}
              <iframe
                key={`${resource.id}_${iframeKey}`}
                title={resource.title}
                src={embedUrl}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onLoad={() => setIframeLoaded(true)}
                className="w-full h-full border-0 bg-black"
              />
            </div>

            {resource.description && !noteOpen && (
              <div className="w-full max-w-6xl shrink-0 rounded-xl bg-slate-900/90 border border-slate-800 px-4 py-2.5">
                <p className="text-xs sm:text-sm text-slate-300 line-clamp-2">
                  {resource.description}
                </p>
              </div>
            )}

            {/* Post-Completion Thumb-Zone Action Micro-Bar */}
            {justAwarded && !awardBannerDismissed && !noteOpen && (canLaunchLinkedPractice || (nextRes && onSelectResource)) && (
              <div
                role="status"
                className="w-full max-w-6xl shrink-0 rounded-xl bg-emerald-950/90 border border-emerald-500/40 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2"
              >
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-emerald-100 tabular-nums">
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>
                    Đã nhận +{justAwarded.xp} XP
                    {justAwarded.stars > 0 ? ` · +${justAwarded.stars} Sao` : ''}! Em muốn làm tiếp gì?
                  </span>
                </span>
                <div className="flex items-center gap-1.5">
                  {canLaunchLinkedPractice && linkedPractice && (
                    <button
                      type="button"
                      onClick={() => void handleLaunchPractice()}
                      className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold whitespace-nowrap cursor-pointer"
                    >
                      <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>Làm bài tập ngay</span>
                    </button>
                  )}
                  {nextRes && onSelectResource && (
                    <button
                      type="button"
                      onClick={() => {
                        audioManager.play('click');
                        onSelectResource(nextRes);
                      }}
                      className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg bg-violet-500 hover:bg-violet-400 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer"
                    >
                      <span>Video tiếp theo</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setAwardBannerDismissed(true)}
                    aria-label="Ẩn gợi ý hoàn thành"
                    className="w-8 h-8 rounded-lg hover:bg-emerald-900/70 text-emerald-200 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Collapsible Personal Study Note Panel (100% localStorage — 0 Firestore R/W) */}
      {!isAdminPreview && noteOpen && (
        <div className="shrink-0 bg-slate-900 border-t border-slate-800 px-3 sm:px-5 py-3">
          <div className="max-w-4xl mx-auto space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-violet-200">
                <StickyNote className="w-4 h-4 text-violet-400 shrink-0" />
                <span>Ghi chú cá nhân</span>
                <span className="text-slate-500 font-semibold hidden sm:inline">
                  · Tự động lưu trên thiết bị này
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs tabular-nums">
                <span className="text-slate-400 font-semibold">{noteText.length}/600</span>
                {hasSavedNote && (
                  <button
                    type="button"
                    onClick={() => {
                      audioManager.play('click');
                      const cleared = saveLearningResourceNote(resource.id, '');
                      setNoteText(cleared);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/80 text-slate-300 hover:text-rose-300 font-bold cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Xóa</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setNoteOpen(false)}
                  aria-label="Đóng ghi chú"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <textarea
              value={noteText}
              onChange={(e) => {
                const saved = saveLearningResourceNote(resource.id, e.target.value);
                setNoteText(saved);
              }}
              rows={3}
              maxLength={600}
              placeholder="Ghi nhanh công thức, ý chính hoặc câu hỏi em muốn nhớ từ video này..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-400 resize-none"
            />
          </div>
        </div>
      )}

      {/* Compact Mobile Thumb-Zone Action Strip (< sm) */}
      <div className="sm:hidden shrink-0 bg-slate-900 border-t border-slate-800 px-2.5 py-1.5 flex items-center justify-between gap-1.5">
        {!isAdminPreview && (
          <>
            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                const nextSaved = toggleBookmarkedLearningResource(resource.id);
                setIsBookmarked(nextSaved);
              }}
              aria-pressed={isBookmarked}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                isBookmarked
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                  : 'bg-slate-800 text-slate-200'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 shrink-0 ${isBookmarked ? 'fill-current' : ''}`} />
              <span>{isBookmarked ? 'Đã lưu' : 'Lưu'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                setNoteOpen((prev) => !prev);
              }}
              aria-expanded={noteOpen}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                noteOpen || hasSavedNote
                  ? 'bg-violet-500/25 border border-violet-400/50 text-violet-200'
                  : 'bg-slate-800 text-slate-200'
              }`}
            >
              <StickyNote className="w-3.5 h-3.5 shrink-0" />
              <span>{hasSavedNote ? 'Ghi chú*' : 'Ghi chú'}</span>
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => {
            audioManager.play('click');
            setIframeKey((k) => k + 1);
          }}
          className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          <span>Tải lại</span>
        </button>

        {watchUrl && (
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span>YouTube</span>
          </a>
        )}
      </div>
    </div>,
    document.body,
  );
};
