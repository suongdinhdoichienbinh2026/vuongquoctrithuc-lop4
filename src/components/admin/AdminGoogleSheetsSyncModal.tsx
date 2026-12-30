import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Loader2,
  RefreshCw,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useAuth } from '../../firebase/authContext';
import {
  ClassGradebookStudentRow,
  createAndSyncClassGradebookSheet,
  downloadClassGradebookCsv,
  extractSpreadsheetId,
  loadLastSyncedSpreadsheet,
  SyncedSpreadsheetInfo,
  syncToExistingClassGradebookSheet,
} from '../../firebase/googleSheetsService';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { writeAdminLogDoc } from '../../firebase/sharedDbService';
import {
  fetchStudentProgressSnapshotForAdmin,
  getCachedStudentProgressSnapshotForAdmin,
} from '../../firebase/studentProgressAdminService';
import {
  buildSemesterLookupMaps,
  getSemesterFilterLabel,
  ReportSemesterFilter,
} from '../../utils/semesterUtils';

interface AdminGoogleSheetsSyncModalProps {
  open: boolean;
  classLabel: string;
  students: ClassGradebookStudentRow[];
  onClose: () => void;
}

export const AdminGoogleSheetsSyncModal: React.FC<AdminGoogleSheetsSyncModalProps> = ({
  open,
  classLabel,
  students,
  onClose,
}) => {
  const {
    hasGmailSendToken,
    getGmailAccessToken,
    clearGmailAccessToken,
    connectGmailForSending,
  } = useAuth();

  const { exams, topics, lessons } = useSharedCurriculum();
  const semesterLookup = useMemo(
    () => buildSemesterLookupMaps({ exams, topics, lessons }),
    [exams, topics, lessons],
  );

  const [mode, setMode] = useState<'create' | 'update'>('create');
  const [semesterFilter, setSemesterFilter] = useState<ReportSemesterFilter>('all');
  const [sheetTitle, setSheetTitle] = useState<string>('');
  const [existingSheetInput, setExistingSheetInput] = useState<string>('');
  const [lastSynced, setLastSynced] = useState<SyncedSpreadsheetInfo | null>(null);
  const [confirmChecked, setConfirmChecked] = useState<boolean>(false);

  const [isLoadingSnapshots, setIsLoadingSnapshots] = useState<boolean>(false);
  const [snapshotProgress, setSnapshotProgress] = useState<{ done: number; total: number } | null>(
    null,
  );
  const [enrichedRows, setEnrichedRows] = useState<ClassGradebookStudentRow[]>([]);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncSuccess, setSyncSuccess] = useState<SyncedSpreadsheetInfo | null>(null);
  const activeFetchIdRef = React.useRef<number>(0);

  const buildDefaultSheetTitle = (sem: ReportSemesterFilter) => {
    const todayStr = new Date().toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
    return `Sổ điểm & Báo cáo tuần (${classLabel} · ${getSemesterFilterLabel(sem)}) — ${todayStr}`;
  };

  useEffect(() => {
    if (!open) {
      activeFetchIdRef.current += 1;
      setIsLoadingSnapshots(false);
      setSnapshotProgress(null);
      return;
    }
    const saved = loadLastSyncedSpreadsheet();
    setLastSynced(saved);
    if (saved) {
      setExistingSheetInput(saved.spreadsheetUrl || saved.spreadsheetId);
    }
    setSemesterFilter('all');
    setSheetTitle(buildDefaultSheetTitle('all'));
    setConfirmChecked(false);
    setSyncError(null);
    setSyncSuccess(null);
    setIsLoadingSnapshots(false);
    setSnapshotProgress(null);
    setEnrichedRows(students);

    // Phase 1 Quota Optimization: hydrate ONLY from L1 memory + 2h IndexedDB cache on open (0 Firestore reads!).
    // Teacher triggers Cloud fetch explicitly via the button below when needed.
    let cancelled = false;
    const hydrateFromCacheOnly = async () => {
      const nextRows = await Promise.all(
        students.map(async (item) => {
          if (!item.uid || item.snapshot) return item;
          try {
            const cachedSnap = await getCachedStudentProgressSnapshotForAdmin(item.uid);
            return cachedSnap ? { ...item, snapshot: cachedSnap } : item;
          } catch {
            return item;
          }
        }),
      );
      if (!cancelled) {
        setEnrichedRows(nextRows);
      }
    };

    void hydrateFromCacheOnly();
    return () => {
      cancelled = true;
      activeFetchIdRef.current += 1;
    };
  }, [classLabel, open, students]);

  if (!open) return null;

  const targetRows = enrichedRows.length > 0 ? enrichedRows : students;
  const enrolledUidRows = targetRows.filter((r) => Boolean(r.uid));
  const loadedSnapshotCount = enrolledUidRows.filter((r) => Boolean(r.snapshot)).length;
  const missingSnapshotCount = enrolledUidRows.length - loadedSnapshotCount;
  const parsedExistingId = extractSpreadsheetId(existingSheetInput);

  const handleFetchCloudSnapshots = async (scope: 'missing' | 'all') => {
    if (isLoadingSnapshots) return;
    const rowsToProcess = targetRows.filter(
      (r) => Boolean(r.uid) && (scope === 'all' || !r.snapshot),
    );
    if (rowsToProcess.length === 0) return;

    const fetchId = ++activeFetchIdRef.current;
    setIsLoadingSnapshots(true);
    setSyncError(null);
    setSnapshotProgress({ done: 0, total: rowsToProcess.length });

    const updatedByUid = new Map<string, ClassGradebookStudentRow['snapshot']>();
    let done = 0;

    // Batch 4 students at a time to stay gentle on Firestore quota
    for (let i = 0; i < rowsToProcess.length; i += 4) {
      if (activeFetchIdRef.current !== fetchId) return;
      const batch = rowsToProcess.slice(i, i + 4);
      await Promise.all(
        batch.map(async (item) => {
          if (!item.uid) return;
          try {
            const snap = await fetchStudentProgressSnapshotForAdmin(item.uid, scope === 'all');
            updatedByUid.set(item.uid, snap);
          } catch {
            // Keep existing row data if individual snapshot fails
          } finally {
            done += 1;
            if (activeFetchIdRef.current === fetchId) {
              setSnapshotProgress({ done, total: rowsToProcess.length });
            }
          }
        }),
      );
    }

    if (activeFetchIdRef.current === fetchId) {
      setEnrichedRows((prev) => {
        const base = prev.length > 0 ? prev : students;
        return base.map((row) =>
          row.uid && updatedByUid.has(row.uid)
            ? { ...row, snapshot: updatedByUid.get(row.uid) }
            : row,
        );
      });
      setIsLoadingSnapshots(false);
      setSnapshotProgress(null);
    }
  };

  const handleSyncToGoogleSheets = async () => {
    if (!confirmChecked || isSyncing) return;
    setSyncError(null);
    setSyncSuccess(null);

    if (mode === 'update' && !parsedExistingId) {
      setSyncError('Vui lòng dán đúng link hoặc mã ID của bảng tính Google Sheets cần cập nhật.');
      return;
    }

    setIsSyncing(true);
    try {
      let token = getGmailAccessToken();
      if (!token) {
        token = await connectGmailForSending();
      }
      if (!token) {
        throw new Error(
          'Chưa cấp quyền Google Sheets (cửa sổ đăng nhập Google đã đóng). Vui lòng thử lại.',
        );
      }

      const executeWrite = async (activeToken: string) => {
        if (mode === 'create') {
          return createAndSyncClassGradebookSheet({
            accessToken: activeToken,
            title: sheetTitle,
            classLabel,
            rows: targetRows,
            semester: semesterFilter,
            semesterLookup,
          });
        }
        return syncToExistingClassGradebookSheet({
          accessToken: activeToken,
          spreadsheetId: parsedExistingId,
          classLabel,
          rows: targetRows,
          semester: semesterFilter,
          semesterLookup,
        });
      };

      let result: SyncedSpreadsheetInfo;
      try {
        result = await executeWrite(token);
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        if (msg === 'SHEETS_TOKEN_EXPIRED' || msg === 'SHEETS_TOKEN_MISSING') {
          clearGmailAccessToken();
          const refreshed = await connectGmailForSending();
          if (!refreshed) {
            throw new Error(
              'Phiên xác thực Google Workspace đã hết hạn hoặc thiếu quyền Google Sheets. Vui lòng kết nối lại.',
            );
          }
          result = await executeWrite(refreshed);
        } else {
          throw err;
        }
      }

      setSyncSuccess(result);
      setLastSynced(result);
      setExistingSheetInput(result.spreadsheetUrl);

      void writeAdminLogDoc({
        section: 'Google Sheets',
        action: mode === 'create' ? 'Tạo bảng điểm Google Sheets' : 'Đồng bộ bảng điểm Google Sheets',
        targetCollection: 'studentEnrollments',
        targetId: result.spreadsheetId,
        detail: `Đồng bộ ${result.studentCount} học sinh (${classLabel} · ${getSemesterFilterLabel(semesterFilter)}) lên Google Sheets "${result.title}"`,
      });
    } catch (err) {
      setSyncError(
        err instanceof Error ? err.message : 'Không thể đồng bộ Google Sheets lúc này.',
      );
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Đồng bộ bảng điểm & Báo cáo tuần lên Google Sheets"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 bg-emerald-50/70 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-950 truncate">
                Đồng bộ Google Sheets &amp; Báo cáo tuần
              </h3>
              <p className="text-xs text-slate-600 truncate">
                Phạm vi: {classLabel} · {targetRows.length} học sinh · 3 trang tính chuẩn hóa
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ đồng bộ Google Sheets"
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {isLoadingSnapshots && snapshotProgress ? (
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 flex items-center gap-2.5 text-sm text-sky-900">
              <Loader2 className="w-4 h-4 animate-spin text-sky-600 shrink-0" />
              <span>
                Đang tổng hợp điểm số mới nhất từ Cloud ({snapshotProgress.done}/
                {snapshotProgress.total} học sinh)...
              </span>
            </div>
          ) : enrolledUidRows.length > 0 ? (
            <div
              className={`rounded-xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm ${
                missingSnapshotCount > 0
                  ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                  : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
              }`}
            >
              <div className="space-y-0.5">
                <p className="font-bold">
                  {missingSnapshotCount > 0
                    ? `Đã có sẵn điểm của ${loadedSnapshotCount}/${enrolledUidRows.length} học sinh từ bộ nhớ đệm (0 lượt đọc Cloud)`
                    : `Đã có đủ dữ liệu điểm của ${loadedSnapshotCount}/${enrolledUidRows.length} học sinh (từ bộ nhớ đệm 2 giờ)`}
                </p>
                <p className="text-xs opacity-85">
                  {missingSnapshotCount > 0
                    ? `Còn ${missingSnapshotCount} học sinh chưa tải điểm bài làm. Bấm tải khi cô muốn cập nhật đầy đủ bảng điểm từ Firestore.`
                    : 'Cô có thể xuất CSV / đồng bộ Google Sheets ngay mà không tốn thêm lượt đọc Firestore.'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {missingSnapshotCount > 0 ? (
                  <button
                    type="button"
                    disabled={isSyncing}
                    onClick={() => void handleFetchCloudSnapshots('missing')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Tải điểm còn thiếu ({missingSnapshotCount} HS)</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isSyncing}
                    onClick={() => void handleFetchCloudSnapshots('all')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-900 text-xs font-bold cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Làm mới từ Cloud</span>
                  </button>
                )}
              </div>
            </div>
          ) : null}

          {/* Semester Scope Selector (HK1 + HK2 Synchronized) */}
          <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wide text-slate-700">
                Phạm vi học kỳ xuất bảng điểm
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {semesterFilter === 'all'
                  ? 'Xuất đủ cả Học kỳ 1 & Học kỳ 2 (có thêm cột Bài HK1 và Bài HK2 riêng biệt).'
                  : `Chỉ tổng hợp kết quả và điểm cao nhất của ${getSemesterFilterLabel(semesterFilter)}.`}
              </p>
            </div>
            <div
              role="group"
              aria-label="Chọn học kỳ xuất Google Sheets"
              className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-100 p-0.5 shrink-0 self-start sm:self-auto"
            >
              {(
                [
                  { id: 'all' as const, label: 'Cả năm' },
                  { id: 'hk1' as const, label: 'Học kỳ 1' },
                  { id: 'hk2' as const, label: 'Học kỳ 2' },
                ] as const
              ).map((sem) => (
                <button
                  key={sem.id}
                  type="button"
                  onClick={() => {
                    setSemesterFilter(sem.id);
                    setSheetTitle(buildDefaultSheetTitle(sem.id));
                    setConfirmChecked(false);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    semesterFilter === sem.id
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {sem.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Tab Structure Preview */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
              Cấu trúc 3 trang tính sẽ được xuất tự động ({getSemesterFilterLabel(semesterFilter)})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="font-bold text-slate-900">1. Tổng quan lớp</p>
                <p className="text-slate-600 mt-0.5">
                  Sĩ số, trạng thái, hạn dùng, số bài HK1/HK2, chính xác TB, XP.
                </p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="font-bold text-slate-900">2. Chi tiết môn học</p>
                <p className="text-slate-600 mt-0.5">
                  Ma trận điểm cao nhất (%) theo đủ 7 môn Lớp 4 cho từng em.
                </p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="font-bold text-slate-900">3. Báo cáo tuần</p>
                <p className="text-slate-600 mt-0.5">
                  Tổng hợp 7 ngày gần nhất, học sinh tiêu biểu &amp; học sinh cần nhắc nhở.
                </p>
              </div>
            </div>
          </div>

          {/* Mode Selector */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMode('create');
                  setConfirmChecked(false);
                }}
                className={`text-left rounded-xl border-2 p-3.5 transition-colors cursor-pointer ${
                  mode === 'create'
                    ? 'border-emerald-500 bg-emerald-50/70'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <p className="text-sm font-extrabold text-slate-900">
                  Tạo bảng tính Google Sheets mới
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Tạo file mới trong Google Drive của cô, không ảnh hưởng dữ liệu cũ.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('update');
                  setConfirmChecked(false);
                }}
                className={`text-left rounded-xl border-2 p-3.5 transition-colors cursor-pointer ${
                  mode === 'update'
                    ? 'border-emerald-500 bg-emerald-50/70'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <p className="text-sm font-extrabold text-slate-900">
                  Cập nhật vào bảng tính có sẵn
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Ghi đè dữ liệu mới vào 3 trang tính của file Google Sheets đã có.
                </p>
              </button>
            </div>

            {mode === 'create' ? (
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">Tên bảng tính mới</span>
                <input
                  type="text"
                  value={sheetTitle}
                  onChange={(e) => setSheetTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </label>
            ) : (
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">
                  Link hoặc Mã ID bảng tính Google Sheets
                </span>
                <input
                  type="text"
                  value={existingSheetInput}
                  onChange={(e) => setExistingSheetInput(e.target.value)}
                  placeholder="https://docs.google.com/spreadsheets/d/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                {lastSynced && (
                  <p className="text-[11px] text-slate-500">
                    Lần đồng bộ gần nhất: <strong>{lastSynced.title}</strong> (
                    {new Date(lastSynced.syncedAtIso).toLocaleString('vi-VN')})
                  </p>
                )}
              </label>
            )}
          </div>

          {/* Mandatory Explicit User Confirmation before Mutating Google Sheets */}
          <label className="flex items-start gap-3 rounded-xl border-2 border-amber-300 bg-amber-50/70 p-3.5 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmChecked}
              onChange={(e) => setConfirmChecked(e.target.checked)}
              className="mt-1 w-4 h-4 rounded border-amber-400 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
            />
            <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
              <p className="font-extrabold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Xác nhận trước khi ghi dữ liệu lên Google Sheets</span>
              </p>
              <p className="mt-0.5 text-amber-900">
                {mode === 'create'
                  ? `Tôi xác nhận tạo mới bảng tính "${sheetTitle}" và ghi dữ liệu học tập của ${targetRows.length} học sinh vào tài khoản Google của tôi.`
                  : `Tôi xác nhận cập nhật (ghi đè 3 trang tính: Tổng quan lớp, Chi tiết môn học, Báo cáo tuần) với dữ liệu của ${targetRows.length} học sinh vào bảng tính đã chọn.`}
              </p>
              {missingSnapshotCount > 0 && (
                <p className="mt-1 text-xs font-semibold text-amber-800">
                  Lưu ý: Hiện còn {missingSnapshotCount} học sinh chưa tải điểm chi tiết từ Cloud (có thể bấm &ldquo;Tải điểm còn thiếu&rdquo; ở trên trước khi đồng bộ nếu cần đủ điểm mới nhất).
                </p>
              )}
            </div>
          </label>

          {syncError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{syncError}</span>
            </div>
          )}

          {syncSuccess && (
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 px-4 py-3.5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-950">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Đồng bộ Google Sheets thành công ({syncSuccess.studentCount} học sinh)!</span>
              </div>
              <a
                href={syncSuccess.spreadsheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Mở bảng tính Google Sheets ngay</span>
              </a>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <button
            type="button"
            disabled={targetRows.length === 0 || isLoadingSnapshots}
            onClick={() =>
              downloadClassGradebookCsv(targetRows, classLabel, {
                semester: semesterFilter,
                semesterLookup,
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>Tải file CSV (Excel)</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-bold cursor-pointer"
            >
              Đóng
            </button>
            <button
              type="button"
              disabled={!confirmChecked || isSyncing || isLoadingSnapshots || targetRows.length === 0}
              onClick={() => void handleSyncToGoogleSheets()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-50"
            >
              {isSyncing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              <span>
                {isSyncing
                  ? 'Đang đồng bộ...'
                  : hasGmailSendToken
                    ? mode === 'create'
                      ? 'Tạo & Đồng bộ Google Sheets'
                      : 'Cập nhật Google Sheets'
                    : 'Kết nối Google & Đồng bộ'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
