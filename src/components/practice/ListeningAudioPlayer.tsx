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

export interface SpokenScriptTurn {
  text: string;
  speaker: 'narrator' | 'male' | 'female';
}

const NOVELTY_VOICE_BLACKLIST = [
  'albert',
  'bad news',
  'bahh',
  'bells',
  'boing',
  'bubbles',
  'cellos',
  'eddy',
  'flo',
  'fred',
  'good news',
  'grandma',
  'grandpa',
  'jester',
  'junior',
  'kathy',
  'organ',
  'ralph',
  'reed',
  'rocko',
  'sandy',
  'shelley',
  'superstar',
  'trinoids',
  'whisper',
  'wobble',
  'zarvox',
  'espeak',
];

const PREFERRED_ENGLISH_VOICE_PATTERNS = [
  /^google us english$/i,
  /^google uk english female$/i,
  /^google uk english male$/i,
  /microsoft aria/i,
  /microsoft jenny/i,
  /microsoft libby/i,
  /microsoft sonia/i,
  /microsoft guy/i,
  /microsoft zira/i,
  /^samantha$/i,
  /^karen$/i,
  /^daniel$/i,
  /^moira$/i,
  /^serena$/i,
  /^tessa$/i,
  /^ava$/i,
  /^allison$/i,
  /^nicky$/i,
  /^aaron$/i,
  /^alex$/i,
];

function isNoveltyVoice(voice: Pick<SpeechSynthesisVoice, 'name'>): boolean {
  const lower = voice.name.toLowerCase();
  return NOVELTY_VOICE_BLACKLIST.some((blocked) => lower.includes(blocked));
}

/**
 * Picks a clear, natural-sounding English voice for primary-school listening exercises,
 * avoiding macOS/iOS novelty voices (Albert, Bubbles, Bells, Zarvox...) and non-English voices.
 */
export function pickNaturalEnglishVoice(
  voices: readonly SpeechSynthesisVoice[],
  preferredLang = 'en-US',
): SpeechSynthesisVoice | undefined {
  if (!voices.length) return undefined;

  const langPrefix = preferredLang.slice(0, 2).toLowerCase() || 'en';
  const englishVoices = voices.filter(
    (v) => v.lang.toLowerCase().startsWith(langPrefix) && !isNoveltyVoice(v),
  );
  if (!englishVoices.length) {
    return voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
  }

  for (const pattern of PREFERRED_ENGLISH_VOICE_PATTERNS) {
    const matched = englishVoices.find((v) => pattern.test(v.name));
    if (matched) return matched;
  }

  const exactLang = englishVoices.find(
    (v) => v.lang.toLowerCase() === preferredLang.toLowerCase(),
  );
  if (exactLang) return exactLang;

  const usOrGb = englishVoices.find((v) => /^en-(us|gb)$/i.test(v.lang));
  return usOrGb ?? englishVoices[0];
}

/**
 * Splits raw listening scripts into natural spoken turns while stripping speaker labels
 * ("Boy:", "Girl:", "Man:", "Woman:", "A:", "B:") so TTS never reads labels aloud.
 */
export function buildSpokenScriptTurns(script: string): SpokenScriptTurn[] {
  const raw = script.trim();
  if (!raw) return [];

  // Insert clean line breaks before dialogue speaker labels so single-line scripts split cleanly
  const normalized = raw
    .replace(/\r\n/g, '\n')
    .replace(
      /(?:^|\s)(Boy|Girl|Man|Woman|Teacher|Student|Speaker\s*\d+|A|B):\s*/gi,
      '\n$1: ',
    );

  const lines = normalized
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const turns: SpokenScriptTurn[] = [];
  for (const line of lines) {
    const labelMatch = line.match(
      /^(Boy|Girl|Man|Woman|Teacher|Student|Speaker\s*\d+|A|B):\s*(.+)$/i,
    );
    if (labelMatch) {
      const role = labelMatch[1].toLowerCase();
      const spokenText = labelMatch[2].trim();
      if (!spokenText) continue;
      const speaker: SpokenScriptTurn['speaker'] =
        role === 'boy' || role === 'man' || role === 'a'
          ? 'male'
          : role === 'girl' || role === 'woman' || role === 'b'
            ? 'female'
            : 'narrator';
      turns.push({ text: spokenText, speaker });
    } else {
      turns.push({ text: line, speaker: 'narrator' });
    }
  }

  return turns;
}

