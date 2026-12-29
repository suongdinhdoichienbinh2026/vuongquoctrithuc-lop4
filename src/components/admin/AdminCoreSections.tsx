import React, { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  Edit3,
  Check,
  X,
  Upload,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Trash2,
  ArrowRight,
  Save,
  Eye,
  EyeOff,
  Download,
  FileSpreadsheet,
  Link2,
  Sparkles,
  Image as ImageIcon,
  ChevronsLeft,
  ChevronsRight,
  SlidersHorizontal,
  ClipboardPaste,
} from 'lucide-react';
import { getQuestionTypeLabel } from '../../data/questionBank';
import { SUBJECTS as BASE_SUBJECTS } from '../../data/subjects';
import { MockExamTimerConfig } from '../../firebase/progressService';
import { useQuotaMonitor } from '../../firebase/quotaMonitor';
import {
  AdminCloudCollections,
  publishImportedExamAndQuestionsToCloud,
  sanitizeDocId,
  writeAdminLogDoc,
} from '../../firebase/sharedDbService';
import {
  EssayQuestion,
  ExamMeta,
  isUnassignedLessonId,
  isUnassignedTopicId,
  MultipleChoiceQuestion,
  Question,
  SavedSession,
  SubjectId,
  SubjectMeta,
  UNASSIGNED_LESSON_ID,
  UNASSIGNED_TOPIC_ID,
} from '../../types/curriculum';
import {
  AdminCmsState,
  AdminEffectiveData,
  AdminQuestionItem,
  AdminSectionId,
  ModerationStatus,
} from '../../admin/adminTypes';
import {
  buildSubjectTemplateText,
  downloadSubjectTextTemplate,
  downloadSubjectWordTemplate,
  extractTextFromUploadedFile,
  parseStructuredQuestions,
} from '../../admin/documentImportUtils';
import {
  clipboardDataHasImage,
  extractImageDataUrlFromClipboardData,
  prepareImageUrlForCloudSave,
  readAndCompressImageBlob,
  readImageDataUrlFromClipboard,
} from '../../services/batchQuestionExtractClient';
import { AdminCharts } from './AdminCharts';
import { BatchQuestionImportModal } from './BatchQuestionImportModal';

async function readAndCompressPickedImageFile(file: File | null): Promise<string | null> {
  return readAndCompressImageBlob(file);
}

export interface AdminSectionCommonProps {
  cms: AdminCmsState;
  data: AdminEffectiveData;
  adminCloud: AdminCloudCollections;
  sessions: SavedSession[];
  mockTimerConfig: MockExamTimerConfig;
  globalSearch: string;
  actorEmail: string;
  focusedQuestionId: string | null;
  onClearFocusedQuestion: () => void;
  onSelectSection: (section: AdminSectionId, questionId?: string) => void;
  onUpdateCms: (
    updater: (prev: AdminCmsState) => AdminCmsState,
    logSection: string,
    logAction: string,
    logDetail: string,
  ) => void;
  onUpdateMockTimerConfig: (next: MockExamTimerConfig) => void;
  onRefreshAdminCloud?: () => void;
}

function getModerationLabel(status: ModerationStatus | undefined): {
  label: string;
  textClass: string;
} {
  if (status === 'pending') {
    return { label: 'Chờ duyệt', textClass: 'text-amber-700' };
  }
  if (status === 'needs_revision') {
    return { label: 'Cần chỉnh sửa', textClass: 'text-rose-700' };
  }
  return { label: 'Đã duyệt', textClass: 'text-emerald-700' };
}

/* ============================================================================
 * 1. TỔNG QUAN (Overview)
 * ============================================================================ */
