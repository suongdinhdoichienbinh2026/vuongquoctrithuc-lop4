import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Lock, RotateCcw } from 'lucide-react';
import { SubjectId, SubjectMeta } from '../../../types/curriculum';
import { getKingdomTheme } from '../../../game/kingdomThemes';
import { CharacterAvatar } from '../../../game/svg/CharacterAvatar';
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
  toan: 'Số học · Hình học · Giải toán',
  tieng_viet: 'Đọc hiểu · Luyện từ & câu · Viết',
  tieng_anh: 'Nghe · Đọc · Viết · Từ vựng',
  khoa_hoc: 'Tự nhiên · Thí nghiệm · Đời sống',
  lich_su_dia_li: 'Vùng miền · Lịch sử · Di sản',
  cong_nghe: 'Thực hành · Kĩ thuật · Đời sống',
  toan_violympic: 'Đấu trường Violympic',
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
  const hasPracticed = hasStarted || pendingWrong > 0;
  const hasContent =
    counts.questionCount > 0 || counts.examCount > 0 || counts.lessonCount > 0;
  const clampedPercent = Math.max(0, Math.min(100, Math.round(mastery.progressPercent)));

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
      className={`group game-surface-interactive rounded-3xl overflow-hidden bg-white flex flex-col cursor-pointer h-full ${
        isLocked ? 'border-amber-300/80' : ''
      } ${extraClassName}`}
    >
      {/* Kingdom Artwork — Exact 4:3 Fit for Core Sky-Islands, 16:9 for Compact Diorama Row */}
      <div
        className={`relative w-full overflow-hidden bg-sky-100 shrink-0 ${
          compact ? 'aspect-[16/9]' : 'aspect-[4/3]'
        }`}
      >
        <img
          src={subject.imageUrl}
          alt={`Minh họa môn ${subject.name}`}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover object-center ${
            subject.id === 'toan_violympic'
              ? 'group-hover:scale-[1.03]'
              : 'animate-island-float group-hover:scale-[1.05]'
          } transition-transform duration-300 ${
            isLocked ? 'brightness-75 saturate-75' : ''
          }`}
          style={
            subject.id === 'toan_violympic'
              ? undefined
              : { animationDelay: `${idx * 0.45}s` }
          }
        />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />

        {isLocked && (
          <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>Thành viên</span>
          </div>
        )}

        <div
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-xl bg-white/92 backdrop-blur-xs border border-white/95 shadow-sm flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform"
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

      {/* Compact Structured Info Body (~35% height, zero dead whitespace) */}
      <div className="px-4 py-3 flex-1 flex flex-col justify-between gap-2.5">
        <div className="space-y-0.5 min-w-0">
          <p className="text-[13px] sm:text-sm font-bold text-slate-800 leading-snug truncate">
            {curriculumFocus}
          </p>
          <p className="text-xs font-semibold text-slate-500 tabular-nums truncate">
            {hasContent
              ? subject.id === 'toan_violympic' && counts.violympicLevelSummary
                ? `${counts.violympicLevelSummary} · ${counts.examCount.toLocaleString('vi-VN')} bộ đề · ${counts.questionCount.toLocaleString('vi-VN')} câu`
                : `${counts.examCount.toLocaleString('vi-VN')} bộ đề · ${counts.lessonCount.toLocaleString('vi-VN')} bài học · ${counts.questionCount.toLocaleString('vi-VN')} câu`
              : 'Đang cập nhật câu hỏi'}
          </p>
        </div>

        {/* Fixed-height slim progress strip (aligned identically across all 6 cards) */}
        <div className="space-y-1.5 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
            {hasStarted ? (
              <>
                <span className="font-semibold text-slate-600">Tiến độ</span>
                <span className="font-bold text-slate-900">
                  {clampedPercent}%
                  {mastery.bestPercent > 0 && (
                    <span className="font-semibold text-slate-500">
                      {' '}
                      · Cao nhất{' '}
                      <span className="font-bold text-slate-800">
                        {mastery.bestPercent}%
                      </span>
                    </span>
                  )}
                </span>
              </>
            ) : pendingWrong > 0 ? (
              <>
                <span className="font-semibold text-amber-800">Đang ôn luyện</span>
                <span className="font-bold text-rose-700">
                  Có {pendingWrong.toLocaleString('vi-VN')} câu cần ôn
                </span>
              </>
            ) : (
              <>
                <span className="font-semibold text-slate-500">Tiến độ</span>
                <span className="font-semibold text-slate-500">
                  Sẵn sàng khám phá
                </span>
              </>
            )}
          </div>

          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            {hasStarted ? (
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${subject.accentBgClass}`}
                style={{ width: `${Math.max(clampedPercent > 0 ? 6 : 0, clampedPercent)}%` }}
              />
            ) : pendingWrong > 0 ? (
              <div className="h-full w-[8%] rounded-full bg-amber-400 transition-all duration-500" />
            ) : null}
          </div>
        </div>

        {/* Fixed-height Action Footer */}
        <div className="flex items-center justify-between gap-2 min-h-[34px]">
          {!isLocked && canOpenValley && pendingWrong > 0 ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                audioManager.play('click');
                onOpenValley(subject.id);
              }}
              className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200/90 text-xs font-extrabold text-rose-800 whitespace-nowrap cursor-pointer transition-colors tabular-nums"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>Ôn {pendingWrong.toLocaleString('vi-VN')} câu sai</span>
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
              className={`inline-flex items-center gap-1 text-sm font-extrabold ${subject.accentTextClass} group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0`}
            >
              <span>{hasPracticed ? 'Học tiếp' : 'Vào học'}</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};
