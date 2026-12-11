import React, { useEffect, useRef, useState } from 'react';
import {
  Headphones,
  Play,
  Pause,
  RotateCcw,
  Rewind,
  FileText,
  ChevronDown,
  ChevronUp,
  Volume2,
} from 'lucide-react';

interface ListeningAudioPlayerProps {
  questionId: string;
  audioUrl?: string;
  audioScript?: string;
  audioLang?: string;
  caption?: string;
  /** Reveal transcript button only after checking in Practice mode or in post-exam Summary (never during Mock Exam) */
  allowTranscript?: boolean;
}

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ListeningAudioPlayer: React.FC<ListeningAudioPlayerProps> = ({
  questionId,
  audioUrl,
  audioScript,
  audioLang = 'en-US',
  caption,
  allowTranscript = false,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [rate, setRate] = useState<1 | 0.8>(1);
  const [playCount, setPlayCount] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const hasAudioFile = Boolean(audioUrl && audioUrl.trim().length > 0);
  const hasScript = Boolean(audioScript && audioScript.trim().length > 0);

  const stopSpeechOnly = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const stopAllPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    stopSpeechOnly();
    setIsPlaying(false);
    setCurrentTime(0);
  };

  // When audioUrl changes (different exam/track) or component unmounts, reset audio completely.
  // Keeping this keyed on audioUrl (not questionId) lets students switch freely between
  // Listening Questions 1-5 of the same exam without cutting off the audio track!
  useEffect(() => {
    stopAllPlayback();
    setDuration(0);
    setPlayCount(0);
    setErrorMsg(null);
    return () => {
      stopAllPlayback();
    };
  }, [audioUrl]);

  // When moving to a different question, hide transcript by default and stop WebSpeech if no real audio file
  useEffect(() => {
    setShowTranscript(false);
    setErrorMsg(null);
    if (!hasAudioFile) {
      stopSpeechOnly();
      setIsPlaying(false);
      setCurrentTime(0);
      setPlayCount(0);
    }
  }, [questionId, hasAudioFile]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [rate]);

  if (!hasAudioFile && !hasScript) return null;

  const speakWithWebSpeech = (targetRate: 1 | 0.8) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setErrorMsg('Trình duyệt hiện tại chưa hỗ trợ đọc giọng nói tự động.');
      return;
    }
    const text = audioScript?.trim();
    if (!text) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = audioLang;
    utterance.rate = targetRate;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.toLowerCase() === audioLang.toLowerCase()) ??
      voices.find((v) =>
        v.lang.toLowerCase().startsWith(audioLang.slice(0, 2).toLowerCase()),
      );
    if (preferred) {
      utterance.voice = preferred;
    }

    utterance.onstart = () => {
      setErrorMsg(null);
      setIsPlaying(true);
    };
    utterance.onend = () => {
      setIsPlaying(false);
    };
    utterance.onerror = () => {
      setIsPlaying(false);
    };

    setPlayCount((c) => c + 1);
    window.speechSynthesis.speak(utterance);
  };

  const handleTogglePlayPause = async () => {
    setErrorMsg(null);

    if (hasAudioFile && audioRef.current) {
      const el = audioRef.current;
      if (isPlaying) {
        el.pause();
        setIsPlaying(false);
        return;
      }

      try {
        el.playbackRate = rate;
        const wasAtStartOrEnd =
          el.currentTime <= 0.2 || (el.duration > 0 && el.currentTime >= el.duration - 0.2);
        if (el.duration > 0 && el.currentTime >= el.duration - 0.2) {
          el.currentTime = 0;
          setCurrentTime(0);
        }
        await el.play();
        setIsPlaying(true);
        if (wasAtStartOrEnd) {
          setPlayCount((c) => c + 1);
        }
        return;
      } catch {
        if (hasScript) {
          speakWithWebSpeech(rate);
          return;
        }
        setErrorMsg(
          'Không thể phát tệp âm thanh. Con hãy kiểm tra lại loa hoặc bấm Nghe lại nhé.',
        );
      }
      return;
    }

    if (isPlaying) {
      stopSpeechOnly();
      setIsPlaying(false);
    } else if (hasScript) {
      speakWithWebSpeech(rate);
    }
  };

  const handleReplayFromStart = async () => {
    setErrorMsg(null);
    if (hasAudioFile && audioRef.current) {
      try {
        const el = audioRef.current;
        el.playbackRate = rate;
        el.currentTime = 0;
        setCurrentTime(0);
        await el.play();
        setIsPlaying(true);
        setPlayCount((c) => c + 1);
      } catch {
        setErrorMsg('Không thể phát lại tệp âm thanh.');
      }
    } else if (hasScript) {
      speakWithWebSpeech(rate);
    }
  };

  const handleRewind5s = () => {
    if (!hasAudioFile || !audioRef.current) return;
    const next = Math.max(0, audioRef.current.currentTime - 5);
    audioRef.current.currentTime = next;
    setCurrentTime(next);
  };

  const handleSeek = (nextSec: number) => {
    if (!hasAudioFile || !audioRef.current) return;
    audioRef.current.currentTime = nextSec;
    setCurrentTime(nextSec);
  };

  const handleToggleRate = () => {
    const nextRate: 1 | 0.8 = rate === 1 ? 0.8 : 1;
    setRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
    if (isPlaying && !hasAudioFile && hasScript) {
      speakWithWebSpeech(nextRate);
    }
  };

  const hasStartedAudio = currentTime > 0.2;
  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      role="region"
      aria-label="Khu vực nghe bài thi Tiếng Anh"
      className="rounded-2xl bg-indigo-50/90 border-2 border-indigo-300 p-4 sm:p-5 space-y-3.5"
    >
      {hasAudioFile && (
        <audio
          ref={audioRef}
          src={audioUrl}
          preload="metadata"
          onLoadedMetadata={() => {
            const el = audioRef.current;
            if (el && Number.isFinite(el.duration)) {
              setDuration(el.duration);
            }
          }}
          onDurationChange={() => {
            const el = audioRef.current;
            if (el && Number.isFinite(el.duration)) {
              setDuration(el.duration);
            }
          }}
          onTimeUpdate={() => {
            const el = audioRef.current;
            if (el) {
              setCurrentTime(el.currentTime);
            }
          }}
          onEnded={() => {
            setIsPlaying(false);
            if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
              setCurrentTime(audioRef.current.duration);
            }
          }}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs transition-colors ${
              isPlaying ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white'
            }`}
          >
            {isPlaying ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <Headphones className="w-5 h-5" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-extrabold text-indigo-950 leading-snug">
              {caption?.trim() || 'Phần Nghe hiểu (Listening)'}
            </p>
            <p className="text-xs sm:text-sm font-medium text-indigo-800 mt-0.5">
              {isPlaying
                ? 'Đang phát bài nghe · Con có thể chuyển qua lại Câu 1–5 mà không bị ngắt tiếng'
                : 'Bấm nút Nghe bài nghe bên cạnh để nghe giọng đọc tiếng Anh'}
              {playCount > 0 ? ` · Đã nghe ${playCount} lượt` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void handleTogglePlayPause()}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm sm:text-base font-extrabold text-white transition-colors whitespace-nowrap cursor-pointer ${
              isPlaying
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Tạm dừng</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>
                  {hasAudioFile && hasStartedAudio && currentTime < duration - 0.3
                    ? 'Nghe tiếp'
                    : 'Nghe bài nghe'}
                </span>
              </>
            )}
          </button>

          {hasAudioFile && hasStartedAudio && (
            <>
              <button
                type="button"
                onClick={handleRewind5s}
                title="Tua lùi lại 5 giây"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl border-2 border-indigo-300 bg-white hover:border-indigo-500 text-indigo-900 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
              >
                <Rewind className="w-4 h-4" />
                <span>-5s</span>
              </button>

              <button
                type="button"
                onClick={() => void handleReplayFromStart()}
                title="Phát lại bài nghe từ đầu"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl border-2 border-indigo-300 bg-white hover:border-indigo-500 text-indigo-900 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Từ đầu</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={handleToggleRate}
            className={`min-h-[44px] px-3 py-2 rounded-xl border-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
              rate === 0.8
                ? 'bg-amber-100 border-amber-500 text-amber-950'
                : 'bg-white border-indigo-300 text-indigo-900 hover:border-indigo-500'
            }`}
            title="Chuyển tốc độ đọc bình thường hoặc chậm để dễ nghe hơn"
          >
            {rate === 1 ? '1.0x Chuẩn' : '0.8x Chậm'}
          </button>
        </div>
      </div>

      {/* Interactive Seek Bar + Tabular Duration */}
      {hasAudioFile ? (
        <div className="flex items-center gap-3 pt-0.5">
          <span className="font-mono text-xs sm:text-sm font-bold text-indigo-950 tabular-nums w-12 shrink-0">
            {formatAudioTime(currentTime)}
          </span>
          <div className="relative flex-1 flex items-center">
            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.5}
              value={duration > 0 ? Math.min(currentTime, duration) : 0}
              disabled={duration <= 0}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Thanh tua thời gian bài nghe"
              className="w-full h-2.5 rounded-full accent-indigo-600 cursor-pointer disabled:opacity-50"
            />
          </div>
          <span className="font-mono text-xs sm:text-sm font-bold text-indigo-800 tabular-nums w-12 text-right shrink-0">
            {duration > 0 ? formatAudioTime(duration) : '--:--'}
          </span>
        </div>
      ) : (
        <div className="h-2 w-full rounded-full bg-indigo-200/80 overflow-hidden">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${isPlaying ? 65 : progressPercent}%` }}
          />
        </div>
      )}

      {errorMsg && (
        <p className="text-xs sm:text-sm font-semibold text-rose-700">{errorMsg}</p>
      )}

      {/* Optional Transcript Reveal (Practice Mode After Checking or Summary View Only) */}
      {allowTranscript && hasScript && (
        <div className="pt-1 border-t border-indigo-200/80">
          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-indigo-800 hover:text-indigo-950 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>
              {showTranscript
                ? 'Ẩn lời thoại bài nghe (Tapescript)'
                : 'Xem lời thoại bài nghe (Tapescript)'}
            </span>
            {showTranscript ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {showTranscript && (
            <div className="mt-2.5 rounded-xl bg-white border border-indigo-200 p-3.5 text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line">
              {audioScript}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
