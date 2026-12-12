import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Laptop,
  Lock,
  LogIn,
  LogOut,
  MonitorSmartphone,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { WORLD_MAP_BACKDROP_URL } from '../../data/subjects';
import { useAuth } from '../../firebase/authContext';
import { formatDateVi } from '../../firebase/gmailService';

const NEW_STUDENT_FORM_URL = 'https://forms.gle/cGSkbv6Z36Ld4MqU8';

interface StudentAccessGateProps {
  onOpenAdmin: () => void;
}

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

export const StudentAccessGate: React.FC<StudentAccessGateProps> = ({
  onOpenAdmin,
}) => {
  const {
    user,
    enrollment,
    accessStatus,
    authReady,
    isSigningIn,
    authError,
    signInWithGoogle,
    signInWithGoogleRedirect,
    signOut,
    submitRegistration,
    reclaimActiveSession,
    retryDeviceBinding,
  } = useAuth();

  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [isEditingPending, setIsEditingPending] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReclaiming, setIsReclaiming] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (enrollment) {
      setStudentName(enrollment.studentName || user?.displayName || '');
      setClassName(enrollment.className || '');
      setParentPhone(enrollment.parentPhone || '');
    } else if (user?.displayName) {
      setStudentName((prev) => prev || user.displayName || '');
    }
  }, [enrollment, user]);

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!studentName.trim()) {
      setFormError('Vui lòng nhập họ và tên học sinh.');
      return;
    }
    if (!className.trim()) {
      setFormError('Vui lòng nhập lớp của em (ví dụ: 4A1).');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitRegistration({
        studentName: studentName.trim(),
        className: className.trim(),
        parentPhone: parentPhone.trim(),
      });
      setIsEditingPending(false);
      setFormSuccess('Đã gửi thông tin đăng ký thành công!');
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Không thể gửi đăng ký. Vui lòng kiểm tra kết nối mạng và thử lại.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReclaim = async () => {
    setIsReclaiming(true);
    setFormError(null);
    try {
      await reclaimActiveSession();
    } catch {
      setFormError('Không thể khôi phục phiên học trên máy này. Vui lòng thử lại.');
    } finally {
      setIsReclaiming(false);
    }
  };

  const renderLoadingCard = () => (
    <div className="bg-white border-2 border-slate-200/90 rounded-3xl p-8 sm:p-10 max-w-md w-full text-center shadow-sm space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center mx-auto">
        {authError ? (
          <AlertCircle className="w-7 h-7 text-rose-600" />
        ) : (
          <RefreshCw className="w-7 h-7 text-sky-600 animate-spin" />
        )}
      </div>
      <div className="space-y-1.5">
        <h2 className="font-display text-xl font-extrabold text-slate-900">
          {authError ? 'Chưa thể kích hoạt thiết bị' : 'Đang kiểm tra tài khoản học sinh...'}
        </h2>
        <p className="text-sm text-slate-600">
          {authError || 'Hệ thống đang xác nhận danh sách đăng ký và thiết bị học tập của em.'}
        </p>
      </div>
      {authError && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => void retryDeviceBinding()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Thử lại</span>
          </button>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-bold cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất</span>
          </button>
        </div>
      )}
    </div>
  );

  const renderSignedOutCard = () => (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden max-w-5xl w-full shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
      {/* Left Column: Authentic Kingdom Visual + Clear Access & Device Notice */}
      <div className="lg:col-span-5 relative bg-slate-900 text-white flex flex-col justify-between p-6 sm:p-8 min-h-[280px] lg:min-h-[540px]">
        <img
          src={WORLD_MAP_BACKDROP_URL}
          alt="Vương Quốc Tri Thức Lớp 4"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-900/75 to-slate-900/50" />

        {/* Top Identity */}
        <div className="relative z-10 space-y-3">
          <p className="text-xs font-semibold text-sky-200 tracking-wide">
            Vương Quốc Tri Thức · Lớp 4
          </p>
          <h1
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white"
            style={{ textWrap: 'balance' }}
          >
            Khu vực học tập dành riêng cho học sinh đã đăng ký
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
            Đăng nhập bằng tài khoản Google để vào lớp và đồng bộ tiến độ ôn thi.
          </p>
        </div>

        {/* Bottom Device Policy Notice + Signature */}
        <div className="relative z-10 mt-8 pt-5 border-t border-white/15 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/12 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
              <MonitorSmartphone className="w-4 h-4 text-sky-200" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-white">Tối đa 2 thiết bị</p>
              <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                Mỗi học sinh học trên 1–2 máy, 1 máy tại một thời điểm.
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-300 pt-1">Created by Fb Sương Bạch</p>
        </div>
      </div>

      {/* Right Column: Structured 3-Area Action Deck */}
      <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-6">
        {/* Area 1: Primary Student Google Sign-In */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
              Đăng nhập vào lớp học
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Dành cho học sinh đã có Gmail được Admin duyệt. Đăng nhập bằng tài khoản Google để bắt đầu ôn luyện.
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-sm text-rose-900 flex items-start gap-2.5"
            >
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed font-medium">{authError}</p>
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={isSigningIn}
              onClick={() => void signInWithGoogle()}
              className="w-full inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm sm:text-base font-bold transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <LogIn className="w-5 h-5 shrink-0" />
              <span>
                {isSigningIn
                  ? 'Đang mở cửa sổ đăng nhập Google...'
                  : 'Đăng nhập bằng Google để vào học'}
              </span>
            </button>

            <button
              type="button"
              disabled={isSigningIn}
              onClick={() => void signInWithGoogleRedirect()}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
            >
              <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Đăng nhập chuyển hướng (nếu trình duyệt chặn cửa sổ bật lên)</span>
            </button>
          </div>
        </section>

        {/* Area 2: New Student Registration -> External Google Form */}
        <section className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-base font-bold text-slate-900">
              Học sinh đăng ký mới
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Chưa có tài khoản? Điền phiếu đăng ký để Admin duyệt Gmail và kích hoạt tài khoản học tập.
            </p>
          </div>

          <a
            href={NEW_STUDENT_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <UserPlus className="w-4 h-4 shrink-0" />
            <span>Đăng ký mới</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </section>

        {/* Area 3: Dedicated Admin Login */}
        <section className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-base font-bold text-slate-900">
              Khu vực Admin quản lý
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Đăng nhập trang quản trị để duyệt học sinh, quản lý thiết bị và nội dung ôn tập.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 text-slate-800 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
          >
            <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0" />
            <span>Đăng nhập Admin</span>
          </button>
        </section>
      </div>
    </div>
  );

  const renderRegistrationForm = (title: string, subtitle: string, buttonLabel: string) => (
    <div className="bg-white border-2 border-slate-200/90 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-lg space-y-6">
      <div className="space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
          <UserPlus className="w-6 h-6" />
        </div>
        <h1 className="font-display text-2xl font-extrabold text-slate-950">
          {title}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">{subtitle}</p>
      </div>

      <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Tài khoản Google đang đăng nhập
          </p>
          <p className="text-sm font-bold text-slate-900 truncate">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={() => void signOut()}
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Đổi Gmail</span>
        </button>
      </div>

      {formError && (
        <div
          role="alert"
          className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-900 font-semibold flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={(e) => void handleSubmitRegistration(e)} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="reg-student-name" className="block text-sm font-bold text-slate-800">
            Họ và tên học sinh <span className="text-rose-600">*</span>
          </label>
          <input
            id="reg-student-name"
            type="text"
            required
            maxLength={100}
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Ví dụ: Nguyễn Minh An"
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-sky-600 focus:outline-none text-sm font-medium text-slate-900"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="reg-class-name" className="block text-sm font-bold text-slate-800">
              Lớp <span className="text-rose-600">*</span>
            </label>
            <input
              id="reg-class-name"
              type="text"
              required
              maxLength={40}
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="Ví dụ: 4A1"
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-sky-600 focus:outline-none text-sm font-medium text-slate-900"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-parent-phone" className="block text-sm font-bold text-slate-800">
              SĐT phụ huynh <span className="text-slate-400 font-normal">(tùy chọn)</span>
            </label>
            <input
              id="reg-parent-phone"
              type="tel"
              maxLength={30}
              value={parentPhone}
              onChange={(e) => setParentPhone(e.target.value)}
              placeholder="Ví dụ: 0912 345 678"
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-sky-600 focus:outline-none text-sm font-medium text-slate-900"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm sm:text-base font-extrabold transition-colors cursor-pointer disabled:opacity-60"
          >
            <UserCheck className="w-4 h-4" />
            <span>{isSubmitting ? 'Đang gửi đăng ký...' : buttonLabel}</span>
          </button>

          {isEditingPending && (
            <button
              type="button"
              onClick={() => {
                setIsEditingPending(false);
                setFormError(null);
              }}
              className="px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-bold text-slate-700 cursor-pointer"
            >
              Hủy
            </button>
          )}
        </div>

        {!isEditingPending && (
          <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>Hoặc đăng ký qua biểu mẫu chính thức:</span>
            <a
              href={NEW_STUDENT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-800 hover:underline whitespace-nowrap"
            >
              <span>Mở Google Form đăng ký</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </form>
    </div>
  );

  const renderPendingCard = () => {
    if (isEditingPending) {
      return renderRegistrationForm(
        'Cập nhật thông tin đăng ký',
        'Chỉnh sửa lại họ tên, lớp hoặc số điện thoại phụ huynh để giáo viên dễ nhận diện.',
        'Lưu thông tin đăng ký',
      );
    }

    return (
      <div className="bg-white border-2 border-amber-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-lg space-y-6">
        <div className="space-y-2.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-950">
            Đang chờ giáo viên duyệt tài khoản
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Hệ thống đã ghi nhận yêu cầu đăng ký của em. Ngay khi cô giáo bấm <strong>Duyệt</strong>, màn hình này sẽ <strong>tự động mở vào trang học</strong> mà không cần tải lại.
          </p>
        </div>

        {formSuccess && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{formSuccess}</span>
          </div>
        )}

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm">
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Học sinh:</span>
            <span className="font-bold text-slate-900">{enrollment?.studentName}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Lớp:</span>
            <span className="font-bold text-slate-900">{enrollment?.className || '—'}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Gmail đăng nhập:</span>
            <span className="font-semibold text-slate-800 truncate">{enrollment?.email}</span>
          </div>
          {enrollment?.parentPhone && (
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">SĐT phụ huynh:</span>
              <span className="font-semibold text-slate-800">{enrollment.parentPhone}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setFormSuccess(null);
              setIsEditingPending(true);
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-sm font-bold text-slate-800 cursor-pointer"
          >
            <span>Sửa thông tin</span>
          </button>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Đổi tài khoản</span>
          </button>
        </div>
      </div>
    );
  };

  const renderRejectedCard = () => {
    if (isEditingPending) {
      return renderRegistrationForm(
        'Gửi lại yêu cầu đăng ký',
        'Kiểm tra lại đúng họ tên học sinh, lớp và số điện thoại phụ huynh rồi gửi lại để cô giáo duyệt.',
        'Gửi lại yêu cầu duyệt',
      );
    }

    return (
      <div className="bg-white border-2 border-rose-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-lg space-y-5">
        <div className="space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-950">
            Yêu cầu đăng ký chưa được duyệt
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Tài khoản <strong>{enrollment?.email}</strong> hiện chưa được chấp nhận vào lớp. Em có thể kiểm tra lại thông tin học sinh rồi gửi lại hoặc liên hệ trực tiếp cô giáo.
          </p>
        </div>

        {enrollment?.note && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-900">
            <p className="text-xs font-bold uppercase tracking-wide text-rose-700 mb-0.5">
              Ghi chú từ giáo viên
            </p>
            <p className="font-medium">{enrollment.note}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsEditingPending(true)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold cursor-pointer"
          >
            <span>Cập nhật & gửi lại</span>
          </button>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-bold cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>
    );
  };

  const renderBlockedCard = (kind: 'suspended' | 'expired') => (
    <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-lg space-y-5">
      <div className="space-y-2">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
            kind === 'expired'
              ? 'bg-amber-100 text-amber-800'
              : 'bg-rose-100 text-rose-700'
          }`}
        >
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="font-display text-2xl font-extrabold text-slate-950">
          {kind === 'expired'
            ? 'Tài khoản đã hết hạn học tập'
            : 'Tài khoản hiện đang tạm khóa'}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {kind === 'expired'
            ? `Tài khoản ${enrollment?.email || ''} đã hết hạn vào ngày ${formatDateVi(enrollment?.expiresAtIso)}. Vui lòng liên hệ cô giáo để gia hạn.`
            : `Tài khoản ${enrollment?.email || ''} hiện đang được giáo viên tạm khóa. Vui lòng liên hệ cô giáo để mở lại quyền truy cập.`}
        </p>
      </div>

      {enrollment?.note && (
        <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-800">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-0.5">
            Ghi chú từ giáo viên
          </p>
          <p className="font-medium">{enrollment.note}</p>
        </div>
      )}

      <button
        type="button"
        onClick={() => void signOut()}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        <span>Đăng xuất / Đổi tài khoản</span>
      </button>
    </div>
  );

  const renderDeviceLimitCard = () => (
    <div className="bg-white border-2 border-amber-300 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-lg space-y-5">
      <div className="space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
          <MonitorSmartphone className="w-6 h-6" />
        </div>
        <h1 className="font-display text-2xl font-extrabold text-slate-950">
          Đã đạt giới hạn {enrollment?.maxDevices ?? 2} thiết bị học tập
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Tài khoản <strong>{enrollment?.studentName}</strong> ({enrollment?.email}) hiện đã đăng ký đủ{' '}
          <strong>
            {enrollment?.registeredDevices.length ?? 0}/{enrollment?.maxDevices ?? 2} thiết bị
          </strong>
          . Máy này chưa có trong danh sách được phép.
        </p>
      </div>

      {enrollment && enrollment.registeredDevices.length > 0 && (
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Các thiết bị đã đăng ký
          </p>
          <div className="space-y-2">
            {enrollment.registeredDevices.map((dev, idx) => (
              <div
                key={dev.deviceId}
                className="flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Laptop className="w-4 h-4 text-sky-600 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 truncate">
                      Máy {idx + 1}: {dev.label}
                    </p>
                    <p className="text-xs text-slate-500">
                      Hoạt động gần nhất: {formatDateTimeVi(dev.lastSeenAtIso)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-xs sm:text-sm text-sky-900 leading-relaxed space-y-1.5">
        <p>
          <strong>Lưu ý:</strong> Mở link trực tiếp trong <strong>Zalo/Facebook</strong> rồi lại mở bằng{' '}
          <strong>Chrome/Safari</strong> (hoặc dùng <strong>Tab ẩn danh</strong>) trên cùng 1 máy sẽ bị tính là 2 thiết bị khác nhau. Hãy luôn học cố định trên 1 trình duyệt (Chrome hoặc Safari).
        </p>
        <p>
          Nếu em đổi máy mới hoặc lỡ xóa lịch sử trình duyệt, hãy nhắn cô giáo bấm{' '}
          <strong>&ldquo;Đặt lại thiết bị&rdquo;</strong> trong Trang Quản trị — sau đó màn hình này sẽ tự động mở khóa ngay.
        </p>
      </div>

      <button
        type="button"
        onClick={() => void signOut()}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        <span>Đăng xuất / Đổi tài khoản</span>
      </button>
    </div>
  );

  const renderSessionKickedCard = () => (
    <div className="bg-white border-2 border-sky-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-lg space-y-5">
      <div className="space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
          <MonitorSmartphone className="w-6 h-6" />
        </div>
        <h1 className="font-display text-2xl font-extrabold text-slate-950">
          Tài khoản đang được mở ở thiết bị khác
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Mỗi tài khoản chỉ được học trên <strong>1 máy tại cùng một thời điểm</strong>. Phiên học hiện đang mở trên:{' '}
          <strong>{enrollment?.activeSessionLabel || 'Thiết bị khác'}</strong>.
        </p>
      </div>

      {formError && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-900">
          {formError}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={isReclaiming}
          onClick={() => void handleReclaim()}
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-extrabold cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-4 h-4 ${isReclaiming ? 'animate-spin' : ''}`} />
          <span>{isReclaiming ? 'Đang chuyển phiên...' : 'Tiếp tục học trên máy này'}</span>
        </button>
        <button
          type="button"
          onClick={() => void signOut()}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-bold cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-slate-900">
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        <span className="font-display text-lg sm:text-xl font-extrabold text-slate-950 whitespace-nowrap shrink-0">
          Vương Quốc Tri Thức
        </span>
        <button
          type="button"
          onClick={onOpenAdmin}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
        >
          <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0" />
          <span>Admin quản lý</span>
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        {!authReady || accessStatus === 'loading'
          ? renderLoadingCard()
          : accessStatus === 'signed_out'
            ? renderSignedOutCard()
            : accessStatus === 'needs_registration'
              ? renderRegistrationForm(
                  'Đăng ký vào lớp học',
                  'Tài khoản Google này chưa có trong danh sách duyệt sẵn. Em hãy điền thông tin bên dưới để cô giáo duyệt vào học nhé!',
                  'Gửi đăng ký chờ cô duyệt',
                )
              : accessStatus === 'pending'
                ? renderPendingCard()
                : accessStatus === 'rejected'
                  ? renderRejectedCard()
                  : accessStatus === 'suspended'
                    ? renderBlockedCard('suspended')
                    : accessStatus === 'expired'
                      ? renderBlockedCard('expired')
                      : accessStatus === 'device_limit_reached'
                        ? renderDeviceLimitCard()
                        : accessStatus === 'session_kicked'
                          ? renderSessionKickedCard()
                          : renderLoadingCard()}
      </main>
    </div>
  );
};
