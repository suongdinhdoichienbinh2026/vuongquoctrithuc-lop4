import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Clock,
  Compass,
  ExternalLink,
  Laptop,
  Lock,
  LogIn,
  LogOut,
  MonitorSmartphone,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { WORLD_MAP_BACKDROP_URL } from '../../data/subjects';
import { useAuth } from '../../firebase/authContext';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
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

interface StudentGateSplitShellProps {
  kicker?: string;
  heroTitle: string;
  heroSubtitle: string;
  policyIcon: React.ReactNode;
  policyTitle: string;
  policyDescription: string;
  children: React.ReactNode;
}

const StudentGateSplitShell: React.FC<StudentGateSplitShellProps> = ({
  kicker = 'Vương Quốc Tri Thức · Lớp 4',
  heroTitle,
  heroSubtitle,
  policyIcon,
  policyTitle,
  policyDescription,
  children,
}) => (
  <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden max-w-5xl w-full shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
    {/* Left Column: Authentic Kingdom Visual + Clear Access & Device Policy */}
    <div className="lg:col-span-5 relative bg-slate-900 text-white flex flex-col justify-between p-6 sm:p-8 min-h-[260px] lg:min-h-[540px]">
      <img
        src={WORLD_MAP_BACKDROP_URL}
        alt="Vương Quốc Tri Thức Lớp 4"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-900/75 to-slate-900/50" />

      {/* Top Identity */}
      <div className="relative z-10 space-y-3">
        <p className="text-xs font-semibold text-sky-200 tracking-wide">{kicker}</p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white text-balance">
          {heroTitle}
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">{heroSubtitle}</p>
      </div>

      {/* Bottom Policy Notice + Signature */}
      <div className="relative z-10 mt-8 pt-5 border-t border-white/15 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/12 border border-white/15 flex items-center justify-center shrink-0 mt-0.5 text-sky-200">
            {policyIcon}
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-white">{policyTitle}</p>
            <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
              {policyDescription}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 pt-1">Created by Fb Sương Bạch</p>
      </div>
    </div>

    {/* Right Column: Clean Action & Information Deck */}
    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-6">
      {children}
    </div>
  </div>
);

export interface DeviceLimitNoticeCardProps {
  studentName?: string;
  email?: string;
  maxDevices?: number;
  registeredDevices?: Array<{
    deviceId: string;
    label: string;
    lastSeenAtIso?: string;
  }>;
  onSignOut: () => void;
}

