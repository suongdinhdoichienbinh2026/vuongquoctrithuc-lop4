import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Play,
  Compass,
  Award,
  RotateCcw,
  Mountain,
} from 'lucide-react';
import { TRAINING_VALLEY_HERO_URL, WORLD_MAP_BACKDROP_URL } from '../../data/subjects';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { SavedSession, SubjectId, SubjectMeta } from '../../types/curriculum';
import { WrongBankStats } from '../../utils/wrongQuestionBank';

interface WorldMapHomeProps {
  sessions: SavedSession[];
  wrongBankStats: WrongBankStats;
  onSelectSubject: (subjectId: SubjectId) => void;
  onResumeSession: (session: SavedSession) => void;
  onOpenCatalog: () => void;
  onOpenValley: (subjectId?: SubjectId) => void;
  onOpenProgress: () => void;
}

export const WorldMapHome: React.FC<WorldMapHomeProps> = ({
  sessions,
  wrongBankStats,
  onSelectSubject,
  onResumeSession,
  onOpenCatalog,
  onOpenValley,
  onOpenProgress,
}) => {
  const [valleyImgFailed, setValleyImgFailed] = useState(false);
  const {
    subjects: SUBJECTS,
    exams: EXAMS,
    topics: TOPICS,
    lessons: LESSONS,
    getExamsBySubject,
    getLessonsBySubject,
    getQuestionsBySubject,
    getTopicsBySubject,
  } = useSharedCurriculum();

  const latestDraft = sessions.find((s) => s.status === 'in_progress');
  const draftCount = sessions.filter((s) => s.status === 'in_progress').length;
  const completedSessions = sessions.filter((s) => s.status === 'completed');
  const perfectCount = completedSessions.filter((s) => s.accuracyPercent === 100).length;

  // Separate standard curriculum islands (6 islands -> balanced 3x2 grid) from the Violympic Arena island
  // so Violympic pairs side-by-side with Thung lũng Rèn luyện in the Challenge & Training Zone (zero orphan gaps!)
  const arenaSubject = SUBJECTS.find((s) => s.id === 'toan_violympic') ?? null;
  const coreSubjects = arenaSubject
    ? SUBJECTS.filter((s) => s.id !== 'toan_violympic')
    : SUBJECTS;

  const getSubjectMastery = (subjectId: SubjectId) => {
    const subjCompleted = completedSessions.filter((s) => s.subjectId === subjectId);
    const uniqueTargets = new Set(subjCompleted.map((s) => s.targetId));
    const totalTargets =
      getExamsBySubject(subjectId).length +
      getTopicsBySubject(subjectId).length +
      getLessonsBySubject(subjectId).length;
    const bestPercent =
      subjCompleted.length > 0
        ? Math.max(...subjCompleted.map((s) => s.accuracyPercent))
        : 0;
    const progressPercent =
      totalTargets > 0
        ? Math.min(100, Math.round((uniqueTargets.size / totalTargets) * 100))
        : 0;
    return {
      completedCount: subjCompleted.length,
      bestPercent,
      progressPercent,
    };
  };

  const renderIslandCard = (
    subject: SubjectMeta,
    idx: number,
    options?: { artworkHeightClass?: string; extraClassName?: string },
  ) => {
    const mastery = getSubjectMastery(subject.id);
    const examCount = getExamsBySubject(subject.id).length;
    const topicCount = getTopicsBySubject(subject.id).length;
    const lessonCount = getLessonsBySubject(subject.id).length;
    const questionCount = getQuestionsBySubject(subject.id).length;
    const pendingWrong = wrongBankStats.bySubject[subject.id]?.pending ?? 0;

    return (
      <motion.article
        key={subject.id}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: idx * 0.04 }}
        onClick={() => onSelectSubject(subject.id)}
        className={`group game-surface rounded-3xl overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 transition-transform duration-200 h-full ${
          options?.extraClassName ?? ''
        }`}
      >
        {/* 3D Diorama Island Artwork */}
        <div
          className={`relative overflow-hidden bg-sky-100 shrink-0 ${
            options?.artworkHeightClass ?? 'h-56 sm:h-60'
          }`}
        >
          <img
            src={subject.imageUrl}
            alt={`${subject.islandName} — ${subject.name}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover animate-island-float group-hover:scale-[1.04] transition-transform duration-300"
            style={{ animationDelay: `${idx * 0.55}s` }}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-transparent" />
          <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-semibold text-sky-100 truncate">
                {subject.islandName}
              </p>
              <h3 className="font-display text-2xl font-extrabold leading-tight">
                {subject.name}
              </h3>
            </div>
            <span className="font-mono text-sm font-bold text-white tabular-nums shrink-0">
              {questionCount > 0 ? `${questionCount} câu` : 'Sẵn sàng'}
            </span>
          </div>
        </div>

        {/* Clean Content Body */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-sm font-bold text-slate-700 tabular-nums">
              {questionCount > 0 || examCount > 0 || topicCount > 0
                ? `${examCount} bộ đề · ${topicCount} chuyên đề · ${lessonCount} bài học`
                : 'Đã sẵn sàng · Chờ nạp ngân hàng câu hỏi'}
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {subject.description}
            </p>
          </div>

          {/* Mastery Bar & CTA */}
          <div className="space-y-3 pt-3 border-t border-slate-200">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-slate-700">Tiến độ chinh phục</span>
                <span className="font-mono font-bold text-slate-950 tabular-nums">
                  {mastery.progressPercent}%
                  {mastery.bestPercent > 0 ? ` · Cao nhất ${mastery.bestPercent}%` : ''}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${subject.accentBgClass}`}
                  style={{ width: `${Math.max(4, mastery.progressPercent)}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              {pendingWrong > 0 ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenValley(subject.id);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-rose-700 hover:text-rose-900 underline decoration-rose-300 underline-offset-2 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ôn {pendingWrong} câu sai</span>
                </button>
              ) : (
                <span className="text-sm text-slate-600 font-semibold truncate">
                  {subject.tagline}
                </span>
              )}

              <span
                className={`inline-flex items-center gap-1.5 text-sm font-extrabold ${subject.accentTextClass} group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0`}
              >
                <span>Khám phá</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    );
  };

  const valleyMasteryRate =
    wrongBankStats.totalRecords > 0
      ? Math.round((wrongBankStats.masteredCount / wrongBankStats.totalRecords) * 100)
      : 100;

  return (
    <div className="space-y-9">
      {/* 1. Hero 3D Archipelago Canvas */}
      <section className="relative rounded-3xl overflow-hidden border-2 border-slate-300 shadow-sm bg-slate-900">
        <div className="relative min-h-[290px] sm:min-h-[350px] flex items-end">
          <img
            src={WORLD_MAP_BACKDROP_URL}
            alt="Bản đồ quần đảo tri thức 3D hoạt hình"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/50 to-slate-900/15" />

          <div className="relative z-10 w-full p-6 sm:p-9 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm sm:text-base font-bold text-sky-200">
                Bản đồ thế giới tri thức · {SUBJECTS.length} hòn đảo môn học · Thung lũng Rèn luyện
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Khám phá quần đảo tri thức và làm chủ từng bài học
              </h1>
              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl">
                Luyện tập theo đề ôn tập, chuyên đề và bài học rõ ràng, tự động gom câu sai vào Thung lũng Rèn luyện để ôn lại bất cứ lúc nào.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenCatalog}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white text-base font-bold game-btn-primary whitespace-nowrap cursor-pointer"
              >
                <Compass className="w-5 h-5" />
                <span>Mở mục lục bài học</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenValley()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-emerald-50 text-slate-950 text-base font-bold game-btn-secondary whitespace-nowrap cursor-pointer"
              >
                <Mountain className="w-5 h-5 text-emerald-700" />
                <span>
                  {wrongBankStats.pendingCount > 0
                    ? `Thung lũng (${wrongBankStats.pendingCount} câu sai)`
                    : 'Thung lũng Rèn luyện'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Above-the-Fold 4-Column Learner Quick Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={onOpenProgress}
          className="game-surface rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:border-sky-400 transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs sm:text-sm font-bold text-slate-600">Bài đã hoàn thành</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums mt-0.5">
              {completedSessions.length}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenProgress}
          className="game-surface rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:border-amber-400 transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs sm:text-sm font-bold text-slate-600">Đạt điểm 100%</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums mt-0.5">
              {perfectCount}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenValley()}
          className={`game-surface rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
            wrongBankStats.pendingCount > 0
              ? 'border-rose-300 bg-rose-50/40 hover:border-rose-500'
              : 'hover:border-emerald-400'
          }`}
        >
          <div>
            <p className="text-xs sm:text-sm font-bold text-slate-600">Câu sai cần ôn lại</p>
            <p
              className={`font-display text-2xl sm:text-3xl font-extrabold tabular-nums mt-0.5 ${
                wrongBankStats.pendingCount > 0 ? 'text-rose-700' : 'text-emerald-700'
              }`}
            >
              {wrongBankStats.pendingCount}
            </p>
          </div>
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              wrongBankStats.pendingCount > 0
                ? 'bg-rose-100 text-rose-700'
                : 'bg-emerald-100 text-emerald-700'
            }`}
          >
            <RotateCcw className="w-5 h-5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => (latestDraft ? onResumeSession(latestDraft) : onOpenProgress())}
          className="game-surface rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:border-emerald-400 transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs sm:text-sm font-bold text-slate-600">Bài đang lưu dở</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums mt-0.5">
              {draftCount}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <Play className="w-5 h-5" />
          </div>
        </button>
      </section>

      {/* 3. Resume Paused Session Callout (if any) */}
      {latestDraft && (() => {
        const isMock = latestDraft.studyMode === 'mock_exam';
        const remSecs =
          isMock && latestDraft.timeLimitSeconds
            ? Math.max(0, latestDraft.timeLimitSeconds - latestDraft.elapsedSeconds)
            : null;
        const remText =
          remSecs !== null
            ? ` · Còn ${String(Math.floor(remSecs / 60)).padStart(2, '0')}:${String(remSecs % 60).padStart(2, '0')}`
            : '';

        return (
          <section
            className={`game-surface rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isMock ? 'bg-amber-50 border-amber-300' : 'bg-sky-50 border-sky-300'
            }`}
          >
            <div className="space-y-1">
              <p
                className={`text-sm font-bold ${
                  isMock ? 'text-amber-900' : 'text-sky-800'
                }`}
              >
                {isMock
                  ? 'Bài Đấu trường thi thử đang tạm dừng'
                  : 'Bài luyện tập đang làm dở đã được lưu tự động'}
              </p>
              <h2 className="font-display text-xl font-extrabold text-slate-950">
                {latestDraft.targetTitle}
              </h2>
              <p className="text-sm font-medium text-slate-700 tabular-nums">
                Đang dừng ở câu {latestDraft.currentIndex + 1}/{latestDraft.questionIds.length} · Đã trả lời {Object.keys(latestDraft.answers).length} câu
                {remText}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onResumeSession(latestDraft)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-base font-bold game-btn-amber whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              <span>{isMock ? 'Tiếp tục thi thử' : 'Tiếp tục làm bài'}</span>
            </button>
          </section>
        );
      })()}

      {/* 4. Zone A: Core Curriculum Islands (6 Islands -> Balanced 3x2 Desktop / 2x3 Tablet Grid) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-sky-800">Khu vực 1 · Môn học chương trình chính</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 mt-0.5">
              Chọn hòn đảo môn học để bắt đầu
            </h2>
          </div>
          <div className="text-sm font-bold text-slate-700 tabular-nums">
            {SUBJECTS.length} môn học · {EXAMS.length} bộ đề · {TOPICS.length} chuyên đề · {LESSONS.length} bài học
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreSubjects.map((subject, idx) => renderIslandCard(subject, idx))}
        </div>
      </section>

      {/* 5. Zone B: Advanced Arena & Personal Mistake Valley (Symmetrical 2-Destination Pairing) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-emerald-800">
              Khu vực 2 · Đấu trường nâng cao &amp; Rèn luyện câu sai
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 mt-0.5">
              Chinh phục thử thách và củng cố lỗ hổng kiến thức
            </h2>
          </div>
          <span className="text-sm font-bold text-slate-600 tabular-nums">
            {wrongBankStats.pendingCount} câu cần ôn · {wrongBankStats.masteredCount} câu đã chinh phục
          </span>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 items-stretch ${
            arenaSubject ? 'md:grid-cols-2 lg:grid-cols-12' : 'grid-cols-1'
          }`}
        >
          {/* Left Destination (5 cols on lg): Đảo Đấu Trường Violympic */}
          {arenaSubject && (
            <div className="lg:col-span-5">
              {renderIslandCard(arenaSubject, coreSubjects.length, {
                artworkHeightClass: 'h-56 sm:h-64',
                extraClassName: 'border-rose-300',
              })}
            </div>
          )}

          {/* Right Destination (7 cols on lg, or full width if Violympic hidden): Thung lũng Rèn luyện */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.25 }}
            onClick={() => onOpenValley()}
            className={`group game-surface rounded-3xl overflow-hidden border-emerald-300 bg-white flex flex-col cursor-pointer hover:-translate-y-1 transition-transform duration-200 h-full ${
              arenaSubject ? 'lg:col-span-7' : ''
            }`}
          >
            {/* Aligned Top Diorama Artwork (Matches Violympic Island Horizon Height!) */}
            <div className="relative h-56 sm:h-64 overflow-hidden bg-emerald-900 shrink-0">
              {!valleyImgFailed ? (
                <img
                  src={TRAINING_VALLEY_HERO_URL}
                  alt="Thung lũng Rèn luyện — Ngân hàng câu sai riêng"
                  referrerPolicy="no-referrer"
                  onError={() => setValleyImgFailed(true)}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-emerald-700 via-teal-700 to-sky-800 flex items-center justify-center text-white">
                  <Mountain className="w-16 h-16 opacity-80" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/88 via-slate-900/45 to-transparent" />
              <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-200">
                    Ngân hàng câu sai riêng của con
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                    Thung lũng Rèn luyện
                  </h3>
                </div>
                <span className="font-mono text-sm font-extrabold text-amber-200 tabular-nums shrink-0">
                  {wrongBankStats.pendingCount} câu cần ôn
                </span>
              </div>
            </div>

            {/* Spacious Content Body */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="text-sm font-bold text-emerald-800 tabular-nums">
                  {wrongBankStats.pendingCount} câu cần ôn lại · {wrongBankStats.masteredCount} câu đã chinh phục · Lọc theo môn học &amp; bài học
                </div>

                <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                  {wrongBankStats.pendingCount > 0
                    ? `Hiện có ${wrongBankStats.pendingCount} câu làm sai hoặc thiếu ý đang chờ con luyện lại. Chọn đúng môn học hoặc bài học bên dưới để khắc phục ngay.`
                    : 'Mọi câu trả lời sai trong bài luyện tập và thi thử sẽ tự động được lưu tại đây theo đúng môn học và bài học để con ôn tập cho đến khi vững hoàn toàn.'}
                </p>

                {/* Quick Subject Shortcuts directly inside the Valley card */}
                {wrongBankStats.pendingCount > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    {SUBJECTS.filter(
                      (s) => (wrongBankStats.bySubject[s.id]?.pending ?? 0) > 0,
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenValley(s.id);
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl border-2 border-rose-200 bg-rose-50/80 hover:bg-rose-100 text-rose-900 text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap cursor-pointer"
                      >
                        <span>{s.name}</span>
                        <span className="font-mono">
                          ({wrongBankStats.bySubject[s.id]?.pending ?? 0})
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Recovery Progress Bar & Primary Action */}
              <div className="space-y-3 pt-3 border-t border-slate-200">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-slate-700">Tỉ lệ khắc phục câu sai</span>
                    <span className="font-mono font-bold text-slate-950 tabular-nums">
                      {valleyMasteryRate}%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300 bg-emerald-600"
                      style={{ width: `${Math.max(4, valleyMasteryRate)}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                  <span className="text-sm text-slate-600 font-semibold">
                    Làm đúng lại để chuyển sang Đã chinh phục
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 group-hover:bg-emerald-700 text-white text-sm font-bold whitespace-nowrap transition-colors">
                    <RotateCcw className="w-4 h-4" />
                    <span>Vào Thung lũng Rèn luyện</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>
    </div>
  );
};
