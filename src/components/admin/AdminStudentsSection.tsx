import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  FileSpreadsheet,
  Laptop,
  Lock,
  Mail,
  MailPlus,
  MonitorSmartphone,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  AdminStudentProgressModal,
  AdminStudentProgressTarget,
} from './AdminStudentProgressModal';
import { AdminGoogleSheetsSyncModal } from './AdminGoogleSheetsSyncModal';
import { ClassGradebookStudentRow } from '../../firebase/googleSheetsService';
import {
  DeviceLimitNoticeCard,
  SessionKickedNoticeCard,
} from '../auth/StudentAccessGate';
import { useAuth } from '../../firebase/authContext';
import { getFirebaseProjectInfo } from '../../firebase/config';
import {
  buildApprovalEmailPreview,
  computeOneYearExpiryDate,
  formatDateVi,
  sendStudentApprovalEmail,
  toVietnamDateInput,
} from '../../firebase/gmailService';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import {
  saveGlobalAiTutorSettingToCloud,
  writeAdminLogDoc,
} from '../../firebase/sharedDbService';
import {
  adminBulkDisableAllStudentAi,
  adminBulkUpgradeMaxDevices,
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

interface ApprovalModalState {
  mode: 'approve_and_email' | 'whitelist_add_and_email' | 'resend_email';
  uid?: string;
  whitelistEntry?: StudentWhitelistRecord;
  email: string;
  studentName: string;
  className: string;
  parentPhone?: string;
  registeredAtIso?: string;
  expiresAtIso: string;
  maxDevices: number;
  enforceSingleSession: boolean;
  aiTutorEnabled?: boolean;
  isReactivate?: boolean;
}

interface BulkEmailTarget {
  email: string;
  studentName: string;
  className: string;
  registeredAtIso: string;
  expiresAtIso: string;
  maxDevices: number;
  enforceSingleSession: boolean;
}

type StudentSubTab = 'enrollments' | 'whitelist' | 'guide';
type StatusFilter = 'all' | 'pending' | 'approved' | 'not_logged_in' | 'ai_enabled' | 'blocked';

interface UnifiedStudentItem {
  key: string;
  source: 'enrollment' | 'whitelist_only';
  email: string;
  studentName: string;
  className: string;
  parentPhone?: string;
  createdAtIso?: string;
  expiresAtIso?: string;
  maxDevices: number;
  enforceSingleSession: boolean;
  aiTutorEnabled: boolean;
  isManualWhitelist: boolean;
  bucket: 'pending' | 'approved_active' | 'preapproved_unactivated' | 'expired' | 'blocked';
  enrollment?: StudentEnrollmentRecord;
  whitelistEntry?: StudentWhitelistRecord;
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

export const AdminStudentsSection: React.FC = () => {
  const {
    user,
    isOwner,
    hasGmailSendToken,
    getGmailAccessToken,
    clearGmailAccessToken,
    connectGmailForSending,
  } = useAuth();
  const { appSettings, patchAppSettingsLocally } = useSharedCurriculum();
  const globalAiTutorEnabled = Boolean(appSettings?.aiTutorEnabled);

  const [subTab, setSubTab] = useState<StudentSubTab>('enrollments');
  const [enrollments, setEnrollments] = useState<StudentEnrollmentRecord[]>([]);
  const [whitelist, setWhitelist] = useState<StudentWhitelistRecord[]>([]);
  const [enrollLoaded, setEnrollLoaded] = useState(false);
  const [wlLoaded, setWlLoaded] = useState(false);
  const [cloudLoadError, setCloudLoadError] = useState<{
    isQuota: boolean;
    isPermission: boolean;
    message: string;
  } | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [searchText, setSearchText] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isTogglingGlobalAi, setIsTogglingGlobalAi] = useState(false);
  const [isDisablingAllAi, setIsDisablingAllAi] = useState(false);
  const [isUpgradingMaxDevices, setIsUpgradingMaxDevices] = useState(false);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);
  const [bannerMsg, setBannerMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [deviceScreenPreview, setDeviceScreenPreview] = useState<
    null | 'device_limit' | 'session_kicked'
  >(null);
  const [previewActionNote, setPreviewActionNote] = useState<string | null>(null);

  // Explicit approval & Gmail confirmation modal state
  const [approvalModal, setApprovalModal] = useState<ApprovalModalState | null>(null);
  const [isConfirmingModal, setIsConfirmingModal] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [isConnectingGmail, setIsConnectingGmail] = useState(false);
  const [emailedAtByEmail, setEmailedAtByEmail] = useState<Record<string, string>>({});

  // Single whitelist form (auto-computes 1-year validity from registration date)
  const [wlEmail, setWlEmail] = useState('');
  const [wlName, setWlName] = useState('');
  const [wlClass, setWlClass] = useState('');
  const [wlPhone, setWlPhone] = useState('');
  const [wlMaxDevices, setWlMaxDevices] = useState<number>(3);
  const [wlSingleSession, setWlSingleSession] = useState<boolean>(true);
  const [wlAiTutorEnabled, setWlAiTutorEnabled] = useState<boolean>(false);
  const [wlRegisteredDate, setWlRegisteredDate] = useState(() => toVietnamDateInput());
  const [wlExpires, setWlExpires] = useState(() =>
    computeOneYearExpiryDate(toVietnamDateInput()),
  );
  const [wlSendEmailOnAdd, setWlSendEmailOnAdd] = useState<boolean>(true);
  const [isSavingWl, setIsSavingWl] = useState(false);

  // Bulk paste whitelist form (auto-computes 1-year validity from registration date)
  const [bulkText, setBulkText] = useState('');
  const [bulkMaxDevices, setBulkMaxDevices] = useState<number>(3);
  const [bulkRegisteredDate, setBulkRegisteredDate] = useState(() => toVietnamDateInput());
  const [bulkExpires, setBulkExpires] = useState(() =>
    computeOneYearExpiryDate(toVietnamDateInput()),
  );
  const [isBulkSaving, setIsBulkSaving] = useState(false);
  const [lastBulkTargets, setLastBulkTargets] = useState<BulkEmailTarget[]>([]);
  const [bulkEmailModalOpen, setBulkEmailModalOpen] = useState(false);
  const [bulkSendingProgress, setBulkSendingProgress] = useState<{
    sent: number;
    total: number;
    failed: string[];
  } | null>(null);
  const [bulkModalError, setBulkModalError] = useState<string | null>(null);
  const [progressModalTarget, setProgressModalTarget] =
    useState<AdminStudentProgressTarget | null>(null);
  const [sheetsModalOpen, setSheetsModalOpen] = useState(false);

  const firebaseInfo = useMemo(() => getFirebaseProjectInfo(), []);
  const firebaseConsoleDataUrl = `https://console.firebase.google.com/project/${firebaseInfo.projectId}/firestore/databases/${firebaseInfo.databaseId}/data`;
  const firebaseConsoleUpgradeUrl = `${firebaseConsoleDataUrl}?openUpgradeDialog=true`;

  useEffect(() => {
    if (!user || !isOwner) return;
    setEnrollLoaded(false);
    setWlLoaded(false);
    setCloudLoadError(null);

    const handleSubError = (err: Error) => {
      const msg = err?.message || String(err);
      const lower = msg.toLowerCase();
      setCloudLoadError({
        isQuota:
          lower.includes('quota') ||
          lower.includes('resource-exhausted') ||
          lower.includes('resource_exhausted'),
        isPermission:
          lower.includes('permission') ||
          lower.includes('missing or insufficient permissions'),
        message: msg,
      });
      setEnrollLoaded(true);
      setWlLoaded(true);
    };

    const forceRefresh = reloadNonce > 0;
    const unsubEnroll = subscribeAllStudentEnrollments(
      (rows) => {
        setEnrollments(rows);
        setEnrollLoaded(true);
        setCloudLoadError(null);
      },
      handleSubError,
      { forceRefresh },
    );

    const unsubWl = subscribeAllStudentWhitelist(
      (rows) => {
        setWhitelist(rows);
        setWlLoaded(true);
        setCloudLoadError(null);
      },
      handleSubError,
      { forceRefresh },
    );

    return () => {
      unsubEnroll();
      unsubWl();
    };
  }, [isOwner, reloadNonce, user]);

  const isLoadingCloud = !enrollLoaded || !wlLoaded;

  const enrolledEmailSet = useMemo(() => {
    const map = new Map<string, StudentEnrollmentRecord>();
    for (const e of enrollments) {
      map.set(e.email.toLowerCase(), e);
    }
    return map;
  }, [enrollments]);

  const whitelistByEmail = useMemo(() => {
    const map = new Map<string, StudentWhitelistRecord>();
    for (const w of whitelist) {
      map.set(w.email.toLowerCase(), w);
    }
    return map;
  }, [whitelist]);

  /**
   * Unified student directory combining:
   * 1. All registered studentEnrollments (self-registered OR activated from whitelist)
   * 2. All manually pre-approved Gmail whitelist entries that haven't logged in yet
   * Deduplicated by lowercase email so every student appears exactly once.
   */
  const unifiedStudents = useMemo<UnifiedStudentItem[]>(() => {
    const list: UnifiedStudentItem[] = [];

    for (const enr of enrollments) {
      const emailKey = enr.email.toLowerCase();
      const matchedWl = whitelistByEmail.get(emailKey);
      const effectiveExpires = enr.expiresAtIso || matchedWl?.expiresAtIso || '';
      const expired = enr.status === 'approved' && isEnrollmentExpired(effectiveExpires);
      const bucket: UnifiedStudentItem['bucket'] =
        enr.status === 'pending'
          ? 'pending'
          : enr.status === 'approved'
            ? expired
              ? 'expired'
              : 'approved_active'
            : 'blocked';

      list.push({
        key: `enr_${enr.uid}`,
        source: 'enrollment',
        email: enr.email,
        studentName: enr.studentName,
        className: enr.className || matchedWl?.className || '',
        parentPhone: enr.parentPhone || matchedWl?.parentPhone,
        createdAtIso: enr.createdAtIso,
        expiresAtIso: effectiveExpires || undefined,
        maxDevices: enr.maxDevices,
        enforceSingleSession: enr.enforceSingleSession,
        aiTutorEnabled: Boolean(enr.aiTutorEnabled),
        isManualWhitelist: enr.approvedBy === 'whitelist' || Boolean(matchedWl),
        bucket,
        enrollment: enr,
        whitelistEntry: matchedWl,
      });
    }

    for (const entry of whitelist) {
      const emailKey = entry.email.toLowerCase();
      if (enrolledEmailSet.has(emailKey)) continue;
      const expired = entry.active && isEnrollmentExpired(entry.expiresAtIso);
      const bucket: UnifiedStudentItem['bucket'] = !entry.active
        ? 'blocked'
        : expired
          ? 'expired'
          : 'preapproved_unactivated';

      list.push({
        key: `wl_${entry.id}`,
        source: 'whitelist_only',
        email: entry.email,
        studentName: entry.studentName?.trim() || entry.email.split('@')[0] || 'Học sinh',
        className: entry.className || '',
        parentPhone: entry.parentPhone,
        createdAtIso: entry.createdAtIso,
        expiresAtIso: entry.expiresAtIso,
        maxDevices: entry.maxDevices,
        enforceSingleSession: entry.enforceSingleSession,
        aiTutorEnabled: Boolean(entry.aiTutorEnabled),
        isManualWhitelist: true,
        bucket,
        whitelistEntry: entry,
      });
    }

    const bucketOrder: Record<UnifiedStudentItem['bucket'], number> = {
      pending: 0,
      approved_active: 1,
      preapproved_unactivated: 2,
      expired: 3,
      blocked: 4,
    };

    return list.sort((a, b) => {
      const rankDiff = bucketOrder[a.bucket] - bucketOrder[b.bucket];
      if (rankDiff !== 0) return rankDiff;
      const tA = a.createdAtIso ? new Date(a.createdAtIso).getTime() : 0;
      const tB = b.createdAtIso ? new Date(b.createdAtIso).getTime() : 0;
      return tB - tA;
    });
  }, [enrolledEmailSet, enrollments, whitelist, whitelistByEmail]);

  const stats = useMemo(() => {
    let pending = 0;
    let loggedInApproved = 0;
    let notLoggedIn = 0;
    let blocked = 0;
    let aiEnabled = 0;
    let underThreeDevices = 0;
    for (const item of unifiedStudents) {
      if (item.bucket === 'pending') pending += 1;
      else if (item.bucket === 'approved_active') loggedInApproved += 1;
      else if (item.bucket === 'preapproved_unactivated') notLoggedIn += 1;
      else blocked += 1;
      if (item.aiTutorEnabled) aiEnabled += 1;
      if (item.maxDevices < 3) underThreeDevices += 1;
    }
    const activeWhitelist = whitelist.filter((w) => w.active).length;
    return {
      total: unifiedStudents.length,
      pending,
      approved: loggedInApproved + notLoggedIn,
      loggedInApproved,
      notLoggedIn,
      blocked,
      aiEnabled,
      underThreeDevices,
      activeWhitelist,
    };
  }, [unifiedStudents, whitelist]);

  const availableClasses = useMemo(() => {
    const set = new Set<string>();
    for (const item of unifiedStudents) {
      const cls = item.className.trim();
      if (cls) set.add(cls);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'vi'));
  }, [unifiedStudents]);

  const filteredStudents = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return unifiedStudents.filter((item) => {
      if (statusFilter === 'pending' && item.bucket !== 'pending') return false;
      if (
        statusFilter === 'approved' &&
        item.bucket !== 'approved_active' &&
        item.bucket !== 'preapproved_unactivated'
      ) {
        return false;
      }
      if (statusFilter === 'not_logged_in' && item.bucket !== 'preapproved_unactivated') {
        return false;
      }
      if (statusFilter === 'ai_enabled' && !item.aiTutorEnabled) {
        return false;
      }
      if (
        statusFilter === 'blocked' &&
        item.bucket !== 'blocked' &&
        item.bucket !== 'expired'
      ) {
        return false;
      }
      if (classFilter !== 'all' && item.className.trim() !== classFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.studentName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.className.toLowerCase().includes(q) ||
        (item.parentPhone || '').toLowerCase().includes(q)
      );
    });
  }, [classFilter, searchText, statusFilter, unifiedStudents]);

  const gradebookRows = useMemo<ClassGradebookStudentRow[]>(() => {
    const bucketLabel: Record<UnifiedStudentItem['bucket'], string> = {
      pending: 'Chờ duyệt',
      approved_active: 'Đang học',
      preapproved_unactivated: 'Đã duyệt (chưa vào học)',
      expired: 'Hết hạn',
      blocked: 'Tạm khóa / Từ chối',
    };
    return filteredStudents.map((item) => ({
      uid: item.enrollment?.uid,
      studentName: item.studentName,
      className: item.className,
      email: item.email,
      statusLabel: bucketLabel[item.bucket],
      expiresAtIso: item.expiresAtIso,
      devicesText: item.enrollment
        ? `${item.enrollment.registeredDevices.length}/${item.maxDevices}`
        : `0/${item.maxDevices}`,
    }));
  }, [filteredStudents]);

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

  const runAction = async (id: string, fn: () => Promise<unknown>, okText: string) => {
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

  const handleConnectGmailNow = async () => {
    setIsConnectingGmail(true);
    setBannerMsg(null);
    try {
      const token = await connectGmailForSending();
      if (token) {
        setBannerMsg({
          type: 'ok',
          text: 'Đã kết nối Gmail thành công! Cô có thể duyệt học sinh và gửi email thông báo ngay.',
        });
      }
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể kết nối Gmail. Vui lòng thử lại.',
      });
    } finally {
      setIsConnectingGmail(false);
    }
  };

  const openApproveModal = (
    student: StudentEnrollmentRecord,
    mode: 'approve_and_email' | 'resend_email',
  ) => {
    const oneYearFromReg = computeOneYearExpiryDate(student.createdAtIso);
    const defaultExpiry =
      mode === 'approve_and_email'
        ? student.expiresAtIso && !isEnrollmentExpired(student.expiresAtIso)
          ? student.expiresAtIso
          : oneYearFromReg
        : student.expiresAtIso || oneYearFromReg;

    setModalError(null);
    setApprovalModal({
      mode,
      uid: student.uid,
      email: student.email,
      studentName: student.studentName,
      className: student.className,
      registeredAtIso: student.createdAtIso,
      expiresAtIso: defaultExpiry,
      maxDevices: student.maxDevices,
      enforceSingleSession: student.enforceSingleSession,
      isReactivate: student.status === 'suspended',
    });
  };

  const openWhitelistEmailModal = (entry: StudentWhitelistRecord) => {
    const defaultExpiry =
      entry.expiresAtIso || computeOneYearExpiryDate(entry.createdAtIso);
    setModalError(null);
    setApprovalModal({
      mode: 'resend_email',
      whitelistEntry: entry,
      email: entry.email,
      studentName: entry.studentName || entry.email.split('@')[0] || 'Học sinh',
      className: entry.className || '',
      parentPhone: entry.parentPhone,
      registeredAtIso: entry.createdAtIso,
      expiresAtIso: defaultExpiry,
      maxDevices: entry.maxDevices,
      enforceSingleSession: entry.enforceSingleSession,
    });
  };

  const sendApprovalEmailWithToken = async (modal: ApprovalModalState) => {
    let token = getGmailAccessToken();
    if (!token) {
      token = await connectGmailForSending();
    }
    if (!token) {
      throw new Error('Chưa cấp quyền gửi email qua Gmail (cửa sổ xác thực đã đóng).');
    }

    const emailParams = {
      toEmail: modal.email,
      studentName: modal.studentName,
      className: modal.className || undefined,
      registeredAtIso: modal.registeredAtIso,
      expiresAtIso: modal.expiresAtIso,
      maxDevices: modal.maxDevices,
      enforceSingleSession: modal.enforceSingleSession,
    };

    try {
      await sendStudentApprovalEmail(token, emailParams);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      if (code === 'GMAIL_TOKEN_EXPIRED' || code === 'GMAIL_TOKEN_MISSING') {
        clearGmailAccessToken();
        const refreshedToken = await connectGmailForSending();
        if (!refreshedToken) {
          throw new Error('Phiên gửi Gmail đã hết hạn và chưa được kết nối lại.');
        }
        await sendStudentApprovalEmail(refreshedToken, emailParams);
      } else {
        throw err;
      }
    }
  };

  const handleToggleGlobalAiTutor = async () => {
    if (isTogglingGlobalAi) return;
    const nextEnabled = !globalAiTutorEnabled;
    setIsTogglingGlobalAi(true);
    setBannerMsg(null);
    try {
      const saved = await saveGlobalAiTutorSettingToCloud(nextEnabled, appSettings);
      patchAppSettingsLocally(saved);
      setBannerMsg({
        type: 'ok',
        text: nextEnabled
          ? 'Đã BẬT Gia sư AI toàn hệ thống. Chỉ Admin và những học sinh được cô bật quyền "Gia sư AI" mới sử dụng được.'
          : 'Đã TẮT Gia sư AI toàn hệ thống. Học sinh vẫn sử dụng đầy đủ 3 bước gợi ý chuẩn mà không tốn hạn mức AI.',
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể lưu trạng thái Gia sư AI.',
      });
    } finally {
      setIsTogglingGlobalAi(false);
    }
  };

  const handleBulkDisableAllStudentAi = async () => {
    if (isDisablingAllAi || stats.aiEnabled === 0) return;
    setIsDisablingAllAi(true);
    setBannerMsg(null);
    try {
      const revokedCount = await adminBulkDisableAllStudentAi(enrollments, whitelist);
      setBannerMsg({
        type: 'ok',
        text: `Đã tắt quyền Gia sư AI cho toàn bộ ${revokedCount} học sinh đang được cấp quyền.`,
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể tắt quyền AI hàng loạt.',
      });
    } finally {
      setIsDisablingAllAi(false);
    }
  };

  const handleBulkUpgradeToThreeDevices = async () => {
    if (isUpgradingMaxDevices || stats.underThreeDevices === 0) return;
    setIsUpgradingMaxDevices(true);
    setBannerMsg(null);
    try {
      const updatedCount = await adminBulkUpgradeMaxDevices(enrollments, whitelist, 3);
      setBannerMsg({
        type: 'ok',
        text: `Đã nâng giới hạn lên 3 thiết bị cho ${updatedCount} học sinh. Cô vẫn có thể chỉnh riêng 1, 2 hoặc 3 máy trên từng thẻ học sinh.`,
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể nâng giới hạn thiết bị hàng loạt.',
      });
    } finally {
      setIsUpgradingMaxDevices(false);
    }
  };

  const resetSingleWhitelistForm = () => {
    const today = toVietnamDateInput();
    setWlEmail('');
    setWlName('');
    setWlClass('');
    setWlPhone('');
    setWlAiTutorEnabled(false);
    setWlRegisteredDate(today);
    setWlExpires(computeOneYearExpiryDate(today));
  };

  const handleConfirmApproveAndSendEmail = async () => {
    if (!approvalModal) return;
    setIsConfirmingModal(true);
    setModalError(null);
    setBannerMsg(null);

    const target = approvalModal;
    const effectiveExpiry =
      target.expiresAtIso.trim() || computeOneYearExpiryDate(target.registeredAtIso);
    const targetWithExpiry: ApprovalModalState = {
      ...target,
      expiresAtIso: effectiveExpiry,
    };

    let savedInFirestore = false;

    try {
      if (targetWithExpiry.mode === 'approve_and_email' && targetWithExpiry.uid) {
        await adminUpdateStudentEnrollment(
          targetWithExpiry.uid,
          {
            status: 'approved',
            expiresAtIso: effectiveExpiry,
            maxDevices: targetWithExpiry.maxDevices,
          },
          `Duyệt học sinh ${targetWithExpiry.studentName} (${targetWithExpiry.email}) — hạn đến ${formatDateVi(effectiveExpiry)}`,
        );
        savedInFirestore = true;
      } else if (targetWithExpiry.mode === 'whitelist_add_and_email') {
        await adminUpsertWhitelistEntry({
          email: targetWithExpiry.email,
          studentName: targetWithExpiry.studentName,
          className: targetWithExpiry.className,
          parentPhone: targetWithExpiry.parentPhone || '',
          maxDevices: targetWithExpiry.maxDevices,
          enforceSingleSession: targetWithExpiry.enforceSingleSession,
          aiTutorEnabled: Boolean(targetWithExpiry.aiTutorEnabled),
          expiresAtIso: effectiveExpiry,
          active: true,
        });
        savedInFirestore = true;
        resetSingleWhitelistForm();
      } else if (targetWithExpiry.mode === 'resend_email') {
        // Keep Firestore expiry date in sync with the date shown in the email
        if (targetWithExpiry.uid) {
          await adminUpdateStudentEnrollment(
            targetWithExpiry.uid,
            { expiresAtIso: effectiveExpiry },
            `Cập nhật hạn dùng ${formatDateVi(effectiveExpiry)} khi gửi email cho ${targetWithExpiry.studentName}`,
          );
          savedInFirestore = true;
        } else if (targetWithExpiry.whitelistEntry) {
          const entry = targetWithExpiry.whitelistEntry;
          if ((entry.expiresAtIso || '') !== effectiveExpiry) {
            await adminUpsertWhitelistEntry({
              email: entry.email,
              studentName: entry.studentName,
              className: entry.className,
              parentPhone: entry.parentPhone,
              maxDevices: entry.maxDevices,
              enforceSingleSession: entry.enforceSingleSession,
              expiresAtIso: effectiveExpiry,
              active: entry.active,
            });
            savedInFirestore = true;
          }
        }
      }

      await sendApprovalEmailWithToken(targetWithExpiry);

      void writeAdminLogDoc({
        section: 'Email thông báo',
        action:
          targetWithExpiry.mode === 'approve_and_email'
            ? 'Duyệt & gửi email tự động'
            : targetWithExpiry.mode === 'whitelist_add_and_email'
              ? 'Thêm Gmail duyệt sẵn & gửi email'
              : 'Gửi email thông báo hạn dùng',
        targetCollection:
          targetWithExpiry.mode === 'whitelist_add_and_email'
            ? 'studentWhitelist'
            : 'studentEnrollments',
        targetId: targetWithExpiry.uid || targetWithExpiry.email,
        detail: `Đã gửi email thông báo duyệt tài khoản tới ${targetWithExpiry.email} (Học sinh: ${targetWithExpiry.studentName}, hạn đến ${formatDateVi(effectiveExpiry)})`,
      });

      setEmailedAtByEmail((prev) => ({
        ...prev,
        [targetWithExpiry.email.toLowerCase()]: new Date().toISOString(),
      }));
      setApprovalModal(null);
      setBannerMsg({
        type: 'ok',
        text:
          targetWithExpiry.mode === 'approve_and_email'
            ? `Đã duyệt tài khoản ${targetWithExpiry.studentName} (hạn 1 năm đến ${formatDateVi(effectiveExpiry)}) và gửi email thông báo tới ${targetWithExpiry.email}.`
            : targetWithExpiry.mode === 'whitelist_add_and_email'
              ? `Đã thêm ${targetWithExpiry.email} vào danh sách duyệt sẵn (hạn 1 năm đến ${formatDateVi(effectiveExpiry)}) và gửi email thông báo thành công.`
              : `Đã gửi email thông báo duyệt & hạn dùng (đến ${formatDateVi(effectiveExpiry)}) tới ${targetWithExpiry.email}.`,
      });
    } catch (err) {
      const errMsg =
        err instanceof Error ? err.message : 'Không thể gửi email thông báo.';
      if (savedInFirestore) {
        setApprovalModal(null);
        setBannerMsg({
          type: 'err',
          text:
            targetWithExpiry.mode === 'whitelist_add_and_email'
              ? `Đã thêm ${targetWithExpiry.email} vào danh sách duyệt sẵn (hạn đến ${formatDateVi(effectiveExpiry)}), nhưng chưa gửi được email: ${errMsg} Cô có thể bấm nút "Gửi email" ở dòng học sinh bên dưới để thử lại.`
              : `Tài khoản ${targetWithExpiry.studentName} ĐÃ ĐƯỢC DUYỆT (hạn đến ${formatDateVi(effectiveExpiry)}), nhưng chưa gửi được email: ${errMsg} Cô có thể bấm "Gửi email báo hạn" trên thẻ học sinh để thử lại.`,
        });
      } else {
        setModalError(errMsg);
      }
    } finally {
      setIsConfirmingModal(false);
    }
  };

  const handleSaveOnlyWithoutEmail = async () => {
    if (!approvalModal) return;
    const target = approvalModal;
    const effectiveExpiry =
      target.expiresAtIso.trim() || computeOneYearExpiryDate(target.registeredAtIso);
    setIsConfirmingModal(true);
    setModalError(null);
    setBannerMsg(null);
    try {
      if (target.mode === 'approve_and_email' && target.uid) {
        await adminUpdateStudentEnrollment(
          target.uid,
          {
            status: 'approved',
            expiresAtIso: effectiveExpiry,
            maxDevices: target.maxDevices,
          },
          `Duyệt học sinh ${target.studentName} (${target.email}) — hạn đến ${formatDateVi(effectiveExpiry)} (không gửi email)`,
        );
        setApprovalModal(null);
        setBannerMsg({
          type: 'ok',
          text: `Đã duyệt tài khoản ${target.studentName} với hạn sử dụng đến ${formatDateVi(effectiveExpiry)} (chưa gửi email).`,
        });
      } else if (target.mode === 'whitelist_add_and_email') {
        await adminUpsertWhitelistEntry({
          email: target.email,
          studentName: target.studentName,
          className: target.className,
          parentPhone: target.parentPhone || '',
          maxDevices: target.maxDevices,
          enforceSingleSession: target.enforceSingleSession,
          aiTutorEnabled: Boolean(target.aiTutorEnabled),
          expiresAtIso: effectiveExpiry,
          active: true,
        });
        resetSingleWhitelistForm();
        setApprovalModal(null);
        setBannerMsg({
          type: 'ok',
          text: `Đã thêm ${target.email} vào danh sách duyệt sẵn với hạn sử dụng đến ${formatDateVi(effectiveExpiry)} (chưa gửi email).`,
        });
      }
    } catch (err) {
      setModalError(
        err instanceof Error ? err.message : 'Không thể lưu thay đổi. Vui lòng thử lại.',
      );
    } finally {
      setIsConfirmingModal(false);
    }
  };

  const modalPreview = useMemo(() => {
    if (!approvalModal) return null;
    return buildApprovalEmailPreview({
      toEmail: approvalModal.email,
      studentName: approvalModal.studentName,
      className: approvalModal.className || undefined,
      registeredAtIso: approvalModal.registeredAtIso,
      expiresAtIso: approvalModal.expiresAtIso,
      maxDevices: approvalModal.maxDevices,
      enforceSingleSession: approvalModal.enforceSingleSession,
    });
  }, [approvalModal]);

  const handleAddWhitelistSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = wlEmail.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setBannerMsg({ type: 'err', text: 'Vui lòng nhập đúng địa chỉ Gmail của học sinh / phụ huynh.' });
      return;
    }

    const regDate = wlRegisteredDate.trim() || toVietnamDateInput();
    const effectiveExpiry = wlExpires.trim() || computeOneYearExpiryDate(regDate);
    const displayName = wlName.trim() || cleanEmail.split('@')[0] || 'Học sinh';

    if (wlSendEmailOnAdd) {
      setModalError(null);
      setBannerMsg(null);
      setApprovalModal({
        mode: 'whitelist_add_and_email',
        email: cleanEmail,
        studentName: displayName,
        className: wlClass.trim(),
        parentPhone: wlPhone.trim(),
        registeredAtIso: regDate,
        expiresAtIso: effectiveExpiry,
        maxDevices: wlMaxDevices,
        enforceSingleSession: wlSingleSession,
        aiTutorEnabled: wlAiTutorEnabled,
      });
      return;
    }

    setIsSavingWl(true);
    setBannerMsg(null);
    try {
      await adminUpsertWhitelistEntry({
        email: cleanEmail,
        studentName: wlName.trim(),
        className: wlClass.trim(),
        parentPhone: wlPhone.trim(),
        maxDevices: wlMaxDevices,
        enforceSingleSession: wlSingleSession,
        aiTutorEnabled: wlAiTutorEnabled,
        expiresAtIso: effectiveExpiry,
        active: true,
      });
      setBannerMsg({
        type: 'ok',
        text: `Đã thêm ${cleanEmail} vào danh sách Gmail duyệt sẵn (hạn 1 năm đến ${formatDateVi(effectiveExpiry)}).`,
      });
      resetSingleWhitelistForm();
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

    const regDate = bulkRegisteredDate.trim() || toVietnamDateInput();
    const effectiveExpiry = bulkExpires.trim() || computeOneYearExpiryDate(regDate);

    const entries: WhitelistUpsertInput[] = [];
    const emailTargets: BulkEmailTarget[] = [];
    const seen = new Set<string>();

    for (const line of lines) {
      const parts = line.split(/[,\t;]+/).map((p) => p.trim());
      const rawEmail = (parts[0] || '').toLowerCase();
      if (!rawEmail || !rawEmail.includes('@')) continue;
      entries.push({
        email: rawEmail,
        studentName: parts[1] || '',
        className: parts[2] || '',
        parentPhone: parts[3] || '',
        maxDevices: bulkMaxDevices,
        enforceSingleSession: true,
        expiresAtIso: effectiveExpiry,
        active: true,
      });
      if (!seen.has(rawEmail)) {
        seen.add(rawEmail);
        emailTargets.push({
          email: rawEmail,
          studentName: parts[1] || rawEmail.split('@')[0] || 'Học sinh',
          className: parts[2] || '',
          registeredAtIso: regDate,
          expiresAtIso: effectiveExpiry,
          maxDevices: bulkMaxDevices,
          enforceSingleSession: true,
        });
      }
    }

    setIsBulkSaving(true);
    setBannerMsg(null);
    try {
      const res = await adminBulkUpsertWhitelist(entries);
      setBannerMsg({
        type: 'ok',
        text: `Nhập xong danh sách Gmail (hạn 1 năm đến ${formatDateVi(effectiveExpiry)}): thêm mới ${res.added}, cập nhật ${res.updated}${
          res.skipped > 0 ? `, bỏ qua ${res.skipped} dòng sai định dạng` : ''
        }.`,
      });
      setLastBulkTargets(emailTargets);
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

  const handleConfirmSendBulkEmails = async () => {
    if (lastBulkTargets.length === 0) return;
    setBulkModalError(null);
    setBulkSendingProgress({ sent: 0, total: lastBulkTargets.length, failed: [] });

    let token = getGmailAccessToken();
    if (!token) {
      try {
        token = await connectGmailForSending();
      } catch (err) {
        setBulkSendingProgress(null);
        setBulkModalError(
          err instanceof Error ? err.message : 'Không thể kết nối Gmail để gửi email.',
        );
        return;
      }
    }
    if (!token) {
      setBulkSendingProgress(null);
      setBulkModalError('Chưa cấp quyền gửi email qua Gmail (cửa sổ xác thực đã đóng).');
      return;
    }

    let sentCount = 0;
    const failedEmails: string[] = [];

    for (const item of lastBulkTargets) {
      const emailParams = {
        toEmail: item.email,
        studentName: item.studentName,
        className: item.className || undefined,
        registeredAtIso: item.registeredAtIso,
        expiresAtIso: item.expiresAtIso,
        maxDevices: item.maxDevices,
        enforceSingleSession: item.enforceSingleSession,
      };
      try {
        await sendStudentApprovalEmail(token, emailParams);
        sentCount += 1;
        setEmailedAtByEmail((prev) => ({
          ...prev,
          [item.email.toLowerCase()]: new Date().toISOString(),
        }));
      } catch (err) {
        const code = err instanceof Error ? err.message : '';
        if (code === 'GMAIL_TOKEN_EXPIRED' || code === 'GMAIL_TOKEN_MISSING') {
          clearGmailAccessToken();
          try {
            const refreshed = await connectGmailForSending();
            if (!refreshed) {
              failedEmails.push(item.email);
              break;
            }
            token = refreshed;
            await sendStudentApprovalEmail(token, emailParams);
            sentCount += 1;
            setEmailedAtByEmail((prev) => ({
              ...prev,
              [item.email.toLowerCase()]: new Date().toISOString(),
            }));
          } catch {
            failedEmails.push(item.email);
          }
        } else {
          failedEmails.push(item.email);
        }
      }
      setBulkSendingProgress({
        sent: sentCount,
        total: lastBulkTargets.length,
        failed: [...failedEmails],
      });
    }

    void writeAdminLogDoc({
      section: 'Email thông báo',
      action: 'Gửi email hàng loạt (danh sách duyệt sẵn)',
      targetCollection: 'studentWhitelist',
      detail: `Đã gửi email thông báo hạn 1 năm tới ${sentCount}/${lastBulkTargets.length} học sinh${
        failedEmails.length > 0 ? ` (lỗi: ${failedEmails.slice(0, 5).join(', ')})` : ''
      }`,
    });

    setBulkSendingProgress(null);
    setBulkEmailModalOpen(false);
    if (failedEmails.length === 0) {
      setLastBulkTargets([]);
      setBannerMsg({
        type: 'ok',
        text: `Đã gửi thành công email thông báo duyệt & hạn 1 năm tới toàn bộ ${sentCount} học sinh vừa nhập.`,
      });
    } else {
      setBannerMsg({
        type: 'err',
        text: `Đã gửi thành công ${sentCount}/${lastBulkTargets.length} email. Chưa gửi được tới: ${failedEmails.join(', ')}. Cô có thể bấm "Gửi email" từng dòng để gửi lại.`,
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* Cloud Read Error Diagnostic Banner (Prevents false "0 students" alarm) */}
      {cloudLoadError && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-rose-300 bg-rose-50 px-5 py-4 space-y-2.5 text-rose-950"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-display text-sm sm:text-base font-extrabold">
                  {cloudLoadError.isQuota
                    ? 'Dữ liệu học sinh KHÔNG bị mất — Firestore đã hết hạn mức đọc miễn phí hôm nay'
                    : cloudLoadError.isPermission
                      ? 'Không có quyền đọc danh sách học sinh từ Firestore'
                      : 'Không thể tải danh sách học sinh từ Cloud Firestore'}
                </p>
                <p className="text-xs sm:text-sm text-rose-900 leading-relaxed">
                  {cloudLoadError.isQuota
                    ? 'Hạn mức đọc miễn phí mỗi ngày của Firestore sẽ tự động đặt lại vào 14:00–15:00 (giờ Việt Nam). Toàn bộ hồ sơ học sinh vẫn được lưu an toàn trên Cloud.'
                    : `Chi tiết lỗi: ${cloudLoadError.message}`}
                </p>
                <p className="text-[11px] font-mono text-rose-800/90 break-all">
                  Database: {firebaseInfo.projectId} / {firebaseInfo.databaseId}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Thử tải lại</span>
              </button>
              <a
                href={cloudLoadError.isQuota ? firebaseConsoleUpgradeUrl : firebaseConsoleDataUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-rose-300 hover:bg-rose-100 text-rose-900 text-xs font-bold"
              >
                <span>Mở Firebase Console</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tier 1: Compact 4-Card KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => {
            setSubTab('enrollments');
            setStatusFilter('pending');
          }}
          className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
            stats.pending > 0
              ? 'bg-amber-50 border-amber-300 hover:bg-amber-100/70'
              : 'bg-white border-slate-200 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wide text-amber-800">
              Chờ duyệt
            </span>
            <Clock className="w-4 h-4 text-amber-700 shrink-0" />
          </div>
          <p className="mt-1 font-display text-2xl font-extrabold text-slate-950 tabular-nums leading-tight">
            {stats.pending}
          </p>
          <p className="text-xs text-slate-600 mt-0.5 truncate">Tự đăng ký chờ duyệt</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setSubTab('enrollments');
            setStatusFilter('approved');
          }}
          className="text-left rounded-xl bg-white border border-slate-200 hover:bg-slate-50 p-3.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">
              Đang học / Đã duyệt
            </span>
            <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          </div>
          <p className="mt-1 font-display text-2xl font-extrabold text-slate-950 tabular-nums leading-tight">
            {stats.approved}
          </p>
          <p className="text-xs text-slate-600 mt-0.5 truncate tabular-nums">
            {stats.loggedInApproved} đã vào học
            {stats.notLoggedIn > 0 ? ` · ${stats.notLoggedIn} chưa vào` : ''}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSubTab('whitelist')}
          className="text-left rounded-xl bg-white border border-slate-200 hover:bg-slate-50 p-3.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wide text-sky-700">
              Gmail duyệt sẵn
            </span>
            <MailPlus className="w-4 h-4 text-sky-600 shrink-0" />
          </div>
          <p className="mt-1 font-display text-2xl font-extrabold text-slate-950 tabular-nums leading-tight">
            {stats.activeWhitelist}
          </p>
          <p className="text-xs text-slate-600 mt-0.5 truncate">Thêm tay / Nhập Excel</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setSubTab('enrollments');
            setStatusFilter('blocked');
          }}
          className="text-left rounded-xl bg-white border border-slate-200 hover:bg-slate-50 p-3.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wide text-rose-700">
              Hết hạn / Khóa
            </span>
            <Lock className="w-4 h-4 text-rose-600 shrink-0" />
          </div>
          <p className="mt-1 font-display text-2xl font-extrabold text-slate-950 tabular-nums leading-tight">
            {stats.blocked}
          </p>
          <p className="text-xs text-slate-600 mt-0.5 truncate">Tạm khóa hoặc hết hạn</p>
        </button>
      </div>

      {/* Tier 2: Compact 2-Column Operations Strip (Google Workspace + AI Tutor) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        {/* Card A: Google Workspace (Gmail & Google Sheets) */}
        <div
          className={`rounded-xl border px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
            hasGmailSendToken
              ? 'bg-emerald-50/70 border-emerald-200'
              : 'bg-sky-50/60 border-sky-200'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                hasGmailSendToken
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-sky-100 text-sky-700'
              }`}
            >
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-bold text-slate-900 truncate">
                  Google Workspace
                </p>
                <span
                  className={`text-[11px] font-bold shrink-0 ${
                    hasGmailSendToken ? 'text-emerald-700' : 'text-sky-700'
                  }`}
                >
                  · {hasGmailSendToken ? 'Đã kết nối' : 'Chưa kết nối'}
                </span>
              </div>
              <p className="text-xs text-slate-600 truncate">
                Đồng bộ bảng điểm Sheets (HK1/HK2) &amp; gửi báo cáo Gmail
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!hasGmailSendToken && (
              <button
                type="button"
                disabled={isConnectingGmail}
                onClick={() => void handleConnectGmailNow()}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-sky-300 hover:bg-sky-100 text-sky-800 text-xs font-bold whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isConnectingGmail ? 'Đang kết nối...' : 'Kết nối Gmail'}</span>
              </button>
            )}
            <button
              type="button"
              disabled={unifiedStudents.length === 0}
              onClick={() => setSheetsModalOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Đồng bộ Sheets</span>
            </button>
          </div>
        </div>

        {/* Card B: Global AI Tutor Master Switch */}
        <div
          className={`rounded-xl border px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
            globalAiTutorEnabled
              ? 'bg-indigo-50/70 border-indigo-200'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                globalAiTutorEnabled
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-bold text-slate-900 truncate">
                  Gia sư AI &amp; Tự luận
                </p>
                <span
                  className={`text-[11px] font-bold shrink-0 tabular-nums ${
                    globalAiTutorEnabled ? 'text-indigo-700' : 'text-slate-600'
                  }`}
                >
                  · {globalAiTutorEnabled ? 'Đang BẬT' : 'Đang TẮT'} · {stats.aiEnabled}/{stats.total} HS
                </span>
              </div>
              <p className="text-xs text-slate-600 truncate">
                {globalAiTutorEnabled
                  ? 'Chỉ Admin & học sinh được bật quyền bên dưới mới gọi AI'
                  : 'Mặc định tắt để tiết kiệm hạn mức Gemini AI'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {stats.aiEnabled > 0 && (
              <button
                type="button"
                disabled={isDisablingAllAi}
                onClick={() => void handleBulkDisableAllStudentAi()}
                className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-rose-50 hover:border-rose-300 hover:text-rose-800 text-slate-700 text-xs font-bold whitespace-nowrap cursor-pointer disabled:opacity-50 tabular-nums"
              >
                {isDisablingAllAi ? 'Đang tắt...' : `Tắt hết (${stats.aiEnabled})`}
              </button>
            )}
            <button
              type="button"
              role="switch"
              aria-checked={globalAiTutorEnabled}
              disabled={isTogglingGlobalAi}
              onClick={() => void handleToggleGlobalAiTutor()}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors disabled:opacity-60 ${
                globalAiTutorEnabled
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isTogglingGlobalAi
                  ? 'Đang lưu...'
                  : globalAiTutorEnabled
                    ? 'Tắt AI'
                    : 'Bật AI'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Feedback Banner */}
      {bannerMsg && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-2.5 text-sm font-semibold flex items-center justify-between gap-3 ${
            bannerMsg.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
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

      {/* Tier 3: Unified Single-Elevation Toolbar (Tabs + Utilities + Search + Status Filters) */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Primary Tab & Utility Bar */}
        <div className="px-3 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <button
              type="button"
              onClick={() => setSubTab('enrollments')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                subTab === 'enrollments'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>Danh sách học sinh ({stats.total})</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('whitelist')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                subTab === 'whitelist'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <MailPlus className="w-4 h-4 shrink-0" />
              <span>Thêm / Nhập Gmail ({whitelist.length})</span>
            </button>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setPreviewActionNote(null);
                setDeviceScreenPreview('device_limit');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-amber-50 hover:border-amber-300 text-slate-700 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer"
              title="Xem thử màn hình giới hạn thiết bị phía học sinh"
            >
              <Eye className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Xem thử</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab('guide')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                subTab === 'guide'
                  ? 'bg-sky-600 border-sky-600 text-white'
                  : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-700'
              }`}
              title="Hướng dẫn cấu hình biến môi trường trên Netlify"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Netlify</span>
            </button>

            {subTab !== 'guide' && (
              <div className="relative flex-1 sm:flex-none sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Tìm tên, lớp, Gmail, SĐT..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:border-sky-600 focus:outline-none text-sm"
                />
              </div>
            )}
          </div>
        </div>

        {/* Single-Row Status Filter + Class Filter + Bulk Device Upgrade (Enrollments tab only) */}
        {subTab === 'enrollments' && (
          <div className="px-3 py-2 bg-slate-50/70 border-t border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0">
              {(
                [
                  { id: 'all', label: `Tất cả (${stats.total})` },
                  { id: 'pending', label: `Chờ duyệt (${stats.pending})` },
                  { id: 'approved', label: `Đang học (${stats.approved})` },
                  { id: 'not_logged_in', label: `Chưa vào (${stats.notLoggedIn})` },
                  { id: 'ai_enabled', label: `Có AI (${stats.aiEnabled})` },
                  { id: 'blocked', label: `Khóa/Hết hạn (${stats.blocked})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                    statusFilter === f.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {availableClasses.length > 0 && (
                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 focus:border-sky-600 focus:outline-none"
                  aria-label="Lọc theo lớp"
                >
                  <option value="all">Tất cả lớp</option>
                  {availableClasses.map((cls) => (
                    <option key={cls} value={cls}>
                      Lớp {cls}
                    </option>
                  ))}
                </select>
              )}

              {stats.underThreeDevices > 0 && (
                <button
                  type="button"
                  disabled={isUpgradingMaxDevices}
                  onClick={() => void handleBulkUpgradeToThreeDevices()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-sky-300 hover:bg-sky-50 text-sky-900 text-xs font-bold whitespace-nowrap cursor-pointer disabled:opacity-50 tabular-nums"
                  title="Nâng giới hạn thiết bị từ 1–2 máy lên 3 máy cho toàn bộ học sinh hiện có"
                >
                  <MonitorSmartphone className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span>
                    {isUpgradingMaxDevices
                      ? 'Đang nâng...'
                      : `Nâng lên 3 máy (${stats.underThreeDevices})`}
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ================================================================= */}
      {/* TAB 1: UNIFIED STUDENTS & DEVICE MANAGEMENT                       */}
      {/* (Includes both logged-in students & manually pre-approved Gmails) */}
      {/* ================================================================= */}
      {subTab === 'enrollments' && (
        <div className="space-y-3">

          {isLoadingCloud ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
              <Clock className="w-8 h-8 text-sky-500 mx-auto animate-pulse" />
              <p className="text-base font-bold text-slate-800">
                Đang tải danh sách học sinh từ Cloud...
              </p>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Vui lòng chờ giây lát để hệ thống đồng bộ dữ liệu từ Firestore.
              </p>
            </div>
          ) : cloudLoadError ? (
            <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-10 text-center space-y-2.5">
              <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
              <p className="text-base font-bold text-rose-950">
                Chưa tải được dữ liệu từ Cloud (dữ liệu gốc không bị xóa)
              </p>
              <p className="text-sm text-rose-800 max-w-md mx-auto">
                Xem thông báo lỗi màu đỏ phía trên để biết nguyên nhân cụ thể hoặc bấm thử tải lại.
              </p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
              <Users className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-base font-bold text-slate-800">
                Chưa có học sinh nào trong mục này
              </p>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Danh sách này tự động tổng hợp cả học sinh tự đăng ký lẫn học sinh Admin đã thêm tay bằng Gmail duyệt sẵn.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredStudents.map((item) => {
                const isBusy = busyId === item.key;
                const student = item.enrollment;
                const wlEntry = item.whitelistEntry;
                const oneYearSuggested = computeOneYearExpiryDate(item.createdAtIso);

                const accentBorder =
                  item.bucket === 'approved_active'
                    ? 'border-l-emerald-500'
                    : item.bucket === 'preapproved_unactivated'
                      ? 'border-l-sky-500'
                      : item.bucket === 'pending' || item.bucket === 'expired'
                        ? 'border-l-amber-500'
                        : 'border-l-rose-500';

                const statusStyles =
                  item.bucket === 'approved_active'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : item.bucket === 'preapproved_unactivated'
                      ? 'bg-sky-50 text-sky-800 border-sky-300'
                      : item.bucket === 'pending'
                        ? 'bg-amber-50 text-amber-900 border-amber-300'
                        : item.bucket === 'expired'
                          ? 'bg-amber-50 text-amber-900 border-amber-300'
                          : 'bg-rose-50 text-rose-800 border-rose-300';

                const statusLabel =
                  item.bucket === 'approved_active'
                    ? 'Đang học'
                    : item.bucket === 'preapproved_unactivated'
                      ? 'Duyệt sẵn · Chưa đăng nhập'
                      : item.bucket === 'pending'
                        ? 'Chờ duyệt'
                        : item.bucket === 'expired'
                          ? 'Hết hạn'
                          : student?.status === 'rejected'
                            ? 'Từ chối'
                            : 'Tạm khóa';

                const updateWhitelistField = (
                  patch: Partial<WhitelistUpsertInput>,
                  okText: string,
                ) => {
                  if (!wlEntry) return;
                  void runAction(
                    item.key,
                    () =>
                      adminUpsertWhitelistEntry({
                        email: wlEntry.email,
                        studentName: wlEntry.studentName,
                        className: wlEntry.className,
                        parentPhone: wlEntry.parentPhone,
                        maxDevices: wlEntry.maxDevices,
                        enforceSingleSession: wlEntry.enforceSingleSession,
                        aiTutorEnabled: wlEntry.aiTutorEnabled,
                        expiresAtIso: wlEntry.expiresAtIso,
                        active: wlEntry.active,
                        ...patch,
                      }),
                    okText,
                  );
                };

                return (
                  <div
                    key={item.key}
                    className={`bg-white border border-slate-200 border-l-4 ${accentBorder} rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-xs`}
                  >
                    {/* Top Row: Student Info + Status + Action Buttons */}
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base sm:text-[17px] font-extrabold text-slate-950">
                            {item.studentName}
                          </h3>
                          {item.className && (
                            <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700">
                              Lớp {item.className}
                            </span>
                          )}
                          <span
                            className={`px-2.5 py-0.5 rounded-md border text-xs font-bold ${statusStyles}`}
                          >
                            {statusLabel}
                          </span>
                          {item.isManualWhitelist && item.source === 'enrollment' && (
                            <span className="text-[11px] font-semibold text-sky-700">
                              · Duyệt tay Gmail
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                          <span className="font-mono font-medium text-slate-800">
                            {item.email}
                          </span>
                          {item.parentPhone && (
                            <span>
                              SĐT PH: <strong className="text-slate-800">{item.parentPhone}</strong>
                            </span>
                          )}
                          <span>
                            {item.source === 'whitelist_only' ? 'Thêm lúc:' : 'Đăng ký:'}{' '}
                            {formatDateTimeVi(item.createdAtIso)}
                          </span>
                          {item.expiresAtIso ? (
                            <span
                              className={`font-bold ${
                                item.bucket === 'expired' ? 'text-rose-700' : 'text-sky-800'
                              }`}
                            >
                              Hạn đến: {formatDateVi(item.expiresAtIso)}
                            </span>
                          ) : (
                            <span className="font-semibold text-amber-700">
                              Chưa đặt hạn 1 năm
                            </span>
                          )}
                          {emailedAtByEmail[item.email.toLowerCase()] && (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                              <Mail className="w-3 h-3" />
                              Đã gửi email
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Primary Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {/* Enrollment actions */}
                        {student && student.status !== 'approved' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => openApproveModal(student, 'approve_and_email')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>
                              {student.status === 'suspended'
                                ? 'Mở khóa & Gửi email'
                                : 'Duyệt (1 năm) & Gửi email'}
                            </span>
                          </button>
                        )}

                        {student && student.uid && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              setProgressModalTarget({
                                uid: student.uid,
                                studentName: student.studentName,
                                email: student.email,
                                className: student.className,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-800 text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            <BarChart3 className="w-3.5 h-3.5" />
                            <span>Xem tiến độ</span>
                          </button>
                        )}

                        {student && student.status === 'approved' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => openApproveModal(student, 'resend_email')}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 border border-sky-200 hover:bg-sky-100 text-sky-800 text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Gửi email báo hạn</span>
                          </button>
                        )}

                        {student && student.status === 'pending' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void runAction(
                                item.key,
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

                        {student && student.status === 'approved' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void runAction(
                                item.key,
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

                        {/* Whitelist-only actions (pre-approved Gmail not yet logged in) */}
                        {item.source === 'whitelist_only' && wlEntry && (
                          <>
                            {wlEntry.active && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => openWhitelistEmailModal(wlEntry)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 border border-sky-200 hover:bg-sky-100 text-sky-800 text-xs font-bold cursor-pointer disabled:opacity-50"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                <span>Gửi email báo hạn</span>
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void runAction(
                                  item.key,
                                  () => adminToggleWhitelistActive(wlEntry, !wlEntry.active),
                                  `Đã ${!wlEntry.active ? 'mở khóa lại' : 'tạm khóa'} tài khoản duyệt sẵn ${wlEntry.email}.`,
                                )
                              }
                              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer disabled:opacity-50 ${
                                wlEntry.active
                                  ? 'bg-white border-amber-300 hover:bg-amber-50 text-amber-800'
                                  : 'bg-emerald-600 border-emerald-600 hover:bg-emerald-500 text-white'
                              }`}
                            >
                              {wlEntry.active ? (
                                <>
                                  <Lock className="w-3.5 h-3.5" />
                                  <span>Tạm khóa</span>
                                </>
                              ) : (
                                <>
                                  <Unlock className="w-3.5 h-3.5" />
                                  <span>Mở lại</span>
                                </>
                              )}
                            </button>
                          </>
                        )}

                        {/* Delete Button with Inline Confirmation */}
                        {confirmDeleteKey === item.key ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                setConfirmDeleteKey(null);
                                if (student) {
                                  void runAction(
                                    item.key,
                                    async () => {
                                      await adminDeleteStudentEnrollment(student);
                                      if (wlEntry) {
                                        await adminDeleteWhitelistEntry(wlEntry);
                                      }
                                    },
                                    `Đã xóa hồ sơ ${item.studentName}.`,
                                  );
                                } else if (wlEntry) {
                                  void runAction(
                                    item.key,
                                    () => adminDeleteWhitelistEntry(wlEntry),
                                    `Đã xóa ${wlEntry.email} khỏi danh sách duyệt sẵn.`,
                                  );
                                }
                              }}
                              className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                            >
                              Xác nhận xóa
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteKey(null)}
                              className="px-2.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                            >
                              Hủy
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(item.key)}
                            title="Xóa hồ sơ học sinh"
                            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-700 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Controls Bar: Max Devices + Single Session + Per-Student AI Tutor + Expiry */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-2.5 pt-3 border-t border-slate-100 text-xs">
                      {/* 1. Max Devices (1, 2, or 3 per student) */}
                      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                        <span className="font-semibold text-slate-700 shrink-0">Giới hạn máy:</span>
                        <div className="inline-flex shrink-0 rounded-lg overflow-hidden border border-slate-300 bg-white">
                          {[1, 2, 3].map((num) => (
                            <button
                              key={num}
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                if (student) {
                                  const needsTrim = student.registeredDevices.length > num;
                                  const trimmedDevices = needsTrim
                                    ? [...student.registeredDevices]
                                        .sort((a, b) =>
                                          (b.lastSeenAtIso || '').localeCompare(a.lastSeenAtIso || ''),
                                        )
                                        .slice(0, num)
                                    : undefined;
                                  const keptActive =
                                    !needsTrim ||
                                    Boolean(
                                      trimmedDevices?.some(
                                        (d) => d.deviceId === student.activeDeviceId,
                                      ),
                                    );
                                  void runAction(
                                    item.key,
                                    async () => {
                                      await adminUpdateStudentEnrollment(
                                        student.uid,
                                        {
                                          maxDevices: num,
                                          ...(trimmedDevices ? { registeredDevices: trimmedDevices } : {}),
                                          ...(!keptActive
                                            ? {
                                                activeSessionId: '',
                                                activeDeviceId: '',
                                                activeSessionLabel: '',
                                              }
                                            : {}),
                                        },
                                        `Đổi giới hạn ${student.studentName} thành ${num} máy`,
                                      );
                                      if (wlEntry) {
                                        await adminUpsertWhitelistEntry({
                                          email: wlEntry.email,
                                          studentName: wlEntry.studentName,
                                          className: wlEntry.className,
                                          parentPhone: wlEntry.parentPhone,
                                          maxDevices: num,
                                          enforceSingleSession: wlEntry.enforceSingleSession,
                                          aiTutorEnabled: wlEntry.aiTutorEnabled,
                                          expiresAtIso: wlEntry.expiresAtIso,
                                          active: wlEntry.active,
                                          note: wlEntry.note,
                                        });
                                      }
                                    },
                                    needsTrim
                                      ? `Đã đặt giới hạn ${num} thiết bị cho ${student.studentName} (giữ lại ${num} máy dùng gần nhất).`
                                      : `Đã đặt giới hạn ${num} thiết bị cho ${student.studentName}.`,
                                  );
                                } else {
                                  updateWhitelistField(
                                    { maxDevices: num },
                                    `Đã đặt giới hạn ${num} thiết bị cho ${item.studentName}.`,
                                  );
                                }
                              }}
                              className={`px-2.5 py-1 font-bold cursor-pointer whitespace-nowrap ${
                                item.maxDevices === num
                                  ? 'bg-sky-600 text-white'
                                  : 'text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {num} máy
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 2. Single Session Lock */}
                      <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                        <span className="font-semibold text-slate-700">Chống học cùng lúc:</span>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => {
                            const nextVal = !item.enforceSingleSession;
                            if (student) {
                              void runAction(
                                item.key,
                                () =>
                                  adminUpdateStudentEnrollment(
                                    student.uid,
                                    { enforceSingleSession: nextVal },
                                    `${nextVal ? 'Bật' : 'Tắt'} khóa 1 phiên cho ${student.studentName}`,
                                  ),
                                `Đã ${nextVal ? 'bật' : 'tắt'} chế độ chỉ 1 máy học cùng lúc.`,
                              );
                            } else {
                              updateWhitelistField(
                                { enforceSingleSession: nextVal },
                                `Đã ${nextVal ? 'bật' : 'tắt'} chế độ chỉ 1 máy học cùng lúc.`,
                              );
                            }
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                            item.enforceSingleSession
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {item.enforceSingleSession ? (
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

                      {/* 3. Per-Student AI Tutor Permission Toggle (Default OFF) */}
                      <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                        <div className="min-w-0">
                          <span className="font-semibold text-slate-700 inline-flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                            <span>Gia sư AI:</span>
                          </span>
                          {item.aiTutorEnabled && !globalAiTutorEnabled && (
                            <p className="text-[10px] text-amber-700 font-semibold leading-tight">
                              Chờ bật công tắc AI tổng
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.aiTutorEnabled}
                          disabled={isBusy}
                          onClick={() => {
                            const nextVal = !item.aiTutorEnabled;
                            if (student) {
                              void runAction(
                                item.key,
                                async () => {
                                  await adminUpdateStudentEnrollment(
                                    student.uid,
                                    { aiTutorEnabled: nextVal },
                                    `${nextVal ? 'Cấp' : 'Thu hồi'} quyền dùng Gia sư AI cho ${student.studentName} (${student.email})`,
                                  );
                                  if (wlEntry) {
                                    await adminUpsertWhitelistEntry({
                                      email: wlEntry.email,
                                      studentName: wlEntry.studentName,
                                      className: wlEntry.className,
                                      parentPhone: wlEntry.parentPhone,
                                      maxDevices: wlEntry.maxDevices,
                                      enforceSingleSession: wlEntry.enforceSingleSession,
                                      aiTutorEnabled: nextVal,
                                      expiresAtIso: wlEntry.expiresAtIso,
                                      active: wlEntry.active,
                                      note: wlEntry.note,
                                    });
                                  }
                                },
                                `Đã ${nextVal ? 'cấp' : 'tắt'} quyền sử dụng Gia sư AI cho ${student.studentName}.`,
                              );
                            } else {
                              updateWhitelistField(
                                { aiTutorEnabled: nextVal },
                                `Đã ${nextVal ? 'cấp' : 'tắt'} quyền sử dụng Gia sư AI cho ${item.studentName}.`,
                              );
                            }
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold cursor-pointer shrink-0 ${
                            item.aiTutorEnabled
                              ? 'bg-indigo-100 text-indigo-800 border border-indigo-300'
                              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                          }`}
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>{item.aiTutorEnabled ? 'Được dùng' : 'Đang tắt'}</span>
                        </button>
                      </div>

                      {/* 4. Expiry Date + 1-click +1 năm */}
                      <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                        <span className="font-semibold text-slate-700 inline-flex items-center gap-1 shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          <span>Hạn dùng:</span>
                        </span>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <input
                            type="date"
                            value={item.expiresAtIso || ''}
                            disabled={isBusy}
                            onChange={(e) => {
                              const nextExp = e.target.value;
                              if (student) {
                                void runAction(
                                  item.key,
                                  () =>
                                    adminUpdateStudentEnrollment(
                                      student.uid,
                                      { expiresAtIso: nextExp },
                                      `Đặt hạn dùng ${nextExp || 'không giới hạn'} cho ${student.studentName}`,
                                    ),
                                  `Đã cập nhật hạn dùng cho ${student.studentName}.`,
                                );
                              } else {
                                updateWhitelistField(
                                  { expiresAtIso: nextExp },
                                  `Đã cập nhật hạn dùng cho ${item.studentName}.`,
                                );
                              }
                            }}
                            className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 min-w-0"
                          />
                          {item.expiresAtIso !== oneYearSuggested && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                if (student) {
                                  void runAction(
                                    item.key,
                                    () =>
                                      adminUpdateStudentEnrollment(
                                        student.uid,
                                        { expiresAtIso: oneYearSuggested },
                                        `Đặt hạn 1 năm (${formatDateVi(oneYearSuggested)}) cho ${student.studentName}`,
                                      ),
                                    `Đã đặt hạn 1 năm đến ${formatDateVi(oneYearSuggested)} cho ${student.studentName}.`,
                                  );
                                } else {
                                  updateWhitelistField(
                                    { expiresAtIso: oneYearSuggested },
                                    `Đã đặt hạn 1 năm đến ${formatDateVi(oneYearSuggested)} cho ${item.studentName}.`,
                                  );
                                }
                              }}
                              className="px-2 py-1 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold whitespace-nowrap cursor-pointer"
                              title={`Đặt hạn đúng 1 năm từ ngày đăng ký (${formatDateVi(oneYearSuggested)})`}
                            >
                              +1 năm
                            </button>
                          )}
                          {item.expiresAtIso && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                if (student) {
                                  void runAction(
                                    item.key,
                                    () =>
                                      adminUpdateStudentEnrollment(
                                        student.uid,
                                        { expiresAtIso: '' },
                                        `Xóa hạn dùng của ${student.studentName}`,
                                      ),
                                    `Đã bỏ giới hạn ngày cho ${student.studentName}.`,
                                  );
                                } else {
                                  updateWhitelistField(
                                    { expiresAtIso: '' },
                                    `Đã bỏ giới hạn ngày cho ${item.studentName}.`,
                                  );
                                }
                              }}
                              className="text-slate-500 hover:text-rose-700 font-bold cursor-pointer px-1"
                              title="Bỏ hạn dùng"
                            >
                              ×
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Bound Devices Strip */}
                    {student ? (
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
                                  item.key,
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
                                        item.key,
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
                    ) : (
                      <div className="rounded-xl bg-sky-50/50 border border-sky-200/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 text-slate-700">
                          <MonitorSmartphone className="w-4 h-4 text-sky-700 shrink-0" />
                          <span>
                            <strong className="text-slate-900">
                              Thiết bị đã đăng ký (0/{item.maxDevices})
                            </strong>{' '}
                            · Tài khoản được Admin duyệt sẵn bằng Gmail, chưa đăng nhập lần đầu (tự mở khóa ngay khi học sinh đăng nhập Google).
                          </span>
                        </div>
                      </div>
                    )}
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

                <div className="grid grid-cols-2 gap-3">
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
                      <option value={3}>Tối đa 3 máy</option>
                    </select>
                  </div>
                </div>

                {/* Registration Date + Auto 1-Year Expiry */}
                <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-3 space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Ngày đăng ký
                      </label>
                      <input
                        type="date"
                        value={wlRegisteredDate}
                        onChange={(e) => {
                          const nextReg = e.target.value;
                          setWlRegisteredDate(nextReg);
                          if (nextReg) {
                            setWlExpires(computeOneYearExpiryDate(nextReg));
                          }
                        }}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <label className="block text-xs font-bold text-sky-900">
                          Hạn dùng (tự động +1 năm)
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setWlExpires(computeOneYearExpiryDate(wlRegisteredDate))
                          }
                          className="text-[11px] font-bold text-sky-700 hover:underline cursor-pointer"
                        >
                          Đặt +1 năm
                        </button>
                      </div>
                      <input
                        type="date"
                        value={wlExpires}
                        onChange={(e) => setWlExpires(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-sky-300 bg-white text-xs font-bold text-slate-900 focus:border-sky-600 focus:outline-none"
                      />
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-sky-900 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                    <span>
                      Thời hạn 1 năm: <strong>{formatDateVi(wlRegisteredDate)}</strong> →{' '}
                      <strong>
                        {formatDateVi(wlExpires || computeOneYearExpiryDate(wlRegisteredDate))}
                      </strong>
                    </span>
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wlSingleSession}
                      onChange={(e) => setWlSingleSession(e.target.checked)}
                      className="rounded border-slate-300 text-sky-600"
                    />
                    <span>Chỉ cho phép 1 máy học tại cùng một thời điểm (khuyên bật)</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-semibold text-indigo-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wlAiTutorEnabled}
                      onChange={(e) => setWlAiTutorEnabled(e.target.checked)}
                      className="rounded border-indigo-300 text-indigo-600"
                    />
                    <span>Cấp quyền dùng Gia sư AI cho học sinh này (mặc định tắt)</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-bold text-sky-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wlSendEmailOnAdd}
                      onChange={(e) => setWlSendEmailOnAdd(e.target.checked)}
                      className="rounded border-sky-400 text-sky-600"
                    />
                    <span>Gửi email thông báo duyệt tài khoản &amp; hạn 1 năm qua Gmail</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSavingWl}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
              >
                {wlSendEmailOnAdd ? (
                  <Send className="w-4 h-4" />
                ) : (
                  <MailPlus className="w-4 h-4" />
                )}
                <span>
                  {isSavingWl
                    ? 'Đang lưu...'
                    : wlSendEmailOnAdd
                      ? 'Thêm Gmail (1 năm) & Gửi email thông báo'
                      : 'Thêm Gmail duyệt sẵn (hạn 1 năm)'}
                </span>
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Giới hạn máy
                  </label>
                  <select
                    value={bulkMaxDevices}
                    onChange={(e) => setBulkMaxDevices(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                  >
                    <option value={1}>Tối đa 1 máy</option>
                    <option value={2}>Tối đa 2 máy</option>
                    <option value={3}>Tối đa 3 máy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Ngày đăng ký
                  </label>
                  <input
                    type="date"
                    value={bulkRegisteredDate}
                    onChange={(e) => {
                      const nextReg = e.target.value;
                      setBulkRegisteredDate(nextReg);
                      if (nextReg) {
                        setBulkExpires(computeOneYearExpiryDate(nextReg));
                      }
                    }}
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-sky-900 mb-1">
                    Hạn dùng (+1 năm)
                  </label>
                  <input
                    type="date"
                    value={bulkExpires}
                    onChange={(e) => setBulkExpires(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border border-sky-300 bg-sky-50/40 text-xs font-bold text-slate-900"
                  />
                </div>
              </div>

              <p className="text-[11px] font-semibold text-slate-600 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                <span>
                  Tự động áp dụng hạn 1 năm: <strong>{formatDateVi(bulkRegisteredDate)}</strong> →{' '}
                  <strong>
                    {formatDateVi(bulkExpires || computeOneYearExpiryDate(bulkRegisteredDate))}
                  </strong>
                </span>
              </p>

              <button
                type="button"
                disabled={isBulkSaving || !bulkText.trim()}
                onClick={() => void handleBulkImport()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer disabled:opacity-50"
              >
                <Upload className="w-4 h-4" />
                <span>{isBulkSaving ? 'Đang nhập danh sách...' : 'Nhập danh sách Gmail (hạn 1 năm)'}</span>
              </button>

              {lastBulkTargets.length > 0 && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <p className="text-xs font-semibold text-emerald-900">
                    Vừa nhập <strong>{lastBulkTargets.length} Gmail</strong> (hạn đến{' '}
                    <strong>{formatDateVi(lastBulkTargets[0].expiresAtIso)}</strong>). Cô có muốn gửi email thông báo ngay?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBulkModalError(null);
                      setBulkEmailModalOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shrink-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Gửi email ({lastBulkTargets.length})</span>
                  </button>
                </div>
              )}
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
                          {entry.expiresAtIso && (
                            <span className="font-semibold text-sky-800">
                              Hạn đến: {formatDateVi(entry.expiresAtIso)}
                            </span>
                          )}
                          {emailedAtByEmail[entry.email.toLowerCase()] && (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                              <Mail className="w-3 h-3" />
                              Đã gửi email
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {entry.active && (
                          <button
                            type="button"
                            onClick={() => openWhitelistEmailModal(entry)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 border border-sky-200 hover:bg-sky-100 text-sky-800 text-xs font-bold cursor-pointer"
                            title="Xem trước & gửi email thông báo duyệt tài khoản"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Gửi email</span>
                          </button>
                        )}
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
              Khi học sinh đổi điện thoại/iPad hoặc lỡ xóa sạch lịch sử trình duyệt bị báo đạt giới hạn thiết bị (1–3 máy), cô chỉ cần vào tab{' '}
              <strong>Học sinh &amp; Thiết bị</strong> và bấm <strong>Đặt lại toàn bộ máy (Reset)</strong> (hoặc gỡ bớt 1 máy cũ) — máy mới của học sinh sẽ tự động mở khóa ngay lập tức.
            </li>
          </ol>
        </div>
      )}

      {/* ================================================================= */}
      {/* EXPLICIT CONFIRMATION DIALOG: APPROVE (1 YEAR) & SEND GMAIL EMAIL */}
      {/* ================================================================= */}
      {approvalModal && modalPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="approval-email-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50/80">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-700">
                  <Mail className="w-3.5 h-3.5" />
                  <span>
                    {approvalModal.mode === 'approve_and_email'
                      ? 'Xác nhận duyệt tài khoản & Gửi email thông báo'
                      : approvalModal.mode === 'whitelist_add_and_email'
                        ? 'Xác nhận thêm Gmail duyệt sẵn & Gửi email thông báo'
                        : 'Xác nhận gửi email thông báo thời hạn tài khoản'}
                  </span>
                </div>
                <h3
                  id="approval-email-modal-title"
                  className="font-display text-lg font-extrabold text-slate-950"
                >
                  {approvalModal.studentName}
                  {approvalModal.className ? ` · Lớp ${approvalModal.className}` : ''}
                </h3>
              </div>
              <button
                type="button"
                disabled={isConfirmingModal}
                onClick={() => setApprovalModal(null)}
                className="w-8 h-8 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer disabled:opacity-50"
                aria-label="Đóng hộp thoại"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5">
              {/* Recipient + Validity Settings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                  <span className="font-bold uppercase tracking-wide text-slate-500 text-[11px]">
                    Người nhận (Gmail học sinh)
                  </span>
                  <p className="font-mono font-bold text-slate-900 text-sm break-all">
                    {approvalModal.email}
                  </p>
                  <p className="text-slate-600">
                    Ngày đăng ký:{' '}
                    <strong>
                      {formatDateVi(toVietnamDateInput(approvalModal.registeredAtIso))}
                    </strong>
                  </p>
                </div>

                <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="modal-expiry-date"
                      className="font-bold uppercase tracking-wide text-sky-900 text-[11px]"
                    >
                      Hạn sử dụng (1 năm)
                    </label>
                    <button
                      type="button"
                      disabled={isConfirmingModal}
                      onClick={() =>
                        setApprovalModal((prev) =>
                          prev
                            ? {
                                ...prev,
                                expiresAtIso: computeOneYearExpiryDate(prev.registeredAtIso),
                              }
                            : prev,
                        )
                      }
                      className="text-[11px] font-bold text-sky-700 hover:underline cursor-pointer"
                    >
                      Đặt lại đúng 1 năm
                    </button>
                  </div>
                  <input
                    id="modal-expiry-date"
                    type="date"
                    disabled={isConfirmingModal}
                    value={approvalModal.expiresAtIso}
                    onChange={(e) =>
                      setApprovalModal((prev) =>
                        prev ? { ...prev, expiresAtIso: e.target.value } : prev,
                      )
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-sky-300 bg-white text-sm font-bold text-slate-900 focus:border-sky-600 focus:outline-none"
                  />
                  {(approvalModal.mode === 'approve_and_email' ||
                    approvalModal.mode === 'whitelist_add_and_email') && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <span className="font-semibold text-slate-700 shrink-0">Giới hạn máy:</span>
                      <div className="inline-flex shrink-0 rounded-lg overflow-hidden border border-slate-300 bg-white">
                        {[1, 2, 3].map((num) => (
                          <button
                            key={num}
                            type="button"
                            disabled={isConfirmingModal}
                            onClick={() =>
                              setApprovalModal((prev) =>
                                prev ? { ...prev, maxDevices: num } : prev,
                              )
                            }
                            className={`px-2.5 py-0.5 font-bold cursor-pointer whitespace-nowrap ${
                              approvalModal.maxDevices === num
                                ? 'bg-sky-600 text-white'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {num} máy
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Email Preview */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Xem trước email sẽ gửi từ Gmail giáo viên
                </p>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-slate-200 bg-white text-xs space-y-1">
                    <div>
                      <span className="text-slate-500 font-semibold">Tiêu đề: </span>
                      <span className="font-bold text-slate-900">{modalPreview.subject}</span>
                    </div>
                  </div>
                  <pre className="p-4 text-xs sm:text-[13px] text-slate-800 whitespace-pre-wrap font-sans leading-relaxed max-h-56 overflow-y-auto">
                    {modalPreview.plainPreview}
                  </pre>
                </div>
              </div>

              {!hasGmailSendToken && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900 font-medium">
                  Khi bấm xác nhận gửi email, trình duyệt sẽ mở cửa sổ Google để cô xác nhận quyền gửi email từ Gmail quản trị.
                </div>
              )}

              {modalError && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-rose-900 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{modalError}</span>
                </div>
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/80 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={isConfirmingModal}
                onClick={() => setApprovalModal(null)}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-sm font-bold cursor-pointer disabled:opacity-50"
              >
                Hủy
              </button>

              {(approvalModal.mode === 'approve_and_email' ||
                approvalModal.mode === 'whitelist_add_and_email') && (
                <button
                  type="button"
                  disabled={isConfirmingModal}
                  onClick={() => void handleSaveOnlyWithoutEmail()}
                  className="px-4 py-2.5 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-50 text-emerald-800 text-sm font-bold cursor-pointer disabled:opacity-50"
                >
                  {approvalModal.mode === 'whitelist_add_and_email'
                    ? 'Chỉ thêm (không gửi email)'
                    : 'Chỉ duyệt (không gửi email)'}
                </button>
              )}

              <button
                type="button"
                disabled={isConfirmingModal}
                onClick={() => void handleConfirmApproveAndSendEmail()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold shadow-xs cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isConfirmingModal
                    ? 'Đang xử lý & gửi email...'
                    : approvalModal.mode === 'approve_and_email'
                      ? approvalModal.isReactivate
                        ? 'Xác nhận mở khóa & Gửi email'
                        : 'Xác nhận duyệt & Gửi email'
                      : approvalModal.mode === 'whitelist_add_and_email'
                        ? 'Xác nhận thêm & Gửi email'
                        : 'Xác nhận gửi email'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* EXPLICIT CONFIRMATION DIALOG: BULK SEND APPROVAL EMAILS           */}
      {/* ================================================================= */}
      {bulkEmailModalOpen && lastBulkTargets.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bulk-email-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50/80">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-700">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Xác nhận gửi email hàng loạt qua Gmail</span>
                </div>
                <h3
                  id="bulk-email-modal-title"
                  className="font-display text-lg font-extrabold text-slate-950"
                >
                  Gửi thông báo duyệt &amp; hạn 1 năm tới {lastBulkTargets.length} học sinh
                </h3>
              </div>
              <button
                type="button"
                disabled={Boolean(bulkSendingProgress)}
                onClick={() => setBulkEmailModalOpen(false)}
                className="w-8 h-8 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer disabled:opacity-50"
                aria-label="Đóng hộp thoại"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="rounded-xl bg-sky-50/80 border border-sky-200 p-3.5 text-xs space-y-1.5">
                <p className="font-bold text-sky-900">
                  Thời hạn áp dụng (1 năm): {formatDateVi(lastBulkTargets[0].registeredAtIso)} →{' '}
                  {formatDateVi(lastBulkTargets[0].expiresAtIso)}
                </p>
                <p className="text-slate-700">
                  Danh sách người nhận ({lastBulkTargets.length} Gmail):
                </p>
                <div className="max-h-28 overflow-y-auto flex flex-wrap gap-1.5 pt-1">
                  {lastBulkTargets.map((t) => (
                    <span
                      key={t.email}
                      className="px-2 py-0.5 rounded-md bg-white border border-sky-200 font-mono text-[11px] text-slate-800"
                    >
                      {t.email}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Mẫu email gửi cho từng học sinh (ví dụ người đầu tiên)
                </p>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
                  <pre className="p-4 text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed max-h-48 overflow-y-auto">
                    {
                      buildApprovalEmailPreview({
                        toEmail: lastBulkTargets[0].email,
                        studentName: lastBulkTargets[0].studentName,
                        className: lastBulkTargets[0].className || undefined,
                        registeredAtIso: lastBulkTargets[0].registeredAtIso,
                        expiresAtIso: lastBulkTargets[0].expiresAtIso,
                        maxDevices: lastBulkTargets[0].maxDevices,
                        enforceSingleSession: lastBulkTargets[0].enforceSingleSession,
                      }).plainPreview
                    }
                  </pre>
                </div>
              </div>

              {bulkSendingProgress && (
                <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-xs font-bold text-sky-900">
                  Đang gửi email: {bulkSendingProgress.sent}/{bulkSendingProgress.total}... Vui lòng giữ nguyên cửa sổ.
                </div>
              )}

              {bulkModalError && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-900 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{bulkModalError}</span>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/80 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={Boolean(bulkSendingProgress)}
                onClick={() => setBulkEmailModalOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-sm font-bold cursor-pointer disabled:opacity-50"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={Boolean(bulkSendingProgress)}
                onClick={() => void handleConfirmSendBulkEmails()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold shadow-xs cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>
                  {bulkSendingProgress
                    ? `Đang gửi (${bulkSendingProgress.sent}/${bulkSendingProgress.total})...`
                    : `Xác nhận gửi ${lastBulkTargets.length} email`}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* STUDENT DEVICE-LIMIT & CONCURRENT-SESSION LIVE PREVIEW MODAL        */}
      {/* =================================================================== */}
      {deviceScreenPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem thử màn hình học sinh khi bị chặn thiết bị"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
          onClick={() => setDeviceScreenPreview(null)}
        >
          <div
            className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-6xl max-h-[92dvh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <MonitorSmartphone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-950">
                    Xem thử màn hình hiển thị phía học sinh
                  </h3>
                  <p className="text-xs text-slate-500">
                    Giao diện thật 100% đồng bộ phong cách trang đăng nhập mà học sinh nhìn thấy khi vượt giới hạn thiết bị hoặc mở cùng lúc 2 máy
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDeviceScreenPreview(null)}
                aria-label="Đóng xem thử"
                className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scenario Switcher */}
            <div className="px-5 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setPreviewActionNote(null);
                  setDeviceScreenPreview('device_limit');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  deviceScreenPreview === 'device_limit'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                1. Đăng nhập quá 3 thiết bị (Máy thứ 4 bị chặn)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreviewActionNote(null);
                  setDeviceScreenPreview('session_kicked');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  deviceScreenPreview === 'session_kicked'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                2. Mở hơn 1 máy tại cùng 1 thời điểm
              </button>
            </div>

            {/* Simulated Student Page Stage */}
            <div className="flex-1 overflow-y-auto bg-[#F6F8FB] flex flex-col">
              <div className="bg-white/95 border-b border-slate-200 px-5 sm:px-8 h-14 flex items-center justify-between gap-6 shrink-0">
                <span className="font-display text-base sm:text-lg font-extrabold text-slate-950 whitespace-nowrap">
                  Vương Quốc Tri Thức
                </span>
                <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                  Chế độ xem thử giao diện học sinh
                </span>
              </div>

              <div className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center gap-4">
                {previewActionNote && (
                  <div className="max-w-5xl w-full rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-900 text-center">
                    {previewActionNote}
                  </div>
                )}

                {deviceScreenPreview === 'device_limit' ? (
                  <DeviceLimitNoticeCard
                    studentName="Nguyễn Minh Anh"
                    email="minhanh.lop4a@gmail.com"
                    maxDevices={3}
                    registeredDevices={[
                      {
                        deviceId: 'preview_dev_1',
                        label: 'Chrome trên Windows',
                        lastSeenAtIso: new Date(Date.now() - 15 * 60_000).toISOString(),
                      },
                      {
                        deviceId: 'preview_dev_2',
                        label: 'Safari trên iPad',
                        lastSeenAtIso: new Date(Date.now() - 3 * 3600_000).toISOString(),
                      },
                      {
                        deviceId: 'preview_dev_3',
                        label: 'Chrome trên Android',
                        lastSeenAtIso: new Date(Date.now() - 24 * 3600_000).toISOString(),
                      },
                    ]}
                    onSignOut={() =>
                      setPreviewActionNote(
                        'Chế độ xem thử: Khi học sinh bấm nút này, hệ thống sẽ đăng xuất tài khoản Google.',
                      )
                    }
                  />
                ) : (
                  <SessionKickedNoticeCard
                    activeSessionLabel="Chrome trên Windows"
                    onReclaim={() =>
                      setPreviewActionNote(
                        'Chế độ xem thử: Khi học sinh bấm nút này, phiên học sẽ chuyển về máy hiện tại và máy kia sẽ tự động hiện màn hình chặn này ngay lập tức.',
                      )
                    }
                    onSignOut={() =>
                      setPreviewActionNote(
                        'Chế độ xem thử: Khi học sinh bấm nút này, hệ thống sẽ đăng xuất tài khoản Google.',
                      )
                    }
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quota-optimal On-Demand Student Progress Detail Modal */}
      <AdminStudentProgressModal
        target={progressModalTarget}
        onClose={() => setProgressModalTarget(null)}
      />

      {/* Google Sheets Class Gradebook & Weekly Report Sync Modal */}
      <AdminGoogleSheetsSyncModal
        open={sheetsModalOpen}
        classLabel={classFilter === 'all' ? 'Tất cả các lớp' : `Lớp ${classFilter}`}
        students={gradebookRows}
        onClose={() => setSheetsModalOpen(false)}
      />
    </div>
  );
};
