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
import {
  AdminStudentProgressSnapshot,
  fetchStudentProgressSnapshotForAdmin,
} from '../../firebase/studentProgressAdminService';
import { buildLearningReportFromAdminSnapshot } from '../../utils/learningReportBuilder';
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
  const [snapshot, setSnapshot] = useState<AdminStudentProgressSnapshot | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ModalTab>('subjects');
  const [showReportModal, setShowReportModal] = useState(false);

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
    setShowReportModal(false);
    void loadSnapshot(target.uid, false);
  }, [target]);

  const learningReport = useMemo(() => {
    if (!target || !snapshot) return null;
    return buildLearningReportFromAdminSnapshot({
      studentName: target.studentName,
      className: target.className,
      email: target.email,
      snapshot,
    });
  }, [target, snapshot]);

  const stats = useMemo(() => {
    const attempts = snapshot?.attempts ?? [];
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
    return {
      totalAttempts: attempts.length,
      completedAttempts: completed.length,
      avgAccuracy,
      totalAnswers: answers.length,
      gradedAnswers,
      pendingAnswers,
      studyDays,
      availableStars,
      miniGameCount: snapshot?.miniGameRuns.length ?? 0,
    };
  }, [snapshot]);

  const subjectRows = useMemo(() => {
    const progressBySubject = new Map(
      (snapshot?.subjectProgress ?? []).map((p) => [p.subjectId, p]),
    );
    const attemptsBySubject = new Map<string, { count: number; avgAcc: number }>();
    for (const sub of SUBJECTS) {
      const subAttempts = (snapshot?.attempts ?? []).filter(
        (a) => a.subjectId === sub.id && a.status === 'completed',
      );
      const avgAcc =
        subAttempts.length > 0
          ? Math.round(
              subAttempts.reduce((s, a) => s + a.accuracyPercent, 0) / subAttempts.length,
            )
          : 0;
      attemptsBySubject.set(sub.id, { count: subAttempts.length, avgAcc });
    }

    return SUBJECTS.map((sub) => {
      const prog = progressBySubject.get(sub.id);
      const att = attemptsBySubject.get(sub.id);
      const bestPercent = prog?.bestPercent ?? 0;
      const totalAttempts = Math.max(prog?.totalAttempts ?? 0, att?.count ?? 0);
      const completedTargets = prog?.completedTargetIds.length ?? 0;
      return {
        id: sub.id,
        name: sub.name,
        bestPercent,
        totalAttempts,
        completedTargets,
        recentAvgAcc: att?.avgAcc ?? 0,
        updatedAtIso: prog?.updatedAtIso,
      };
    });
  }, [snapshot]);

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

              {/* Inner Navigation Tabs */}
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
                {[
                  {
                    id: 'subjects' as const,
                    label: 'Tiến độ 7 môn học',
                    icon: BookOpen,
                  },
                  {
                    id: 'attempts' as const,
                    label: `Lịch sử bài làm (${snapshot.attempts.length})`,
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
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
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
                        {sub.recentAvgAcc > 0 && <span>TB gần đây: {sub.recentAvgAcc}%</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 2: Recent Attempts */}
              {activeTab === 'attempts' && (
                <div className="space-y-2.5">
                  {snapshot.attempts.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
                      Học sinh này chưa có lượt làm bài nào được đồng bộ lên Cloud.
                    </div>
                  ) : (
                    snapshot.attempts.map((att) => (
                      <div
                        key={att.id}
                        className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-sky-50 text-sky-800">
                              {getSubjectName(att.subjectId)}
                            </span>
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
                    ))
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
