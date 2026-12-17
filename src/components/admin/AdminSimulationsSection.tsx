import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  CloudUpload,
  Eye,
  EyeOff,
  FileCode2,
  FlaskConical,
  Loader2,
  Pencil,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  BUILTIN_SIMULATIONS,
  deleteSimulationFromCloud,
  importBuiltInStarterToCloud,
  MathSimulationMeta,
  resolveLinkedLessonForSimulation,
  saveSimulationWithBody,
  SimulationPublishStatus,
  subscribeAllSimulationsForAdmin,
  updateSimulationStatus,
} from '../../firebase/simulationService';
import { LessonMeta } from '../../types/curriculum';
import {
  getSimulationIdPrefix,
  MathSimulationSemester,
  ParsedSimulationFile,
  readAndParseSimulationFile,
  slugifySimulationId,
} from '../../utils/simulationHtmlParser';
import { MathSimulationViewer } from '../views/MathSimulationViewer';
import { FreeNumberInput } from './FreeNumberInput';

type SimulationAdminSubject = 'toan' | 'khoa_hoc';

const SIMULATION_SUBJECT_CONFIG: Record<
  SimulationAdminSubject,
  {
    id: SimulationAdminSubject;
    name: string;
    kingdomName: string;
    accentBadge: string;
    accentActiveBtn: string;
  }
> = {
  toan: {
    id: 'toan',
    name: 'Toán học',
    kingdomName: 'Vương quốc Toán học',
    accentBadge: 'bg-indigo-100 text-indigo-800',
    accentActiveBtn: 'bg-indigo-600 text-white shadow-xs',
  },
  khoa_hoc: {
    id: 'khoa_hoc',
    name: 'Khoa học',
    kingdomName: 'Vương quốc Khoa học',
    accentBadge: 'bg-teal-100 text-teal-800',
    accentActiveBtn: 'bg-teal-600 text-white shadow-xs',
  },
};

interface AdminSimulationsSectionProps {
  lessons: LessonMeta[];
}

interface QueuedUploadItem extends ParsedSimulationFile {
  queueKey: string;
  id: string;
  xpReward: number;
  starReward: number;
  order: number;
  status: SimulationPublishStatus;
  linkedLessonId: string;
}

const SEMESTER_LABELS: Record<MathSimulationSemester, string> = {
  hk1: 'Học kì 1',
  hk2: 'Học kì 2',
  all: 'Cả năm',
};

