import React, { useMemo } from 'react';
import { ArrowLeft, Headphones, Sparkles, Volume2 } from 'lucide-react';
import { ALL_QUESTIONS, QUESTION_MAP } from '../../data/questionBank';
import { ListeningAudioPlayer } from '../practice/ListeningAudioPlayer';
import { parsePromptDisplay } from '../../utils/questionDisplay';

interface QrListeningPageProps {
  questionId: string;
  onBackToApp: () => void;
}

/**
 * Standalone mobile-first English Listening Player opened when a student or parent
 * scans a printed QR code (`/?listen=<questionId>`).
 * - Zero login friction, zero Firestore calls, zero answer spoilers.
 * - Supports both real `.wav` audio files and Web Speech TTS (`audioScript`).
 */
export const QrListeningPage: React.FC<QrListeningPageProps> = ({
  questionId,
  onBackToApp,
}) => {
  const question = QUESTION_MAP[questionId];

  const relatedTrackQuestions = useMemo(() => {
    if (!question) return [];
    const audioUrl = question.audioUrl?.trim();
    if (audioUrl) {
      return ALL_QUESTIONS.filter((q) => q.audioUrl?.trim() === audioUrl);
    }
    return [question];
  }, [question]);

  const hasAudio = Boolean(
    question && (question.audioUrl?.trim() || question.audioScript?.trim()),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-50 to-cyan-50 px-4 py-6 sm:py-10 flex flex-col items-center justify-center">
      <div className="w-full max-w-xl rounded-3xl bg-white border-2 border-indigo-200 shadow-xl overflow-hidden">
        {/* Joyful Primary-School Header Banner */}
        <div
          className="px-6 py-6 text-white relative overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, #4F46E5 0%, #0284C7 62%, #06B6D4 100%)',
          }}
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-xs px-3 py-1 text-xs font-extrabold tracking-wide uppercase">
              <Headphones className="w-3.5 h-3.5" />
              <span>English Grade 4 · Listening QR</span>
            </span>
            <button
              type="button"
              onClick={onBackToApp}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 hover:bg-white/30 px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Vào trang học</span>
            </button>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Góc Nghe Tiếng Anh Lớp 4
          </h1>
          <p className="text-indigo-50 text-sm sm:text-base font-medium mt-1.5">
            Con bấm nút phát bên dưới, lắng nghe thật kỹ và khoanh đáp án vào phiếu giấy nhé!
          </p>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {!question || !hasAudio ? (
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-5 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <Volume2 className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-extrabold text-amber-950">
                Không tìm thấy bài nghe này
              </h2>
              <p className="text-sm text-amber-900 leading-relaxed">
                Mã QR này có thể đã cũ hoặc câu hỏi không có tệp âm thanh. Con hãy quay lại ứng dụng để chọn đúng đề luyện tập nhé.
              </p>
              <button
                type="button"
                onClick={onBackToApp}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 text-sm font-extrabold transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Mở ứng dụng Học tập Lớp 4</span>
              </button>
            </div>
          ) : (
            <>
              {/* Audio Player — allowTranscript=false so printed exam stays spoiler-free */}
              <ListeningAudioPlayer
                questionId={question.id}
                audioUrl={question.audioUrl}
                audioScript={question.audioScript}
                audioLang={question.audioLang || 'en-US'}
                caption={
                  relatedTrackQuestions.length > 1
                    ? `Bài nghe dùng chung cho ${relatedTrackQuestions.length} câu hỏi trên phiếu`
                    : 'Bài nghe tiếng Anh cho câu hỏi trên phiếu'
                }
                allowTranscript={false}
              />

              {/* Helpful listening tips for Grade 4 students */}
              <div className="rounded-2xl bg-sky-50/80 border border-sky-200 p-4 space-y-2">
                <p className="text-sm font-extrabold text-sky-950 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Mẹo nghe đạt điểm cao:</span>
                </p>
                <ul className="text-sm text-sky-900 space-y-1.5 list-disc pl-5 leading-relaxed">
                  <li>
                    Đọc lướt câu hỏi và tranh minh họa trên phiếu giấy trước khi bấm{' '}
                    <strong>Nghe bài nghe</strong>.
                  </li>
                  <li>
                    Nếu giọng đọc hơi nhanh, con bấm nút <strong>0.8x Chậm</strong> để nghe rõ từng từ nhé.
                  </li>
                  <li>
                    Có thể bấm <strong>-5s</strong> hoặc <strong>Từ đầu</strong> để nghe lại đoạn chưa kịp nghe.
                  </li>
                </ul>
              </div>

              {/* Clean prompt preview (zero answers revealed) */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {relatedTrackQuestions.length > 1
                    ? `Nội dung ${relatedTrackQuestions.length} câu dùng chung bài nghe này`
                    : 'Câu hỏi tương ứng trên phiếu'}
                </p>
                <div className="space-y-2">
                  {relatedTrackQuestions.map((item, idx) => {
                    const { cleanPrompt } = parsePromptDisplay(item.prompt);
                    return (
                      <div
                        key={item.id}
                        className="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed"
                      >
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-100 text-indigo-800 font-extrabold text-xs shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="font-medium">{cleanPrompt}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