function waitForSpeechVoices(timeoutMs = 450): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return Promise.resolve([]);
  }
  const existing = window.speechSynthesis.getVoices();
  if (existing.length > 0) return Promise.resolve(existing);

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener?.('voiceschanged', handleChange);
      resolve(window.speechSynthesis.getVoices());
    };
    const handleChange = () => finish();
    window.speechSynthesis.addEventListener?.('voiceschanged', handleChange);
    window.setTimeout(finish, timeoutMs);
  });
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
  const speechSessionRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [rate, setRate] = useState<1 | 0.8>(1);
  const [playCount, setPlayCount] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speechProgress, setSpeechProgress] = useState(0);
  const [showNativeFallback, setShowNativeFallback] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const hasAudioFile = Boolean(audioUrl && audioUrl.trim().length > 0);
  const hasScript = Boolean(audioScript && audioScript.trim().length > 0);

  const stopSpeechOnly = () => {
    speechSessionRef.current += 1;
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
    setSpeechProgress(0);
  };

  // When audioUrl changes (different exam/track) or component unmounts, reset audio completely.
  // Keeping this keyed on audioUrl (not questionId) lets students switch freely between
  // Listening Questions 1-5 of the same exam without cutting off the audio track!
  useEffect(() => {
    stopAllPlayback();
    setDuration(0);
    setPlayCount(0);
    setShowNativeFallback(false);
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
      setSpeechProgress(0);
      setPlayCount(0);
    }
  }, [questionId, audioScript, hasAudioFile]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [rate]);

  if (!hasAudioFile && !hasScript) return null;

  const speakWithWebSpeech = async (targetRate: 1 | 0.8) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setErrorMsg('Trình duyệt hiện tại chưa hỗ trợ đọc giọng nói tự động.');
      return;
    }
    const turns = buildSpokenScriptTurns(audioScript ?? '');
    if (!turns.length) return;

    const sessionId = speechSessionRef.current + 1;
    speechSessionRef.current = sessionId;
    window.speechSynthesis.cancel();

    const voices = await waitForSpeechVoices();
    if (speechSessionRef.current !== sessionId) return;

    const voice = pickNaturalEnglishVoice(voices, audioLang);
    setErrorMsg(null);
    setIsPlaying(true);
    setSpeechProgress(6);
    setPlayCount((c) => c + 1);

    const speakTurn = (index: number) => {
      if (speechSessionRef.current !== sessionId) return;
      if (index >= turns.length) {
        setIsPlaying(false);
        setSpeechProgress(100);
        return;
      }

      const turn = turns[index];
      const utterance = new SpeechSynthesisUtterance(turn.text);
      utterance.lang = voice?.lang || audioLang;
      utterance.rate = targetRate;
      utterance.pitch = turn.speaker === 'female' ? 1.06 : turn.speaker === 'male' ? 0.94 : 1;
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => {
        if (speechSessionRef.current !== sessionId) return;
        setIsPlaying(true);
        setSpeechProgress(Math.round(((index + 0.35) / turns.length) * 100));
      };
      utterance.onend = () => {
        if (speechSessionRef.current !== sessionId) return;
        setSpeechProgress(Math.round(((index + 1) / turns.length) * 100));
        window.setTimeout(() => speakTurn(index + 1), 240);
      };
      utterance.onerror = () => {
        if (speechSessionRef.current !== sessionId) return;
        setIsPlaying(false);
        setErrorMsg('Không thể phát giọng đọc tiếng Anh trên trình duyệt này.');
      };

      window.speechSynthesis.speak(utterance);
    };

    speakTurn(0);
  };

  const playRealAudioFile = async (restartFromStart: boolean) => {
    const el = audioRef.current;
    if (!el) return;
    setErrorMsg(null);

    try {
      el.playbackRate = rate;
      const wasAtStartOrEnd =
        restartFromStart ||
        el.currentTime <= 0.2 ||
        (el.duration > 0 && el.currentTime >= el.duration - 0.2);
      if (restartFromStart || (el.duration > 0 && el.currentTime >= el.duration - 0.2)) {
        el.currentTime = 0;
        setCurrentTime(0);
      }
      await el.play();
      setIsPlaying(true);
      setShowNativeFallback(false);
      if (wasAtStartOrEnd) {
        setPlayCount((c) => c + 1);
      }
    } catch {
      // Retry once after reloading stream (handles mobile buffering / stalled metadata);
      // NEVER silently fall back to WebSpeech when a studio recording exists!
      try {
        el.load();
        el.playbackRate = rate;
        await el.play();
        setIsPlaying(true);
        setShowNativeFallback(false);
        setPlayCount((c) => c + 1);
      } catch {
        setIsPlaying(false);
        setShowNativeFallback(true);
        setErrorMsg(
          'Trình duyệt đang tạm chặn phát nhanh. Con hãy bấm nút phát ở thanh âm thanh bên dưới nhé.',
        );
      }
    }
  };

  const handleTogglePlayPause = async () => {
    setErrorMsg(null);

    if (hasAudioFile && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        return;
      }
      await playRealAudioFile(false);
      return;
    }

    if (isPlaying) {
      stopSpeechOnly();
      setIsPlaying(false);
    } else if (hasScript) {
      await speakWithWebSpeech(rate);
    }
  };

  const handleReplayFromStart = async () => {
    setErrorMsg(null);
    if (hasAudioFile && audioRef.current) {
      await playRealAudioFile(true);
    } else if (hasScript) {
      await speakWithWebSpeech(rate);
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
      void speakWithWebSpeech(nextRate);
    }
  };

  const hasStartedAudio = currentTime > 0.2;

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
          preload="auto"
          playsInline
          controls={showNativeFallback}
          className={showNativeFallback ? 'w-full rounded-xl' : 'hidden'}
          onPlay={() => {
            setIsPlaying(true);
            setErrorMsg(null);
          }}
          onPause={() => {
            setIsPlaying(false);
          }}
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
          onError={() => {
            setIsPlaying(false);
            setShowNativeFallback(true);
            setErrorMsg(
              'Không tải được tệp âm thanh gốc. Con hãy kiểm tra kết nối mạng rồi bấm phát lại nhé.',
            );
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
                ? hasAudioFile
                  ? 'Đang phát tệp ghi âm gốc · Con có thể nghe lại bất cứ lúc nào'
                  : 'Đang đọc bài nghe giọng tiếng Anh chuẩn'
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
            style={{ width: `${speechProgress}%` }}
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
