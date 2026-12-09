import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Laptop,
  Lock,
  MailPlus,
  MonitorSmartphone,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  Unlock,
  Upload,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import {
  adminBulkUpsertWhitelist,
  adminDeleteStudentEnrollment,
  adminDeleteWhitelistEntry,
  adminRemoveSingleDevice,
  adminResetStudentDevices,
  adminToggleWhitelistActive,
  adminUpdateStudentEnrollment,
  adminUpsertWhitelistEntry,
  isEnrollmentExpired,
  StudentEnrollmentRecord,
  StudentWhitelistRecord,
  subscribeAllStudentEnrollments,
  subscribeAllStudentWhitelist,
  WhitelistUpsertInput,
} from '../../firebase/studentAccessService';

type StudentSubTab = 'enrollments' | 'whitelist' | 'guide';
type StatusFilter = 'all' | 'pending' | 'approved' | 'blocked';

function formatDateTimeVi(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const AdminStudentsSection: React.FC = () => {
  const [subTab, setSubTab] = useState<StudentSubTab>('enrollments');
  const [enrollments, setEnrollments] = useState<StudentEnrollmentRecord[]>([]);
  const [whitelist, setWhitelist] = useState<StudentWhitelistRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchText, setSearchText] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteUid, setConfirmDeleteUid] = useState<string | null>(null);
  const [bannerMsg, setBannerMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Single whitelist form
  const [wlEmail, setWlEmail] = useState('');
  const [wlName, setWlName] = useState('');
  const [wlClass, setWlClass] = useState('');
  const [wlPhone, setWlPhone] = useState('');
  const [wlMaxDevices, setWlMaxDevices] = useState<number>(2);
  const [wlSingleSession, setWlSingleSession] = useState<boolean>(true);
  const [wlExpires, setWlExpires] = useState('');
  const [isSavingWl, setIsSavingWl] = useState(false);

  // Bulk paste whitelist form
  const [bulkText, setBulkText] = useState('');
  const [bulkMaxDevices, setBulkMaxDevices] = useState<number>(2);
  const [bulkExpires, setBulkExpires] = useState('');
  const [isBulkSaving, setIsBulkSaving] = useState(false);

  useEffect(() => {
    const unsubEnroll = subscribeAllStudentEnrollments(setEnrollments);
    const unsubWl = subscribeAllStudentWhitelist(setWhitelist);
    return () => {
      unsubEnroll();
      unsubWl();
    };
  }, []);

  const stats = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let blocked = 0;
    for (const st of enrollments) {
      if (st.status === 'pending') pending += 1;
      else if (st.status === 'approved') approved += 1;
      else blocked += 1;
    }
    const activeWhitelist = whitelist.filter((w) => w.active).length;
    return {
      total: enrollments.length,
      pending,
      approved,
      blocked,
      activeWhitelist,
    };
  }, [enrollments, whitelist]);

  const enrolledEmailSet = useMemo(() => {
    const map = new Map<string, StudentEnrollmentRecord>();
    for (const e of enrollments) {
      map.set(e.email.toLowerCase(), e);
    }
    return map;
  }, [enrollments]);

  const filteredEnrollments = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return enrollments.filter((st) => {
      if (statusFilter === 'pending' && st.status !== 'pending') return false;
      if (statusFilter === 'approved' && st.status !== 'approved') return false;
      if (statusFilter === 'blocked' && st.status !== 'suspended' && st.status !== 'rejected') {
        return false;
      }
      if (!q) return true;
      return (
        st.studentName.toLowerCase().includes(q) ||
        st.email.toLowerCase().includes(q) ||
        st.className.toLowerCase().includes(q) ||
        (st.parentPhone || '').toLowerCase().includes(q)
      );
    });
  }, [enrollments, searchText, statusFilter]);

  const filteredWhitelist = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return whitelist;
    return whitelist.filter(
      (w) =>
        w.email.toLowerCase().includes(q) ||
        (w.studentName || '').toLowerCase().includes(q) ||
        (w.className || '').toLowerCase().includes(q),
    );
  }, [searchText, whitelist]);

  const runAction = async (id: string, fn: () => Promise<void>, okText: string) => {
    setBusyId(id);
    setBannerMsg(null);
    try {
      await fn();
      setBannerMsg({ type: 'ok', text: okText });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Thao tác thất bại. Vui lòng thử lại.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleAddWhitelistSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wlEmail.trim()) return;
    setIsSavingWl(true);
    setBannerMsg(null);
    try {
      await adminUpsertWhitelistEntry({
        email: wlEmail.trim(),
        studentName: wlName.trim(),
        className: wlClass.trim(),
        parentPhone: wlPhone.trim(),
        maxDevices: wlMaxDevices,
        enforceSingleSession: wlSingleSession,
        expiresAtIso: wlExpires.trim(),
        active: true,
      });
      setBannerMsg({
        type: 'ok',
        text: `Đã thêm ${wlEmail.trim().toLowerCase()} vào danh sách Gmail duyệt sẵn.`,
      });
      setWlEmail('');
      setWlName('');
      setWlClass('');
      setWlPhone('');
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể thêm Gmail.',
      });
    } finally {
      setIsSavingWl(false);
    }
  };

  const handleBulkImport = async () => {
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const entries: WhitelistUpsertInput[] = [];
    for (const line of lines) {
      const parts = line.split(/[,\t;]+/).map((p) => p.trim());
      const email = parts[0] || '';
      if (!email) continue;
      entries.push({
        email,
        studentName: parts[1] || '',
        className: parts[2] || '',
        parentPhone: parts[3] || '',
        maxDevices: bulkMaxDevices,
        enforceSingleSession: true,
        expiresAtIso: bulkExpires.trim(),
        active: true,
      });
    }

    setIsBulkSaving(true);
    setBannerMsg(null);
    try {
      const res = await adminBulkUpsertWhitelist(entries);
      setBannerMsg({
        type: 'ok',
        text: `Nhập xong danh sách Gmail: thêm mới ${res.added}, cập nhật ${res.updated}${
          res.skipped > 0 ? `, bỏ qua ${res.skipped} dòng sai định dạng` : ''
        }.`,
      });
      setBulkText('');
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể nhập hàng loạt Gmail.',
      });
    } finally {
      setIsBulkSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          type="button"
          onClick={() => {
            setSubTab('enrollments');
            setStatusFilter('pending');
          }}
          className={`text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
            stats.pending > 0
              ? 'bg-amber-50 border-amber-300 hover:bg-amber-100/70'
              : 'bg-white border-slate-200 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-amber-800">
              Chờ duyệt
            </span>
            <Clock className="w-4 h-4 text-amber-700" />
          </div>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-slate-950">
            {stats.pending}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">Học sinh mới đăng ký</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setSubTab('enrollments');
            setStatusFilter('approved');
          }}
          className="text-left rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 p-4 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-emerald-700">
              Đang học
            </span>
            <UserCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-slate-950">
            {stats.approved}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">Tài khoản đã được duyệt</p>
        </button>

        <button
          type="button"
          onClick={() => setSubTab('whitelist')}
          className="text-left rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 p-4 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-sky-700">
              Gmail duyệt sẵn
            </span>
            <MailPlus className="w-4 h-4 text-sky-600" />
          </div>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-slate-950">
            {stats.activeWhitelist}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">Tự động mở khóa khi đăng nhập</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setSubTab('enrollments');
            setStatusFilter('blocked');
          }}
          className="text-left rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 p-4 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-rose-700">
              Khóa / Từ chối
            </span>
            <Lock className="w-4 h-4 text-rose-600" />
          </div>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-slate-950">
            {stats.blocked}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">Đang tạm dừng truy cập</p>
        </button>
      </div>

      {/* Feedback Banner */}
      {bannerMsg && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm font-semibold flex items-center justify-between gap-3 ${
            bannerMsg.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2">
            {bannerMsg.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{bannerMsg.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setBannerMsg(null)}
            className="text-xs font-bold underline cursor-pointer shrink-0"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Sub-tab Switcher & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab('enrollments')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
              subTab === 'enrollments'
                ? 'bg-sky-600 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Học sinh & Thiết bị ({enrollments.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('whitelist')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
              subTab === 'whitelist'
                ? 'bg-sky-600 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <MailPlus className="w-4 h-4" />
            <span>Danh sách Gmail duyệt sẵn ({whitelist.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('guide')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
              subTab === 'guide'
                ? 'bg-sky-600 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Cấu hình Netlify</span>
          </button>
        </div>

        {subTab !== 'guide' && (
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Tìm tên, lớp, Gmail..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-sky-600 focus:outline-none text-sm"
            />
          </div>
        )}
      </div>

      {/* ================================================================= */}
      {/* TAB 1: REGISTERED STUDENTS & DEVICE MANAGEMENT                    */}
      {/* ================================================================= */}
      {subTab === 'enrollments' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `Tất cả (${stats.total})` },
                { id: 'pending', label: `Chờ duyệt (${stats.pending})` },
                { id: 'approved', label: `Đang học (${stats.approved})` },
                { id: 'blocked', label: `Khóa / Từ chối (${stats.blocked})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  statusFilter === f.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredEnrollments.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
              <Users className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-base font-bold text-slate-800">
                Chưa có học sinh nào trong mục này
              </p>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Khi học sinh đăng nhập bằng Google và gửi đăng ký, tên của các em sẽ hiện ngay tại đây để cô duyệt 1 chạm. Cô cũng có thể nhập sẵn danh sách Gmail ở tab &ldquo;Danh sách Gmail duyệt sẵn&rdquo;.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredEnrollments.map((student) => {
                const expired = isEnrollmentExpired(student.expiresAtIso);
                const isBusy = busyId === student.uid;
                const statusStyles =
                  student.status === 'approved'
                    ? expired
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    : student.status === 'pending'
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-rose-100 text-rose-900 border-rose-300';
                const statusLabel =
                  student.status === 'approved'
                    ? expired
                      ? 'Hết hạn'
                      : 'Đang học'
                    : student.status === 'pending'
                      ? 'Chờ duyệt'
                      : student.status === 'rejected'
                        ? 'Từ chối'
                        : 'Tạm khóa';

                return (
                  <div
                    key={student.uid}
                    className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs"
                  >
                    {/* Top Row: Student Info + Status + Quick Approve/Suspend */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-950">
                            {student.studentName}
                          </h3>
                          {student.className && (
                            <span className="px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-xs font-bold text-sky-800">
                              Lớp {student.className}
                            </span>
                          )}
                          <span
                            className={`px-2.5 py-0.5 rounded-md border text-xs font-bold ${statusStyles}`}
                          >
                            {statusLabel}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                          <span className="font-mono text-slate-800">{student.email}</span>
                          {student.parentPhone && (
                            <span>SĐT PH: <strong>{student.parentPhone}</strong></span>
                          )}
                          <span>Đăng ký: {formatDateTimeVi(student.createdAtIso)}</span>
                        </div>
                      </div>

                      {/* Primary Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {student.status !== 'approved' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void runAction(
                                student.uid,
                                () =>
                                  adminUpdateStudentEnrollment(
                                    student.uid,
                                    { status: 'approved' },
                                    `Duyệt học sinh ${student.studentName} (${student.email})`,
                                  ),
                                `Đã duyệt tài khoản ${student.studentName}.`,
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{student.status === 'suspended' ? 'Mở khóa' : 'Duyệt ngay'}</span>
                          </button>
                        )}

                        {student.status === 'pending' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void runAction(
                                student.uid,
                                () =>
                                  adminUpdateStudentEnrollment(
                                    student.uid,
                                    { status: 'rejected' },
                                    `Từ chối đăng ký ${student.studentName} (${student.email})`,
                                  ),
                                `Đã từ chối yêu cầu của ${student.studentName}.`,
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-rose-300 hover:bg-rose-50 text-rose-700 text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            <XCircle className="w-4 h-4" />
                            <span>Từ chối</span>
                          </button>
                        )}

                        {student.status === 'approved' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void runAction(
                                student.uid,
                                () =>
                                  adminUpdateStudentEnrollment(
                                    student.uid,
                                    { status: 'suspended' },
                                    `Tạm khóa học sinh ${student.studentName} (${student.email})`,
                                  ),
                                `Đã tạm khóa tài khoản ${student.studentName}.`,
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-amber-300 hover:bg-amber-50 text-amber-800 text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            <span>Tạm khóa</span>
                          </button>
                        )}

                        {confirmDeleteUid === student.uid ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                setConfirmDeleteUid(null);
                                void runAction(
                                  student.uid,
                                  () => adminDeleteStudentEnrollment(student),
                                  `Đã xóa hồ sơ ${student.studentName}.`,
                                );
                              }}
                              className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                            >
                              Xác nhận xóa
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteUid(null)}
                              className="px-2.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                            >
                              Hủy
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteUid(student.uid)}
                            title="Xóa hồ sơ học sinh"
                            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-700 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Controls Bar: Max Devices (1 or 2) + Single Session + Expiry */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
                      <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                        <span className="font-semibold text-slate-700">Giới hạn thiết bị:</span>
                        <div className="inline-flex rounded-lg overflow-hidden border border-slate-300 bg-white">
                          {[1, 2].map((num) => (
                            <button
                              key={num}
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void runAction(
                                  student.uid,
                                  () =>
                                    adminUpdateStudentEnrollment(
                                      student.uid,
                                      { maxDevices: num },
                                      `Đổi giới hạn ${student.studentName} thành ${num} máy`,
                                    ),
                                  `Đã đặt giới hạn ${num} thiết bị cho ${student.studentName}.`,
                                )
                              }
                              className={`px-2.5 py-1 font-bold cursor-pointer ${
                                student.maxDevices === num
                                  ? 'bg-sky-600 text-white'
                                  : 'text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {num} máy
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                        <span className="font-semibold text-slate-700">Chống học cùng lúc:</span>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void runAction(
                              student.uid,
                              () =>
                                adminUpdateStudentEnrollment(
                                  student.uid,
                                  { enforceSingleSession: !student.enforceSingleSession },
                                  `${!student.enforceSingleSession ? 'Bật' : 'Tắt'} khóa 1 phiên cho ${student.studentName}`,
                                ),
                              `Đã ${!student.enforceSingleSession ? 'bật' : 'tắt'} chế độ chỉ 1 máy học cùng lúc.`,
                            )
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                            student.enforceSingleSession
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {student.enforceSingleSession ? (
                            <>
                              <Lock className="w-3 h-3" />
                              <span>Đang bật (1 phiên)</span>
                            </>
                          ) : (
                            <>
                              <Unlock className="w-3 h-3" />
                              <span>Đang tắt</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                        <span className="font-semibold text-slate-700 inline-flex items-center gap-1 shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          <span>Hạn dùng:</span>
                        </span>
                        <div className="flex items-center gap-1.5">
                          <input
                            type="date"
                            value={student.expiresAtIso || ''}
                            disabled={isBusy}
                            onChange={(e) =>
                              void runAction(
                                student.uid,
                                () =>
                                  adminUpdateStudentEnrollment(
                                    student.uid,
                                    { expiresAtIso: e.target.value },
                                    `Đặt hạn dùng ${e.target.value || 'không giới hạn'} cho ${student.studentName}`,
                                  ),
                                `Đã cập nhật hạn dùng cho ${student.studentName}.`,
                              )
                            }
                            className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                          />
                          {student.expiresAtIso && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void runAction(
                                  student.uid,
                                  () =>
                                    adminUpdateStudentEnrollment(
                                      student.uid,
                                      { expiresAtIso: '' },
                                      `Xóa hạn dùng của ${student.studentName}`,
                                    ),
                                  `Đã bỏ giới hạn ngày cho ${student.studentName}.`,
                                )
                              }
                              className="text-slate-500 hover:text-rose-700 font-bold cursor-pointer"
                              title="Bỏ hạn dùng"
                            >
                              ×
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Bound Devices List + Reset Button */}
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                          <MonitorSmartphone className="w-4 h-4 text-sky-700" />
                          <span>
                            Thiết bị đã đăng ký ({student.registeredDevices.length}/{student.maxDevices})
                          </span>
                        </div>
                        {student.registeredDevices.length > 0 && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void runAction(
                                student.uid,
                                () => adminResetStudentDevices(student),
                                `Đã đặt lại toàn bộ thiết bị cho ${student.studentName}. Em có thể đăng nhập máy mới ngay.`,
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-amber-50 hover:border-amber-300 text-xs font-bold text-slate-800 cursor-pointer disabled:opacity-50"
                          >
                            <RotateCcw className="w-3.5 h-3.5 text-amber-700" />
                            <span>Đặt lại toàn bộ máy (Reset)</span>
                          </button>
                        )}
                      </div>

                      {student.registeredDevices.length === 0 ? (
                        <p className="text-xs text-slate-500">
                          Chưa có thiết bị nào gắn với tài khoản này (sẽ tự lưu khi học sinh đăng nhập vào lớp).
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {student.registeredDevices.map((dev, idx) => {
                            const isCurrentActive = student.activeDeviceId === dev.deviceId;
                            return (
                              <div
                                key={dev.deviceId}
                                className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <Laptop className="w-4 h-4 text-sky-600 shrink-0" />
                                  <div className="min-w-0">
                                    <p className="font-bold text-slate-900 truncate">
                                      Máy {idx + 1}: {dev.label}
                                      {isCurrentActive && (
                                        <span className="ml-1.5 text-[10px] font-extrabold text-emerald-700">
                                          · Gần nhất
                                        </span>
                                      )}
                                    </p>
                                    <p className="text-[11px] text-slate-500">
                                      Mở lúc: {formatDateTimeVi(dev.lastSeenAtIso)}
                                    </p>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void runAction(
                                      student.uid,
                                      () => adminRemoveSingleDevice(student, dev.deviceId),
                                      `Đã gỡ máy "${dev.label}" khỏi tài khoản ${student.studentName}.`,
                                    )
                                  }
                                  className="px-2 py-1 rounded-lg text-[11px] font-bold text-rose-700 hover:bg-rose-50 cursor-pointer shrink-0"
                                >
                                  Gỡ máy
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: PRE-APPROVED GMAIL WHITELIST                               */}
      {/* ================================================================= */}
      {subTab === 'whitelist' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Form 1: Single Gmail */}
            <form
              onSubmit={(e) => void handleAddWhitelistSingle(e)}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
            >
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-950">
                  Thêm 1 Gmail vào danh sách duyệt sẵn
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Học sinh dùng Gmail này đăng nhập Google sẽ được vào học ngay mà không cần chờ duyệt.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Gmail phụ huynh / học sinh <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={wlEmail}
                    onChange={(e) => setWlEmail(e.target.value)}
                    placeholder="vidu.hocsinh@gmail.com"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:border-sky-600 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Họ tên học sinh
                    </label>
                    <input
                      type="text"
                      value={wlName}
                      onChange={(e) => setWlName(e.target.value)}
                      placeholder="Nguyễn Minh An"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-sky-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Lớp</label>
                    <input
                      type="text"
                      value={wlClass}
                      onChange={(e) => setWlClass(e.target.value)}
                      placeholder="4A1"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-sky-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">SĐT PH</label>
                    <input
                      type="tel"
                      value={wlPhone}
                      onChange={(e) => setWlPhone(e.target.value)}
                      placeholder="0912..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-sky-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Số máy</label>
                    <select
                      value={wlMaxDevices}
                      onChange={(e) => setWlMaxDevices(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:border-sky-600 focus:outline-none"
                    >
                      <option value={1}>Tối đa 1 máy</option>
                      <option value={2}>Tối đa 2 máy</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Hạn dùng
                    </label>
                    <input
                      type="date"
                      value={wlExpires}
                      onChange={(e) => setWlExpires(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-sky-600 focus:outline-none"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wlSingleSession}
                    onChange={(e) => setWlSingleSession(e.target.checked)}
                    className="rounded border-slate-300 text-sky-600"
                  />
                  <span>Chỉ cho phép 1 máy học tại cùng một thời điểm (khuyên bật)</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSavingWl}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
              >
                <MailPlus className="w-4 h-4" />
                <span>{isSavingWl ? 'Đang lưu...' : 'Thêm Gmail duyệt sẵn'}</span>
              </button>
            </form>

            {/* Form 2: Bulk Paste */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-950">
                  Nhập hàng loạt danh sách lớp (Copy từ Excel / Google Sheets)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Mỗi dòng 1 Gmail, hoặc dạng <code className="bg-slate-100 px-1 rounded">gmail, Họ tên, Lớp, SĐT</code>.
                </p>
              </div>

              <textarea
                rows={5}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder={'minhan@gmail.com, Nguyễn Minh An, 4A1, 0912345678\ngiabao@gmail.com, Trần Gia Bảo, 4A1\nhoangnam@gmail.com'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:border-sky-600 focus:outline-none"
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Giới hạn máy mặc định
                  </label>
                  <select
                    value={bulkMaxDevices}
                    onChange={(e) => setBulkMaxDevices(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value={1}>Tối đa 1 máy</option>
                    <option value={2}>Tối đa 2 máy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Hạn dùng chung (tùy chọn)
                  </label>
                  <input
                    type="date"
                    value={bulkExpires}
                    onChange={(e) => setBulkExpires(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={isBulkSaving || !bulkText.trim()}
                onClick={() => void handleBulkImport()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer disabled:opacity-50"
              >
                <Upload className="w-4 h-4" />
                <span>{isBulkSaving ? 'Đang nhập danh sách...' : 'Nhập danh sách Gmail'}</span>
              </button>
            </div>
          </div>

          {/* Whitelist Table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-display text-sm font-extrabold text-slate-900">
                Danh sách Gmail đã thêm ({filteredWhitelist.length})
              </h3>
            </div>

            {filteredWhitelist.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Chưa có Gmail nào trong danh sách duyệt sẵn.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredWhitelist.map((entry) => {
                  const matchedEnrollment = enrolledEmailSet.get(entry.email.toLowerCase());
                  return (
                    <div
                      key={entry.id}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-bold text-slate-900">
                            {entry.email}
                          </span>
                          {entry.studentName && (
                            <span className="text-xs font-semibold text-slate-700">
                              · {entry.studentName}
                              {entry.className ? ` (${entry.className})` : ''}
                            </span>
                          )}
                          {matchedEnrollment ? (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                              Đã kích hoạt ({matchedEnrollment.registeredDevices.length}/{matchedEnrollment.maxDevices} máy)
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-bold">
                              Chưa đăng nhập lần đầu
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          <span>Giới hạn: {entry.maxDevices} máy</span>
                          <span>{entry.enforceSingleSession ? '1 phiên cùng lúc' : 'Nhiều phiên'}</span>
                          {entry.expiresAtIso && <span>Hạn: {entry.expiresAtIso}</span>}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            void runAction(
                              entry.id,
                              () => adminToggleWhitelistActive(entry, !entry.active),
                              `Đã ${!entry.active ? 'bật lại' : 'tạm tắt'} Gmail ${entry.email}.`,
                            )
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                            entry.active
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              : 'bg-slate-100 border-slate-300 text-slate-600'
                          }`}
                        >
                          {entry.active ? 'Đang bật' : 'Đang tắt'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void runAction(
                              entry.id,
                              () => adminDeleteWhitelistEntry(entry),
                              `Đã xóa ${entry.email} khỏi danh sách duyệt sẵn.`,
                            )
                          }
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 hover:bg-rose-50 hover:text-rose-700 text-slate-500 cursor-pointer"
                          title="Xóa khỏi danh sách"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: NETLIFY & SECURITY DEPLOYMENT CHECKLIST                    */}
      {/* ================================================================= */}
      {subTab === 'guide' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 max-w-3xl">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-extrabold text-slate-950">
              Hướng dẫn hoàn tất triển khai bảo mật lên Netlify
            </h3>
            <p className="text-sm text-slate-600">
              Cấu hình cache ảnh và điều hướng SPA (<code>netlify.toml</code>) đã được tích hợp sẵn trong mã nguồn. Cô chỉ cần làm 1 bước duy nhất trên Firebase Console:
            </p>
          </div>

          <ol className="space-y-3 text-sm text-slate-800 list-decimal pl-5">
            <li className="leading-relaxed">
              Mở <strong>Firebase Console</strong> → chọn dự án của website → vào mục{' '}
              <strong>Authentication → Settings → Authorized domains</strong>.
            </li>
            <li className="leading-relaxed">
              Bấm <strong>Add domain</strong> và nhập đúng tên miền Netlify:{' '}
              <code className="px-2 py-0.5 rounded bg-sky-50 border border-sky-200 font-bold text-sky-900">
                vuongquoctrithuc1-lop4.netlify.app
              </code>
            </li>
            <li className="leading-relaxed">
              Khi học sinh đổi điện thoại/iPad hoặc lỡ xóa sạch lịch sử trình duyệt bị báo đạt giới hạn 2 máy, cô chỉ cần vào tab{' '}
              <strong>Học sinh &amp; Thiết bị</strong> và bấm <strong>Đặt lại toàn bộ máy (Reset)</strong> (hoặc gỡ bớt 1 máy cũ) — máy mới của học sinh sẽ tự động mở khóa ngay lập tức.
            </li>
          </ol>
        </div>
      )}
    </div>
  );
};