export const AdminOverviewSection: React.FC<AdminSectionCommonProps> = ({
  cms,
  data,
  adminCloud,
  sessions,
  onSelectSection,
}) => {
  const quotaHealth = useQuotaMonitor();
  const cloudCompletedAttempts = adminCloud.studentAttempts.filter(
    (a) => a.status === 'completed',
  );
  const localCompletedSessions = sessions.filter((s) => s.status === 'completed');
  const usingCloudAttempts = cloudCompletedAttempts.length > 0;
  const totalRecordedCompleted = usingCloudAttempts
    ? cloudCompletedAttempts.length
    : localCompletedSessions.length;
  const avgAccuracy = usingCloudAttempts
    ? Math.round(
        cloudCompletedAttempts.reduce((sum, a) => sum + a.accuracyPercent, 0) /
          cloudCompletedAttempts.length,
      )
    : localCompletedSessions.length > 0
      ? Math.round(
          localCompletedSessions.reduce((sum, s) => sum + s.accuracyPercent, 0) /
            localCompletedSessions.length,
        )
      : 0;
  const pendingModCount = Object.values(cms.moderationMap).filter(
    (m) => m.status === 'pending' || m.status === 'needs_revision',
  ).length;
  const hiddenQuestionsCount = data.questions.filter((q) => !q.published).length;
  const quotaStatusText = {
    safe: 'An toàn',
    warning: 'Cảnh báo sớm',
    critical: 'Nguy cơ cao',
    exceeded: 'Đã chạm hạn mức',
  }[quotaHealth.alertLevel];
  const quotaDotClass =
    quotaHealth.alertLevel === 'safe'
      ? 'bg-emerald-500'
      : quotaHealth.alertLevel === 'warning'
        ? 'bg-amber-500'
        : 'bg-rose-600';

  return (
    <div className="space-y-6">
      {/* 4-Column Quantitative KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-slate-500">Tổng ngân hàng câu hỏi</p>
          <p className="font-mono text-3xl font-bold text-slate-950 tabular-nums mt-1.5">
            {data.questions.length.toLocaleString('vi-VN')}
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            {data.subjects.length} môn · {hiddenQuestionsCount.toLocaleString('vi-VN')} câu đang ẩn
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-slate-500">Bộ đề & Chương trình</p>
          <p className="font-mono text-3xl font-bold text-slate-950 tabular-nums mt-1.5">
            {data.exams.length.toLocaleString('vi-VN')} đề
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            {data.topics.length.toLocaleString('vi-VN')} chuyên đề ·{' '}
            {data.lessons.length.toLocaleString('vi-VN')} bài học
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-slate-500">Kiểm duyệt nội dung</p>
          <p className="font-mono text-3xl font-bold text-slate-950 tabular-nums mt-1.5">
            {pendingModCount.toLocaleString('vi-VN')}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {pendingModCount > 0
              ? 'Câu hỏi đang chờ duyệt hoặc cần sửa'
              : 'Tất cả câu hỏi đang ở trạng thái đã duyệt'}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-slate-500">Lượt làm bài ghi nhận</p>
          <p className="font-mono text-3xl font-bold text-slate-950 tabular-nums mt-1.5">
            {totalRecordedCompleted.toLocaleString('vi-VN')}
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            {totalRecordedCompleted > 0
              ? `Độ chính xác TB: ${avgAccuracy}%${usingCloudAttempts ? ' (Cloud)' : ''}`
              : 'Chưa có lượt hoàn thành nào được ghi nhận'}
          </p>
        </div>
      </div>

      {/* Live Analytics Charts */}
      <AdminCharts data={data} />

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            Thao tác nhanh cho Admin
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { id: 'questions' as const, label: 'Mở ngân hàng câu hỏi', desc: 'Thêm, sửa, ẩn, xóa & gắn liên kết' },
              { id: 'import_docs' as const, label: 'Nhập Word / PDF nhanh', desc: 'Tải mẫu từng môn & xuất bản đám mây' },
              { id: 'essay_grading' as const, label: 'Chấm bài tự luận', desc: 'Xem bài viết và ghi nhận xét' },
              { id: 'quality_audit' as const, label: 'Kiểm định chất lượng', desc: 'Quét lỗi định dạng & điểm số' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className="text-left p-3.5 rounded-lg border border-slate-200 hover:border-sky-500 hover:bg-sky-50/40 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {item.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 shrink-0" />
                </div>
                <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelectSection('quota_monitor')}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 hover:bg-sky-50/50 hover:border-sky-300 px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className={`w-2 h-2 rounded-full shrink-0 ${quotaDotClass}`} />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900 truncate">
                  Hạn mức Spark: {quotaStatusText}
                </p>
                <p className="text-[11px] text-slate-500 tabular-nums truncate">
                  Máy này hôm nay: {quotaHealth.metrics.readsToday.toLocaleString('vi-VN')} đọc ·{' '}
                  {quotaHealth.metrics.writesToday.toLocaleString('vi-VN')} ghi
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 group-hover:text-sky-900 shrink-0">
              <span>Theo dõi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">
              Hoạt động quản trị gần đây
            </h2>
            <button
              type="button"
              onClick={() => onSelectSection('activity_logs')}
              className="text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
            >
              Xem toàn bộ nhật ký
            </button>
          </div>

          {cms.activityLogs.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              Chưa có thao tác chỉnh sửa nào trong phiên làm việc. Mọi thay đổi về câu hỏi, bộ đề hoặc cài đặt sẽ được ghi nhận tại đây.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {cms.activityLogs.slice(0, 5).map((log) => (
                <div
                  key={log.id}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                >
                  <div>
                    <span className="font-semibold text-slate-900">{log.action}</span>
                    <span className="text-slate-400 mx-1.5">·</span>
                    <span className="text-slate-600">{log.detail}</span>
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
                    {new Date(log.timestampIso).toLocaleString('vi-VN', {
                      day: '2-digit',
                      month: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. QUẢN LÝ MÔN HỌC (Subjects — Thêm / Sửa / Ẩn-Hiện / Xóa)
 * ============================================================================ */
export const AdminSubjectsSection: React.FC<AdminSectionCommonProps> = ({
  data,
  mockTimerConfig,
  onUpdateCms,
  onUpdateMockTimerConfig,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'visible' | 'hidden'>('all');
  const [editingId, setEditingId] = useState<SubjectId | null>(null);
  const [draftName, setDraftName] = useState('');
  const [draftIsland, setDraftIsland] = useState('');
  const [draftTagline, setDraftTagline] = useState('');
  const [draftDesc, setDraftDesc] = useState('');
  const [draftTimer, setDraftTimer] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Add new subject form
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIsland, setNewIsland] = useState('');
  const [newTagline, setNewTagline] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const filteredSubjects = useMemo(() => {
    return data.subjects.filter((s) => {
      if (statusFilter === 'visible' && !s.enabled) return false;
      if (statusFilter === 'hidden' && s.enabled) return false;
      return true;
    });
  }, [data.subjects, statusFilter]);

  const startEdit = (subj: AdminEffectiveData['subjects'][number]) => {
    setEditingId(subj.id);
    setDraftName(subj.name);
    setDraftIsland(subj.islandName);
    setDraftTagline(subj.tagline);
    setDraftDesc(subj.description);
    setDraftTimer(mockTimerConfig[subj.id] ? String(mockTimerConfig[subj.id]) : '');
    setConfirmDeleteId(null);
  };

  const handleCreateSubject = () => {
    if (!newName.trim()) return;
    const slug = sanitizeDocId(
      newName
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '') || `mon_${Date.now()}`,
      48,
    );
    const uniqueId = data.subjects.some((s) => s.id === slug)
      ? `${slug}_${Date.now().toString().slice(-4)}`
      : slug;

    const newSubj: SubjectMeta = {
      id: uniqueId,
      name: newName.trim(),
      islandName: newIsland.trim() || `Đảo ${newName.trim()}`,
      tagline: newTagline.trim() || 'Môn học mở rộng lớp 4',
      description: newDesc.trim() || 'Ngân hàng câu hỏi và bài ôn tập do giáo viên biên soạn.',
      imageUrl: BASE_SUBJECTS[0].imageUrl,
      accentHex: '#0284C7',
      accentBgClass: 'bg-sky-600',
      accentTextClass: 'text-sky-700',
      accentBorderClass: 'border-sky-300',
      accentSoftBgClass: 'bg-sky-50',
      shadowHex: '#0369A1',
    };

    onUpdateCms(
      (prev) => ({
        ...prev,
        customSubjects: [...(prev.customSubjects ?? []), newSubj],
      }),
      'Quản lý môn học',
      'Thêm môn học mới',
      `${newSubj.name} (${newSubj.id})`,
    );
    setNewName('');
    setNewIsland('');
    setNewTagline('');
    setNewDesc('');
    setShowAdd(false);
  };

  const handleSave = (subjectId: SubjectId) => {
    onUpdateCms(
      (prev) => ({
        ...prev,
        subjectOverrides: {
          ...prev.subjectOverrides,
          [subjectId]: {
            ...prev.subjectOverrides[subjectId],
            name: draftName.trim() || undefined,
            islandName: draftIsland.trim() || undefined,
            tagline: draftTagline.trim() || undefined,
            description: draftDesc.trim() || undefined,
          },
        },
      }),
      'Quản lý môn học',
      'Cập nhật môn học',
      `Đã chỉnh sửa thông tin môn ${draftName.trim() || subjectId}`,
    );

    const parsedMins = Number(draftTimer.trim());
    const nextTimers = { ...mockTimerConfig };
    if (draftTimer.trim() && Number.isFinite(parsedMins) && parsedMins >= 5 && parsedMins <= 180) {
      nextTimers[subjectId] = Math.round(parsedMins);
    } else {
      delete nextTimers[subjectId];
    }
    onUpdateMockTimerConfig(nextTimers);
    setEditingId(null);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Danh sách {data.subjects.length} môn học
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Hỗ trợ thêm mới, chỉnh sửa, tạm ẩn hoặc xóa môn học đồng bộ trực tiếp tới mọi thiết bị học sinh
            </p>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'visible' | 'hidden')}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="visible">Đang hiển thị</option>
            <option value="hidden">Đang ẩn</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm môn học mới</span>
        </button>
      </div>

      {showAdd && (
        <div className="bg-white border border-sky-300 rounded-xl p-5 space-y-4">
          <h3 className="font-display text-sm font-bold text-slate-900">Thêm môn học mới</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Tên môn học *</span>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Ví dụ: Tiếng Anh, Tin học, Đạo đức..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Tên hòn đảo</span>
              <input
                type="text"
                value={newIsland}
                onChange={(e) => setNewIsland(e.target.value)}
                placeholder="Ví dụ: Đảo Ngôn Ngữ Toàn Cầu"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>
            <label className="block space-y-1 md:col-span-2">
              <span className="text-xs font-semibold text-slate-700">Tóm tắt ngắn</span>
              <input
                type="text"
                value={newTagline}
                onChange={(e) => setNewTagline(e.target.value)}
                placeholder="Mô tả ngắn gọn về môn học..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>
            <label className="block space-y-1 md:col-span-2">
              <span className="text-xs font-semibold text-slate-700">Mô tả chi tiết</span>
              <textarea
                rows={2}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Nội dung trọng tâm của môn học..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="button"
              disabled={!newName.trim()}
              onClick={handleCreateSubject}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              Tạo môn học
            </button>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Môn học</th>
                <th className="py-3 px-4">Tên hòn đảo</th>
                <th className="py-3 px-4 text-right">Bộ đề</th>
                <th className="py-3 px-4 text-right">Chuyên đề</th>
                <th className="py-3 px-4 text-right">Bài học</th>
                <th className="py-3 px-4 text-right">Câu hỏi</th>
                <th className="py-3 px-4 text-right">Thi thử</th>
                <th className="py-3 px-4">Trạng thái</th>
                <th className="py-3 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredSubjects.map((s) => {
                const examList = data.exams.filter((e) => e.subjectId === s.id);
                const topicCount = data.topics.filter((t) => t.subjectId === s.id).length;
                const lessonCount = data.lessons.filter((l) => l.subjectId === s.id).length;
                const qCount = data.questions.filter((q) => q.subjectId === s.id).length;
                const defaultDuration = examList[0]?.durationMinutes ?? 40;
                const effectiveDuration = mockTimerConfig[s.id] ?? defaultDuration;
                const isEditing = editingId === s.id;

                return (
                  <React.Fragment key={s.id}>
                    <tr className={`hover:bg-slate-50/70 ${!s.enabled ? 'bg-slate-50/80 opacity-75' : ''}`}>
                      <td className="py-3 px-4 font-semibold text-slate-900">{s.name}</td>
                      <td className="py-3 px-4 text-slate-600">{s.islandName}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">{examList.length}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">{topicCount}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">{lessonCount}</td>
                      <td className="py-3 px-4 text-right font-mono font-semibold text-sky-700 tabular-nums">
                        {qCount}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">
                        {effectiveDuration}p
                        {mockTimerConfig[s.id] ? ' *' : ''}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            s.enabled ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {s.enabled ? 'Đang hiển thị' : 'Đang ẩn'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                        {confirmDeleteId === s.id ? (
                          <span className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateCms(
                                  (prev) => ({
                                    ...prev,
                                    deletedSubjectIds: [...(prev.deletedSubjectIds ?? []), s.id],
                                  }),
                                  'Quản lý môn học',
                                  'Xóa môn học',
                                  `${s.name} (${s.id})`,
                                );
                                setConfirmDeleteId(null);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                            >
                              Xác nhận xóa
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                            >
                              Hủy
                            </button>
                          </span>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => (isEditing ? setEditingId(null) : startEdit(s))}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>{isEditing ? 'Đóng' : 'Sửa'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateCms(
                                  (prev) => ({
                                    ...prev,
                                    subjectOverrides: {
                                      ...prev.subjectOverrides,
                                      [s.id]: {
                                        ...prev.subjectOverrides[s.id],
                                        enabled: !s.enabled,
                                      },
                                    },
                                  }),
                                  'Quản lý môn học',
                                  s.enabled ? 'Ẩn môn học' : 'Hiện môn học',
                                  s.name,
                                )
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                            >
                              {s.enabled ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              <span>{s.enabled ? 'Ẩn' : 'Hiện'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(s.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Xóa</span>
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                    {isEditing && (
                      <tr className="bg-slate-50">
                        <td colSpan={9} className="p-5">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <label className="block space-y-1">
                              <span className="text-xs font-semibold text-slate-700">Tên môn học</span>
                              <input
                                type="text"
                                value={draftName}
                                onChange={(e) => setDraftName(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                              />
                            </label>
                            <label className="block space-y-1">
                              <span className="text-xs font-semibold text-slate-700">Tên hòn đảo</span>
                              <input
                                type="text"
                                value={draftIsland}
                                onChange={(e) => setDraftIsland(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                              />
                            </label>
                            <label className="block space-y-1">
                              <span className="text-xs font-semibold text-slate-700">
                                Thời gian thi thử tùy chỉnh (5–180 phút)
                              </span>
                              <input
                                type="number"
                                min={5}
                                max={180}
                                value={draftTimer}
                                onChange={(e) => setDraftTimer(e.target.value)}
                                placeholder={`Mặc định (${defaultDuration} phút)`}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono"
                              />
                            </label>
                            <label className="block space-y-1 md:col-span-2 lg:col-span-3">
                              <span className="text-xs font-semibold text-slate-700">Tóm tắt nội dung</span>
                              <input
                                type="text"
                                value={draftTagline}
                                onChange={(e) => setDraftTagline(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                              />
                            </label>
                            <label className="block space-y-1 md:col-span-2 lg:col-span-3">
                              <span className="text-xs font-semibold text-slate-700">Mô tả chi tiết</span>
                              <textarea
                                rows={2}
                                value={draftDesc}
                                onChange={(e) => setDraftDesc(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                              />
                            </label>
                          </div>
                          <div className="flex items-center justify-end gap-2 mt-4">
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 cursor-pointer"
                            >
                              Hủy
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSave(s.id)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                            >
                              <Save className="w-3.5 h-3.5" />
                              <span>Lưu thay đổi</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. QUẢN LÝ BỘ ĐỀ (Exams — Thêm / Sửa / Ẩn-Hiện / Xóa)
 * ============================================================================ */
export const AdminExamsSection: React.FC<AdminSectionCommonProps> = ({
  data,
  globalSearch,
  onUpdateCms,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [semesterFilter, setSemesterFilter] = useState<'all' | 'hk1' | 'hk2'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'visible' | 'hidden'>('all');
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSubject, setNewSubject] = useState<SubjectId>('toan');
  const [newSemester, setNewSemester] = useState<'hk1' | 'hk2'>('hk2');
  const [newTitle, setNewTitle] = useState('');
  const [newDuration, setNewDuration] = useState('40');
  const [editingExamId, setEditingExamId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDuration, setEditDuration] = useState('40');
  const [editSemester, setEditSemester] = useState<'hk1' | 'hk2'>('hk1');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const query = (search || globalSearch).trim().toLowerCase();

  const filteredExams = useMemo(() => {
    return data.exams.filter((ex) => {
      if (subjectFilter !== 'all' && ex.subjectId !== subjectFilter) return false;
      const exSemester = ex.semester ?? 'hk1';
      if (semesterFilter !== 'all' && exSemester !== semesterFilter) return false;
      if (statusFilter === 'visible' && !ex.published) return false;
      if (statusFilter === 'hidden' && ex.published) return false;
      if (query && !ex.title.toLowerCase().includes(query) && !ex.id.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });
  }, [data.exams, query, semesterFilter, statusFilter, subjectFilter]);

  const handleAddExam = () => {
    if (!newTitle.trim()) return;
    const mins = Math.max(5, Math.min(180, Number(newDuration) || 40));
    const exam: ExamMeta = {
      id: `exam_custom_${newSubject}_${Date.now()}`,
      subjectId: newSubject,
      code: `DE-${Date.now().toString().slice(-4)}`,
      title: newTitle.trim(),
      durationMinutes: mins,
      description: '',
      difficulty: 'co_ban',
      semester: newSemester,
    };
    onUpdateCms(
      (prev) => ({
        ...prev,
        customExams: [...prev.customExams, exam],
      }),
      'Quản lý bộ đề',
      'Thêm bộ đề mới',
      `${exam.title} (${newSemester === 'hk2' ? 'Học kỳ 2' : 'Học kỳ 1'} · ${mins} phút)`,
    );
    setNewTitle('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[260px]">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên bộ đề..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-sky-600 focus:outline-none"
            />
          </div>
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700"
          >
            <option value="all">Tất cả môn học</option>
            {data.subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <select
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value as 'all' | 'hk1' | 'hk2')}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700"
          >
            <option value="all">Cả năm (HK1 & HK2)</option>
            <option value="hk1">Học kỳ 1</option>
            <option value="hk2">Học kỳ 2</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'visible' | 'hidden')}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="visible">Đang hiển thị</option>
            <option value="hidden">Đang ẩn</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm bộ đề mới</span>
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white border border-sky-300 rounded-xl p-5 space-y-4">
          <h3 className="font-display text-sm font-bold text-slate-900">Tạo bộ đề mới</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Môn học</span>
              <select
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value as SubjectId)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                {data.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Học kỳ</span>
              <select
                value={newSemester}
                onChange={(e) => setNewSemester(e.target.value as 'hk1' | 'hk2')}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="hk1">Học kỳ 1</option>
                <option value="hk2">Học kỳ 2</option>
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Tên bộ đề</span>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Ví dụ: Đề ôn tập giữa HK2 số 1"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Thời gian thi thử (phút)</span>
              <input
                type="number"
                min={5}
                max={180}
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="button"
              disabled={!newTitle.trim()}
              onClick={handleAddExam}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              Tạo bộ đề
            </button>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Tên bộ đề</th>
                <th className="py-3 px-4">Môn học</th>
                <th className="py-3 px-4">Học kỳ</th>
                <th className="py-3 px-4 text-right">Số câu</th>
                <th className="py-3 px-4 text-right">Tổng điểm</th>
                <th className="py-3 px-4 text-right">Thời lượng</th>
                <th className="py-3 px-4">Trạng thái</th>
                <th className="py-3 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredExams.map((ex) => {
                const subj = data.subjects.find((s) => s.id === ex.subjectId);
                const examQs = data.questions.filter((q) => q.examIds.includes(ex.id));
                const totalPts =
                  Math.round(examQs.reduce((s, q) => s + q.points, 0) * 100) / 100;
                const isEditing = editingExamId === ex.id;
                const exSem = ex.semester ?? 'hk1';

                return (
                  <tr key={ex.id} className={`hover:bg-slate-50/70 ${!ex.published ? 'bg-slate-50/80 opacity-75' : ''}`}>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-sm"
                        />
                      ) : (
                        ex.title
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                      {subj?.name ?? ex.subjectId}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {isEditing ? (
                        <select
                          value={editSemester}
                          onChange={(e) => setEditSemester(e.target.value as 'hk1' | 'hk2')}
                          className="px-2 py-1 rounded border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                        >
                          <option value="hk1">Học kỳ 1</option>
                          <option value="hk2">Học kỳ 2</option>
                        </select>
                      ) : (
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${
                            exSem === 'hk2'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-sky-50 text-sky-700 border border-sky-200'
                          }`}
                        >
                          {exSem === 'hk2' ? 'HK2' : 'HK1'}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      {examQs.length}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      {totalPts}đ
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      {isEditing ? (
                        <input
                          type="number"
                          min={5}
                          max={180}
                          value={editDuration}
                          onChange={(e) => setEditDuration(e.target.value)}
                          className="w-20 px-2 py-1 rounded border border-slate-300 text-right text-sm font-mono"
                        />
                      ) : (
                        `${ex.durationMinutes} phút`
                      )}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`text-xs font-semibold ${
                          ex.published ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {ex.published ? 'Đang hiển thị' : 'Đang ẩn'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              const mins = Math.max(5, Math.min(180, Number(editDuration) || 40));
                              onUpdateCms(
                                (prev) => ({
                                  ...prev,
                                  examOverrides: {
                                    ...prev.examOverrides,
                                    [ex.id]: {
                                      ...prev.examOverrides[ex.id],
                                      title: editTitle.trim() || ex.title,
                                      durationMinutes: mins,
                                      semester: editSemester,
                                    },
                                  },
                                }),
                                'Quản lý bộ đề',
                                'Cập nhật bộ đề',
                                `${editTitle.trim() || ex.title} (${editSemester === 'hk2' ? 'HK2' : 'HK1'} · ${mins} phút)`,
                              );
                              setEditingExamId(null);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Lưu</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingExamId(null)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Hủy</span>
                          </button>
                        </>
                      ) : confirmDeleteId === ex.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateCms(
                                (prev) => ({
                                  ...prev,
                                  deletedExamIds: [...(prev.deletedExamIds ?? []), ex.id],
                                }),
                                'Quản lý bộ đề',
                                'Xóa bộ đề',
                                `${ex.title} (${ex.id})`,
                              );
                              setConfirmDeleteId(null);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                          >
                            Xác nhận xóa
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            Hủy
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingExamId(ex.id);
                              setEditTitle(ex.title);
                              setEditDuration(String(ex.durationMinutes));
                              setEditSemester(ex.semester ?? 'hk1');
                              setConfirmDeleteId(null);
                            }}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateCms(
                                (prev) => ({
                                  ...prev,
                                  examOverrides: {
                                    ...prev.examOverrides,
                                    [ex.id]: {
                                      ...prev.examOverrides[ex.id],
                                      published: !ex.published,
                                    },
                                  },
                                }),
                                'Quản lý bộ đề',
                                ex.published ? 'Ẩn bộ đề' : 'Hiện bộ đề',
                                ex.title,
                              )
                            }
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            {ex.published ? 'Ẩn' : 'Hiện'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(ex.id)}
                            className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
                          >
                            Xóa
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. NGÂN HÀNG CÂU HỎI (Thêm / Sửa / Ẩn-Hiện / Xóa + Liên kết Chuyên đề/Bài học/Bộ đề)
 * ============================================================================ */
export const AdminQuestionsSection: React.FC<AdminSectionCommonProps> = ({
  data,
  globalSearch,
  focusedQuestionId,
  onClearFocusedQuestion,
  onUpdateCms,
  onRefreshAdminCloud,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [examFilter, setExamFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'visible' | 'hidden'>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [jumpPageInput, setJumpPageInput] = useState('1');
  const [editingId, setEditingId] = useState<string | null>(focusedQuestionId);
  const [showAdd, setShowAdd] = useState(false);
  const [showAiBatchImport, setShowAiBatchImport] = useState(false);
  const [aiImportBanner, setAiImportBanner] = useState<string | null>(null);

  // Bulk selection & bulk edit state
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showBulkEdit, setShowBulkEdit] = useState(false);
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false);
  const [bulkSubjectId, setBulkSubjectId] = useState<string>('');
  const [bulkTopicId, setBulkTopicId] = useState<string>('');
  const [bulkLessonId, setBulkLessonId] = useState<string>('');
  const [bulkExamAction, setBulkExamAction] = useState<'keep' | 'add' | 'replace' | 'clear'>('keep');
  const [bulkExamIds, setBulkExamIds] = useState<string[]>([]);
  const [bulkDifficulty, setBulkDifficulty] = useState<'' | 'co_ban' | 'van_dung' | 'nang_cao'>('');
  const [bulkPoints, setBulkPoints] = useState<string>('');
  const [bulkPublished, setBulkPublished] = useState<'keep' | 'visible' | 'hidden'>('keep');

  // Quick-add form state (Chuyên đề, Bài học, Bộ đề đều KHÔNG bắt buộc — có thể cập nhật sau)
  const [addKind, setAddKind] = useState<'multiple_choice' | 'essay'>('multiple_choice');
  const [addSubj, setAddSubj] = useState<SubjectId>('toan');
  const [addTopicId, setAddTopicId] = useState<string>(UNASSIGNED_TOPIC_ID);
  const [addLessonId, setAddLessonId] = useState<string>(UNASSIGNED_LESSON_ID);
  const [addExamIds, setAddExamIds] = useState<string[]>([]);
  const [addPrompt, setAddPrompt] = useState('');
  const [addImageUrl, setAddImageUrl] = useState('');
  const [addImageCaption, setAddImageCaption] = useState('');
  const [addPoints, setAddPoints] = useState('1');
  const [addOptA, setAddOptA] = useState('');
  const [addOptB, setAddOptB] = useState('');
  const [addOptC, setAddOptC] = useState('');
  const [addOptD, setAddOptD] = useState('');
  const [addCorrect, setAddCorrect] = useState('a');
  const [addModelAnswer, setAddModelAnswer] = useState('');
  const [addStep1, setAddStep1] = useState('');
  const [addStep2, setAddStep2] = useState('');
  const [addStep3, setAddStep3] = useState('');
  const [isSavingNewQuestion, setIsSavingNewQuestion] = useState(false);

  // Inline edit state (including full relational links, images, subject reassignment & MC options)
  const activeEditingQ: AdminQuestionItem | null = useMemo(
    () => data.questions.find((q) => q.id === (editingId ?? focusedQuestionId)) ?? null,
    [data.questions, editingId, focusedQuestionId],
  );
  const [editSubjectId, setEditSubjectId] = useState<SubjectId>('toan');
  const [editPrompt, setEditPrompt] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editImageCaption, setEditImageCaption] = useState('');
  const [editPoints, setEditPoints] = useState('1');
  const [editTopicId, setEditTopicId] = useState<string>(UNASSIGNED_TOPIC_ID);
  const [editLessonId, setEditLessonId] = useState<string>(UNASSIGNED_LESSON_ID);
  const [editExamIds, setEditExamIds] = useState<string[]>([]);
  const [editMcOptions, setEditMcOptions] = useState<
    { id: string; text: string; imageUrl?: string }[]
  >([]);
  const [editMcCorrectId, setEditMcCorrectId] = useState('a');
  const [editStep1, setEditStep1] = useState('');
  const [editStep2, setEditStep2] = useState('');
  const [editStep3, setEditStep3] = useState('');
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [addPasteFeedback, setAddPasteFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [editPasteFeedback, setEditPasteFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const addTopicsForSubj = useMemo(
    () => data.topics.filter((t) => t.subjectId === addSubj),
    [data.topics, addSubj],
  );
  const resolvedAddTopicId = addTopicId || UNASSIGNED_TOPIC_ID;
  const addLessonsForTopic = useMemo(() => {
    if (isUnassignedTopicId(resolvedAddTopicId)) {
      return data.lessons.filter((l) => l.subjectId === addSubj);
    }
    const byTopic = data.lessons.filter(
      (l) => l.subjectId === addSubj && l.topicId === resolvedAddTopicId,
    );
    return byTopic.length > 0 ? byTopic : data.lessons.filter((l) => l.subjectId === addSubj);
  }, [data.lessons, addSubj, resolvedAddTopicId]);
  const resolvedAddLessonId = addLessonId || UNASSIGNED_LESSON_ID;
  const addExamsForSubj = useMemo(
    () => data.exams.filter((e) => e.subjectId === addSubj),
    [data.exams, addSubj],
  );

  const effectiveEditSubjectId: SubjectId = editSubjectId || activeEditingQ?.subjectId || 'toan';
  const editTopicsForSubj = useMemo(
    () => (activeEditingQ ? data.topics.filter((t) => t.subjectId === effectiveEditSubjectId) : []),
    [data.topics, activeEditingQ, effectiveEditSubjectId],
  );
  const editLessonsForSubj = useMemo(() => {
    if (!activeEditingQ) return [];
    if (isUnassignedTopicId(editTopicId)) {
      return data.lessons.filter((l) => l.subjectId === effectiveEditSubjectId);
    }
    const byTopic = data.lessons.filter(
      (l) => l.subjectId === effectiveEditSubjectId && l.topicId === editTopicId,
    );
    return byTopic.length > 0
      ? byTopic
      : data.lessons.filter((l) => l.subjectId === effectiveEditSubjectId);
  }, [data.lessons, activeEditingQ, effectiveEditSubjectId, editTopicId]);
  const editExamsForSubj = useMemo(
    () => (activeEditingQ ? data.exams.filter((e) => e.subjectId === effectiveEditSubjectId) : []),
    [data.exams, activeEditingQ, effectiveEditSubjectId],
  );

  const openEditor = (q: AdminQuestionItem) => {
    setEditingId(q.id);
    setEditSubjectId(q.subjectId);
    setEditPrompt(q.prompt);
    setEditImageUrl(q.imageUrl ?? '');
    setEditImageCaption(q.imageCaption ?? '');
    setEditPoints(String(q.points));
    setEditTopicId(isUnassignedTopicId(q.topicId) ? UNASSIGNED_TOPIC_ID : q.topicId);
    setEditLessonId(isUnassignedLessonId(q.lessonId) ? UNASSIGNED_LESSON_ID : q.lessonId);
    setEditExamIds([...q.examIds]);
    if (q.type === 'multiple_choice') {
      setEditMcOptions(q.options.map((o) => ({ ...o })));
      setEditMcCorrectId(q.correctOptionId);
    } else {
      setEditMcOptions([]);
      setEditMcCorrectId('a');
    }
    setEditStep1(q.hints.step1);
    setEditStep2(q.hints.step2);
    setEditStep3(q.hints.step3);
    setConfirmDeleteId(null);
    setEditPasteFeedback(null);
  };

  React.useEffect(() => {
    if (focusedQuestionId) {
      const target = data.questions.find((q) => q.id === focusedQuestionId);
      if (target) {
        openEditor(target);
      }
      onClearFocusedQuestion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusedQuestionId]);

  const filterTopics = useMemo(
    () =>
      subjectFilter === 'all'
        ? data.topics
        : data.topics.filter((t) => t.subjectId === subjectFilter),
    [data.topics, subjectFilter],
  );
  const filterExams = useMemo(
    () =>
      subjectFilter === 'all'
        ? data.exams
        : data.exams.filter((e) => e.subjectId === subjectFilter),
    [data.exams, subjectFilter],
  );

  const query = (search || globalSearch).trim().toLowerCase();
  const filtered = useMemo(() => {
    return data.questions.filter((q) => {
      if (subjectFilter !== 'all' && q.subjectId !== subjectFilter) return false;
      if (topicFilter === 'unassigned' && !isUnassignedTopicId(q.topicId)) return false;
      if (topicFilter !== 'all' && topicFilter !== 'unassigned' && q.topicId !== topicFilter) {
        return false;
      }
      if (examFilter === 'unassigned' && q.examIds.length > 0) return false;
      if (examFilter !== 'all' && examFilter !== 'unassigned' && !q.examIds.includes(examFilter)) {
        return false;
      }
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      if (statusFilter === 'visible' && !q.published) return false;
      if (statusFilter === 'hidden' && q.published) return false;
      if (
        query &&
        !q.prompt.toLowerCase().includes(query) &&
        !q.id.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [data.questions, examFilter, query, statusFilter, subjectFilter, topicFilter, typeFilter]);

  const pageSize = 15;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  React.useEffect(() => {
    setJumpPageInput(String(safePage));
  }, [safePage]);

  const existingQuestionIdSet = useMemo(
    () => new Set(data.questions.map((q) => q.id)),
    [data.questions],
  );
  const activeSelectedIds = useMemo(
    () => selectedIds.filter((id) => existingQuestionIdSet.has(id)),
    [selectedIds, existingQuestionIdSet],
  );
  const selectedIdSet = useMemo(() => new Set(activeSelectedIds), [activeSelectedIds]);
  const allOnPageSelected =
    pageItems.length > 0 && pageItems.every((q) => selectedIdSet.has(q.id));

  const selectedQuestionsList = useMemo(
    () => data.questions.filter((q) => selectedIdSet.has(q.id)),
    [data.questions, selectedIdSet],
  );
  const inferredBulkSubjectId = useMemo(() => {
    if (bulkSubjectId) return bulkSubjectId;
    const uniqueSubjs = Array.from(new Set(selectedQuestionsList.map((q) => q.subjectId)));
    if (uniqueSubjs.length === 1) return uniqueSubjs[0];
    if (subjectFilter !== 'all') return subjectFilter;
    return '';
  }, [bulkSubjectId, selectedQuestionsList, subjectFilter]);

  const bulkTopicsOptions = useMemo(
    () =>
      inferredBulkSubjectId
        ? data.topics.filter((t) => t.subjectId === inferredBulkSubjectId)
        : data.topics,
    [data.topics, inferredBulkSubjectId],
  );
  const bulkLessonsOptions = useMemo(() => {
    const base = inferredBulkSubjectId
      ? data.lessons.filter((l) => l.subjectId === inferredBulkSubjectId)
      : data.lessons;
    if (bulkTopicId && !isUnassignedTopicId(bulkTopicId)) {
      const byTopic = base.filter((l) => l.topicId === bulkTopicId);
      if (byTopic.length > 0) return byTopic;
    }
    return base;
  }, [data.lessons, inferredBulkSubjectId, bulkTopicId]);
  const bulkExamsOptions = useMemo(
    () =>
      inferredBulkSubjectId
        ? data.exams.filter((e) => e.subjectId === inferredBulkSubjectId)
        : data.exams,
    [data.exams, inferredBulkSubjectId],
  );

  const handleJumpToPage = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Math.floor(Number(jumpPageInput));
    if (!Number.isFinite(parsed) || parsed < 1) {
      setPage(1);
      setJumpPageInput('1');
      return;
    }
    const clamped = Math.max(1, Math.min(totalPages, parsed));
    setPage(clamped);
    setJumpPageInput(String(clamped));
  };

  const toggleSelectQuestion = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
    setConfirmBulkDelete(false);
  };

  const toggleSelectAllOnPage = () => {
    const pageIds = pageItems.map((q) => q.id);
    setSelectedIds((prev) => {
      const set = new Set(prev);
      if (allOnPageSelected) {
        pageIds.forEach((id) => set.delete(id));
      } else {
        pageIds.forEach((id) => set.add(id));
      }
      return Array.from(set);
    });
    setConfirmBulkDelete(false);
  };

  const handleBulkVisibility = (published: boolean) => {
    if (activeSelectedIds.length === 0) return;
    const count = activeSelectedIds.length;
    onUpdateCms(
      (prev) => {
        const nextOverrides = { ...prev.questionOverrides };
        for (const qId of activeSelectedIds) {
          nextOverrides[qId] = {
            ...nextOverrides[qId],
            published,
          };
        }
        return {
          ...prev,
          questionOverrides: nextOverrides,
        };
      },
      'Ngân hàng câu hỏi',
      published ? 'Hiện hàng loạt câu hỏi' : 'Ẩn hàng loạt câu hỏi',
      `Đã ${published ? 'hiển thị' : 'ẩn'} ${count} câu hỏi cùng lúc`,
    );
    setAiImportBanner(`Đã ${published ? 'hiển thị lại' : 'tạm ẩn'} ${count} câu hỏi đã chọn.`);
    setSelectedIds([]);
    setShowBulkEdit(false);
    setConfirmBulkDelete(false);
  };

  const handleBulkDelete = () => {
    if (activeSelectedIds.length === 0) return;
    const count = activeSelectedIds.length;
    onUpdateCms(
      (prev) => ({
        ...prev,
        deletedQuestionIds: Array.from(new Set([...prev.deletedQuestionIds, ...activeSelectedIds])),
      }),
      'Ngân hàng câu hỏi',
      'Xóa hàng loạt câu hỏi',
      `Đã xóa ${count} câu hỏi cùng lúc`,
    );
    if (editingId && selectedIdSet.has(editingId)) {
      setEditingId(null);
    }
    setAiImportBanner(`Đã xóa ${count} câu hỏi khỏi Ngân hàng câu hỏi Cloud.`);
    setSelectedIds([]);
    setShowBulkEdit(false);
    setConfirmBulkDelete(false);
  };

  const handleApplyBulkEdit = () => {
    if (activeSelectedIds.length === 0) return;
    const parsedPoints = bulkPoints.trim() ? Number(bulkPoints) : NaN;
    const hasValidPoints = Number.isFinite(parsedPoints) && parsedPoints >= 0.25 && parsedPoints <= 20;
    const hasAnyChange =
      Boolean(bulkSubjectId) ||
      Boolean(bulkTopicId) ||
      Boolean(bulkLessonId) ||
      bulkExamAction !== 'keep' ||
      Boolean(bulkDifficulty) ||
      hasValidPoints ||
      bulkPublished !== 'keep';

    if (!hasAnyChange) return;

    const count = activeSelectedIds.length;
    const questionById = new Map(data.questions.map((q) => [q.id, q]));

    onUpdateCms(
      (prev) => {
        const nextOverrides = { ...prev.questionOverrides };
        for (const qId of activeSelectedIds) {
          const baseQ = questionById.get(qId);
          if (!baseQ) continue;
          const prevOv = nextOverrides[qId] ?? {};
          const patch: Partial<Question> & { published?: boolean } = { ...prevOv };

          if (bulkSubjectId) {
            patch.subjectId = bulkSubjectId as SubjectId;
            if (!bulkTopicId) patch.topicId = UNASSIGNED_TOPIC_ID;
            if (!bulkLessonId) patch.lessonId = UNASSIGNED_LESSON_ID;
          }
          if (bulkTopicId) {
            patch.topicId = bulkTopicId;
            if (isUnassignedTopicId(bulkTopicId) && !bulkLessonId) {
              patch.lessonId = UNASSIGNED_LESSON_ID;
            }
          }
          if (bulkLessonId) {
            patch.lessonId = bulkLessonId;
          }
          if (bulkExamAction === 'clear') {
            patch.examIds = [];
          } else if (bulkExamAction === 'replace') {
            patch.examIds = [...bulkExamIds];
          } else if (bulkExamAction === 'add' && bulkExamIds.length > 0) {
            const currentExams = prevOv.examIds ?? baseQ.examIds;
            patch.examIds = Array.from(new Set([...currentExams, ...bulkExamIds]));
          }
          if (bulkDifficulty) {
            patch.difficulty = bulkDifficulty;
          }
          if (hasValidPoints) {
            patch.points = parsedPoints;
          }
          if (bulkPublished === 'visible') {
            patch.published = true;
          } else if (bulkPublished === 'hidden') {
            patch.published = false;
          }

          nextOverrides[qId] = patch;
        }
        return {
          ...prev,
          questionOverrides: nextOverrides,
        };
      },
      'Ngân hàng câu hỏi',
      'Sửa hàng loạt câu hỏi',
      `Đã cập nhật hàng loạt ${count} câu hỏi`,
    );

    setAiImportBanner(`Đã áp dụng chỉnh sửa hàng loạt cho ${count} câu hỏi trên Cloud.`);
    setBulkSubjectId('');
    setBulkTopicId('');
    setBulkLessonId('');
    setBulkExamAction('keep');
    setBulkExamIds([]);
    setBulkDifficulty('');
    setBulkPoints('');
    setBulkPublished('keep');
    setShowBulkEdit(false);
    setSelectedIds([]);
  };

  const handleSaveEdit = async () => {
    if (!activeEditingQ) return;
    setIsSavingEdit(true);
    try {
      const pts = Math.max(0.25, Number(editPoints) || activeEditingQ.points);
      const trimmedImg = editImageUrl.trim();
      const preparedMainImg = trimmedImg
        ? await prepareImageUrlForCloudSave(trimmedImg, `${activeEditingQ.id}_main`)
        : '';

      let extraMcPatch: Partial<MultipleChoiceQuestion> = {};
      if (activeEditingQ.type === 'multiple_choice' && editMcOptions.length >= 2) {
        const preparedOptions: { id: string; text: string; imageUrl?: string }[] = [];
        for (const o of editMcOptions) {
          const optImg = o.imageUrl?.trim()
            ? await prepareImageUrlForCloudSave(
                o.imageUrl.trim(),
                `${activeEditingQ.id}_opt_${o.id}`,
              )
            : undefined;
          preparedOptions.push({
            id: o.id,
            text: o.text.trim() || o.id,
            ...(optImg ? { imageUrl: optImg } : {}),
          });
        }
        extraMcPatch = {
          options: preparedOptions,
          correctOptionId: preparedOptions.some((o) => o.id === editMcCorrectId)
            ? editMcCorrectId
            : preparedOptions[0].id,
        };
      }

      onUpdateCms(
        (prev) => {
          const nextOverride = {
            ...prev.questionOverrides[activeEditingQ.id],
            subjectId: effectiveEditSubjectId,
            prompt: editPrompt.trim() || activeEditingQ.prompt,
            imageUrl: preparedMainImg || '',
            imageCaption: preparedMainImg ? editImageCaption.trim() : '',
            points: pts,
            topicId: editTopicId || UNASSIGNED_TOPIC_ID,
            lessonId: editLessonId || UNASSIGNED_LESSON_ID,
            examIds: editExamIds,
            ...extraMcPatch,
            hints: {
              step1: editStep1.trim() || activeEditingQ.hints.step1,
              step2: editStep2.trim() || activeEditingQ.hints.step2,
              step3: editStep3.trim() || activeEditingQ.hints.step3,
            },
          } as Partial<Question> & { published?: boolean };

          return {
            ...prev,
            questionOverrides: {
              ...prev.questionOverrides,
              [activeEditingQ.id]: nextOverride,
            },
          };
        },
        'Ngân hàng câu hỏi',
        'Chỉnh sửa câu hỏi & liên kết',
        `Đã cập nhật câu ${activeEditingQ.id} (${pts} điểm · ${editExamIds.length} bộ đề)`,
      );
      setEditingId(null);
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleCreateQuestion = async () => {
    if (!addPrompt.trim()) return;
    if (addKind === 'multiple_choice' && (!addOptA.trim() || !addOptB.trim())) return;

    setIsSavingNewQuestion(true);
    try {
      const topicId = resolvedAddTopicId || UNASSIGNED_TOPIC_ID;
      const lessonId = resolvedAddLessonId || UNASSIGNED_LESSON_ID;
      const pts = Math.max(0.25, Number(addPoints) || 1);
      const qId = `custom_${addSubj}_${Date.now()}`;
      const preparedImg = addImageUrl.trim()
        ? await prepareImageUrlForCloudSave(addImageUrl.trim(), `${qId}_main`)
        : undefined;
      const imagePatch = preparedImg
        ? {
            imageUrl: preparedImg,
            ...(addImageCaption.trim() ? { imageCaption: addImageCaption.trim() } : {}),
          }
        : {};

      let newQ: Question;
      if (addKind === 'essay') {
        const sample = addModelAnswer.trim() || addStep3.trim() || 'Học sinh trình bày đầy đủ ý chính.';
        const essayQ: EssayQuestion = {
          id: qId,
          subjectId: addSubj,
          topicId,
          lessonId,
          examIds: [...addExamIds],
          type: 'essay',
          difficulty: 'van_dung',
          points: pts,
          prompt: addPrompt.trim(),
          ...imagePatch,
          minWords: 8,
          placeholder: 'Nhập bài làm của em vào đây...',
          modelAnswer: sample,
          criteria: [
            {
              id: `${qId}_crit_1`,
              label: 'Đúng trọng tâm kiến thức',
              keywords: sample.split(/\s+/).filter((w) => w.length >= 4).slice(0, 5),
              minMatches: 2,
              points: pts,
              sampleDetail: sample,
            },
          ],
          rubricGuide: `Trình bày đầy đủ ý chính đạt ${pts} điểm.`,
          hints: {
            step1: addStep1.trim() || 'Đọc kỹ yêu cầu của câu hỏi tự luận.',
            step2: addStep2.trim() || 'Lập dàn ý ngắn gọn trước khi viết.',
            step3: addStep3.trim() || sample,
          },
        };
        newQ = essayQ;
      } else {
        const options = [
          { id: 'a', text: addOptA.trim() },
          { id: 'b', text: addOptB.trim() },
          ...(addOptC.trim() ? [{ id: 'c', text: addOptC.trim() }] : []),
          ...(addOptD.trim() ? [{ id: 'd', text: addOptD.trim() }] : []),
        ];
        const mcQ: MultipleChoiceQuestion = {
          id: qId,
          subjectId: addSubj,
          topicId,
          lessonId,
          examIds: [...addExamIds],
          type: 'multiple_choice',
          difficulty: 'co_ban',
          points: pts,
          prompt: addPrompt.trim(),
          ...imagePatch,
          options,
          correctOptionId: options.some((o) => o.id === addCorrect) ? addCorrect : 'a',
          explanation:
            addStep3.trim() || 'Đối chiếu với kiến thức bài học để chọn phương án đúng.',
          rubricGuide: `Chọn đúng đáp án được ${pts} điểm.`,
          hints: {
            step1: addStep1.trim() || 'Đọc kỹ yêu cầu câu hỏi và xác định từ khóa chính.',
            step2: addStep2.trim() || 'So sánh từng phương án với kiến thức đã học trong bài.',
            step3: addStep3.trim() || 'Đáp án đúng đã được đánh dấu chuẩn xác trong ngân hàng.',
          },
        };
        newQ = mcQ;
      }

      onUpdateCms(
        (prev) => ({
          ...prev,
          customQuestions: [newQ, ...prev.customQuestions],
          moderationMap: {
            ...prev.moderationMap,
            [qId]: {
              status: 'approved',
              note: 'Câu hỏi mới tạo bởi Chủ sở hữu',
              updatedAtIso: new Date().toISOString(),
            },
          },
        }),
        'Ngân hàng câu hỏi',
        'Thêm câu hỏi mới',
        `${newQ.prompt.slice(0, 60)} (${addExamIds.length === 0 ? 'Chưa gắn bộ đề' : `${addExamIds.length} bộ đề`})`,
      );
      setAddPrompt('');
      setAddImageUrl('');
      setAddImageCaption('');
      setAddOptA('');
      setAddOptB('');
      setAddOptC('');
      setAddOptD('');
      setAddModelAnswer('');
      setAddStep1('');
      setAddStep2('');
      setAddStep3('');
      setAddExamIds([]);
      setShowAdd(false);
    } finally {
      setIsSavingNewQuestion(false);
    }
  };

  const toggleExamInList = (list: string[], id: string, setter: (next: string[]) => void) => {
    if (list.includes(id)) {
      setter(list.filter((x) => x !== id));
    } else {
      setter([...list, id]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Toolbar with full relational & status filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Tìm nội dung hoặc mã câu hỏi..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-sky-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAiBatchImport(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Nhập AI (PDF / Word / Nhiều ảnh)</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAdd((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm câu hỏi mới</span>
            </button>
          </div>
        </div>

        {aiImportBanner && (
          <div className="flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-900">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">{aiImportBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setAiImportBanner(null)}
              aria-label="Đóng thông báo"
              className="text-emerald-700 hover:text-emerald-950 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={subjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value);
              setTopicFilter('all');
              setExamFilter('all');
              setPage(1);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700"
          >
            <option value="all">Tất cả môn học</option>
            {data.subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            value={topicFilter}
            onChange={(e) => {
              setTopicFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 max-w-[220px]"
          >
            <option value="all">Tất cả chuyên đề</option>
            <option value="unassigned">Chưa gắn chuyên đề / bài học</option>
            {filterTopics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>

          <select
            value={examFilter}
            onChange={(e) => {
              setExamFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 max-w-[220px]"
          >
            <option value="all">Tất cả bộ đề</option>
            <option value="unassigned">Chưa gắn bộ đề nào</option>
            {filterExams.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.title}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700"
          >
            <option value="all">Tất cả dạng bài</option>
            <option value="multiple_choice">Trắc nghiệm</option>
            <option value="multi_part_choice">Đúng / Sai từng ý</option>
            <option value="vertical_math">Đặt tính rồi tính</option>
            <option value="convenient_calc">Tự luận toán</option>
            <option value="drag_drop">Kéo thả phân loại</option>
            <option value="word_problem">Toán có lời văn</option>
            <option value="essay">Tự luận</option>
            <option value="sentence_order">Sắp xếp câu</option>
            <option value="matching_pairs">Nối từ / Ghép cặp</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'all' | 'visible' | 'hidden');
              setPage(1);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="visible">Đang hiển thị</option>
            <option value="hidden">Đang ẩn</option>
          </select>
        </div>
      </div>

      {/* Inline Quick Add Question Form WITH Full Relational Linking */}
      {showAdd && (
        <div
          className="bg-white border border-sky-300 rounded-xl p-5 space-y-4"
          onPaste={(e) => {
            if (!clipboardDataHasImage(e.clipboardData)) return;
            e.preventDefault();
            void extractImageDataUrlFromClipboardData(e.clipboardData).then((img) => {
              if (img) {
                setAddImageUrl(img);
                setAddPasteFeedback({
                  ok: true,
                  text: 'Đã dán ảnh minh họa từ bộ nhớ tạm!',
                });
              }
            });
          }}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Thêm câu hỏi mới & liên kết Chuyên đề / Bài học / Bộ đề
            </h3>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Môn học</span>
              <select
                value={addSubj}
                onChange={(e) => {
                  setAddSubj(e.target.value as SubjectId);
                  setAddTopicId(UNASSIGNED_TOPIC_ID);
                  setAddLessonId(UNASSIGNED_LESSON_ID);
                  setAddExamIds([]);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                {data.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Chuyên đề (không bắt buộc)</span>
              <select
                value={resolvedAddTopicId}
                onChange={(e) => {
                  setAddTopicId(e.target.value);
                  setAddLessonId(UNASSIGNED_LESSON_ID);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value={UNASSIGNED_TOPIC_ID}>Không gắn (cập nhật sau)</option>
                {addTopicsForSubj.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Bài học (không bắt buộc)</span>
              <select
                value={resolvedAddLessonId}
                onChange={(e) => setAddLessonId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value={UNASSIGNED_LESSON_ID}>Không gắn (cập nhật sau)</option>
                {addLessonsForTopic.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-700">Dạng câu hỏi</span>
                <select
                  value={addKind}
                  onChange={(e) => setAddKind(e.target.value as 'multiple_choice' | 'essay')}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                >
                  <option value="multiple_choice">Trắc nghiệm</option>
                  <option value="essay">Tự luận</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-700">Điểm số</span>
                <input
                  type="number"
                  step="0.25"
                  min="0.25"
                  value={addPoints}
                  onChange={(e) => setAddPoints(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </label>
            </div>

            {/* Optional multi-select Exam Sets */}
            <div className="md:col-span-4 rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-sky-700" />
                  <span>
                    Bộ đề liên kết (Không bắt buộc — có thể để trống hoặc chọn nhiều bộ đề)
                  </span>
                </span>
                {addExamIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setAddExamIds([])}
                    className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                  >
                    Bỏ chọn tất cả ({addExamIds.length})
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto">
                {addExamsForSubj.length === 0 ? (
                  <span className="text-xs text-slate-500">Môn này chưa có bộ đề nào (câu hỏi vẫn lưu theo Chuyên đề & Bài học).</span>
                ) : (
                  addExamsForSubj.map((ex) => {
                    const checked = addExamIds.includes(ex.id);
                    return (
                      <label
                        key={ex.id}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer ${
                          checked
                            ? 'bg-sky-50 border-sky-400 text-sky-900 font-semibold'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleExamInList(addExamIds, ex.id, setAddExamIds)}
                          className="accent-sky-600"
                        />
                        <span>{ex.title}</span>
                      </label>
                    );
                  })
                )}
              </div>
            </div>

            <label className="block space-y-1 md:col-span-4">
              <span className="text-xs font-semibold text-slate-700">Nội dung câu hỏi *</span>
              <textarea
                rows={2}
                value={addPrompt}
                onChange={(e) => setAddPrompt(e.target.value)}
                placeholder="Nhập đề bài rõ ràng, không cần ghi chữ Câu 1: ở đầu..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>

            {/* Optional Question Illustration Upload + Direct Clipboard Paste for Quick-Add */}
            <div className="md:col-span-4 rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-violet-600" />
                  <span>Hình ảnh minh họa câu hỏi (không bắt buộc)</span>
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await readImageDataUrlFromClipboard();
                      if (res.dataUrl) {
                        setAddImageUrl(res.dataUrl);
                        setAddPasteFeedback({
                          ok: true,
                          text: 'Đã dán ảnh minh họa từ bộ nhớ tạm!',
                        });
                      } else if (res.error) {
                        setAddPasteFeedback({ ok: false, text: res.error });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-violet-300 bg-violet-50 hover:bg-violet-100 text-xs font-semibold text-violet-800 cursor-pointer"
                  >
                    <ClipboardPaste className="w-3.5 h-3.5" />
                    <span>Dán ảnh (Ctrl+V)</span>
                  </button>
                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{addImageUrl ? 'Thay ảnh từ máy' : 'Chọn ảnh từ máy'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0] ?? null;
                        e.target.value = '';
                        const compressed = await readAndCompressPickedImageFile(file);
                        if (compressed) {
                          setAddImageUrl(compressed);
                          setAddPasteFeedback(null);
                        }
                      }}
                    />
                  </label>
                  {addImageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setAddImageUrl('');
                        setAddImageCaption('');
                        setAddPasteFeedback(null);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa ảnh</span>
                    </button>
                  )}
                </div>
              </div>
              {addImageUrl ? (
                <div className="flex flex-col sm:flex-row items-start gap-3">
                  <img
                    src={addImageUrl}
                    alt={addImageCaption || 'Xem trước hình ảnh câu hỏi'}
                    className="max-h-36 max-w-[220px] object-contain rounded-lg border border-slate-200 bg-white p-1"
                  />
                  <div className="flex-1 w-full space-y-2">
                    <input
                      type="text"
                      value={addImageCaption}
                      onChange={(e) => setAddImageCaption(e.target.value)}
                      placeholder="Chú thích hình ảnh (VD: Hình vẽ tam giác ABC...)"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                    />
                    <p className="text-[11px] text-slate-500">
                      Mẹo: Có thể copy ảnh mới rồi nhấn <strong className="text-slate-700">Ctrl+V</strong> ngay trong khung này để thay ảnh tức thì.
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  tabIndex={0}
                  className="rounded-lg border border-dashed border-violet-300 bg-white/80 px-3 py-2.5 text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-400 cursor-text"
                >
                  Copy ảnh (hoặc chụp màn hình) rồi bấm vào đây và nhấn{' '}
                  <strong className="text-violet-700">Ctrl+V</strong> (hoặc bấm nút{' '}
                  <strong className="text-violet-700">Dán ảnh</strong> ở trên) để dán trực tiếp.
                </div>
              )}
              {addPasteFeedback && (
                <p
                  className={`text-[11px] font-semibold ${
                    addPasteFeedback.ok ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {addPasteFeedback.text}
                </p>
              )}
            </div>

            {addKind === 'multiple_choice' ? (
              <>
                <input
                  type="text"
                  value={addOptA}
                  onChange={(e) => setAddOptA(e.target.value)}
                  placeholder="Phương án A (bắt buộc)"
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm md:col-span-2"
                />
                <input
                  type="text"
                  value={addOptB}
                  onChange={(e) => setAddOptB(e.target.value)}
                  placeholder="Phương án B (bắt buộc)"
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm md:col-span-2"
                />
                <input
                  type="text"
                  value={addOptC}
                  onChange={(e) => setAddOptC(e.target.value)}
                  placeholder="Phương án C"
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm md:col-span-2"
                />
                <input
                  type="text"
                  value={addOptD}
                  onChange={(e) => setAddOptD(e.target.value)}
                  placeholder="Phương án D"
                  className="px-3 py-2 rounded-lg border border-slate-300 text-sm md:col-span-2"
                />
                <label className="block space-y-1 md:col-span-4">
                  <span className="text-xs font-semibold text-slate-700">Đáp án đúng</span>
                  <select
                    value={addCorrect}
                    onChange={(e) => setAddCorrect(e.target.value)}
                    className="w-full sm:w-56 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  >
                    <option value="a">Phương án A</option>
                    <option value="b">Phương án B</option>
                    <option value="c">Phương án C</option>
                    <option value="d">Phương án D</option>
                  </select>
                </label>
              </>
            ) : (
              <label className="block space-y-1 md:col-span-4">
                <span className="text-xs font-semibold text-slate-700">Đáp án mẫu / Ý chính tự luận</span>
                <textarea
                  rows={2}
                  value={addModelAnswer}
                  onChange={(e) => setAddModelAnswer(e.target.value)}
                  placeholder="Nhập đáp án mẫu để chấm và hướng dẫn học sinh..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </label>
            )}

            <input
              type="text"
              value={addStep1}
              onChange={(e) => setAddStep1(e.target.value)}
              placeholder="Gợi ý bước 1 (Định hướng)"
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm md:col-span-4"
            />
            <input
              type="text"
              value={addStep2}
              onChange={(e) => setAddStep2(e.target.value)}
              placeholder="Gợi ý bước 2 (Phương pháp)"
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm md:col-span-4"
            />
            <input
              type="text"
              value={addStep3}
              onChange={(e) => setAddStep3(e.target.value)}
              placeholder="Lời giải bước 3 (Chi tiết)"
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm md:col-span-4"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="button"
              disabled={isSavingNewQuestion}
              onClick={() => void handleCreateQuestion()}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              {isSavingNewQuestion ? 'Đang lưu lên Cloud...' : 'Lưu vào ngân hàng Cloud'}
            </button>
          </div>
        </div>
      )}

      {/* Inline Editor Panel for Selected Question (Full Relational Links + Options + Hide/Delete) */}
      {activeEditingQ && (
        <div
          className="bg-white border border-sky-400 rounded-xl p-5 space-y-4"
          onPaste={(e) => {
            if (!clipboardDataHasImage(e.clipboardData)) return;
            e.preventDefault();
            void extractImageDataUrlFromClipboardData(e.clipboardData).then((img) => {
              if (img) {
                setEditImageUrl(img);
                setEditPasteFeedback({
                  ok: true,
                  text: 'Đã dán ảnh minh họa câu hỏi từ bộ nhớ tạm!',
                });
              }
            });
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                Chỉnh sửa câu hỏi & liên kết · <span className="font-mono text-sky-700">{activeEditingQ.id}</span>
              </h3>
              <p className="text-xs text-slate-500">
                {getQuestionTypeLabel(activeEditingQ.type)} · Trạng thái:{' '}
                <strong className={activeEditingQ.published ? 'text-emerald-700' : 'text-amber-700'}>
                  {activeEditingQ.published ? 'Đang hiển thị' : 'Đang ẩn'}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Relational Links Editor */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Môn học</span>
              <select
                value={effectiveEditSubjectId}
                onChange={(e) => {
                  const nextSubj = e.target.value as SubjectId;
                  setEditSubjectId(nextSubj);
                  setEditTopicId(UNASSIGNED_TOPIC_ID);
                  setEditLessonId(UNASSIGNED_LESSON_ID);
                  setEditExamIds([]);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium"
              >
                {data.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Thuộc Chuyên đề (không bắt buộc)</span>
              <select
                value={editTopicId}
                onChange={(e) => {
                  const nextT = e.target.value;
                  setEditTopicId(nextT);
                  if (isUnassignedTopicId(nextT)) {
                    setEditLessonId(UNASSIGNED_LESSON_ID);
                  } else {
                    const firstLesson = data.lessons.find(
                      (l) => l.subjectId === effectiveEditSubjectId && l.topicId === nextT,
                    );
                    setEditLessonId(firstLesson?.id ?? UNASSIGNED_LESSON_ID);
                  }
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value={UNASSIGNED_TOPIC_ID}>Chưa gắn chuyên đề (cập nhật sau)</option>
                {editTopicsForSubj.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Thuộc Bài học (không bắt buộc)</span>
              <select
                value={editLessonId}
                onChange={(e) => setEditLessonId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value={UNASSIGNED_LESSON_ID}>Chưa gắn bài học (cập nhật sau)</option>
                {editLessonsForSubj.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
            </label>

            <div className="md:col-span-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Thuộc Bộ đề (Không bắt buộc — bỏ chọn hết nếu là câu tự do theo chuyên đề/bài học)
                </span>
                {editExamIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setEditExamIds([])}
                    className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                  >
                    Gỡ khỏi mọi bộ đề
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto">
                {editExamsForSubj.map((ex) => {
                  const checked = editExamIds.includes(ex.id);
                  return (
                    <label
                      key={ex.id}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer ${
                        checked
                          ? 'bg-sky-50 border-sky-400 text-sky-900 font-semibold'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleExamInList(editExamIds, ex.id, setEditExamIds)}
                        className="accent-sky-600"
                      />
                      <span>{ex.title}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <label className="block space-y-1 md:col-span-5">
              <span className="text-xs font-semibold text-slate-700">Nội dung câu hỏi</span>
              <textarea
                rows={3}
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>
            <label className="block space-y-1 md:col-span-1">
              <span className="text-xs font-semibold text-slate-700">Điểm</span>
              <input
                type="number"
                step="0.25"
                min="0.25"
                value={editPoints}
                onChange={(e) => setEditPoints(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
            </label>

            {/* Question Illustration Image Editor + Direct Clipboard Paste */}
            <div className="md:col-span-6 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 inline-flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-violet-600" />
                  <span>Hình ảnh minh họa câu hỏi</span>
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await readImageDataUrlFromClipboard();
                      if (res.dataUrl) {
                        setEditImageUrl(res.dataUrl);
                        setEditPasteFeedback({
                          ok: true,
                          text: 'Đã dán ảnh minh họa câu hỏi từ bộ nhớ tạm!',
                        });
                      } else if (res.error) {
                        setEditPasteFeedback({ ok: false, text: res.error });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-violet-300 bg-violet-50 hover:bg-violet-100 text-xs font-semibold text-violet-800 cursor-pointer"
                  >
                    <ClipboardPaste className="w-3.5 h-3.5" />
                    <span>Dán ảnh (Ctrl+V)</span>
                  </button>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{editImageUrl ? 'Thay ảnh từ máy' : 'Tải ảnh từ máy'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0] ?? null;
                        e.target.value = '';
                        const compressed = await readAndCompressPickedImageFile(file);
                        if (compressed) {
                          setEditImageUrl(compressed);
                          setEditPasteFeedback(null);
                        }
                      }}
                    />
                  </label>
                  {editImageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditImageUrl('');
                        setEditImageCaption('');
                        setEditPasteFeedback(null);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa ảnh</span>
                    </button>
                  )}
                </div>
              </div>

              {editImageUrl ? (
                <div className="flex flex-col sm:flex-row items-start gap-3">
                  <img
                    src={editImageUrl}
                    alt={editImageCaption || 'Hình ảnh câu hỏi'}
                    className="max-h-44 max-w-full sm:max-w-[240px] object-contain rounded-lg border border-slate-200 bg-white p-1"
                  />
                  <div className="flex-1 w-full space-y-2">
                    <label className="block space-y-1">
                      <span className="text-[11px] font-semibold text-slate-600">
                        Chú thích hình ảnh (tùy chọn)
                      </span>
                      <input
                        type="text"
                        value={editImageCaption}
                        onChange={(e) => setEditImageCaption(e.target.value)}
                        placeholder="Ví dụ: Hình vẽ tam giác ABC, Lược đồ sông Hồng..."
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                      />
                    </label>
                    {!editImageUrl.startsWith('data:image/') && (
                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold text-slate-600">
                          Đường dẫn ảnh
                        </span>
                        <input
                          type="text"
                          value={editImageUrl}
                          onChange={(e) => setEditImageUrl(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono"
                        />
                      </label>
                    )}
                    <p className="text-[11px] text-slate-500">
                      Mẹo: Copy ảnh mới rồi nhấn <strong className="text-slate-700">Ctrl+V</strong> ngay trong khung sửa để thay ảnh nhanh.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div
                    tabIndex={0}
                    className="rounded-lg border border-dashed border-violet-300 bg-white/85 px-3 py-2.5 text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-400 cursor-text"
                  >
                    Copy ảnh từ Word, trình duyệt hoặc chụp màn hình rồi bấm vào đây và nhấn{' '}
                    <strong className="text-violet-700">Ctrl+V</strong> (hoặc bấm nút{' '}
                    <strong className="text-violet-700">Dán ảnh</strong> ở trên) để dán trực tiếp.
                  </div>
                  <input
                    type="text"
                    value={editImageUrl}
                    onChange={(e) => setEditImageUrl(e.target.value)}
                    placeholder="Hoặc dán đường dẫn ảnh (https://...) nếu không tải tệp từ máy"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                  />
                </div>
              )}
              {editPasteFeedback && (
                <p
                  className={`text-[11px] font-semibold ${
                    editPasteFeedback.ok ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {editPasteFeedback.text}
                </p>
              )}
            </div>

            {activeEditingQ.type === 'multiple_choice' && editMcOptions.length > 0 && (
              <div className="md:col-span-6 space-y-2">
                <span className="text-xs font-semibold text-slate-700">
                  Các phương án trắc nghiệm (chọn nút tròn bên trái để đặt đáp án đúng · có thể tải hoặc nhấn Ctrl+V dán ảnh trực tiếp vào từng đáp án)
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {editMcOptions.map((opt, idx) => (
                    <div
                      key={opt.id}
                      className="flex items-center gap-1.5"
                      onPaste={(e) => {
                        if (!clipboardDataHasImage(e.clipboardData)) return;
                        e.preventDefault();
                        e.stopPropagation();
                        void extractImageDataUrlFromClipboardData(e.clipboardData).then((img) => {
                          if (img) {
                            setEditMcOptions((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, imageUrl: img } : item,
                              ),
                            );
                            setEditPasteFeedback({
                              ok: true,
                              text: `Đã dán ảnh vào đáp án ${opt.id.toUpperCase()} từ bộ nhớ tạm!`,
                            });
                          }
                        });
                      }}
                    >
                      <input
                        type="radio"
                        name="edit_mc_correct"
                        checked={editMcCorrectId === opt.id}
                        onChange={() => setEditMcCorrectId(opt.id)}
                        className="accent-emerald-600 cursor-pointer"
                      />
                      <span className="font-mono text-xs font-bold text-slate-500 uppercase w-5">
                        {opt.id}.
                      </span>
                      {opt.imageUrl && (
                        <div className="relative shrink-0">
                          <img
                            src={opt.imageUrl}
                            alt={`Hình đáp án ${opt.id.toUpperCase()}`}
                            className="w-11 h-11 object-contain rounded-lg border border-slate-200 bg-white p-0.5"
                          />
                          <button
                            type="button"
                            title="Xóa ảnh đáp án"
                            onClick={() =>
                              setEditMcOptions((prev) =>
                                prev.map((item, i) =>
                                  i === idx ? { ...item, imageUrl: undefined } : item,
                                ),
                              )
                            }
                            className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      )}
                      <input
                        type="text"
                        value={opt.text}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditMcOptions((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, text: val } : item)),
                          );
                        }}
                        placeholder={`Nội dung hoặc Ctrl+V dán ảnh đáp án ${opt.id.toUpperCase()}`}
                        className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm"
                      />
                      <button
                        type="button"
                        title={`Dán ảnh từ bộ nhớ tạm vào đáp án ${opt.id.toUpperCase()}`}
                        onClick={async () => {
                          const res = await readImageDataUrlFromClipboard();
                          if (res.dataUrl) {
                            setEditMcOptions((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, imageUrl: res.dataUrl } : item,
                              ),
                            );
                            setEditPasteFeedback({
                              ok: true,
                              text: `Đã dán ảnh vào đáp án ${opt.id.toUpperCase()} từ bộ nhớ tạm!`,
                            });
                          } else if (res.error) {
                            setEditPasteFeedback({ ok: false, text: res.error });
                          }
                        }}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-700 cursor-pointer shrink-0"
                      >
                        <ClipboardPaste className="w-3.5 h-3.5" />
                      </button>
                      <label
                        title={opt.imageUrl ? 'Thay ảnh đáp án từ máy' : 'Thêm ảnh đáp án từ máy'}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0] ?? null;
                            e.target.value = '';
                            const compressed = await readAndCompressPickedImageFile(file);
                            if (compressed) {
                              setEditMcOptions((prev) =>
                                prev.map((item, i) =>
                                  i === idx ? { ...item, imageUrl: compressed } : item,
                                ),
                              );
                            }
                          }}
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <label className="block space-y-1 md:col-span-2">
              <span className="text-xs font-semibold text-slate-700">Bước 1: Định hướng</span>
              <textarea
                rows={2}
                value={editStep1}
                onChange={(e) => setEditStep1(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>
            <label className="block space-y-1 md:col-span-2">
              <span className="text-xs font-semibold text-slate-700">Bước 2: Phương pháp</span>
              <textarea
                rows={2}
                value={editStep2}
                onChange={(e) => setEditStep2(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>
            <label className="block space-y-1 md:col-span-2">
              <span className="text-xs font-semibold text-slate-700">Bước 3: Lời giải chi tiết</span>
              <textarea
                rows={2}
                value={editStep3}
                onChange={(e) => setEditStep3(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onUpdateCms(
                    (prev) => ({
                      ...prev,
                      questionOverrides: {
                        ...prev.questionOverrides,
                        [activeEditingQ.id]: {
                          ...prev.questionOverrides[activeEditingQ.id],
                          published: !activeEditingQ.published,
                        },
                      },
                    }),
                    'Ngân hàng câu hỏi',
                    activeEditingQ.published ? 'Ẩn câu hỏi' : 'Hiện câu hỏi',
                    activeEditingQ.id,
                  );
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                {activeEditingQ.published ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Tạm ẩn câu hỏi</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Hiển thị lại</span>
                  </>
                )}
              </button>

              {confirmDeleteId === activeEditingQ.id ? (
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-rose-700">Xác nhận xóa câu hỏi?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateCms(
                        (prev) => ({
                          ...prev,
                          deletedQuestionIds: [...prev.deletedQuestionIds, activeEditingQ.id],
                        }),
                        'Ngân hàng câu hỏi',
                        'Xóa câu hỏi',
                        activeEditingQ.id,
                      );
                      setEditingId(null);
                      setConfirmDeleteId(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-semibold cursor-pointer"
                  >
                    Xóa ngay
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 font-semibold text-slate-700 cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(activeEditingQ.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:text-rose-900 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Xóa câu hỏi</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditingId(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                disabled={isSavingEdit}
                onClick={() => void handleSaveEdit()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSavingEdit ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Action Toolbar when 1+ questions are selected */}
      {activeSelectedIds.length > 0 && (
        <div className="bg-sky-50 border border-sky-300 rounded-xl p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-extrabold text-sky-950">
                Đã chọn {activeSelectedIds.length} câu hỏi
              </span>
              {activeSelectedIds.length < filtered.length && (
                <button
                  type="button"
                  onClick={() => setSelectedIds(filtered.map((q) => q.id))}
                  className="px-2.5 py-1 rounded-lg bg-white border border-sky-300 hover:bg-sky-100 text-sky-900 font-semibold cursor-pointer"
                >
                  Chọn tất cả {filtered.length} câu đang lọc
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSelectedIds([]);
                  setShowBulkEdit(false);
                  setConfirmBulkDelete(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold cursor-pointer"
              >
                Bỏ chọn
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setShowBulkEdit((v) => !v);
                  setConfirmBulkDelete(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold cursor-pointer border ${
                  showBulkEdit
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-sky-900 border-sky-300 hover:bg-sky-100'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Sửa hàng loạt</span>
              </button>

              <button
                type="button"
                onClick={() => handleBulkVisibility(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 hover:bg-amber-50 text-amber-900 font-semibold cursor-pointer"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Ẩn ({activeSelectedIds.length})</span>
              </button>

              <button
                type="button"
                onClick={() => handleBulkVisibility(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-emerald-300 hover:bg-emerald-50 text-emerald-900 font-semibold cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Hiện ({activeSelectedIds.length})</span>
              </button>

              {confirmBulkDelete ? (
                <div className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-300 rounded-lg px-2.5 py-1">
                  <span className="font-bold text-rose-800">
                    Xóa {activeSelectedIds.length} câu?
                  </span>
                  <button
                    type="button"
                    onClick={handleBulkDelete}
                    className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
                  >
                    Xóa ngay
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmBulkDelete(false)}
                    className="px-2 py-1 rounded bg-white border border-slate-300 text-slate-700 font-semibold cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setConfirmBulkDelete(true);
                    setShowBulkEdit(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Xóa ({activeSelectedIds.length})</span>
                </button>
              )}
            </div>
          </div>

          {/* Inline Bulk Edit Drawer */}
          {showBulkEdit && (
            <div className="bg-white border border-sky-200 rounded-xl p-4 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <p className="font-bold text-slate-900">
                  Chỉnh sửa hàng loạt cho {activeSelectedIds.length} câu hỏi (mục để &ldquo;Giữ nguyên&rdquo; sẽ không bị thay đổi)
                </p>
                <button
                  type="button"
                  onClick={() => setShowBulkEdit(false)}
                  className="text-slate-400 hover:text-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700">Đổi môn học</span>
                  <select
                    value={bulkSubjectId}
                    onChange={(e) => {
                      setBulkSubjectId(e.target.value);
                      setBulkTopicId('');
                      setBulkLessonId('');
                      setBulkExamIds([]);
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="">— Giữ nguyên —</option>
                    {data.subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700">Chuyên đề</span>
                  <select
                    value={bulkTopicId}
                    onChange={(e) => {
                      setBulkTopicId(e.target.value);
                      setBulkLessonId('');
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="">— Giữ nguyên —</option>
                    <option value={UNASSIGNED_TOPIC_ID}>Gỡ chuyên đề (chưa gắn)</option>
                    {bulkTopicsOptions.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700">Bài học</span>
                  <select
                    value={bulkLessonId}
                    onChange={(e) => setBulkLessonId(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="">— Giữ nguyên —</option>
                    <option value={UNASSIGNED_LESSON_ID}>Gỡ bài học (chưa gắn)</option>
                    {bulkLessonsOptions.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700">Trạng thái</span>
                  <select
                    value={bulkPublished}
                    onChange={(e) =>
                      setBulkPublished(e.target.value as 'keep' | 'visible' | 'hidden')
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="keep">— Giữ nguyên —</option>
                    <option value="visible">Hiển thị cho học sinh</option>
                    <option value="hidden">Tạm ẩn khỏi học sinh</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700">Mức độ</span>
                  <select
                    value={bulkDifficulty}
                    onChange={(e) =>
                      setBulkDifficulty(
                        e.target.value as '' | 'co_ban' | 'van_dung' | 'nang_cao',
                      )
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="">— Giữ nguyên —</option>
                    <option value="co_ban">Cơ bản</option>
                    <option value="van_dung">Vận dụng</option>
                    <option value="nang_cao">Nâng cao</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700">Điểm số</span>
                  <input
                    type="number"
                    step="0.25"
                    min="0.25"
                    max="20"
                    value={bulkPoints}
                    onChange={(e) => setBulkPoints(e.target.value)}
                    placeholder="Để trống để giữ nguyên"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono"
                  />
                </label>

                <label className="block space-y-1 sm:col-span-2">
                  <span className="font-semibold text-slate-700">Cập nhật liên kết Bộ đề</span>
                  <select
                    value={bulkExamAction}
                    onChange={(e) => {
                      setBulkExamAction(
                        e.target.value as 'keep' | 'add' | 'replace' | 'clear',
                      );
                      setBulkExamIds([]);
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="keep">— Giữ nguyên bộ đề hiện tại —</option>
                    <option value="add">Gắn thêm vào bộ đề chọn bên dưới</option>
                    <option value="replace">Thay thế toàn bộ bằng bộ đề chọn bên dưới</option>
                    <option value="clear">Gỡ khỏi tất cả các bộ đề</option>
                  </select>
                </label>
              </div>

              {(bulkExamAction === 'add' || bulkExamAction === 'replace') && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 flex flex-wrap gap-2 max-h-28 overflow-y-auto">
                  {bulkExamsOptions.length === 0 ? (
                    <span className="text-slate-500">Không có bộ đề nào cho môn đang chọn.</span>
                  ) : (
                    bulkExamsOptions.map((ex) => {
                      const checked = bulkExamIds.includes(ex.id);
                      return (
                        <label
                          key={ex.id}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border cursor-pointer ${
                            checked
                              ? 'bg-sky-50 border-sky-400 text-sky-900 font-semibold'
                              : 'bg-white border-slate-200 text-slate-700'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleExamInList(bulkExamIds, ex.id, setBulkExamIds)
                            }
                            className="accent-sky-600"
                          />
                          <span>{ex.title}</span>
                        </label>
                      );
                    })
                  )}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowBulkEdit(false)}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleApplyBulkEdit}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Áp dụng cho {activeSelectedIds.length} câu</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Question Bank Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span className="tabular-nums">
            Hiển thị {pageItems.length} / {filtered.length} câu hỏi
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage(1)}
              title="Trang đầu"
              className="p-1 rounded border border-slate-300 bg-white disabled:opacity-40 cursor-pointer"
            >
              <ChevronsLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-2.5 py-1 rounded border border-slate-300 bg-white disabled:opacity-40 font-semibold cursor-pointer"
            >
              Trước
            </button>
            <span className="font-mono tabular-nums font-semibold text-slate-800">
              Trang {safePage}/{totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-2.5 py-1 rounded border border-slate-300 bg-white disabled:opacity-40 font-semibold cursor-pointer"
            >
              Sau
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage(totalPages)}
              title="Trang cuối"
              className="p-1 rounded border border-slate-300 bg-white disabled:opacity-40 cursor-pointer"
            >
              <ChevronsRight className="w-3.5 h-3.5" />
            </button>
            <form onSubmit={handleJumpToPage} className="inline-flex items-center gap-1 ml-1 pl-2 border-l border-slate-200">
              <span className="text-slate-500">Tới trang:</span>
              <input
                type="number"
                min={1}
                max={totalPages}
                value={jumpPageInput}
                onChange={(e) => setJumpPageInput(e.target.value)}
                aria-label="Nhập số trang cần nhảy tới"
                className="w-14 px-2 py-1 rounded border border-slate-300 bg-white font-mono text-center text-slate-900"
              />
              <button
                type="submit"
                className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
              >
                Đi
              </button>
            </form>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 pl-4 pr-2 w-10">
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={toggleSelectAllOnPage}
                    aria-label="Chọn tất cả câu hỏi trên trang này"
                    className="w-4 h-4 accent-sky-600 cursor-pointer"
                  />
                </th>
                <th className="py-3 px-4">Nội dung & Liên kết (Chuyên đề / Bài học / Bộ đề)</th>
                <th className="py-3 px-4">Môn / Dạng</th>
                <th className="py-3 px-4 text-right">Điểm</th>
                <th className="py-3 px-4">Trạng thái</th>
                <th className="py-3 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {pageItems.map((q) => {
                const subj = data.subjects.find((s) => s.id === q.subjectId);
                const topic = data.topics.find((t) => t.id === q.topicId);
                const lesson = data.lessons.find((l) => l.id === q.lessonId);
                const examTitles = q.examIds
                  .map((eId) => data.exams.find((ex) => ex.id === eId)?.title ?? eId)
                  .slice(0, 2);
                const isSelected = selectedIdSet.has(q.id);

                return (
                  <tr
                    key={q.id}
                    className={`hover:bg-slate-50/70 ${
                      isSelected
                        ? 'bg-sky-50/60'
                        : !q.published
                          ? 'bg-slate-50/80 opacity-75'
                          : ''
                    }`}
                  >
                    <td className="py-3 pl-4 pr-2 align-top">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectQuestion(q.id)}
                        aria-label={`Chọn câu hỏi ${q.id}`}
                        className="mt-1 w-4 h-4 accent-sky-600 cursor-pointer"
                      />
                    </td>
                    <td className="py-3 px-4 max-w-md space-y-1">
                      <div className="flex items-start gap-2.5">
                        {q.imageUrl && (
                          <img
                            src={q.imageUrl}
                            alt={q.imageCaption || 'Hình ảnh câu hỏi'}
                            className="w-12 h-12 rounded-lg border border-slate-200 bg-white object-contain p-0.5 shrink-0"
                          />
                        )}
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="font-medium text-slate-900 line-clamp-2">{q.prompt}</p>
                          {(q.imageUrl ||
                            (q.type === 'multiple_choice' &&
                              q.options.some((o) => Boolean(o.imageUrl)))) && (
                            <span className="inline-block text-[10px] font-bold text-violet-700 bg-violet-50 border border-violet-200 px-1.5 py-0.5 rounded">
                              Có hình ảnh minh họa
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1">
                        {isUnassignedTopicId(q.topicId) && isUnassignedLessonId(q.lessonId) ? (
                          <span className="text-amber-700 font-medium">
                            Chưa gắn chuyên đề / bài học (bấm Sửa để cập nhật sau)
                          </span>
                        ) : (
                          <>
                            <span>
                              {isUnassignedTopicId(q.topicId)
                                ? 'Chưa gắn chuyên đề'
                                : topic?.title ?? q.topicId}
                            </span>
                            <span className="mx-1">→</span>
                            <span>
                              {isUnassignedLessonId(q.lessonId)
                                ? 'Chưa gắn bài học'
                                : lesson?.title ?? q.lessonId}
                            </span>
                          </>
                        )}
                      </p>
                      <p className="text-[11px] text-sky-700 font-medium">
                        {examTitles.length > 0
                          ? `Bộ đề: ${examTitles.join(', ')}${q.examIds.length > 2 ? ` (+${q.examIds.length - 2})` : ''}`
                          : 'Bộ đề: Chưa gắn (chỉ luyện theo Chuyên đề & Bài học)'}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                      <p className="font-semibold text-slate-800">{subj?.name ?? q.subjectId}</p>
                      <p>{getQuestionTypeLabel(q.type)}</p>
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                      {q.points}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-xs font-semibold">
                      <span className={q.published ? 'text-emerald-700' : 'text-amber-700'}>
                        {q.published ? 'Hiển thị' : 'Đang ẩn'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                      {confirmDeleteId === q.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateCms(
                                (prev) => ({
                                  ...prev,
                                  deletedQuestionIds: [...prev.deletedQuestionIds, q.id],
                                }),
                                'Ngân hàng câu hỏi',
                                'Xóa câu hỏi',
                                q.id,
                              );
                              setConfirmDeleteId(null);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                          >
                            Xóa ngay
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            Hủy
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => openEditor(q)}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateCms(
                                (prev) => ({
                                  ...prev,
                                  questionOverrides: {
                                    ...prev.questionOverrides,
                                    [q.id]: {
                                      ...prev.questionOverrides[q.id],
                                      published: !q.published,
                                    },
                                  },
                                }),
                                'Ngân hàng câu hỏi',
                                q.published ? 'Ẩn câu hỏi' : 'Hiện câu hỏi',
                                q.id,
                              )
                            }
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            {q.published ? 'Ẩn' : 'Hiện'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(q.id)}
                            className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
                          >
                            Xóa
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="px-4 py-3 border-t border-slate-200 bg-slate-50/60 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="tabular-nums">
              Trang {safePage} / {totalPages} ({filtered.length} câu hỏi)
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage(1)}
                title="Trang đầu"
                className="p-1 rounded border border-slate-300 bg-white disabled:opacity-40 cursor-pointer"
              >
                <ChevronsLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1 rounded border border-slate-300 bg-white disabled:opacity-40 font-semibold cursor-pointer"
              >
                Trước
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-2.5 py-1 rounded border border-slate-300 bg-white disabled:opacity-40 font-semibold cursor-pointer"
              >
                Sau
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage(totalPages)}
                title="Trang cuối"
                className="p-1 rounded border border-slate-300 bg-white disabled:opacity-40 cursor-pointer"
              >
                <ChevronsRight className="w-3.5 h-3.5" />
              </button>
              <form onSubmit={handleJumpToPage} className="inline-flex items-center gap-1 ml-1 pl-2 border-l border-slate-200">
                <span className="text-slate-500">Tới trang:</span>
                <input
                  type="number"
                  min={1}
                  max={totalPages}
                  value={jumpPageInput}
                  onChange={(e) => setJumpPageInput(e.target.value)}
                  aria-label="Nhập số trang cần nhảy tới"
                  className="w-14 px-2 py-1 rounded border border-slate-300 bg-white font-mono text-center text-slate-900"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                >
                  Đi
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      <BatchQuestionImportModal
        open={showAiBatchImport}
        defaultSubjectId="auto"
        subjects={data.subjects}
        topics={data.topics}
        lessons={data.lessons}
        exams={data.exams}
        existingQuestions={data.questions}
        onImportedBatch={({ importedCount, subjectId, subjectIds, examTitle }) => {
          const subjLabel = subjectIds
            .map((sId) => data.subjects.find((s) => s.id === sId)?.name ?? sId)
            .join(', ');
          setAiImportBanner(
            `AI đã tự động nhận diện môn (${subjLabel}) và cập nhật ${importedCount} câu hỏi${examTitle ? ` (bộ đề: ${examTitle})` : ''} vào Ngân hàng câu hỏi Cloud.`,
          );
          setSubjectFilter(subjectId);
          setTopicFilter('all');
          setExamFilter('all');
          setPage(1);
          onRefreshAdminCloud?.();
        }}
        onClose={() => setShowAiBatchImport(false)}
      />
    </div>
  );
};

/* ============================================================================
 * 5. NHẬP TÀI LIỆU WORD / PDF & TẢI FILE CẤU TRÚC MẪU THEO MÔN HỌC
 * ============================================================================ */
export const AdminImportDocsSection: React.FC<AdminSectionCommonProps> = ({
  data,
  adminCloud,
  onRefreshAdminCloud,
}) => {
  const [targetSubject, setTargetSubject] = useState<SubjectId>('toan');
  const [showAiBatchModal, setShowAiBatchModal] = useState(false);
  const [aiDroppedFiles, setAiDroppedFiles] = useState<File[] | undefined>(undefined);
  const [defaultTopicId, setDefaultTopicId] = useState<string>(UNASSIGNED_TOPIC_ID);
  const [defaultLessonId, setDefaultLessonId] = useState<string>(UNASSIGNED_LESSON_ID);
  const [autoCreateStructure, setAutoCreateStructure] = useState(true);
  const [examLinkMode, setExamLinkMode] = useState<'auto' | 'none' | 'existing' | 'new'>('auto');
  const [selectedExistingExamIds, setSelectedExistingExamIds] = useState<string[]>([]);
  const [newExamTitle, setNewExamTitle] = useState('');
  const [newExamDuration, setNewExamDuration] = useState('40');
  const [publishImmediately, setPublishImmediately] = useState(true);

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [extractedFormatLabel, setExtractedFormatLabel] = useState<string | null>(null);
  const [extractedImageMap, setExtractedImageMap] = useState<Record<string, string>>({});
  const [extractedImageCount, setExtractedImageCount] = useState(0);
  const [isExtractingFile, setIsExtractingFile] = useState(false);
  const [isDownloadingTemplate, setIsDownloadingTemplate] = useState(false);
  const [rawText, setRawText] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  // Per-question overrides inside preview (keyed by parsed index)
  const [previewOverrides, setPreviewOverrides] = useState<
    Record<
      number,
      {
        topicId?: string;
        lessonId?: string;
        examIds?: string[];
        excluded?: boolean;
        imageUrl?: string | null;
        imageCaption?: string;
      }
    >
  >({});

  // Inline edits for auto-extracted new Topics, Lessons, and Exam Sets before committing
  const [topicTitleEdits, setTopicTitleEdits] = useState<Record<string, string>>({});
  const [lessonTitleEdits, setLessonTitleEdits] = useState<Record<string, string>>({});
  const [examEdits, setExamEdits] = useState<
    Record<string, { title?: string; durationMinutes?: number }>
  >({});
  const [importPasteFeedback, setImportPasteFeedback] = useState<{
    idx: number;
    ok: boolean;
    text: string;
  } | null>(null);

  const subjectObj =
    data.subjects.find((s) => s.id === targetSubject) ?? data.subjects[0] ?? BASE_SUBJECTS[0];
  const topicsForSubject = useMemo(
    () => data.topics.filter((t) => t.subjectId === targetSubject),
    [data.topics, targetSubject],
  );
  const resolvedDefaultTopicId = defaultTopicId || UNASSIGNED_TOPIC_ID;
  const lessonsForDefaultTopic = useMemo(() => {
    if (isUnassignedTopicId(resolvedDefaultTopicId)) {
      return data.lessons.filter((l) => l.subjectId === targetSubject);
    }
    const byTopic = data.lessons.filter(
      (l) => l.subjectId === targetSubject && l.topicId === resolvedDefaultTopicId,
    );
    return byTopic.length > 0
      ? byTopic
      : data.lessons.filter((l) => l.subjectId === targetSubject);
  }, [data.lessons, targetSubject, resolvedDefaultTopicId]);
  const resolvedDefaultLessonId = defaultLessonId || UNASSIGNED_LESSON_ID;
  const examsForSubject = useMemo(
    () => data.exams.filter((e) => e.subjectId === targetSubject),
    [data.exams, targetSubject],
  );

  const parsedResult = useMemo(() => {
    return parseStructuredQuestions(rawText, {
      subjectId: targetSubject,
      defaultTopicId: resolvedDefaultTopicId,
      defaultLessonId: resolvedDefaultLessonId,
      defaultExamIds: examLinkMode === 'existing' ? selectedExistingExamIds : [],
      topics: data.topics,
      lessons: data.lessons,
      exams: data.exams,
      autoCreateStructure,
      sourceFileName: uploadedFile?.name,
      autoInferExamFromFileName: examLinkMode === 'auto',
      imageMap: extractedImageMap,
    });
  }, [
    autoCreateStructure,
    data.exams,
    data.lessons,
    data.topics,
    examLinkMode,
    extractedImageMap,
    rawText,
    resolvedDefaultLessonId,
    resolvedDefaultTopicId,
    selectedExistingExamIds,
    targetSubject,
    uploadedFile?.name,
  ]);

  const effectivePreview = useMemo(() => {
    return parsedResult.questions
      .map((q, idx) => {
        const ov = previewOverrides[idx];
        if (ov?.excluded) return null;
        // If admin explicitly chose 'none', strip auto-extracted exam links unless overridden per-question
        const baseExamIds = examLinkMode === 'none' ? [] : q.examIds;
        const resolvedImg =
          ov?.imageUrl === null ? undefined : (ov?.imageUrl ?? q.imageUrl);
        const resolvedCaption = resolvedImg ? (ov?.imageCaption ?? q.imageCaption) : undefined;
        const mergedQuestion: Question = {
          ...q,
          topicId: ov?.topicId ?? q.topicId,
          lessonId: ov?.lessonId ?? q.lessonId,
          examIds: ov?.examIds ?? baseExamIds,
          imageUrl: resolvedImg,
          imageCaption: resolvedCaption,
        };
        return {
          idx,
          question: mergedQuestion,
        };
      })
      .filter((item): item is { idx: number; question: Question } => item !== null);
  }, [examLinkMode, parsedResult.questions, previewOverrides]);

  // Active new Topics, Lessons, and Exam Sets referenced by effectivePreview (with inline edits applied)
  const effectiveNewStructure = useMemo(() => {
    const usedTopicIds = new Set(effectivePreview.map((p) => p.question.topicId));
    const usedLessonIds = new Set(effectivePreview.map((p) => p.question.lessonId));
    const usedExamIds = new Set(effectivePreview.flatMap((p) => p.question.examIds));

    const newLessons = parsedResult.extracted.newLessons
      .filter((l) => usedLessonIds.has(l.id))
      .map((l) => ({
        ...l,
        title: (lessonTitleEdits[l.id] ?? l.title).trim() || l.title,
      }));

    newLessons.forEach((l) => usedTopicIds.add(l.topicId));

    const newTopics = parsedResult.extracted.newTopics
      .filter((t) => usedTopicIds.has(t.id))
      .map((t) => ({
        ...t,
        title: (topicTitleEdits[t.id] ?? t.title).trim() || t.title,
      }));

    const newExams = parsedResult.extracted.newExams
      .filter((e) => usedExamIds.has(e.id))
      .map((e) => {
        const ed = examEdits[e.id];
        return {
          ...e,
          title: (ed?.title ?? e.title).trim() || e.title,
          durationMinutes: Math.max(5, Math.min(180, ed?.durationMinutes ?? e.durationMinutes)),
        };
      });

    return { newTopics, newLessons, newExams };
  }, [effectivePreview, examEdits, lessonTitleEdits, parsedResult.extracted, topicTitleEdits]);

  const allPreviewTopics = useMemo(
    () => [
      ...topicsForSubject.map((t) => ({ ...t, isNew: false })),
      ...effectiveNewStructure.newTopics.map((t) => ({ ...t, isNew: true })),
    ],
    [effectiveNewStructure.newTopics, topicsForSubject],
  );

  const allPreviewLessons = useMemo(
    () => [
      ...data.lessons
        .filter((l) => l.subjectId === targetSubject)
        .map((l) => ({ ...l, isNew: false })),
      ...effectiveNewStructure.newLessons.map((l) => ({ ...l, isNew: true })),
    ],
    [data.lessons, effectiveNewStructure.newLessons, targetSubject],
  );

  const allPreviewExams = useMemo(
    () => [
      ...examsForSubject.map((e) => ({ ...e, isNew: false })),
      ...effectiveNewStructure.newExams.map((e) => ({ ...e, isNew: true })),
    ],
    [effectiveNewStructure.newExams, examsForSubject],
  );

  const resetPreviewEdits = () => {
    setPreviewOverrides({});
    setTopicTitleEdits({});
    setLessonTitleEdits({});
    setExamEdits({});
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFile(file);
    setImportNotice(null);
    setImportError(null);
    setExtractedFormatLabel(null);
    setExtractedImageMap({});
    setExtractedImageCount(0);
    resetPreviewEdits();
    setIsExtractingFile(true);
    try {
      const { text, formatLabel, imageMap, imageCount } = await extractTextFromUploadedFile(file);
      setRawText(text);
      setExtractedFormatLabel(formatLabel);
      setExtractedImageMap(imageMap);
      setExtractedImageCount(imageCount);
      if (!text.trim()) {
        setImportError(
          'Không tìm thấy lớp chữ trong tệp vừa tải lên (tệp có thể là PDF scan dạng ảnh). Bạn có thể bấm nút "Quét tệp này bằng AI" ngay bên dưới để AI tự đọc chữ và cắt hình ảnh!',
        );
      }
    } catch (err) {
      setImportError(
        err instanceof Error ? err.message : 'Không thể đọc tệp vừa chọn. Vui lòng kiểm tra định dạng .docx, .pdf hoặc .txt.',
      );
    } finally {
      setIsExtractingFile(false);
    }
  };

  const handleDownloadWordTemplate = async () => {
    setIsDownloadingTemplate(true);
    try {
      await downloadSubjectWordTemplate(subjectObj, data.topics, data.lessons, data.exams);
    } finally {
      setIsDownloadingTemplate(false);
    }
  };

  const handleCommitImport = async () => {
    if (effectivePreview.length === 0) return;
    setIsPublishing(true);
    setImportNotice(null);
    setImportError(null);
    try {
      const nowStamp = Date.now();
      const examSetsToCreate: ExamMeta[] = [...effectiveNewStructure.newExams];
      let questionsToSave: Question[] = [];

      for (let idx = 0; idx < effectivePreview.length; idx += 1) {
        const item = effectivePreview[idx];
        const qId = `q_${targetSubject}_${nowStamp}_${idx + 1}`;
        const preparedMainImg = item.question.imageUrl
          ? await prepareImageUrlForCloudSave(item.question.imageUrl, `${qId}_main`)
          : undefined;

        if (item.question.type === 'multiple_choice' && item.question.options.some((o) => Boolean(o.imageUrl))) {
          const preparedOpts = [];
          for (let oIdx = 0; oIdx < item.question.options.length; oIdx += 1) {
            const o = item.question.options[oIdx];
            const oUrl = o.imageUrl
              ? await prepareImageUrlForCloudSave(o.imageUrl, `${qId}_opt_${o.id || oIdx}`)
              : undefined;
            preparedOpts.push(oUrl ? { ...o, imageUrl: oUrl } : o);
          }
          questionsToSave.push({
            ...item.question,
            id: qId,
            ...(preparedMainImg ? { imageUrl: preparedMainImg } : { imageUrl: undefined }),
            options: preparedOpts,
          });
        } else {
          questionsToSave.push({
            ...item.question,
            id: qId,
            ...(preparedMainImg ? { imageUrl: preparedMainImg } : { imageUrl: undefined }),
          });
        }
      }

      if (examLinkMode === 'new' && newExamTitle.trim()) {
        const examId = `exam_cloud_${targetSubject}_${nowStamp}`;
        const mins = Math.max(5, Math.min(180, Number(newExamDuration) || 40));
        const manualExam: ExamMeta = {
          id: examId,
          subjectId: targetSubject,
          code: `DE-${String(nowStamp).slice(-4)}`,
          title: newExamTitle.trim(),
          durationMinutes: mins,
          description: '',
          difficulty: 'co_ban',
        };
        examSetsToCreate.push(manualExam);
        questionsToSave = questionsToSave.map((q) => ({
          ...q,
          examIds: Array.from(new Set([...q.examIds, examId])),
        }));
      }

      const res = await publishImportedExamAndQuestionsToCloud({
        subjectId: targetSubject,
        newTopics: effectiveNewStructure.newTopics,
        newLessons: effectiveNewStructure.newLessons,
        examSets: examSetsToCreate,
        questions: questionsToSave,
        publishImmediately,
        sourceFileName:
          uploadedFile?.name ??
          (examSetsToCreate[0] ? `${examSetsToCreate[0].title}.docx` : `nhap_${targetSubject}.txt`),
        sourceFile: uploadedFile,
      });

      const createdBits: string[] = [];
      if (res.createdTopicCount > 0) createdBits.push(`${res.createdTopicCount} chuyên đề`);
      if (res.createdLessonCount > 0) createdBits.push(`${res.createdLessonCount} bài học`);
      if (res.createdExamCount > 0) createdBits.push(`${res.createdExamCount} bộ đề`);
      const createdSummary = createdBits.length > 0 ? ` · Tự động tạo ${createdBits.join(', ')}` : '';

      await writeAdminLogDoc({
        section: 'Nhập tài liệu',
        action: publishImmediately
          ? 'Nhập Word/PDF & xuất bản Cloud Firestore'
          : 'Nhập Word/PDF dạng bản nháp',
        targetCollection: examSetsToCreate.length > 0 ? 'examSets' : 'questions',
        targetId: res.examSetId ?? res.importJobId,
        detail: `${subjectObj.name} · ${res.importedCount} câu hỏi${createdSummary}`,
      });

      setImportNotice(
        publishImmediately
          ? `Đã xuất bản thành công ${res.importedCount} câu hỏi môn ${subjectObj.name}${createdSummary} lên Cloud Firestore. Học sinh trên mọi thiết bị nhìn thấy ngay!`
          : `Đã lưu bản nháp ${res.importedCount} câu hỏi${createdSummary} lên Cloud Firestore (đang ẩn khỏi học sinh cho đến khi bật Hiện).`,
      );
      setRawText('');
      setNewExamTitle('');
      setUploadedFile(null);
      setExtractedFormatLabel(null);
      setExtractedImageMap({});
      setExtractedImageCount(0);
      resetPreviewEdits();
      onRefreshAdminCloud?.();
    } catch (err) {
      console.error('Cloud import failed:', err);
      setImportError(
        'Không thể lưu câu hỏi lên Cloud Firestore. Vui lòng kiểm tra kết nối mạng và phiên đăng nhập Chủ sở hữu.',
      );
    } finally {
      setIsPublishing(false);
    }
  };

  const totalNewStructureCount =
    effectiveNewStructure.newTopics.length +
    effectiveNewStructure.newLessons.length +
    effectiveNewStructure.newExams.length;

  return (
    <div className="space-y-6">
      {/* AI Multi-File Importer Hero Card (PDF / Word / Multiple Images -> Auto-update Question Bank) */}
      <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
            <Sparkles className="w-4 h-4" />
            <span>Trích xuất câu hỏi tự động bằng AI (giống công cụ tạo Ô chữ)</span>
          </div>
          <h2 className="font-display text-base font-bold text-white">
            Tải lên PDF, Word (.docx) hoặc nhiều ảnh bài tập cùng lúc
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Hỗ trợ tải nhiều trang PDF scan, nhiều ảnh chụp phiếu bài tập / đề thi hoặc tệp Word cùng lúc cho <strong>tất cả các môn học</strong>.
            AI <strong>tự động nhận diện môn học</strong>, không bắt buộc chọn trước chuyên đề hay bài học (AI tự gợi ý hoặc để trống để Admin cập nhật sau) và <strong>tự động cập nhật thẳng vào Ngân hàng câu hỏi Cloud</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer">
            <ImageIcon className="w-4 h-4" />
            <span>Chọn PDF / Word / Nhiều ảnh...</span>
            <input
              type="file"
              multiple
              accept=".pdf,.docx,.txt,image/png,image/jpeg,image/webp,image/gif"
              className="sr-only"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                e.target.value = '';
                if (files.length > 0) {
                  setAiDroppedFiles(files);
                  setShowAiBatchModal(true);
                }
              }}
            />
          </label>
          <button
            type="button"
            onClick={() => {
              setAiDroppedFiles(undefined);
              setShowAiBatchModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Mở bảng nhập AI</span>
          </button>
        </div>
      </div>

      {/* Step 1 Banner: All-Subjects Template Selector & Download */}
      <div className="bg-sky-50/80 border border-sky-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-bold text-slate-950">
              1. Chọn môn học & tải file cấu trúc mẫu chuẩn
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed max-w-2xl">
              Chọn bất kỳ môn học nào bên dưới để tải tệp mẫu Word (.docx) hoặc văn bản (.txt) cho môn{' '}
              <strong>{subjectObj.name}</strong>. Khi tải tệp Word/PDF lên, hệ thống sẽ{' '}
              <strong>tự động trích xuất và tạo mới Chuyên đề, Bài học, Bộ đề</strong> nếu chưa có sẵn trong cơ sở dữ liệu.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={isDownloadingTemplate}
              onClick={() => void handleDownloadWordTemplate()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>
                {isDownloadingTemplate
                  ? 'Đang tạo tệp Word...'
                  : `Tải mẫu Word (.docx) — ${subjectObj.name}`}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                downloadSubjectTextTemplate(subjectObj, data.topics, data.lessons, data.exams)
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-sky-300 bg-white hover:bg-sky-50 text-sky-900 text-xs font-semibold cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Tải mẫu (.txt) — {subjectObj.name}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRawText(buildSubjectTemplateText(subjectObj, data.topics, data.lessons, data.exams));
                resetPreviewEdits();
                setImportNotice(null);
                setImportError(null);
              }}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              Nạp mẫu vào khung nhập
            </button>
          </div>
        </div>

        {/* All-Subjects Picker Bar right inside Step 1 */}
        <div className="pt-3 border-t border-sky-200/80 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-700 mr-1">
            Chọn môn học ({data.subjects.length} môn):
          </span>
          {data.subjects.map((s) => {
            const isSelected = s.id === targetSubject;
            const sTopicCount = data.topics.filter((t) => t.subjectId === s.id).length;
            const sLessonCount = data.lessons.filter((l) => l.subjectId === s.id).length;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setTargetSubject(s.id);
                  setDefaultTopicId(UNASSIGNED_TOPIC_ID);
                  setDefaultLessonId(UNASSIGNED_LESSON_ID);
                  setSelectedExistingExamIds([]);
                  resetPreviewEdits();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-sky-200 hover:border-sky-400 hover:bg-sky-50'
                }`}
              >
                <span>{s.name}</span>
                <span className={`ml-1.5 font-mono text-[11px] ${isSelected ? 'text-sky-200' : 'text-slate-400'}`}>
                  ({sTopicCount} CĐ · {sLessonCount} bài)
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left: Upload Word/PDF + Relational Linking Config */}
        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              2. Tải tệp Word (.docx) / PDF (.pdf) & Thiết lập trích xuất
            </h3>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-sky-900 bg-sky-50 border border-sky-200 px-2.5 py-1.5 rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={autoCreateStructure}
                onChange={(e) => {
                  setAutoCreateStructure(e.target.checked);
                  resetPreviewEdits();
                }}
                className="w-3.5 h-3.5 accent-sky-600"
              />
              <span>Tự tạo Chuyên đề, Bài học, Bộ đề mới từ tệp</span>
            </label>
          </div>

          {/* Subject, Default Topic, Default Lesson */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Môn học</span>
              <select
                value={targetSubject}
                onChange={(e) => {
                  setTargetSubject(e.target.value as SubjectId);
                  setDefaultTopicId(UNASSIGNED_TOPIC_ID);
                  setDefaultLessonId(UNASSIGNED_LESSON_ID);
                  setSelectedExistingExamIds([]);
                  resetPreviewEdits();
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-800"
              >
                {data.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Chuyên đề mặc định (không bắt buộc)</span>
              <select
                value={resolvedDefaultTopicId}
                onChange={(e) => {
                  setDefaultTopicId(e.target.value);
                  setDefaultLessonId(UNASSIGNED_LESSON_ID);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-700"
              >
                <option value={UNASSIGNED_TOPIC_ID}>Không gắn mặc định (cập nhật sau)</option>
                {topicsForSubject.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Bài học mặc định (không bắt buộc)</span>
              <select
                value={resolvedDefaultLessonId}
                onChange={(e) => setDefaultLessonId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-700"
              >
                <option value={UNASSIGNED_LESSON_ID}>Không gắn mặc định (cập nhật sau)</option>
                {lessonsForDefaultTopic.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Optional Exam Set Linking Mode */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-800">
              <span>Liên kết bộ đề:</span>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="exam_link_mode"
                  checked={examLinkMode === 'auto'}
                  onChange={() => setExamLinkMode('auto')}
                  className="accent-sky-600"
                />
                <span>Tự động trích xuất từ tệp</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="exam_link_mode"
                  checked={examLinkMode === 'none'}
                  onChange={() => setExamLinkMode('none')}
                  className="accent-sky-600"
                />
                <span>Không gắn bộ đề</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="exam_link_mode"
                  checked={examLinkMode === 'existing'}
                  onChange={() => setExamLinkMode('existing')}
                  className="accent-sky-600"
                />
                <span>Gắn bộ đề có sẵn</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="exam_link_mode"
                  checked={examLinkMode === 'new'}
                  onChange={() => setExamLinkMode('new')}
                  className="accent-sky-600"
                />
                <span>Đặt tên bộ đề thủ công</span>
              </label>
            </div>

            {examLinkMode === 'existing' && (
              <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                {examsForSubject.map((ex) => {
                  const checked = selectedExistingExamIds.includes(ex.id);
                  return (
                    <label
                      key={ex.id}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs cursor-pointer ${
                        checked
                          ? 'bg-sky-50 border-sky-400 text-sky-900 font-semibold'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          setSelectedExistingExamIds((prev) =>
                            prev.includes(ex.id)
                              ? prev.filter((id) => id !== ex.id)
                              : [...prev, ex.id],
                          );
                        }}
                        className="accent-sky-600"
                      />
                      <span>{ex.title}</span>
                    </label>
                  );
                })}
              </div>
            )}

            {examLinkMode === 'new' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={newExamTitle}
                  onChange={(e) => setNewExamTitle(e.target.value)}
                  placeholder="Tên bộ đề mới (VD: Đề ôn tập số 16)"
                  className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                />
                <input
                  type="number"
                  min={5}
                  max={180}
                  value={newExamDuration}
                  onChange={(e) => setNewExamDuration(e.target.value)}
                  placeholder="Phút"
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono"
                />
              </div>
            )}
          </div>

          {/* File Upload Drop Button (.docx / .pdf / .txt) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-dashed border-sky-400 bg-sky-50/50 hover:bg-sky-50 text-xs font-bold text-sky-900 cursor-pointer">
              <Upload className="w-4 h-4 text-sky-700" />
              <span>
                {isExtractingFile
                  ? 'Đang trích xuất nội dung từ tệp...'
                  : uploadedFile
                    ? `${uploadedFile.name}${extractedFormatLabel ? ` (${extractedFormatLabel})` : ''}`
                    : 'Chọn tệp Word (.docx), PDF (.pdf) hoặc Văn bản (.txt)'}
              </span>
              <input
                type="file"
                accept=".docx,.doc,.pdf,.txt,.md"
                onChange={(e) => void handleFileUpload(e)}
                className="hidden"
              />
            </label>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={publishImmediately}
                onChange={(e) => setPublishImmediately(e.target.checked)}
                className="w-4 h-4 accent-emerald-600"
              />
              <span>Xuất bản ngay cho học sinh mọi thiết bị</span>
            </label>
          </div>

          <textarea
            rows={10}
            value={rawText}
            onChange={(e) => {
              setRawText(e.target.value);
              resetPreviewEdits();
              setImportNotice(null);
              setImportError(null);
            }}
            placeholder="Tải file Word (.docx) / PDF (.pdf) lên hoặc dán nội dung (hỗ trợ tiêu đề ĐỀ SỐ..., CHUYÊN ĐỀ..., Bài học:... và dòng Chuyên đề:/Bài học:/Bộ đề:)..."
            className="w-full p-3.5 rounded-xl border border-slate-300 font-mono text-xs leading-relaxed focus:border-sky-600 focus:outline-none"
          />

          {parsedResult.warnings.length > 0 && (
            <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 space-y-1">
              <p className="font-bold">Lưu ý kiểm tra định dạng ({parsedResult.warnings.length}):</p>
              <ul className="list-disc pl-4 space-y-0.5">
                {parsedResult.warnings.slice(0, 5).map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {importNotice && (
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{importNotice}</span>
            </div>
          )}

          {extractedImageCount > 0 && (
            <div className="rounded-lg bg-violet-50 border border-violet-200 px-3.5 py-2 text-xs font-semibold text-violet-900 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-violet-600 shrink-0" />
                <span>
                  Đã tự động trích xuất {extractedImageCount} hình ảnh từ tệp và gắn vào các câu hỏi tương ứng (mã <code className="font-mono">[HÌNH_ẢNH: ...]</code> trong khung chữ).
                </span>
              </span>
            </div>
          )}

          {importError && (
            <div className="rounded-lg bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{importError}</span>
              </div>
              {uploadedFile && (
                <button
                  type="button"
                  onClick={() => {
                    setAiDroppedFiles([uploadedFile]);
                    setShowAiBatchModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Quét tệp này bằng AI</span>
                </button>
              )}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              disabled={effectivePreview.length === 0 || isPublishing || isExtractingFile}
              onClick={() => void handleCommitImport()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>
                {isPublishing
                  ? 'Đang lưu cấu trúc & câu hỏi lên Cloud Firestore...'
                  : publishImmediately
                    ? `Tạo cấu trúc & Xuất bản ${effectivePreview.length} câu`
                    : `Tạo cấu trúc & Lưu nháp ${effectivePreview.length} câu`}
              </span>
            </button>
          </div>
        </div>

        {/* Right: Auto-Extracted Structure Card + Per-Question Preview */}
        <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900">
              3. Cấu trúc trích xuất & Câu hỏi ({effectivePreview.length})
            </h3>
          </div>

          {/* Auto-Extracted Topics, Lessons, and Exam Sets Panel */}
          {totalNewStructureCount > 0 && (
            <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-emerald-950">
                  Tự động tạo mới khi xuất bản ({effectiveNewStructure.newTopics.length} chuyên đề ·{' '}
                  {effectiveNewStructure.newLessons.length} bài học ·{' '}
                  {effectiveNewStructure.newExams.length} bộ đề)
                </p>
              </div>

              {effectiveNewStructure.newTopics.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold text-emerald-900 uppercase tracking-wide">
                    Chuyên đề mới ({effectiveNewStructure.newTopics.length})
                  </p>
                  {effectiveNewStructure.newTopics.map((topic) => {
                    const qCount = effectivePreview.filter((p) => p.question.topicId === topic.id).length;
                    return (
                      <div key={topic.id} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={topicTitleEdits[topic.id] ?? topic.title}
                          onChange={(e) =>
                            setTopicTitleEdits((prev) => ({ ...prev, [topic.id]: e.target.value }))
                          }
                          className="flex-1 px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs font-semibold text-slate-900"
                        />
                        <span className="text-[11px] font-mono text-emerald-800 shrink-0">
                          {qCount} câu
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {effectiveNewStructure.newLessons.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold text-emerald-900 uppercase tracking-wide">
                    Bài học mới ({effectiveNewStructure.newLessons.length})
                  </p>
                  {effectiveNewStructure.newLessons.map((lesson) => {
                    const parentTopic = allPreviewTopics.find((t) => t.id === lesson.topicId);
                    const qCount = effectivePreview.filter((p) => p.question.lessonId === lesson.id).length;
                    return (
                      <div key={lesson.id} className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={lessonTitleEdits[lesson.id] ?? lesson.title}
                            onChange={(e) =>
                              setLessonTitleEdits((prev) => ({ ...prev, [lesson.id]: e.target.value }))
                            }
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs font-semibold text-slate-900"
                          />
                          <span className="text-[11px] font-mono text-emerald-800 shrink-0">
                            {qCount} câu
                          </span>
                        </div>
                        {parentTopic && (
                          <p className="text-[11px] text-emerald-800 pl-1">
                            Thuộc chuyên đề: {parentTopic.title}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {effectiveNewStructure.newExams.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold text-emerald-900 uppercase tracking-wide">
                    Bộ đề mới ({effectiveNewStructure.newExams.length})
                  </p>
                  {effectiveNewStructure.newExams.map((ex) => {
                    const qCount = effectivePreview.filter((p) =>
                      p.question.examIds.includes(ex.id),
                    ).length;
                    const ed = examEdits[ex.id];
                    return (
                      <div key={ex.id} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={ed?.title ?? ex.title}
                          onChange={(e) =>
                            setExamEdits((prev) => ({
                              ...prev,
                              [ex.id]: { ...prev[ex.id], title: e.target.value },
                            }))
                          }
                          className="flex-1 px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs font-semibold text-slate-900"
                        />
                        <input
                          type="number"
                          min={5}
                          max={180}
                          value={ed?.durationMinutes ?? ex.durationMinutes}
                          onChange={(e) =>
                            setExamEdits((prev) => ({
                              ...prev,
                              [ex.id]: {
                                ...prev[ex.id],
                                durationMinutes: Number(e.target.value) || 40,
                              },
                            }))
                          }
                          title="Thời gian làm bài (phút)"
                          className="w-16 px-2 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs font-mono text-slate-900 text-center"
                        />
                        <span className="text-[11px] font-mono text-emerald-800 shrink-0">
                          {qCount} câu
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {effectivePreview.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">
              Chưa có câu hỏi hợp lệ. Hãy tải tệp Word/PDF hoặc nhấn &ldquo;Nạp mẫu vào khung nhập&rdquo;.
            </p>
          ) : (
            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {effectivePreview.map(({ idx, question: q }, displayIdx) => {
                const qLessons = allPreviewLessons.filter((l) => l.topicId === q.topicId);
                return (
                  <div
                    key={`${q.id}_${idx}`}
                    tabIndex={0}
                    onPaste={(e) => {
                      if (!clipboardDataHasImage(e.clipboardData)) return;
                      e.preventDefault();
                      void extractImageDataUrlFromClipboardData(e.clipboardData).then((img) => {
                        if (img) {
                          setPreviewOverrides((prev) => ({
                            ...prev,
                            [idx]: { ...prev[idx], imageUrl: img },
                          }));
                          setImportPasteFeedback({
                            idx,
                            ok: true,
                            text: 'Đã dán ảnh từ bộ nhớ tạm!',
                          });
                        }
                      });
                    }}
                    className="border border-slate-200 rounded-lg p-3.5 space-y-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-slate-900 leading-snug">
                        {displayIdx + 1}. {q.prompt}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewOverrides((prev) => ({
                            ...prev,
                            [idx]: { ...prev[idx], excluded: true },
                          }))
                        }
                        title="Loại bỏ câu này khỏi lần nhập"
                        className="text-slate-400 hover:text-rose-600 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Extracted or manually attached / pasted question image preview + controls */}
                    <div className="space-y-1.5">
                      {q.imageUrl && (
                        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2 inline-flex flex-col gap-1 max-w-full">
                          <img
                            src={q.imageUrl}
                            alt={q.imageCaption || `Hình ảnh câu ${displayIdx + 1}`}
                            className="max-h-36 w-auto object-contain rounded bg-white"
                          />
                          {q.imageCaption && (
                            <span className="text-[11px] text-slate-500">{q.imageCaption}</span>
                          )}
                        </div>
                      )}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await readImageDataUrlFromClipboard();
                            if (res.dataUrl) {
                              setPreviewOverrides((prev) => ({
                                ...prev,
                                [idx]: { ...prev[idx], imageUrl: res.dataUrl },
                              }));
                              setImportPasteFeedback({
                                idx,
                                ok: true,
                                text: 'Đã dán ảnh từ bộ nhớ tạm!',
                              });
                            } else if (res.error) {
                              setImportPasteFeedback({ idx, ok: false, text: res.error });
                            }
                          }}
                          title="Dán ảnh trực tiếp từ bộ nhớ tạm (hoặc bấm vào thẻ câu hỏi rồi nhấn Ctrl+V)"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-violet-300 bg-violet-50 hover:bg-violet-100 text-[11px] font-semibold text-violet-800 cursor-pointer"
                        >
                          <ClipboardPaste className="w-3 h-3" />
                          <span>Dán ảnh (Ctrl+V)</span>
                        </button>
                        <label className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 cursor-pointer">
                          <ImageIcon className="w-3 h-3 text-violet-600" />
                          <span>{q.imageUrl ? 'Thay ảnh' : 'Thêm ảnh'}</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/gif"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0] ?? null;
                              e.target.value = '';
                              const compressed = await readAndCompressPickedImageFile(file);
                              if (compressed) {
                                setPreviewOverrides((prev) => ({
                                  ...prev,
                                  [idx]: { ...prev[idx], imageUrl: compressed },
                                }));
                                setImportPasteFeedback(null);
                              }
                            }}
                          />
                        </label>
                        {q.imageUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              setPreviewOverrides((prev) => ({
                                ...prev,
                                [idx]: { ...prev[idx], imageUrl: null, imageCaption: undefined },
                              }));
                              setImportPasteFeedback(null);
                            }}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-rose-200 bg-rose-50 hover:bg-rose-100 text-[11px] font-semibold text-rose-700 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Xóa ảnh</span>
                          </button>
                        )}
                      </div>
                      {importPasteFeedback?.idx === idx && (
                        <p
                          className={`text-[11px] font-semibold ${
                            importPasteFeedback.ok ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {importPasteFeedback.text}
                        </p>
                      )}
                    </div>

                    {q.type === 'multiple_choice' && (
                      <ul className="space-y-1 text-xs text-slate-600">
                        {q.options.map((o) => (
                          <li
                            key={o.id}
                            className={`flex items-center gap-2 ${
                              o.id === q.correctOptionId ? 'font-bold text-emerald-700' : ''
                            }`}
                          >
                            {o.imageUrl && (
                              <img
                                src={o.imageUrl}
                                alt={`Đáp án ${o.id.toUpperCase()}`}
                                className="w-10 h-10 object-contain rounded border border-slate-200 bg-white p-0.5 shrink-0"
                              />
                            )}
                            <span>
                              {o.id.toUpperCase()}. {o.text}
                              {o.id === q.correctOptionId ? ' ✓' : ''}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {q.type === 'essay' && (
                      <p className="text-xs text-slate-600 bg-slate-50 rounded p-2">
                        <strong>Tự luận ({q.points}đ):</strong> {q.modelAnswer}
                      </p>
                    )}

                    {q.type === 'multi_part_choice' && (
                      <ul className="space-y-0.5 text-xs text-slate-600">
                        {q.statements.map((st) => (
                          <li key={st.id}>
                            {st.label} {st.text} — <strong>{st.isTrue ? 'Đúng' : 'Sai'}</strong>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Per-question Topic / Lesson / Exam quick override (includes auto-extracted [Mới] items) */}
                    <div className="grid grid-cols-1 gap-1.5 pt-2 border-t border-slate-100 text-xs">
                      <select
                        value={q.topicId}
                        onChange={(e) => {
                          const nextTopic = e.target.value;
                          const firstLesson = isUnassignedTopicId(nextTopic)
                            ? undefined
                            : allPreviewLessons.find((l) => l.topicId === nextTopic);
                          setPreviewOverrides((prev) => ({
                            ...prev,
                            [idx]: {
                              ...prev[idx],
                              topicId: nextTopic,
                              lessonId: isUnassignedTopicId(nextTopic)
                                ? UNASSIGNED_LESSON_ID
                                : firstLesson?.id ?? prev[idx]?.lessonId ?? UNASSIGNED_LESSON_ID,
                            },
                          }));
                        }}
                        className="px-2 py-1 rounded border border-slate-200 bg-slate-50 text-slate-700"
                      >
                        <option value={UNASSIGNED_TOPIC_ID}>Chuyên đề: Chưa gắn (cập nhật sau)</option>
                        {allPreviewTopics.map((t) => (
                          <option key={t.id} value={t.id}>
                            Chuyên đề{t.isNew ? ' [Mới]' : ''}: {t.title}
                          </option>
                        ))}
                      </select>

                      <select
                        value={q.lessonId}
                        onChange={(e) =>
                          setPreviewOverrides((prev) => ({
                            ...prev,
                            [idx]: { ...prev[idx], lessonId: e.target.value },
                          }))
                        }
                        className="px-2 py-1 rounded border border-slate-200 bg-slate-50 text-slate-700"
                      >
                        <option value={UNASSIGNED_LESSON_ID}>Bài học: Chưa gắn (cập nhật sau)</option>
                        {(qLessons.length > 0 ? qLessons : allPreviewLessons).map((l) => (
                          <option key={l.id} value={l.id}>
                            Bài học{l.isNew ? ' [Mới]' : ''}: {l.title}
                          </option>
                        ))}
                      </select>

                      <select
                        value={q.examIds[0] ?? ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPreviewOverrides((prev) => ({
                            ...prev,
                            [idx]: { ...prev[idx], examIds: val ? [val] : [] },
                          }));
                        }}
                        className="px-2 py-1 rounded border border-slate-200 bg-slate-50 text-sky-800 font-medium"
                      >
                        <option value="">Bộ đề: Không gắn (chỉ theo Chuyên đề & Bài học)</option>
                        {allPreviewExams.map((ex) => (
                          <option key={ex.id} value={ex.id}>
                            Bộ đề{ex.isNew ? ' [Mới]' : ''}: {ex.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Cloud Import Jobs */}
      {adminCloud.importJobs.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Lịch sử phiên nhập tài liệu trên Cloud Firestore ({adminCloud.importJobs.length})
            </h3>
          </div>
          <div className="divide-y divide-slate-200">
            {adminCloud.importJobs.slice(0, 10).map((job) => (
              <div
                key={job.id}
                className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-semibold text-slate-900">{job.summary ?? job.id}</span>
                  <span className="text-slate-400 mx-1.5">·</span>
                  <span className="font-mono text-slate-500">Môn: {job.subjectId}</span>
                </div>
                <span className="font-mono text-slate-500 tabular-nums">
                  {new Date(job.createdAtIso).toLocaleString('vi-VN')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <BatchQuestionImportModal
        open={showAiBatchModal}
        defaultSubjectId="auto"
        initialFiles={aiDroppedFiles}
        subjects={data.subjects}
        topics={data.topics}
        lessons={data.lessons}
        exams={data.exams}
        existingQuestions={data.questions}
        onImportedBatch={({ importedCount, subjectIds, examTitle }) => {
          const subjLabel = subjectIds
            .map((sId) => data.subjects.find((s) => s.id === sId)?.name ?? sId)
            .join(', ');
          setImportNotice(
            `AI đã tự động nhận diện môn (${subjLabel}) và cập nhật ${importedCount} câu hỏi${examTitle ? ` (bộ đề: ${examTitle})` : ''} vào Ngân hàng câu hỏi Cloud Firestore!`,
          );
          setImportError(null);
          onRefreshAdminCloud?.();
        }}
        onClose={() => {
          setShowAiBatchModal(false);
          setAiDroppedFiles(undefined);
        }}
      />
    </div>
  );
};

/* ============================================================================
 * 6. KIỂM DUYỆT NỘI DUNG (Duyệt / Cần sửa / Ẩn-Hiện / Xóa / Mở sửa)
 * ============================================================================ */
export const AdminModerationSection: React.FC<AdminSectionCommonProps> = ({
  data,
  actorEmail,
  onSelectSection,
  onUpdateCms,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | ModerationStatus>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const rows = useMemo(() => {
    return data.questions.filter((q) => {
      const status: ModerationStatus = data.moderationMap[q.id]?.status ?? 'approved';
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      if (subjectFilter !== 'all' && q.subjectId !== subjectFilter) return false;
      return true;
    });
  }, [data.moderationMap, data.questions, statusFilter, subjectFilter]);

  const setStatus = (q: AdminQuestionItem, status: ModerationStatus) => {
    const note = noteDrafts[q.id] ?? data.moderationMap[q.id]?.note ?? '';
    onUpdateCms(
      (prev) => ({
        ...prev,
        moderationMap: {
          ...prev.moderationMap,
          [q.id]: {
            status,
            note,
            updatedAtIso: new Date().toISOString(),
            reviewerEmail: actorEmail,
          },
        },
      }),
      'Kiểm duyệt nội dung',
      status === 'approved' ? 'Duyệt câu hỏi' : 'Đánh dấu cần sửa',
      `${q.id}${note ? ` — ${note}` : ''}`,
    );
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'pending', label: 'Chờ duyệt' },
              { id: 'needs_revision', label: 'Cần sửa' },
              { id: 'approved', label: 'Đã duyệt' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-700"
        >
          <option value="all">Tất cả môn học</option>
          {data.subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Câu hỏi</th>
                <th className="py-3 px-4">Kiểm duyệt</th>
                <th className="py-3 px-4">Ghi chú</th>
                <th className="py-3 px-4 text-right">Thao tác nhanh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.slice(0, 30).map((q) => {
                const rec = data.moderationMap[q.id];
                const meta = getModerationLabel(rec?.status);
                return (
                  <tr key={q.id} className={`hover:bg-slate-50/70 ${!q.published ? 'bg-slate-50/80 opacity-75' : ''}`}>
                    <td className="py-3 px-4 max-w-md">
                      <p className="font-medium text-slate-900 line-clamp-2">{q.prompt}</p>
                      <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                        {q.id} · {q.published ? 'Đang hiển thị' : 'Đang ẩn'}
                      </p>
                    </td>
                    <td className={`py-3 px-4 text-xs font-semibold whitespace-nowrap ${meta.textClass}`}>
                      {meta.label}
                    </td>
                    <td className="py-3 px-4">
                      <input
                        type="text"
                        value={noteDrafts[q.id] ?? rec?.note ?? ''}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        placeholder="Thêm ghi chú..."
                        className="w-full min-w-[140px] px-2.5 py-1.5 rounded border border-slate-300 text-xs"
                      />
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap space-x-1">
                      {confirmDeleteId === q.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateCms(
                                (prev) => ({
                                  ...prev,
                                  deletedQuestionIds: [...prev.deletedQuestionIds, q.id],
                                }),
                                'Kiểm duyệt nội dung',
                                'Xóa câu hỏi',
                                q.id,
                              );
                              setConfirmDeleteId(null);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                          >
                            Xóa ngay
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            Hủy
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => setStatus(q, 'approved')}
                            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Duyệt</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setStatus(q, 'needs_revision')}
                            className="px-2 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold cursor-pointer"
                          >
                            Cần sửa
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateCms(
                                (prev) => ({
                                  ...prev,
                                  questionOverrides: {
                                    ...prev.questionOverrides,
                                    [q.id]: {
                                      ...prev.questionOverrides[q.id],
                                      published: !q.published,
                                    },
                                  },
                                }),
                                'Kiểm duyệt nội dung',
                                q.published ? 'Ẩn câu hỏi' : 'Hiện câu hỏi',
                                q.id,
                              )
                            }
                            className="px-2 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            {q.published ? 'Ẩn' : 'Hiện'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectSection('questions', q.id)}
                            className="px-2 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(q.id)}
                            className="px-2 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
                          >
                            Xóa
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-sm text-slate-500">
                    Không có câu hỏi nào thuộc trạng thái đang chọn.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