export const DeviceLimitNoticeCard: React.FC<DeviceLimitNoticeCardProps> = ({
  studentName,
  email,
  maxDevices = 3,
  registeredDevices = [],
  onSignOut,
}) => (
  <StudentGateSplitShell
    heroTitle={`Tài khoản đã dùng đủ ${maxDevices} thiết bị học tập`}
    heroSubtitle="Thiết bị hiện tại chưa nằm trong danh sách được phép truy cập lớp học."
    policyIcon={<MonitorSmartphone className="w-4 h-4" />}
    policyTitle={`Quy định tối đa ${maxDevices} thiết bị`}
    policyDescription={`Mỗi học sinh học trên tối đa ${maxDevices} máy cố định và chỉ mở 1 máy tại cùng một thời điểm.`}
  >
    {/* Section 1: Status & Account Summary */}
    <section className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
        <MonitorSmartphone className="w-4 h-4 shrink-0" />
        <span>
          Giới hạn thiết bị · {registeredDevices.length}/{maxDevices} máy đã đăng ký
        </span>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight text-balance">
          Đã đạt giới hạn {maxDevices} thiết bị được phép
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Tài khoản <strong className="text-slate-900">{studentName || 'Học sinh'}</strong>{' '}
          {email ? <span className="text-slate-500">({email})</span> : null} đã đăng ký đủ{' '}
          <strong className="text-slate-900 tabular-nums">
            {registeredDevices.length}/{maxDevices} thiết bị
          </strong>
          . Máy này chưa có trong danh sách được phép đăng nhập.
        </p>
      </div>
    </section>

    {/* Section 2: Registered Devices List */}
    {registeredDevices.length > 0 && (
      <section className="pt-5 border-t border-slate-200 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Các thiết bị đã đăng ký
          </h3>
          <span className="text-xs text-slate-500 tabular-nums">
            {registeredDevices.length}/{maxDevices} thiết bị
          </span>
        </div>

        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {registeredDevices.map((dev, idx) => (
            <li
              key={dev.deviceId}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Laptop className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="text-sm font-bold text-slate-900 truncate">
                  Máy {idx + 1}: {dev.label}
                </span>
              </div>
              <span className="text-xs text-slate-500 tabular-nums pl-6 sm:pl-0 shrink-0">
                Gần nhất: {formatDateTimeVi(dev.lastSeenAtIso)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    )}

    {/* Section 3: Guidance & Admin Đội chiến binh Support */}
    <section className="pt-5 border-t border-slate-200 space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
      <p>
        <strong className="text-slate-900">Lưu ý trình duyệt:</strong> Mở link trong{' '}
        <strong className="text-slate-800">Zalo/Facebook</strong> rồi lại mở bằng{' '}
        <strong className="text-slate-800">Chrome/Safari</strong> (hoặc dùng{' '}
        <strong className="text-slate-800">Tab ẩn danh</strong>) trên cùng 1 máy sẽ bị tính là 2
        thiết bị khác nhau. Hãy học cố định trên 1 trình duyệt.
      </p>
      <p>
        Nếu em đổi máy mới hoặc lỡ xóa lịch sử trình duyệt, hãy nhắn{' '}
        <strong className="text-slate-900">Admin Đội chiến binh</strong> bấm{' '}
        <strong className="text-slate-900">&ldquo;Đặt lại thiết bị&rdquo;</strong> — sau đó màn
        hình này sẽ tự động mở khóa ngay.
      </p>
    </section>

    {/* Section 4: Action */}
    <div className="pt-2">
      <button
        type="button"
        onClick={onSignOut}
        className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        <LogOut className="w-4 h-4 shrink-0" />
        <span>Đăng xuất / Đổi tài khoản</span>
      </button>
    </div>
  </StudentGateSplitShell>
);

export interface SessionKickedNoticeCardProps {
  activeSessionLabel?: string;
  formError?: string | null;
  isReclaiming?: boolean;
  onReclaim: () => void;
  onSignOut: () => void;
}

export const SessionKickedNoticeCard: React.FC<SessionKickedNoticeCardProps> = ({
  activeSessionLabel,
  formError = null,
  isReclaiming = false,
  onReclaim,
  onSignOut,
}) => (
  <StudentGateSplitShell
    heroTitle="Tài khoản đang được mở trên thiết bị khác"
    heroSubtitle="Mỗi tài khoản chỉ học trên 1 máy tại cùng một thời điểm để đồng bộ chính xác điểm và bài làm."
    policyIcon={<MonitorSmartphone className="w-4 h-4" />}
    policyTitle="1 máy tại một thời điểm"
    policyDescription="Khi em chuyển phiên về máy này, phiên học trên thiết bị kia sẽ tự động tạm dừng ngay."
  >
    {/* Section 1: Status & Heading */}
    <section className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold text-sky-700">
        <MonitorSmartphone className="w-4 h-4 shrink-0" />
        <span>Phiên học đang hoạt động ở máy khác</span>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight text-balance">
          Chuyển phiên học sang thiết bị này?
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Hệ thống phát hiện tài khoản của em đang mở bài học trên một thiết bị khác. Để tiếp tục
          ôn luyện trên máy này, em chỉ cần bấm nút xác nhận bên dưới.
        </p>
      </div>
    </section>

    {/* Section 2: Active Session Details */}
    <section className="py-4 border-y border-slate-200 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
          <Laptop className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500">Thiết bị đang mở phiên học</p>
          <p className="text-sm sm:text-base font-bold text-slate-950 truncate">
            {activeSessionLabel || 'Thiết bị khác'}
          </p>
        </div>
      </div>
    </section>

    {formError && (
      <div
        role="alert"
        className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-900 flex items-start gap-2.5"
      >
        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <span>{formError}</span>
      </div>
    )}

    {/* Section 3: Primary & Secondary Actions */}
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="button"
          disabled={isReclaiming}
          onClick={onReclaim}
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <RefreshCw className={`w-4 h-4 shrink-0 ${isReclaiming ? 'animate-spin' : ''}`} />
          <span>{isReclaiming ? 'Đang chuyển phiên...' : 'Tiếp tục học trên máy này'}</span>
        </button>

        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 text-slate-800 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Đăng xuất</span>
        </button>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed">
        Nếu em không đăng nhập ở máy khác hoặc cần hỗ trợ kiểm tra tài khoản, vui lòng nhắn{' '}
        <strong className="text-slate-700">Admin Đội chiến binh</strong> để được hỗ trợ kịp thời.
      </p>
    </section>
  </StudentGateSplitShell>
);

export const StudentAccessGate: React.FC<StudentAccessGateProps> = ({ onOpenAdmin }) => {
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
    enterGuestMode,
    guestOptedOutToLogin,
    reclaimActiveSession,
    retryDeviceBinding,
  } = useAuth();
  const { accessControl, allUnfilteredSubjects } = useSharedCurriculum();

  const [isReclaiming, setIsReclaiming] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const guestEnabledKingdomCount = allUnfilteredSubjects.filter(
    (s) =>
      !accessControl.hiddenKingdoms.includes(s.id) &&
      accessControl.guestAllowedKingdoms.includes(s.id),
  ).length;
  const guestEnabledFeatureCount = accessControl.guestAllowedFeatures.filter(
    (f) => !accessControl.hiddenFeatures.includes(f),
  ).length;

  const renderGuestEntrySection = () => {
    if (!accessControl.guestModeEnabled) return null;
    return (
      <section className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display text-base font-bold text-slate-900">
            Học thử với tư cách Khách
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Trải nghiệm trước{' '}
            <strong className="text-slate-900 tabular-nums">{guestEnabledKingdomCount}</strong>{' '}
            vương quốc và{' '}
            <strong className="text-slate-900 tabular-nums">{guestEnabledFeatureCount}</strong>{' '}
            chức năng được mở miễn phí mà chưa cần duyệt tài khoản.
          </p>
        </div>

        <button
          type="button"
          onClick={enterGuestMode}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-50 border border-sky-300 hover:bg-sky-100 text-sky-900 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <Compass className="w-4 h-4 text-sky-700 shrink-0" />
          <span>
            {guestOptedOutToLogin
              ? 'Quay lại Trang chủ học thử (Khách)'
              : 'Vào Trang chủ học thử (Khách)'}
          </span>
        </button>
      </section>
    );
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
    <StudentGateSplitShell
      heroTitle="Khu vực học tập dành riêng cho học sinh đã đăng ký"
      heroSubtitle="Hệ thống đang kiểm tra quyền truy cập và đồng bộ thiết bị học tập của em."
      policyIcon={<MonitorSmartphone className="w-4 h-4" />}
      policyTitle="Tối đa 3 thiết bị"
      policyDescription="Mỗi học sinh học trên 1–3 máy (tùy giáo viên phân quyền), 1 máy tại một thời điểm."
    >
      <div className="space-y-5">
        <div
          className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${
            authError
              ? 'bg-rose-50 border-rose-200 text-rose-600'
              : 'bg-sky-50 border-sky-200 text-sky-600'
          }`}
        >
          {authError ? (
            <AlertCircle className="w-6 h-6" />
          ) : (
            <RefreshCw className="w-6 h-6 animate-spin" />
          )}
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
            {authError ? 'Chưa thể kích hoạt thiết bị' : 'Đang kiểm tra tài khoản học sinh...'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {authError || 'Hệ thống đang xác nhận danh sách đăng ký và thiết bị học tập của em.'}
          </p>
        </div>

        {authError && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => void retryDeviceBinding()}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4 shrink-0" />
              <span>Thử lại</span>
            </button>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Đăng xuất</span>
            </button>
          </div>
        )}
      </div>
    </StudentGateSplitShell>
  );

  const renderSignedOutCard = () => (
    <StudentGateSplitShell
      heroTitle="Khu vực học tập dành riêng cho học sinh đã đăng ký"
      heroSubtitle="Đăng nhập bằng tài khoản Google để vào lớp và đồng bộ tiến độ ôn thi."
      policyIcon={<MonitorSmartphone className="w-4 h-4" />}
      policyTitle="Tối đa 3 thiết bị"
      policyDescription="Mỗi học sinh học trên 1–3 máy (tùy giáo viên phân quyền), 1 máy tại một thời điểm."
    >
      {/* Area 1: Primary Student Google Sign-In */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
            Đăng nhập vào lớp học
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Dành cho học sinh đã có Gmail được Admin Đội chiến binh duyệt. Đăng nhập bằng tài khoản
            Google để bắt đầu ôn luyện.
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
            Chưa có tài khoản? Điền phiếu đăng ký để Admin duyệt Gmail và kích hoạt tài khoản học
            tập.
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

      {renderGuestEntrySection()}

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
    </StudentGateSplitShell>
  );

  const renderUnapprovedCard = () => (
    <StudentGateSplitShell
      heroTitle="Gmail này chưa được duyệt vào lớp học"
      heroSubtitle="Vương Quốc Tri Thức chỉ mở cho các tài khoản Gmail đã đăng ký qua Google Form và được Admin Đội chiến binh phê duyệt."
      policyIcon={<UserPlus className="w-4 h-4" />}
      policyTitle="Đăng ký tập trung qua Google Form"
      policyDescription="Ngay khi Admin Đội chiến binh duyệt Gmail của em, màn hình sẽ tự động mở vào lớp học."
    >
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
          <Clock className="w-4 h-4 shrink-0" />
          <span>Trạng thái · Gmail chưa có trong danh sách duyệt</span>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight text-balance">
            Tài khoản chưa được cấp quyền truy cập
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Gmail đang đăng nhập hiện chưa nằm trong danh sách học sinh được duyệt. Em hãy điền{' '}
            <strong className="text-slate-900">Google Form đăng ký</strong> để{' '}
            <strong className="text-slate-900">Admin Đội chiến binh</strong> xác nhận, hoặc đổi sang
            đúng Gmail đã được duyệt trước đó.
          </p>
        </div>
      </section>

      <div className="py-3.5 border-y border-slate-200 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500">Tài khoản Google đang đăng nhập</p>
          <p className="text-sm sm:text-base font-bold text-slate-900 truncate">
            {user?.email || '—'}
          </p>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={NEW_STUDENT_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <UserPlus className="w-4 h-4 shrink-0" />
            <span>Mở Google Form đăng ký</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Đổi tài khoản</span>
          </button>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          Nếu em đã điền Google Form đăng ký, vui lòng chờ{' '}
          <strong className="text-slate-700">Admin Đội chiến binh</strong> kiểm tra và kích hoạt
          Gmail. Sau khi được duyệt, em chỉ cần mở lại ứng dụng bằng đúng Gmail này.
        </p>
      </section>

      {renderGuestEntrySection()}
    </StudentGateSplitShell>
  );

  const renderPendingCard = () => (
    <StudentGateSplitShell
      heroTitle="Đang chờ Admin duyệt tài khoản"
      heroSubtitle="Yêu cầu của em đang chờ Admin Đội chiến binh xác nhận và kích hoạt vào lớp học."
      policyIcon={<Clock className="w-4 h-4" />}
      policyTitle="Tự động mở vào lớp"
      policyDescription="Ngay khi Admin Đội chiến binh bấm Duyệt, trang học sẽ tự động mở mà không cần tải lại."
    >
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
          <Clock className="w-4 h-4 shrink-0" />
          <span>Trạng thái · Chờ Admin phê duyệt</span>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
            Tài khoản đang được chờ duyệt
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Ngay khi <strong className="text-slate-900">Admin Đội chiến binh</strong> xác nhận và
            duyệt Gmail của em, màn hình này sẽ tự động mở vào trang học.
          </p>
        </div>
      </section>

      <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm">
        <div className="py-2.5 flex items-center justify-between gap-4">
          <dt className="text-slate-500">Học sinh</dt>
          <dd className="font-bold text-slate-900 text-right">{enrollment?.studentName || '—'}</dd>
        </div>
        <div className="py-2.5 flex items-center justify-between gap-4">
          <dt className="text-slate-500">Lớp</dt>
          <dd className="font-bold text-slate-900 text-right">{enrollment?.className || '—'}</dd>
        </div>
        <div className="py-2.5 flex items-center justify-between gap-4">
          <dt className="text-slate-500">Gmail đăng nhập</dt>
          <dd className="font-semibold text-slate-800 truncate text-right">
            {enrollment?.email || user?.email || '—'}
          </dd>
        </div>
      </dl>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <a
          href={NEW_STUDENT_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors whitespace-nowrap"
        >
          <UserPlus className="w-4 h-4 shrink-0" />
          <span>Mở Google Form đăng ký</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>
        <button
          type="button"
          onClick={() => void signOut()}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Đổi tài khoản</span>
        </button>
      </div>

      {renderGuestEntrySection()}
    </StudentGateSplitShell>
  );

  const renderRejectedCard = () => (
    <StudentGateSplitShell
      heroTitle="Tài khoản chưa được duyệt vào lớp"
      heroSubtitle="Vui lòng điền lại chính xác thông tin qua Google Form đăng ký hoặc liên hệ Admin Đội chiến binh."
      policyIcon={<AlertCircle className="w-4 h-4" />}
      policyTitle="Hỗ trợ xác nhận tài khoản"
      policyDescription="Kiểm tra đúng họ tên, lớp và Gmail đăng ký trong Google Form hoặc nhắn trực tiếp Admin Đội chiến binh."
    >
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-rose-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Trạng thái · Chưa được chấp nhận</span>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
            Tài khoản chưa được duyệt vào lớp
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Tài khoản <strong className="text-slate-900">{enrollment?.email || user?.email}</strong>{' '}
            hiện chưa được chấp nhận vào lớp. Em hãy điền lại đúng thông tin qua{' '}
            <strong className="text-slate-900">Google Form đăng ký</strong> hoặc liên hệ trực tiếp{' '}
            <strong className="text-slate-900">Admin Đội chiến binh</strong>.
          </p>
        </div>
      </section>

      {enrollment?.note && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-900 space-y-1">
          <p className="text-xs font-bold text-rose-700">Ghi chú từ Admin</p>
          <p className="font-medium leading-relaxed">{enrollment.note}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <a
          href={NEW_STUDENT_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors whitespace-nowrap"
        >
          <UserPlus className="w-4 h-4 shrink-0" />
          <span>Mở Google Form đăng ký</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>
        <button
          type="button"
          onClick={() => void signOut()}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Đổi tài khoản</span>
        </button>
      </div>
    </StudentGateSplitShell>
  );

  const renderBlockedCard = (kind: 'suspended' | 'expired') => (
    <StudentGateSplitShell
      heroTitle={
        kind === 'expired' ? 'Tài khoản đã hết hạn học tập' : 'Tài khoản hiện đang tạm khóa'
      }
      heroSubtitle="Vui lòng liên hệ Admin Đội chiến binh để được hỗ trợ gia hạn hoặc mở lại quyền truy cập."
      policyIcon={<Lock className="w-4 h-4" />}
      policyTitle={kind === 'expired' ? 'Gia hạn tài khoản' : 'Mở khóa truy cập'}
      policyDescription="Toàn bộ tiến độ và lịch sử học tập của em vẫn được lưu giữ an toàn trên hệ thống."
    >
      <section className="space-y-3">
        <div
          className={`flex items-center gap-2 text-xs font-bold ${
            kind === 'expired' ? 'text-amber-700' : 'text-rose-700'
          }`}
        >
          <Lock className="w-4 h-4 shrink-0" />
          <span>{kind === 'expired' ? 'Trạng thái · Đã hết hạn' : 'Trạng thái · Tạm khóa'}</span>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
            {kind === 'expired'
              ? 'Tài khoản học tập đã hết hạn'
              : 'Tài khoản đang tạm ngừng truy cập'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {kind === 'expired' ? (
              <>
                Tài khoản <strong className="text-slate-900">{enrollment?.email || ''}</strong> đã
                hết hạn vào ngày{' '}
                <strong className="text-slate-900 tabular-nums">
                  {formatDateVi(enrollment?.expiresAtIso)}
                </strong>
                . Vui lòng liên hệ <strong className="text-slate-900">Admin Đội chiến binh</strong>{' '}
                để gia hạn.
              </>
            ) : (
              <>
                Tài khoản <strong className="text-slate-900">{enrollment?.email || ''}</strong> hiện
                đang được <strong className="text-slate-900">Admin</strong> tạm khóa. Vui lòng liên
                hệ <strong className="text-slate-900">Admin Đội chiến binh</strong> để mở lại quyền
                truy cập.
              </>
            )}
          </p>
        </div>
      </section>

      {enrollment?.note && (
        <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-800 space-y-1">
          <p className="text-xs font-bold text-slate-500">Ghi chú từ Admin</p>
          <p className="font-medium leading-relaxed">{enrollment.note}</p>
        </div>
      )}

      <div className="pt-2">
        <button
          type="button"
          onClick={() => void signOut()}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Đăng xuất / Đổi tài khoản</span>
        </button>
      </div>
    </StudentGateSplitShell>
  );

  const renderDeviceLimitCard = () => (
    <DeviceLimitNoticeCard
      studentName={enrollment?.studentName}
      email={enrollment?.email}
      maxDevices={enrollment?.maxDevices ?? 3}
      registeredDevices={enrollment?.registeredDevices ?? []}
      onSignOut={() => void signOut()}
    />
  );

  const renderSessionKickedCard = () => (
    <SessionKickedNoticeCard
      activeSessionLabel={enrollment?.activeSessionLabel}
      formError={formError}
      isReclaiming={isReclaiming}
      onReclaim={() => void handleReclaim()}
      onSignOut={() => void signOut()}
    />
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
              ? renderUnapprovedCard()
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