function formatFileSizeKb(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export const AdminSimulationsSection: React.FC<AdminSimulationsSectionProps> = ({
  lessons,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceFileInputRef = useRef<HTMLInputElement | null>(null);

  const [activeSubject, setActiveSubject] = useState<SimulationAdminSubject>('toan');
  const [cloudSimulations, setCloudSimulations] = useState<MathSimulationMeta[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  // Bulk upload queue state
  const [isDragging, setIsDragging] = useState(false);
  const [uploadQueue, setUploadQueue] = useState<QueuedUploadItem[]>([]);
  const [parseErrors, setParseErrors] = useState<string[]>([]);
  const [savingBatch, setSavingBatch] = useState(false);
  const [savingProgress, setSavingProgress] = useState<{ done: number; total: number } | null>(null);
  const [toastMessage, setToastMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | SimulationPublishStatus>('all');
  const [semesterFilter, setSemesterFilter] = useState<'all_filter' | MathSimulationSemester>('all_filter');

  // Preview & Edit modal state
  const [previewTarget, setPreviewTarget] = useState<{
    sim: MathSimulationMeta;
    preloadedHtml?: string;
  } | null>(null);
  const [editingSim, setEditingSim] = useState<MathSimulationMeta | null>(null);
  const [editDraft, setEditDraft] = useState<{
    title: string;
    lessonNumber: number;
    topicTitle: string;
    semester: MathSimulationSemester;
    description: string;
    xpReward: number;
    starReward: number;
    order: number;
    status: SimulationPublishStatus;
    linkedLessonId: string;
    replacementHtml?: string;
    replacementFileName?: string;
    replacementFileSize?: number;
  } | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [importingStarter, setImportingStarter] = useState(false);

  const activeSubjectMeta = SIMULATION_SUBJECT_CONFIG[activeSubject];

  const subjectLessons = useMemo(
    () => lessons.filter((l) => l.subjectId === activeSubject),
    [activeSubject, lessons],
  );

  const subjectCloudSimulations = useMemo(
    () => cloudSimulations.filter((s) => s.subjectId === activeSubject),
    [activeSubject, cloudSimulations],
  );

  const countBySubject = useMemo(
    () => ({
      toan: cloudSimulations.filter((s) => s.subjectId === 'toan').length,
      khoa_hoc: cloudSimulations.filter((s) => s.subjectId === 'khoa_hoc').length,
    }),
    [cloudSimulations],
  );

  useEffect(() => {
    setLoadingList(true);
    const unsub = subscribeAllSimulationsForAdmin(
      (items) => {
        setCloudSimulations(items);
        setLoadingList(false);
        setListError(null);
      },
      (err) => {
        setListError(
          err instanceof Error ? err.message : 'Không thể tải danh sách mô phỏng từ Cloud.',
        );
        setLoadingList(false);
      },
    );
    return () => unsub();
  }, []);

  const currentStarter = useMemo(
    () => BUILTIN_SIMULATIONS.find((s) => s.subjectId === activeSubject) ?? null,
    [activeSubject],
  );

  const hasCloudStarter = useMemo(
    () =>
      currentStarter
        ? cloudSimulations.some((s) => s.id === currentStarter.id)
        : true,
    [cloudSimulations, currentStarter],
  );

  const showToast = (type: 'success' | 'error', text: string) => {
    setToastMessage({ type, text });
  };

  const handleSwitchSubject = (nextSubject: SimulationAdminSubject) => {
    if (nextSubject === activeSubject) return;
    setActiveSubject(nextSubject);
    setUploadQueue([]);
    setParseErrors([]);
    setSearchQuery('');
    setStatusFilter('all');
    setSemesterFilter('all_filter');
    setConfirmDeleteId(null);
  };

  const handleFilesSelected = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const errors: string[] = [];
    const parsedItems: QueuedUploadItem[] = [];

    for (let i = 0; i < files.length; i += 1) {
      const file = files[i];
      const result = await readAndParseSimulationFile(file, activeSubject);
      if (!result.ok) {
        errors.push(result.error);
        continue;
      }

      const data = result.data;
      // Auto-match a lesson of the active subject with exact lesson number
      const matchedLesson = resolveLinkedLessonForSimulation(
        {
          subjectId: activeSubject,
          lessonNumber: data.lessonNumber,
          title: data.title,
        },
        subjectLessons,
      );

      parsedItems.push({
        ...data,
        queueKey: `${Date.now()}_${i}_${Math.random().toString(36).slice(2, 7)}`,
        id: data.suggestedId,
        xpReward: 15,
        starReward: 1,
        order:
          data.lessonNumber > 0
            ? data.lessonNumber
            : subjectCloudSimulations.length + parsedItems.length + 1,
        status: 'published',
        linkedLessonId: matchedLesson?.id ?? '',
      });
    }

    setParseErrors(errors);
    if (parsedItems.length > 0) {
      setUploadQueue((prev) => [...prev, ...parsedItems]);
    }
  };

  const updateQueuedItem = (
    queueKey: string,
    patch: Partial<QueuedUploadItem>,
  ) => {
    setUploadQueue((prev) =>
      prev.map((item) => (item.queueKey === queueKey ? { ...item, ...patch } : item)),
    );
  };

  const removeQueuedItem = (queueKey: string) => {
    setUploadQueue((prev) => prev.filter((item) => item.queueKey !== queueKey));
  };

  const handleSaveUploadQueue = async () => {
    if (uploadQueue.length === 0 || savingBatch) return;
    setSavingBatch(true);
    setSavingProgress({ done: 0, total: uploadQueue.length });
    setToastMessage(null);

    const failed: { item: QueuedUploadItem; reason: string }[] = [];
    let successCount = 0;

    for (let i = 0; i < uploadQueue.length; i += 1) {
      const item = uploadQueue[i];
      try {
        await saveSimulationWithBody({
          id:
            item.id ||
            slugifySimulationId(item.title, getSimulationIdPrefix(activeSubject)),
          subjectId: activeSubject,
          title: item.title,
          lessonNumber: item.lessonNumber,
          topicTitle: item.topicTitle,
          semester: item.semester,
          description: item.description,
          fileName: item.fileName,
          fileSizeBytes: item.fileSizeBytes,
          xpReward: item.xpReward,
          starReward: item.starReward,
          order: item.order,
          status: item.status,
          linkedLessonId: item.linkedLessonId || undefined,
          htmlContent: item.htmlContent,
        });
        successCount += 1;
      } catch (err) {
        failed.push({
          item,
          reason: err instanceof Error ? err.message : 'Lỗi lưu lên Cloud',
        });
      }
      setSavingProgress({ done: i + 1, total: uploadQueue.length });
    }

    setSavingBatch(false);
    setSavingProgress(null);

    if (failed.length === 0) {
      setUploadQueue([]);
      showToast(
        'success',
        `Đã tải lên thành công ${successCount} bài mô phỏng vào ${activeSubjectMeta.kingdomName}.`,
      );
    } else {
      setUploadQueue(failed.map((f) => f.item));
      showToast(
        'error',
        `Đã lưu ${successCount} bài, còn ${failed.length} bài gặp lỗi: ${failed[0].reason}`,
      );
    }
  };

  const handleImportStarter = async () => {
    if (importingStarter || !currentStarter) return;
    setImportingStarter(true);
    try {
      await importBuiltInStarterToCloud(activeSubject);
      showToast(
        'success',
        `Đã lưu bài mẫu "${currentStarter.title}" lên Cloud Firestore.`,
      );
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Không thể nạp bài mẫu lên Cloud.',
      );
    } finally {
      setImportingStarter(false);
    }
  };

  const openEditModal = (sim: MathSimulationMeta) => {
    setEditingSim(sim);
    setEditDraft({
      title: sim.title,
      lessonNumber: sim.lessonNumber,
      topicTitle: sim.topicTitle,
      semester: sim.semester,
      description: sim.description ?? '',
      xpReward: sim.xpReward,
      starReward: sim.starReward,
      order: sim.order,
      status: sim.status,
      linkedLessonId: sim.linkedLessonId ?? '',
    });
  };

  const handleReplaceFileInEdit = async (file: File | undefined) => {
    if (!file || !editDraft || !editingSim) return;
    const parsed = await readAndParseSimulationFile(file, editingSim.subjectId);
    if (!parsed.ok) {
      showToast('error', parsed.error);
      return;
    }
    setEditDraft((prev) =>
      prev
        ? {
            ...prev,
            replacementHtml: parsed.data.htmlContent,
            replacementFileName: parsed.data.fileName,
            replacementFileSize: parsed.data.fileSizeBytes,
          }
        : prev,
    );
  };

  const handleSaveEdit = async () => {
    if (!editingSim || !editDraft || savingEdit) return;
    setSavingEdit(true);
    try {
      await saveSimulationWithBody({
        id: editingSim.id,
        subjectId: editingSim.subjectId,
        title: editDraft.title,
        lessonNumber: editDraft.lessonNumber,
        topicTitle: editDraft.topicTitle,
        semester: editDraft.semester,
        description: editDraft.description,
        fileName: editDraft.replacementFileName ?? editingSim.fileName,
        fileSizeBytes: editDraft.replacementFileSize ?? editingSim.fileSizeBytes,
        xpReward: editDraft.xpReward,
        starReward: editDraft.starReward,
        order: editDraft.order,
        status: editDraft.status,
        linkedLessonId: editDraft.linkedLessonId || undefined,
        htmlContent: editDraft.replacementHtml,
      });
      setEditingSim(null);
      setEditDraft(null);
      showToast('success', `Đã cập nhật bài mô phỏng "${editDraft.title}".`);
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Không thể cập nhật bài mô phỏng.',
      );
    } finally {
      setSavingEdit(false);
    }
  };

  const handleToggleStatus = async (sim: MathSimulationMeta) => {
    if (busyId) return;
    const nextStatus: SimulationPublishStatus =
      sim.status === 'published' ? 'draft' : 'published';
    setBusyId(sim.id);
    try {
      await updateSimulationStatus(sim.id, nextStatus);
      showToast(
        'success',
        nextStatus === 'published'
          ? `Đã bật hiển thị "${sim.title}" cho học sinh.`
          : `Đã ẩn bài "${sim.title}" (chuyển về Bản nháp).`,
      );
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Không thể đổi trạng thái bài mô phỏng.',
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (sim: MathSimulationMeta) => {
    if (busyId) return;
    setBusyId(sim.id);
    try {
      await deleteSimulationFromCloud(sim.id);
      setConfirmDeleteId(null);
      showToast('success', `Đã xóa bài mô phỏng "${sim.title}".`);
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Không thể xóa bài mô phỏng.',
      );
    } finally {
      setBusyId(null);
    }
  };

  const filteredSimulations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subjectCloudSimulations.filter((sim) => {
      if (statusFilter !== 'all' && sim.status !== statusFilter) return false;
      if (semesterFilter !== 'all_filter' && sim.semester !== semesterFilter) return false;
      if (!q) return true;
      return (
        sim.title.toLowerCase().includes(q) ||
        sim.topicTitle.toLowerCase().includes(q) ||
        sim.fileName.toLowerCase().includes(q) ||
        (sim.lessonNumber > 0 && `bài ${sim.lessonNumber}`.includes(q))
      );
    });
  }, [searchQuery, semesterFilter, statusFilter, subjectCloudSimulations]);

  const publishedCount = subjectCloudSimulations.filter((s) => s.status === 'published').length;
  const draftCount = subjectCloudSimulations.filter((s) => s.status !== 'published').length;
  const totalBytes = subjectCloudSimulations.reduce((sum, s) => sum + s.fileSizeBytes, 0);

  return (
    <div className="space-y-5">
      {/* Subject Switcher: Toán học | Khoa học */}
      <div className="rounded-2xl bg-white border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FlaskConical
            className={`w-5 h-5 ${activeSubject === 'khoa_hoc' ? 'text-teal-600' : 'text-indigo-600'}`}
          />
          <span className="font-display text-sm sm:text-base font-extrabold text-slate-950">
            Chọn môn quản lý mô phỏng:
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-slate-100">
          {(['toan', 'khoa_hoc'] as const).map((subjId) => {
            const cfg = SIMULATION_SUBJECT_CONFIG[subjId];
            const active = activeSubject === subjId;
            return (
              <button
                key={subjId}
                type="button"
                onClick={() => handleSwitchSubject(subjId)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                  active ? cfg.accentActiveBtn : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <span>{cfg.name}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[11px] tabular-nums ${
                    active ? 'bg-white/20 text-white' : 'bg-white text-slate-700'
                  }`}
                >
                  {countBySubject[subjId]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">
            Tổng bài {activeSubjectMeta.name} (Cloud)
          </p>
          <p className="font-display text-2xl font-extrabold text-slate-950 mt-1 tabular-nums">
            {subjectCloudSimulations.length}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Đang hiển thị cho học sinh</p>
          <p className="font-display text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
            {publishedCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Bản nháp / Đang ẩn</p>
          <p className="font-display text-2xl font-extrabold text-amber-700 mt-1 tabular-nums">
            {draftCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Tổng dung lượng HTML</p>
          <p className="font-display text-2xl font-extrabold text-indigo-700 mt-1 tabular-nums">
            {subjectCloudSimulations.length > 0 ? formatFileSizeKb(totalBytes) : '0 KB'}
          </p>
        </div>
      </div>

      {/* Status Toast */}
      {toastMessage && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm font-semibold flex items-center justify-between gap-3 ${
            toastMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2">
            {toastMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{toastMessage.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-xs font-bold hover:underline cursor-pointer shrink-0"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Built-in Starter Sample Notice */}
      {!loadingList && currentStarter && !hasCloudStarter && (
        <div className="rounded-2xl bg-indigo-50/75 border border-indigo-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className={`w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0 ${
                activeSubject === 'khoa_hoc' ? 'bg-teal-600' : 'bg-indigo-600'
              }`}
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display text-sm sm:text-base font-extrabold text-indigo-950">
                Đã tích hợp sẵn bài mẫu {activeSubjectMeta.name}: {currentStarter.title}
              </p>
              <p className="text-xs sm:text-sm text-indigo-800 mt-0.5">
                Học sinh đã có thể mở xem ngay trong {activeSubjectMeta.kingdomName}. Bạn có thể lưu bài mẫu này lên Cloud để chỉnh sửa tên, thưởng XP/Sao hoặc ẩn/hiện bất cứ lúc nào.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPreviewTarget({ sim: currentStarter })}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-300 bg-white hover:bg-indigo-50 text-indigo-900 text-xs font-bold cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Xem trước</span>
            </button>
            <button
              type="button"
              disabled={importingStarter}
              onClick={() => void handleImportStarter()}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl disabled:opacity-60 text-white text-xs font-bold cursor-pointer ${
                activeSubject === 'khoa_hoc'
                  ? 'bg-teal-600 hover:bg-teal-500'
                  : 'bg-indigo-600 hover:bg-indigo-500'
              }`}
            >
              {importingStarter ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CloudUpload className="w-3.5 h-3.5" />
              )}
              <span>Lưu bài mẫu lên Cloud</span>
            </button>
          </div>
        </div>
      )}

      {/* Bulk HTML Drag & Drop Upload Box */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-950 flex items-center gap-2">
              <Upload
                className={`w-5 h-5 ${activeSubject === 'khoa_hoc' ? 'text-teal-600' : 'text-indigo-600'}`}
              />
              <span>Tải hàng loạt file HTML mô phỏng {activeSubjectMeta.name}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Chọn 1 hoặc nhiều file <strong>.html</strong> cùng lúc. Hệ thống tự động nhận tên bài, số bài, chủ đề và đưa thẳng lên {activeSubjectMeta.kingdomName} không cần deploy lại Netlify.
            </p>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".html,.htm"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) {
              void handleFilesSelected(e.target.files);
            }
            e.target.value = '';
          }}
        />

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files) {
              void handleFilesSelected(e.dataTransfer.files);
            }
          }}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center cursor-pointer transition-colors ${
            isDragging
              ? 'border-indigo-500 bg-indigo-50/70'
              : 'border-slate-300 bg-slate-50/70 hover:border-indigo-400 hover:bg-indigo-50/30'
          }`}
        >
          <FileCode2 className="w-10 h-10 text-indigo-600 mx-auto" />
          <p className="font-display text-sm sm:text-base font-extrabold text-slate-900 mt-2.5">
            Kéo thả nhiều file .html vào đây hoặc bấm để chọn từ máy tính
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Hỗ trợ file HTML độc lập tối đa 850 KB/bài · Giữ nguyên giao diện, trò chơi &amp; phiếu học tập in A4
          </p>
        </div>

        {parseErrors.length > 0 && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 space-y-1">
            <p className="text-xs font-extrabold text-rose-800">
              Một số file không thể đọc:
            </p>
            {parseErrors.map((err, idx) => (
              <p key={idx} className="text-xs text-rose-700">
                • {err}
              </p>
            ))}
          </div>
        )}

        {/* Parsed Upload Queue */}
        {uploadQueue.length > 0 && (
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-slate-900">
                Hàng chờ kiểm tra trước khi đăng ({uploadQueue.length} bài)
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={savingBatch}
                  onClick={() => setUploadQueue([])}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Xóa hàng chờ
                </button>
                <button
                  type="button"
                  disabled={savingBatch}
                  onClick={() => void handleSaveUploadQueue()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs"
                >
                  {savingBatch ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>
                        Đang lưu {savingProgress?.done ?? 0}/{savingProgress?.total ?? uploadQueue.length}...
                      </span>
                    </>
                  ) : (
                    <>
                      <CloudUpload className="w-4 h-4" />
                      <span>Lưu tất cả lên Cloud ({uploadQueue.length} bài)</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {uploadQueue.map((item) => (
                <div
                  key={item.queueKey}
                  className="rounded-xl border border-indigo-200 bg-indigo-50/30 p-3.5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-600 truncate">
                      File: <strong className="text-slate-900">{item.fileName}</strong> ·{' '}
                      {formatFileSizeKb(item.fileSizeBytes)} · Mã: <code className="text-indigo-700">{item.id}</code>
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewTarget({
                            sim: {
                              id: item.id,
                              subjectId: activeSubject,
                              title: item.title,
                              lessonNumber: item.lessonNumber,
                              topicTitle: item.topicTitle,
                              semester: item.semester,
                              description: item.description,
                              fileName: item.fileName,
                              fileSizeBytes: item.fileSizeBytes,
                              xpReward: item.xpReward,
                              starReward: item.starReward,
                              order: item.order,
                              status: item.status,
                            },
                            preloadedHtml: item.htmlContent,
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Xem trước</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeQueuedItem(item.queueKey)}
                        aria-label="Gỡ khỏi hàng chờ"
                        className="w-7 h-7 rounded-lg border border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 text-slate-600 hover:text-rose-700 flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
                    <label className="lg:col-span-2 block space-y-1">
                      <span className="text-[11px] font-bold text-slate-600">Tên bài mô phỏng *</span>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => updateQueuedItem(item.queueKey, { title: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-900"
                      />
                    </label>

                    <label className="lg:col-span-2 block space-y-1">
                      <span className="text-[11px] font-bold text-slate-600">Chủ đề</span>
                      <input
                        type="text"
                        value={item.topicTitle}
                        onChange={(e) => updateQueuedItem(item.queueKey, { topicTitle: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="text-[11px] font-bold text-slate-600">Học kì</span>
                      <select
                        value={item.semester}
                        onChange={(e) =>
                          updateQueuedItem(item.queueKey, {
                            semester: e.target.value as MathSimulationSemester,
                          })
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900"
                      >
                        <option value="hk1">Học kì 1</option>
                        <option value="hk2">Học kì 2</option>
                        <option value="all">Cả năm</option>
                      </select>
                    </label>

                    <label className="block space-y-1">
                      <span className="text-[11px] font-bold text-slate-600">Số bài / Thứ tự</span>
                      <FreeNumberInput
                        min={0}
                        max={500}
                        emptyWhenZero
                        placeholder="VD: 12"
                        value={item.lessonNumber}
                        onChangeValue={(n) => {
                          const matched =
                            n > 0
                              ? resolveLinkedLessonForSimulation(
                                  {
                                    subjectId: activeSubject,
                                    lessonNumber: n,
                                    title: item.title,
                                  },
                                  subjectLessons,
                                )
                              : null;
                          updateQueuedItem(item.queueKey, {
                            lessonNumber: n,
                            order: n,
                            ...(matched ? { linkedLessonId: matched.id } : {}),
                          });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 tabular-nums"
                      />
                    </label>

                    <label className="lg:col-span-2 block space-y-1">
                      <span className="text-[11px] font-bold text-slate-600">
                        Gắn với Bài học {activeSubjectMeta.name} (tùy chọn)
                      </span>
                      <select
                        value={item.linkedLessonId}
                        onChange={(e) =>
                          updateQueuedItem(item.queueKey, { linkedLessonId: e.target.value })
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                      >
                        <option value="">-- Không gắn bài luyện tập cụ thể --</option>
                        {subjectLessons.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.title}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-1">
                      <span className="text-[11px] font-bold text-slate-600">Thưởng XP</span>
                      <FreeNumberInput
                        min={0}
                        max={100}
                        placeholder="0–100"
                        value={item.xpReward}
                        onChangeValue={(n) => updateQueuedItem(item.queueKey, { xpReward: n })}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 tabular-nums"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="text-[11px] font-bold text-slate-600">Thưởng Sao</span>
                      <FreeNumberInput
                        min={0}
                        max={10}
                        placeholder="0–10"
                        value={item.starReward}
                        onChangeValue={(n) => updateQueuedItem(item.queueKey, { starReward: n })}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 tabular-nums"
                      />
                    </label>

                    <label className="lg:col-span-2 block space-y-1">
                      <span className="text-[11px] font-bold text-slate-600">Trạng thái đăng</span>
                      <select
                        value={item.status}
                        onChange={(e) =>
                          updateQueuedItem(item.queueKey, {
                            status: e.target.value as SimulationPublishStatus,
                          })
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900"
                      >
                        <option value="published">Hiển thị ngay cho học sinh</option>
                        <option value="draft">Lưu nháp (ẩn tạm)</option>
                      </select>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Cloud Simulations List */}
      <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-950 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-indigo-600" />
            <span>Danh sách bài mô phỏng đã lưu ({filteredSimulations.length})</span>
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | SimulationPublishStatus)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="published">Đang hiển thị</option>
              <option value="draft">Bản nháp</option>
            </select>

            <select
              value={semesterFilter}
              onChange={(e) =>
                setSemesterFilter(e.target.value as 'all_filter' | MathSimulationSemester)
              }
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800"
            >
              <option value="all_filter">Tất cả học kì</option>
              <option value="hk1">Học kì 1</option>
              <option value="hk2">Học kì 2</option>
              <option value="all">Cả năm</option>
            </select>

            <div className="relative w-52">
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên bài, chủ đề..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {loadingList ? (
          <div className="p-8 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
            <span>Đang tải danh sách mô phỏng...</span>
          </div>
        ) : listError ? (
          <div className="p-6 text-center text-sm text-rose-700">{listError}</div>
        ) : filteredSimulations.length === 0 ? (
          <div className="p-8 text-center space-y-1.5">
            <p className="font-display text-base font-bold text-slate-800">
              {subjectCloudSimulations.length === 0
                ? `Chưa có bài mô phỏng ${activeSubjectMeta.name} nào trên Cloud`
                : 'Không có bài mô phỏng khớp bộ lọc'}
            </p>
            <p className="text-xs sm:text-sm text-slate-500">
              Kéo thả file .html vào khung phía trên để thêm hàng loạt bài mô phỏng mới cho môn {activeSubjectMeta.name}.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredSimulations.map((sim) => {
              const linkedLesson = sim.linkedLessonId
                ? subjectLessons.find((l) => l.id === sim.linkedLessonId)
                : null;
              const isBusy = busyId === sim.id;

              return (
                <div
                  key={sim.id}
                  className="px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-slate-500 tabular-nums">
                      <span className="font-mono text-indigo-700 font-bold">
                        #{sim.order}
                      </span>
                      <span>·</span>
                      <span>{sim.topicTitle}</span>
                      <span>·</span>
                      <span>{SEMESTER_LABELS[sim.semester]}</span>
                      <span>·</span>
                      <span>{formatFileSizeKb(sim.fileSizeBytes)}</span>
                      <span>·</span>
                      <span
                        className={
                          sim.status === 'published'
                            ? 'text-emerald-700 font-bold'
                            : 'text-amber-700 font-bold'
                        }
                      >
                        {sim.status === 'published' ? 'Đang hiển thị' : 'Bản nháp (Ẩn)'}
                      </span>
                    </div>

                    <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 truncate">
                      {sim.title}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-600">
                      <span className="font-semibold text-amber-700 tabular-nums">
                        Thưởng: +{sim.xpReward} XP · +{sim.starReward} Sao
                      </span>
                      {linkedLesson && (
                        <span className="text-sky-700 font-medium truncate">
                          Gắn bài học: {linkedLesson.title}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewTarget({ sim })}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Xem trước</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(sim)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 text-sky-600" />
                      <span>Sửa</span>
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleToggleStatus(sim)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      {sim.status === 'published' ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-amber-600" />
                          <span>Ẩn</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Hiển thị</span>
                        </>
                      )}
                    </button>

                    {confirmDeleteId === sim.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDelete(sim)}
                          className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
                        >
                          Xác nhận xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(sim.id)}
                        aria-label={`Xóa ${sim.title}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Xóa</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Edit Metadata / Replace HTML Modal */}
      {editingSim && editDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chỉnh sửa bài mô phỏng"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            if (!savingEdit) {
              setEditingSim(null);
              setEditDraft(null);
            }
          }}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-extrabold text-slate-950">
                  Chỉnh sửa bài mô phỏng
                </h3>
                <p className="text-xs text-slate-500">Mã bài: {editingSim.id}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingSim(null);
                  setEditDraft(null);
                }}
                className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3.5">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">Tên bài mô phỏng *</span>
                <input
                  type="text"
                  value={editDraft.title}
                  onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Chủ đề</span>
                  <input
                    type="text"
                    value={editDraft.topicTitle}
                    onChange={(e) => setEditDraft({ ...editDraft, topicTitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Học kì</span>
                  <select
                    value={editDraft.semester}
                    onChange={(e) =>
                      setEditDraft({
                        ...editDraft,
                        semester: e.target.value as MathSimulationSemester,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
                  >
                    <option value="hk1">Học kì 1</option>
                    <option value="hk2">Học kì 2</option>
                    <option value="all">Cả năm</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">Mô tả ngắn</span>
                <textarea
                  rows={2}
                  value={editDraft.description}
                  onChange={(e) => setEditDraft({ ...editDraft, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
                />
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Số bài</span>
                  <FreeNumberInput
                    min={0}
                    max={500}
                    emptyWhenZero
                    placeholder="VD: 12"
                    value={editDraft.lessonNumber}
                    onChangeValue={(n) => {
                      const matched =
                        n > 0
                          ? resolveLinkedLessonForSimulation(
                              {
                                subjectId: activeSubject,
                                lessonNumber: n,
                                title: editDraft.title,
                              },
                              subjectLessons,
                            )
                          : null;
                      setEditDraft({
                        ...editDraft,
                        lessonNumber: n,
                        ...(matched ? { linkedLessonId: matched.id } : {}),
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thứ tự</span>
                  <FreeNumberInput
                    min={0}
                    max={5000}
                    placeholder="VD: 1"
                    value={editDraft.order}
                    onChangeValue={(n) => setEditDraft({ ...editDraft, order: n })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thưởng XP</span>
                  <FreeNumberInput
                    min={0}
                    max={100}
                    placeholder="0–100"
                    value={editDraft.xpReward}
                    onChangeValue={(n) => setEditDraft({ ...editDraft, xpReward: n })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thưởng Sao</span>
                  <FreeNumberInput
                    min={0}
                    max={10}
                    placeholder="0–10"
                    value={editDraft.starReward}
                    onChangeValue={(n) => setEditDraft({ ...editDraft, starReward: n })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">
                    Gắn với Bài học {activeSubjectMeta.name}
                  </span>
                  <select
                    value={editDraft.linkedLessonId}
                    onChange={(e) =>
                      setEditDraft({ ...editDraft, linkedLessonId: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
                  >
                    <option value="">-- Không gắn --</option>
                    {subjectLessons.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Trạng thái</span>
                  <select
                    value={editDraft.status}
                    onChange={(e) =>
                      setEditDraft({
                        ...editDraft,
                        status: e.target.value as SimulationPublishStatus,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
                  >
                    <option value="published">Đang hiển thị</option>
                    <option value="draft">Bản nháp (Ẩn)</option>
                  </select>
                </label>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-slate-700">
                  <p className="font-bold">Cập nhật file .html mới (tùy chọn)</p>
                  <p className="text-slate-500 mt-0.5">
                    {editDraft.replacementFileName
                      ? `Đã chọn file mới: ${editDraft.replacementFileName} (${formatFileSizeKb(editDraft.replacementFileSize ?? 0)})`
                      : `File hiện tại: ${editingSim.fileName}`}
                  </p>
                </div>
                <input
                  ref={replaceFileInputRef}
                  type="file"
                  accept=".html,.htm"
                  className="hidden"
                  onChange={(e) => {
                    void handleReplaceFileInEdit(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => replaceFileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
                >
                  Chọn file .html thay thế
                </button>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={savingEdit}
                onClick={() => {
                  setEditingSim(null);
                  setEditDraft(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-700 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={savingEdit}
                onClick={() => void handleSaveEdit()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                {savingEdit && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Lưu thay đổi</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Sandboxed Preview Modal */}
      {previewTarget && (() => {
        const previewLessons = lessons.filter(
          (l) => l.subjectId === previewTarget.sim.subjectId,
        );
        const matchedLesson = resolveLinkedLessonForSimulation(
          previewTarget.sim,
          previewLessons,
        );
        return (
          <MathSimulationViewer
            simulation={previewTarget.sim}
            preloadedHtml={previewTarget.preloadedHtml}
            isAdminPreview
            linkedPractice={
              matchedLesson
                ? {
                    lessonId: matchedLesson.id,
                    lessonTitle: matchedLesson.title,
                    lessonNumber: previewTarget.sim.lessonNumber,
                    questionCount: 1,
                  }
                : null
            }
            onClose={() => setPreviewTarget(null)}
          />
        );
      })()}
    </div>
  );
};
