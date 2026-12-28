import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Lock, RotateCcw, Sparkles } from 'lucide-react';
import { SubjectId, SubjectMeta } from '../../../types/curriculum';
import { getKingdomTheme } from '../../../game/kingdomThemes';
import { CharacterAvatar } from '../../../game/svg/CharacterAvatar';
import { GameProgressBar } from '../../../game/ui/GameDesignSystem';
import { audioManager } from '../../../game/audioManager';

export interface SubjectCardCounts {
  examCount: number;
  topicCount: number;
  lessonCount: number;
  questionCount: number;
  violympicLevelSummary?: string;
}

export interface SubjectCardMastery {
  completedCount: number;
  bestPercent: number;
  progressPercent: number;
}

const SUBJECT_CURRICULUM_FOCUS: Partial<Record<SubjectId, string>> = {
  toan: 'Kết nối tri thức · Số học · Hình học · Giải toán',
  tieng_viet: 'Kết nối tri thức · Đọc hiểu · Luyện từ & câu · Viết',
  tieng_anh: 'Global Success & Cambridge · Nghe · Đọc · Viết · Từ vựng',
  khoa_hoc: 'GDPT 2018 · Tự nhiên · Thí nghiệm · Đời sống',
  lich_su_dia_li: 'GDPT 2018 · Vùng miền · Lịch sử · Di sản',
  cong_nghe: 'GDPT 2018 · Thực hành · Kĩ thuật · Đời sống',
  toan_violympic: 'Đấu trường Violympic · Cấp trường · Cấp Phường/xã',
};

interface SubjectIslandCardProps {
  subject: SubjectMeta;
  idx: number;
  counts: SubjectCardCounts;
  mastery: SubjectCardMastery;
  pendingWrong: number;
  isLocked: boolean;
  canOpenValley: boolean;
  reduceMotion: boolean;
  compact?: boolean;
  extraClassName?: string;
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenValley: (subjectId: SubjectId) => void;
  onRequireMember?: (label: string) => void;
}

export const SubjectIslandCard: React.FC<SubjectIslandCardProps> = ({
  subject,
  idx,
  counts,
  mastery,
  pendingWrong,
  isLocked,
  canOpenValley,
  reduceMotion,
  compact = false,
  extraClassName = '',
  onSelectSubject,
  onOpenValley,
  onRequireMember,
}) => {
  const theme = getKingdomTheme(subject.id);
  const curriculumFocus =
    SUBJECT_CURRICULUM_FOCUS[subject.id] ?? subject.description;
  const hasStarted = mastery.completedCount > 0 || mastery.progressPercent > 0;
  const hasContent =
    counts.questionCount > 0 || counts.examCount > 0 || counts.lessonCount > 0;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: Math.min(idx * 0.03, 0.18) }}
      onClick={() => {
        if (isLocked) {
          audioManager.play('click');
          onRequireMember?.(`${subject.islandName} (${subject.name})`);
          return;
        }
        onSelectSubject(subject.id);
      }}
      className={`group game-surface-interactive rounded-3xl overflow-hidden flex flex-col cursor-pointer h-full ${
        isLocked ? 'border-amber-300/80' : ''
      } ${extraClassName}`}
    >
      {/* Kingdom Visual Header — Balanced Compact Height */}
      <div
        className={`relative overflow-hidden bg-sky-100 shrink-0 ${
          compact ? 'h-32 sm:h-36' : 'h-36 sm:h-40'
        }`}
      >
        <img
          src={subject.imageUrl}
          alt={`Minh họa môn ${subject.name}`}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover animate-island-float group-hover:scale-[1.04] transition-transform duration-300 ${
            isLocked ? 'brightness-75 saturate-75' : ''
          }`}
          style={{ animationDelay: `${idx * 0.45}s` }}
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/88 via-slate-950/45 to-transparent" />

        {isLocked && (
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>Thành viên</span>
          </div>
        )}

        <div
          className="absolute top-2.5 right-2.5 w-11 h-11 rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white shadow-md flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
          title={`Nhân vật dẫn đường môn ${subject.name}`}
        >
          <CharacterAvatar
            character={theme.guideCharacter}
            mood="greeting"
            size="xs"
            animated={false}
          />
        </div>

        <div className="absolute bottom-2.5 left-4 right-4 text-white">
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-tight drop-shadow-xs">
            {subject.name}
          </h3>
        </div>
      </div>

      {/* Crisp Structured Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug line-clamp-2">
            {curriculumFocus}
          </p>
          <p className="text-xs font-semibold text-slate-500 tabular-nums">
            {hasContent
              ? subject.id === 'toan_violympic' && counts.violympicLevelSummary
                ? `${counts.violympicLevelSummary} · ${counts.examCount} bộ đề · ${counts.questionCount} câu`
                : `${counts.examCount} bộ đề · ${counts.lessonCount} bài học · ${counts.questionCount} câu`
              : 'Đang cập nhật câu hỏi'}
          </p>
        </div>

        <div className="space-y-2.5 pt-2.5 border-t border-slate-100">
          {hasStarted ? (
            <GameProgressBar
              percent={mastery.progressPercent}
              barClassName={subject.accentBgClass}
              label="Tiến độ"
              valueText={`${mastery.progressPercent}%${mastery.bestPercent > 0 ? ` · Cao nhất ${mastery.bestPercent}%` : ''}`}
            />
          ) : (
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>Chưa bắt đầu · Sẵn sàng khám phá</span>
            </p>
          )}

          <div className="flex items-center justify-between gap-2 pt-0.5">
            {!isLocked && canOpenValley && pendingWrong > 0 ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  audioManager.play('click');
                  onOpenValley(subject.id);
                }}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs sm:text-sm font-extrabold text-rose-800 whitespace-nowrap cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Ôn {pendingWrong} câu sai</span>
              </button>
            ) : (
              <span aria-hidden="true" />
            )}

            {isLocked ? (
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-amber-800 whitespace-nowrap shrink-0">
                <Lock className="w-3.5 h-3.5" />
                <span>Dành cho thành viên</span>
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1 text-sm sm:text-[15px] font-extrabold ${subject.accentTextClass} group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0`}
              >
                <span>{hasStarted ? 'Học tiếp' : 'Vào học'}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};
