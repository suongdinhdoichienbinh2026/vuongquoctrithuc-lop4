import React from 'react';
import {
  Lock,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ClipboardCheck,
} from 'lucide-react';
import { Question, QuestionGradeResult } from '../../types/curriculum';

interface HintAndRubricDeckProps {
  question: Question;
  canUnlockHint: boolean;
  unlockedHintLevel: number; // 0, 1, 2, 3
  isChecked: boolean;
  gradeResult?: QuestionGradeResult;
  onUnlockNextHint: () => void;
  showRubric?: boolean;
}

export const HintAndRubricDeck: React.FC<HintAndRubricDeckProps> = ({
  question,
  canUnlockHint,
  unlockedHintLevel,
  isChecked,
  gradeResult,
  onUnlockNextHint,
  showRubric = true,
}) => {
  const hintItems = [
    { level: 1, title: 'Bước 1: Định hướng & nhận diện', text: question.hints.step1 },
    { level: 2, title: 'Bước 2: Phương pháp & công thức', text: question.hints.step2 },
    { level: 3, title: 'Bước 3: Lời giải chi tiết', text: question.hints.step3 },
  ];

  return (
    <div className="space-y-4">
      {/* 1. 3-Step Locked Hint Engine */}
      <div className="rounded-2xl bg-amber-50/50 border-2 border-amber-200 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            {canUnlockHint ? (
              <Lightbulb className="w-4 h-4 text-amber-600" />
            ) : (
              <Lock className="w-4 h-4 text-slate-600" />
            )}
            <h3 className="font-display font-bold text-slate-900 text-base">
              Hướng dẫn giải 3 bước
            </h3>
          </div>
          <span className="text-xs sm:text-sm font-mono font-bold text-amber-900 tabular-nums">
            {unlockedHintLevel}/3
          </span>
        </div>

        {!canUnlockHint ? (
          <p className="text-sm text-slate-700 leading-relaxed">
            Con hãy thử chọn hoặc nhập câu trả lời trước để rèn tư duy độc lập. Sau khi bắt đầu làm bài, hệ thống sẽ mở khóa từng bước gợi ý!
          </p>
        ) : (
          <div className="space-y-2.5">
            {hintItems.map((h) => {
              const isRevealed = unlockedHintLevel >= h.level;
              if (!isRevealed) return null;
              return (
                <div
                  key={h.level}
                  className="reading-paper-surface rounded-xl p-3.5 text-sm sm:text-base leading-relaxed"
                >
                  <p className="font-bold text-amber-950 mb-0.5">{h.title}</p>
                  <p className="text-slate-800">{h.text}</p>
                </div>
              );
            })}

            {unlockedHintLevel < 3 ? (
              <button
                type="button"
                onClick={onUnlockNextHint}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm sm:text-base font-bold game-btn-amber cursor-pointer"
              >
                {unlockedHintLevel === 0
                  ? 'Mở gợi ý Bước 1 (Định hướng)'
                  : unlockedHintLevel === 1
                    ? 'Mở gợi ý Bước 2 (Phương pháp)'
                    : 'Mở gợi ý Bước 3 (Lời giải chi tiết)'}
              </button>
            ) : (
              <p className="text-xs sm:text-sm font-semibold text-slate-600 text-center">
                Đã hiển thị đầy đủ cả 3 bước hướng dẫn giải.
              </p>
            )}
          </div>
        )}
      </div>

      {/* 2. Per-Item Rubric & Grading Breakdown — CHỈ HIỂN THỊ SAU KHI NHẤN KIỂM TRA */}
      {showRubric && isChecked && gradeResult && (
        <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-sky-700" />
              <h3 className="font-display font-bold text-slate-900 text-base">
                Hướng dẫn chấm điểm
              </h3>
            </div>
            <span className="font-mono text-sm font-bold text-sky-800 tabular-nums">
              {gradeResult.earnedPoints}/{gradeResult.maxPoints} đ
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-800 leading-relaxed mb-3">
            {question.rubricGuide}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2.5 border-t border-slate-200">
            {gradeResult.items.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl p-3 border text-sm ${
                  item.isCorrect
                    ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                    : 'bg-rose-50/80 border-rose-300 text-rose-950'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-bold flex items-center gap-1.5">
                    {item.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-700 shrink-0" />
                    )}
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono font-bold tabular-nums shrink-0">
                    {item.earned}/{item.max}đ
                  </span>
                </div>
                <p className="text-slate-800">
                  Bài làm: <span className="font-semibold">{item.userDisplay}</span>
                </p>
                {!item.isCorrect && (
                  <p className="text-emerald-900 mt-0.5">
                    Đáp án đúng: <span className="font-bold">{item.expectedDisplay}</span>
                  </p>
                )}
                {item.note && (
                  <p className="text-slate-700 mt-0.5 italic">{item.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
