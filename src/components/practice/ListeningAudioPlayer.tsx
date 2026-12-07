import React, { useEffect, useRef, useState } from 'react';
import { Headphones, Play, Square, RotateCcw, FileText, ChevronDown, ChevronUp } from 'lucide-react';

interface ListeningAudioPlayerProps {
  questionId: string;
  audioUrl?: string;
  audioScript?: string;
  audioLang?: string;
  caption?: string;
  /** Reveal transcript button only after checking in Practice mode (never during Mock Exam) */
  allowTranscript?: boolean;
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
  const [progressPercent, setProgressPercent] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const hasAudioFile = Boolean(audioUrl && audioUrl.trim().length > 0);
  const hasScript = Boolean(audioScript && audioScript.trim().length > 0);

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setProgressPercent(0);
  };

  // Reset state & stop any ongoing audio when moving to a different question
  useEffect(() => {
    stopPlayback();
    setPlayCount(0);
    setShowTranscript(false);
    setErrorMsg(null);
    return () => {
      stopPlayback();
    };
  }, [questionId, audioUrl, audioScript]);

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
      voices.find((v) => v.lang.toLowerCase().startsWith(audioLang.slice(0, 2).toLowerCase()));
    if (preferred) {
      utterance.voice = preferred;
    }

    utterance.onstart = () => {
      setErrorMsg(null);
      setIsPlaying(true);
      setProgressPercent(35);
    };
    utterance.onend = () => {
      setIsPlaying(false);
      setProgressPercent(100);
    };
    utterance.onerror = () => {
      setIsPlaying(false);
      setProgressPercent(0);
    };

    setPlayCount((c) => c + 1);
    window.speechSynthesis.speak(utterance);
  };

  const handleTogglePlay = async () => {
    setErrorMsg(null);
    if (isPlaying) {
      stopPlayback();
      return;
    }

    if (hasAudioFile && audioRef.current) {
      try {
        audioRef.current.playbackRate = rate;
        audioRef.current.currentTime = 0;
        await audioRef.current.play();
        setIsPlaying(true);
        setPlayCount((c) => c + 1);
        return;
      } catch {
        if (hasScript) {
          speakWithWebSpeech(rate);
          return;
        }
        setErrorMsg('Không thể phát tệp âm thanh. Con hãy kiểm tra lại đường dẫn audio.');
      }
    } else if (hasScript) {
      speakWithWebSpeech(rate);
    }
  };

  const handleToggleRate = () => {
    const nextRate: 1 | 0.8 = rate === 1 ? 0.8 : 1;
    setRate(nextRate);
    if (isPlaying && !hasAudioFile && hasScript) {
      speakWithWebSpeech(nextRate);
    }
  };

  return (
    <div className="rounded-2xl bg-indigo-50/90 border-2 border-indigo-300 p-4 sm:p-5 space-y-3.5">
      {hasAudioFile && (
        <audio
          ref={audioRef}
          src={audioUrl}
          preload="metadata"
          onTimeUpdate={() => {
            const el = audioRef.current;
            if (el && el.duration > 0) {
              setProgressPercent(Math.min(100, Math.round((el.currentTime / el.duration) * 100)));
            }
          }}
          onEnded={() => {
            setIsPlaying(false);
            setProgressPercent(100);
          }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm sm:text-base font-extrabold text-indigo-950">
              {caption?.trim() || 'Bài thi nghe (Listening)'}
            </p>
            <p className="text-xs sm:text-sm font-medium text-indigo-800">
              Bấm nút Nghe để phát đoạn hội thoại hoặc câu hỏi tiếng Anh
              {playCount > 0 ? ` · Đã nghe ${playCount} lần` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleTogglePlay()}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm sm:text-base font-bold text-white transition-colors cursor-pointer ${
              isPlaying
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isPlaying ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                <span>Dừng</span>
              </>
            ) : (
              <>
                {playCount > 0 ? (
                  <RotateCcw className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
                <span>{playCount > 0 ? 'Nghe lại' : 'Nghe ngay'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleRate}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              rate === 0.8
                ? 'bg-amber-100 border-amber-500 text-amber-950'
                : 'bg-white border-indigo-300 text-indigo-900 hover:border-indigo-500'
            }`}
            title="Chuyển đổi tốc độ đọc bình thường hoặc chậm hơn để dễ nghe"
          >
            Tốc độ: {rate === 1 ? '1.0x (Chuẩn)' : '0.8x (Chậm)'}
          </button>
        </div>
      </div>

      {/* Visual Playback Bar */}
      <div className="h-2 w-full rounded-full bg-indigo-200/80 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isPlaying ? 'bg-indigo-600 animate-pulse' : 'bg-indigo-500'
          }`}
          style={{ width: `${isPlaying ? Math.max(25, progressPercent) : progressPercent}%` }}
        />
      </div>

      {errorMsg && (
        <p className="text-xs sm:text-sm font-semibold text-rose-700">{errorMsg}</p>
      )}

      {/* Optional Transcript Reveal (Practice Mode After Checking Only) */}
      {allowTranscript && hasScript && (
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-indigo-800 hover:text-indigo-950 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>{showTranscript ? 'Ẩn lời thoại bài nghe' : 'Xem lời thoại bài nghe (Transcript)'}</span>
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
