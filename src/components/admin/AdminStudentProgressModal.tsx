import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Gamepad2,
  Loader2,
  Printer,
  RefreshCw,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import {
  AdminStudentProgressSnapshot,
  fetchStudentProgressSnapshotForAdmin,
} from '../../firebase/studentProgressAdminService';
import { buildLearningReportFromAdminSnapshot } from '../../utils/learningReportBuilder';
import {
  buildSemesterLookupMaps,
  getSemesterFilterLabel,
  getSemesterShortLabel,
  matchesSemesterFilter,
  ReportSemesterFilter,
  resolveAttemptSemester,
} from '../../utils/semesterUtils';
import { LearningReportModal } from '../reports/LearningReportModal';

export interface AdminStudentProgressTarget {
  uid: string;
  studentName: string;
  email: string;
  className?: string;
}

interface AdminStudentProgressModalProps {
  target: AdminStudentProgressTarget | null;
  onClose: () => void;
}

type ModalTab = 'subjects' | 'attempts' | 'essays_games';

function formatDateTimeVi(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
}

function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs} giây`;
  return `${mins} phút ${secs} giây`;
}

function getSubjectName(subjectId: string): string {
  return SUBJECTS.find((s) => s.id === subjectId)?.name ?? subjectId;
}

export const AdminStudentProgressModal: React.FC<AdminStudentProgressModalProps> = ({
  target,
  onClose,
}) => {
  const { exams, topics, lessons } = useSharedCurriculum();
  const [snapshot, setSnapshot] = useState<AdminStudentProgressSnapshot | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ModalTab>('subjects');
  const [semesterFilter, setSemesterFilter] = useState<ReportSemesterFilter>('all');
  const [showReportModal, setShowReportModal] = useState(false);

  const semesterLookup = useMemo(
    () => buildSemesterLookupMaps({ exams, topics, lessons }),
    [exams, topics, lessons],
  );

  const loadSnapshot = async (uid: string, forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchStudentProgressSnapshotForAdmin(uid, forceRefresh);
      setSnapshot(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const isQuota =
        msg.toLowerCase().includes('quota') ||
        msg.toLowerCase().includes('resource-exhausted');
      setError(
        isQuota
          ? 'Firebase đang chạm hạn mức đọc/ghi tạm thời. Vui lòng thử lại sau ít phút.'
          : msg || 'Không thể tải tiến độ học sinh từ Cloud.',
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!target) {
      setSnapshot(null);
      setError(null);
      return;
    }
    setActiveTab('subjects');
    setSemesterFilter('all');
    setShowReportModal(false);
    void loadSnapshot(target.uid, false);
  }, [target]);

  const classifiedAttempts = useMemo(() => {
    return (snapshot?.attempts ?? []).map((att) => ({
      attempt: att,
      semester: resolveAttemptSemester(
        { targetId: att.targetId, targetType: att.targetType, title: att.title },
        semesterLookup,
      ),
    }));
  }, [snapshot, semesterLookup]);

  const semesterCounts = useMemo(() => {
    let hk1 = 0;
    let hk2 = 0;
    for (const item of classifiedAttempts) {
      if (item.semester === 'hk1') hk1 += 1;
      else if (item.semester === 'hk2') hk2 += 1;
    }
    return {
      all: classifiedAttempts.length,
      hk1,
      hk2,
    };
  }, [classifiedAttempts]);

  const filteredAttempts = useMemo(
    () =>
      classifiedAttempts.filter((item) =>
        matchesSemesterFilter(item.semester, semesterFilter),
      ),
    [classifiedAttempts, semesterFilter],
  );

  const learningReport = useMemo(() => {
    if (!target || !snapshot) return null;
    return buildLearningReportFromAdminSnapshot({
      studentName: target.studentName,
      className: target.className,
      email: target.email,
      snapshot,
      semester: semesterFilter,
      semesterLookup,
      topics,
      lessons,
    });
  }, [target, snapshot, semesterFilter, semesterLookup, topics, lessons]);

  const stats = useMemo(() => {
    const attempts = filteredAttempts.map((item) => item.attempt);
    const completed = attempts.filter((a) => a.status === 'completed');
    const avgAccuracy =
      completed.length > 0
        ? Math.round(
            completed.reduce((sum, a) => sum + a.accuracyPercent, 0) / completed.length,
          )
        : 0;
    const answers = snapshot?.answers ?? [];
    const gradedAnswers = answers.filter((a) => a.status === 'teacher_graded').length;
    const pendingAnswers = answers.filter((a) => a.status === 'submitted').length;
    const studyDays = snapshot?.profile?.activeStudyDates.length ?? 0;
    const availableStars = Math.max(
      0,
      (snapshot?.profile?.totalStarsEarned ?? 0) - (snapshot?.profile?.starsSpent ?? 0),
    );
    const inProgressAttempts = attempts.filter((a) => a.status === 'in_progress').length;
    const hasAnyCloudActivity = Boolean(
      (snapshot?.profile &&
        (snapshot.profile.totalXp > 0 ||
          snapshot.profile.activeStudyDates.length > 0 ||
          snapshot.profile.simulationInteractions > 0 ||
          snapshot.profile.mathLabInteractions > 0)) ||
        (snapshot?.attempts.length ?? 0) > 0 ||
        (snapshot?.subjectProgress.some((p) => p.totalAttempts > 0 || p.bestPercent > 0) ??
          false) ||
        (snapshot?.answers.length ?? 0) > 0 ||
        (snapshot?.miniGameRuns.length ?? 0) > 0,
    );
    return {
      totalAttempts: attempts.length,
      completedAttempts: completed.length,
      inProgressAttempts,
      avgAccuracy,
      totalAnswers: answers.length,
      gradedAnswers,
      pendingAnswers,
      studyDays,
      availableStars,
      miniGameCount: snapshot?.miniGameRuns.length ?? 0,
      hasAnyCloudActivity,
    };
  }, [filteredAttempts, snapshot]);

  const subjectRows = useMemo(() => {
    const progressBySubject = new Map(
      (snapshot?.subjectProgress ?? []).map((p) => [p.subjectId, p]),
    );

    return SUBJECTS.map((sub) => {
      const prog = progressBySubject.get(sub.id);
      const subAllCompleted = classifiedAttempts.filter(
        (item) =>
          item.attempt.subjectId === sub.id && item.attempt.status === 'completed',
      );
      const hk1Count = subAllCompleted.filter((item) => item.semester === 'hk1').length;
      const hk2Count = subAllCompleted.filter((item) => item.semester === 'hk2').length;

      const subFilteredCompleted = subAllCompleted
        .filter((item) => matchesSemesterFilter(item.semester, semesterFilter))
        .map((item) => item.attempt);

      const attemptBest =
        subFilteredCompleted.length > 0
          ? Math.max(...subFilteredCompleted.map((a) => a.accuracyPercent))
          : 0;
      const recentAvgAcc =
        subFilteredCompleted.length > 0
          ? Math.round(
              subFilteredCompleted.reduce((s, a) => s + a.accuracyPercent, 0) /
                subFilteredCompleted.length,
            )
          : 0;

      const bestPercent =
        semesterFilter === 'all'
          ? Math.max(prog?.bestPercent ?? 0, attemptBest)
          : attemptBest;
      const totalAttempts =
        semesterFilter === 'all'
          ? Math.max(prog?.totalAttempts ?? 0, subFilteredCompleted.length)
          : subFilteredCompleted.length;
      const completedTargets =
        semesterFilter === 'all'
          ? Math.max(
              prog?.completedTargetIds.length ?? 0,
              new Set(subFilteredCompleted.map((a) => a.targetId)).size,
            )
          : new Set(subFilteredCompleted.map((a) => a.targetId)).size;

      return {
        id: sub.id,
        name: sub.name,
        bestPercent,
        totalAttempts,
        completedTargets,
        recentAvgAcc,
        hk1Count,
        hk2Count,
        updatedAtIso: prog?.updatedAtIso,
      };
    });
  }, [snapshot, classifiedAttempts, semesterFilter]);

  if (!target) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <BarChart3 className="w-5 h-5 text-sky-600 shrink-0" />
              <h3 className="font-display text-lg font-extrabold text-slate-950 truncate">
                Tiến độ học tập: {target.studentName}
              </h3>
              {target.className && (
                <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-800 text-xs font-bold">
                  {target.className}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 mt-1">
              <span className="font-mono">{target.email}</span>
              {snapshot && (
                <span className="text-slate-500">
                  · Tải lúc {formatDateTimeVi(snapshot.fetchedAtIso)}
                  {snapshot.fromCache ? ' (từ bộ nhớ đệm 5 phút)' : ' (mới từ Cloud)'}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={loading || !snapshot}
              onClick={() => setShowReportModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Báo cáo (PDF / Gmail)</span>
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void loadSnapshot(target.uid, true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Làm mới từ Cloud</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ tiến độ"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {loading && !snapshot ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-600">
              <Loader2 className="w-8 h-8 animate-spin text-sky-600" />
              <p className="text-sm font-semibold">
                Đang tải dữ liệu tiến độ học tập từ Cloud...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 text-sm text-rose-800">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Không thể tải dữ liệu tiến độ</p>
                  <p className="text-xs mt-0.5">{error}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void loadSnapshot(target.uid, true)}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shrink-0"
              >
                Thử lại
              </button>
            </div>
          ) : snapshot ? (
            <>
              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Cấp bậc & Điểm XP</span>
                  </div>
                  <p className="font-mono text-2xl font-extrabold text-slate-950 tabular-nums mt-1">
                    {snapshot.profile ? `Cấp ${snapshot.profile.currentLevel}` : 'Chưa có'}
                  </p>
                  <p className="text-xs text-slate-600 mt-1 tabular-nums">
                    {snapshot.profile
                      ? `${snapshot.profile.totalXp.toLocaleString('vi-VN')} XP · ${stats.availableStars} sao`
                      : 'Chưa phát sinh XP trên Cloud'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Bài làm gần đây</span>
                  </div>
                  <p className="font-mono text-2xl font-extrabold text-slate-950 tabular-nums mt-1">
                    {stats.completedAttempts} bài
                  </p>
                  <p className="text-xs text-slate-600 mt-1 tabular-nums">
                    {stats.completedAttempts > 0
                      ? `Chính xác TB: ${stats.avgAccuracy}% (${stats.totalAttempts} lượt)`
                      : stats.inProgressAttempts > 0
                        ? `${stats.inProgressAttempts} bài đang làm dở`
                        : 'Chưa có bài hoàn thành'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <FileText className="w-3.5 h-3.5 text-sky-600" />
                    <span>Tự luận & Toán có lời văn</span>
                  </div>
                  <p className="font-mono text-2xl font-extrabold text-slate-950 tabular-nums mt-1">
                    {stats.totalAnswers} bài
                  </p>
                  <p className="text-xs text-slate-600 mt-1 tabular-nums">
                    {stats.gradedAnswers} đã chấm · {stats.pendingAnswers} chờ chấm
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Chuyên cần & Mini Game</span>
                  </div>
                  <p className="font-mono text-2xl font-extrabold text-slate-950 tabular-nums mt-1">
                    {stats.studyDays} ngày
                  </p>
                  <p className="text-xs text-slate-600 mt-1 tabular-nums">
                    {stats.miniGameCount} lượt game · {snapshot.profile?.simulationInteractions ?? 0} mô phỏng
                  </p>
                </div>
              </div>

              {!stats.hasAnyCloudActivity && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900 flex flex-wrap items-center justify-between gap-2">
                  <p className="leading-relaxed">
                    <strong>Chưa ghi nhận bài làm hoặc XP nào trên Cloud cho tài khoản này.</strong>{' '}
                    Nếu học sinh đã làm bài trước đây trên máy cá nhân, hệ thống sẽ tự động đẩy dữ liệu lên Cloud ngay lần tới khi học sinh mở lại ứng dụng; sau đó cô bấm <strong>Làm mới từ Cloud</strong> để cập nhật.
                  </p>
                </div>
              )}

              {/* Inner Navigation Tabs + HK1/HK2 Semester Filter */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 border-b border-slate-200 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    {
                      id: 'subjects' as const,
                      label: 'Tiến độ 7 môn học',
                      icon: BookOpen,
                    },
                    {
                      id: 'attempts' as const,
                      label: `Lịch sử bài làm (${filteredAttempts.length})`,
                      icon: Clock,
                    },
                    {
                      id: 'essays_games' as const,
                      label: `Tự luận (${snapshot.answers.length}) & Mini Game (${snapshot.miniGameRuns.length})`,
                      icon: Gamepad2,
                    },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                          active
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* HK1 / HK2 Semester Segmented Filter */}
                <div
                  role="group"
                  aria-label="Lọc tiến độ theo học kỳ"
                  className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-100 p-0.5 self-start md:self-auto shrink-0"
                >
                  {(
                    [
                      { id: 'all' as const, label: `Cả năm (${semesterCounts.all})` },
                      { id: 'hk1' as const, label: `Học kỳ 1 (${semesterCounts.hk1})` },
                      { id: 'hk2' as const, label: `Học kỳ 2 (${semesterCounts.hk2})` },
                    ] as const
                  ).map((sem) => (
                    <button
                      key={sem.id}
                      type="button"
                      onClick={() => setSemesterFilter(sem.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                        semesterFilter === sem.id
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-700 hover:text-slate-950'
                      }`}
                    >
                      {sem.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab 1: Subject Breakdown */}
              {activeTab === 'subjects' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {subjectRows.map((sub) => (
                    <div
                      key={sub.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-extrabold text-slate-900">{sub.name}</h4>
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md tabular-nums ${
                            sub.bestPercent >= 80
                              ? 'bg-emerald-50 text-emerald-700'
                              : sub.bestPercent > 0
                                ? 'bg-amber-50 text-amber-800'
                                : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          Cao nhất: {sub.bestPercent}%
                        </span>
                      </div>

                      <div
                        className="h-2 rounded-full bg-slate-100 overflow-hidden"
                        role="progressbar"
                        aria-valuenow={Math.min(100, Math.max(0, sub.bestPercent))}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`Điểm cao nhất môn ${sub.name}`}
                      >
                        <svg
                          viewBox="0 0 100 8"
                          preserveAspectRatio="none"
                          className="w-full h-full block"
                        >
                          <rect
                            x="0"
                            y="0"
                            width={Math.min(100, Math.max(0, sub.bestPercent))}
                            height="8"
                            rx="4"
                            className={
                              sub.bestPercent >= 80
                                ? 'fill-emerald-500'
                                : sub.bestPercent >= 50
                                  ? 'fill-sky-500'
                                  : 'fill-amber-400'
                            }
                          />
                        </svg>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 tabular-nums">
                        <span>{sub.totalAttempts} lượt làm bài</span>
                        <span>{sub.completedTargets} chặng hoàn thành</span>
                        {sub.recentAvgAcc > 0 && <span>TB: {sub.recentAvgAcc}%</span>}
                      </div>

                      {semesterFilter === 'all' && (sub.hk1Count > 0 || sub.hk2Count > 0) && (
                        <div className="pt-1.5 border-t border-slate-100 flex items-center gap-3 text-[11px] font-semibold text-slate-500 tabular-nums">
                          <span>HK1: {sub.hk1Count} bài</span>
                          <span>·</span>
                          <span>HK2: {sub.hk2Count} bài</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 2: Recent Attempts */}
              {activeTab === 'attempts' && (
                <div className="space-y-2.5">
                  {filteredAttempts.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
                      Học sinh này chưa có lượt làm bài nào trong phạm vi{' '}
                      <strong>{getSemesterFilterLabel(semesterFilter)}</strong>.
                    </div>
                  ) : (
                    filteredAttempts.map(({ attempt: att, semester: attSem }) => {
                      const semShort = getSemesterShortLabel(attSem);
                      return (
                        <div
                          key={att.id}
                          className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-sky-50 text-sky-800">
                                {getSubjectName(att.subjectId)}
                              </span>
                              {semShort && (
                                <span
                                  className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                                    attSem === 'hk1'
                                      ? 'bg-indigo-50 text-indigo-800'
                                      : 'bg-teal-50 text-teal-800'
                                  }`}
                                >
                                  {semShort}
                                </span>
                              )}
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                                {att.studyMode === 'mock_exam' ? 'Thi thử' : 'Luyện tập'}
                              </span>
                              <span
                                className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                                  att.status === 'completed'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-amber-50 text-amber-800'
                                }`}
                              >
                                {att.status === 'completed' ? 'Hoàn thành' : 'Đang làm dở'}
                              </span>
                            </div>
                            <p className="text-sm font-bold text-slate-900 truncate">{att.title}</p>
                            <p className="text-xs text-slate-500 tabular-nums">
                              {formatDateTimeVi(att.updatedAtIso)} · Thời gian:{' '}
                              {formatDuration(att.elapsedSeconds)}
                              {att.wrongQuestionIds.length > 0
                                ? ` · Sai ${att.wrongQuestionIds.length} câu`
                                : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 sm:text-right">
                            <div>
                              <p className="font-mono text-base font-extrabold text-slate-950 tabular-nums">
                                {att.accuracyPercent}%
                              </p>
                              <p className="font-mono text-xs text-slate-500 tabular-nums">
                                {att.score}/{att.maxScore} điểm
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {/* Tab 3: Essays & Mini Games */}
              {activeTab === 'essays_games' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Essays / Word Problems */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-sky-600" />
                        <span>Bài tự luận gần đây ({snapshot.answers.length})</span>
                      </h4>
                    </div>

                    {snapshot.answers.length === 0 ? (
                      <p className="text-xs text-slate-500 py-6 text-center">
                        Chưa có bài tự luận hoặc toán có lời văn nào được nộp.
                      </p>
                    ) : (
                      <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                        {snapshot.answers.map((ans) => (
                          <div
                            key={ans.id}
                            className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-1.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-bold text-sky-800">
                                {getSubjectName(ans.subjectId)}
                              </span>
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                                  ans.status === 'teacher_graded'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {ans.status === 'teacher_graded'
                                  ? `Đã chấm (${ans.teacherEarnedPoints ?? 0}/${ans.maxScore}đ)`
                                  : 'Chờ Admin chấm'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-700 line-clamp-2">
                              {ans.answerPayload || '(Không có nội dung văn bản)'}
                            </p>
                            {ans.teacherFeedback && (
                              <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md px-2.5 py-1.5">
                                <strong>Nhận xét:</strong> {ans.teacherFeedback}
                              </p>
                            )}
                            <p className="text-[11px] text-slate-400">
                              {formatDateTimeVi(ans.updatedAtIso)}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Mini Games */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                        <Trophy className="w-4 h-4 text-amber-500" />
                        <span>Lịch sử Mini Game ({snapshot.miniGameRuns.length})</span>
                      </h4>
                    </div>

                    {snapshot.miniGameRuns.length === 0 ? (
                      <p className="text-xs text-slate-500 py-6 text-center">
                        Chưa có lượt chơi Mini Game nào được đồng bộ.
                      </p>
                    ) : (
                      <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                        {snapshot.miniGameRuns.map((run) => (
                          <div
                            key={run.id}
                            className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-slate-900 truncate">
                                  {run.title}
                                </span>
                                {run.achievedVictory && (
                                  <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                )}
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                                {getSubjectName(run.subjectId)} · Đúng {run.correctCount}/
                                {run.totalCount} · {formatDateTimeVi(run.completedAtIso)}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="font-mono text-sm font-extrabold text-slate-900 tabular-nums">
                                {run.knowledgeAccuracyPercent}%
                              </p>
                              <p className="text-[11px] text-amber-700 font-semibold inline-flex items-center gap-0.5 tabular-nums">
                                <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                                +{run.xpAwarded} XP
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>

      <LearningReportModal
        report={showReportModal ? learningReport : null}
        canSendViaGmail={true}
        onClose={() => setShowReportModal(false)}
      />
    </div>
  );
};
