import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  BellRing,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Database,
  ExternalLink,
  Gauge,
  History,
  Info,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { getFirebaseProjectInfo, getFirestorePersistenceMode } from '../../firebase/config';
import {
  clearAllPersistentCaches,
  getPersistentCacheStats,
  PersistentCacheStats,
} from '../../firebase/persistentCache';
import {
  buildQuotaSummaryText,
  clearQuotaExceededFlag,
  clearRecentQuotaEvents,
  getNextQuotaResetInfo,
  QUOTA_CATEGORY_LABELS,
  QuotaCategory,
  resetTodayLocalQuotaMetrics,
  SPARK_DAILY_READ_LIMIT,
  SPARK_DAILY_WRITE_LIMIT,
  updateQuotaMonitorSettings,
  useQuotaMonitor,
} from '../../firebase/quotaMonitor';
import {
  invalidateAdminLearningResourcesCache,
  invalidatePublishedLearningResourcesCache,
} from '../../firebase/learningResourceService';
import { invalidateCloudSessionsCache } from '../../firebase/progressService';
import {
  invalidateAdminCollectionsCache,
  invalidatePublishedCurriculumCache,
  resetCurriculumToBaselineOnlyInCloud,
} from '../../firebase/sharedDbService';
import { invalidatePublishedSimulationsCache } from '../../firebase/simulationService';
import {
  fetchApprovedStudentCount,
  invalidateStudentCountCaches,
} from '../../firebase/studentAccessService';
import {
  invalidateGamificationConfigCache,
  invalidateGamificationUserCaches,
} from '../../game/gamification/gamificationFirebaseService';
import { invalidateMiniGameConfigCache } from '../../game/minigames/miniGameFirebaseService';
import { invalidateQuestDefinitionCache } from '../../game/quests/questFirebaseService';
import { FreeNumberInput } from './FreeNumberInput';

const ORDERED_CATEGORIES: QuotaCategory[] = [
  'curriculum',
  'students',
  'progress',
  'quests_games',
  'simulations',
  'learning_resources',
  'admin',
  'profile',
];

const CLASSROOM_PRESETS = [
  { label: '1 lớp · 35 HS', active: 35, lessons: 3, newToday: 1 },
  { label: '2 lớp · 70 HS', active: 70, lessons: 3, newToday: 2 },
  { label: 'Khối 4 · 150 HS', active: 150, lessons: 3, newToday: 4 },
];

const SAFEGUARD_ITEMS = [
  {
    title: 'Bộ nhớ đệm IndexedDB 2 tầng (100 MB + đồng bộ đa tab)',
    desc: 'Kết hợp IndexedDB của Firestore SDK (ưu tiên đọc đệm trước) và bộ đệm ứng dụng 12–24 giờ, dự phòng khi ngoại tuyến, đồng bộ giữa các tab và tự dọn mục cũ.',
  },
  {
    title: 'Bỏ onSnapshot quản trị & vá đệm tại chỗ',
    desc: 'Danh sách học sinh và tab Quản trị tải 1 lần lưu đệm 10 phút, cập nhật tức thì trên bộ nhớ đệm sau khi sửa.',
  },
  {
    title: 'Gộp ghi hồ sơ 2 phút & cắt ghi trùng lặp',
    desc: 'Bỏ ghi trùng users/mastery & rewardEvents, tiết chế ghi users/{uid} mỗi 15 phút và bỏ qua nháp trống.',
  },
  {
    title: 'Ghi nhanh 0 lượt đọc trước toàn bộ luồng bài làm',
    desc: 'Lưu bài làm, thành tích, nhiệm vụ và Mini Game trực tiếp không cần getDoc kiểm tra trước.',
  },
  {
    title: 'Kho học liệu đệm 7 ngày + kiểm tra 2 giờ/lần',
    desc: 'Bỏ quét bộ sưu tập chỉ dành cho Admin khi học sinh khởi động; kiểm tra phiên bản tối đa 1 lần mỗi 2 giờ.',
  },
  {
    title: 'Tối ưu thứ tự luật bảo mật & lọc bài tự luận',
    desc: 'Đưa kiểm tra học sinh lên trước tra cứu admins trong firestore.rules và chỉ tải lên Cloud bài tự luận cần chấm.',
  },
];

function formatShortDateKey(dateKey: string): string {
  const parts = dateKey.split('-');
  if (parts.length !== 3) return dateKey;
  return `${parts[2]}/${parts[1]}`;
}

export const AdminQuotaMonitorSection: React.FC = () => {
  const health = useQuotaMonitor();
  const { projectId, databaseId } = getFirebaseProjectInfo();
  const [resetInfo, setResetInfo] = useState(() => getNextQuotaResetInfo());
  const [syncingStudents, setSyncingStudents] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);
  const [cacheStats, setCacheStats] = useState<PersistentCacheStats | null>(null);
  const [clearingCache, setClearingCache] = useState(false);
  const [confirmClearCache, setConfirmClearCache] = useState(false);
  const [confirmResetCounters, setConfirmResetCounters] = useState(false);
  const [enablingZeroReadMode, setEnablingZeroReadMode] = useState(false);
  const [cacheFeedback, setCacheFeedback] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [showRecentLog, setShowRecentLog] = useState(false);

  useEffect(() => {
    void getPersistentCacheStats().then(setCacheStats);
    const id = window.setInterval(() => {
      setResetInfo(getNextQuotaResetInfo());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const usageConsoleUrl = `https://console.firebase.google.com/project/${projectId}/firestore/databases/${databaseId}/usage`;
  const upgradeConsoleUrl = `https://console.firebase.google.com/project/${projectId}/firestore/databases/${databaseId}/data?openUpgradeDialog=true`;
  const pricingUrl = 'https://firebase.google.com/pricing#cloud-firestore';

  const maxHistoryTotal = useMemo(() => {
    const peak = health.historyLast7Days.reduce(
      (maxVal, pt) => Math.max(maxVal, pt.reads + pt.writes),
      0,
    );
    return Math.max(1, peak);
  }, [health.historyLast7Days]);

  const maxCategoryOps = useMemo(() => {
    let peak = 0;
    for (const cat of ORDERED_CATEGORIES) {
      peak = Math.max(
        peak,
        (health.metrics.readsByCategory[cat] ?? 0) + (health.metrics.writesByCategory[cat] ?? 0),
      );
    }
    return Math.max(1, peak);
  }, [health.metrics.readsByCategory, health.metrics.writesByCategory]);

  const handleCopySummary = async () => {
    const text = buildQuotaSummaryText(health);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopiedSummary(true);
        window.setTimeout(() => setCopiedSummary(false), 2500);
      }
    } catch {
      // Ignore clipboard permission errors silently
    }
  };

  const handleSyncRealStudentCount = async () => {
    setSyncingStudents(true);
    setSyncFeedback(null);
    try {
      const count = await fetchApprovedStudentCount(true);
      if (count === null) {
        setSyncFeedback(
          'Không thể đếm từ Cloud lúc này (có thể Firestore đang tạm hết hạn mức). Bạn có thể nhập sĩ số thủ công bên dưới.',
        );
      } else {
        const effective = Math.max(1, count);
        updateQuotaMonitorSettings({ estimatedActiveStudents: effective });
        setSyncFeedback(
          `Đã cập nhật sĩ số học sinh đã duyệt từ Cloud: ${count.toLocaleString('vi-VN')} học sinh (tốn 1 lượt đọc).`,
        );
      }
    } finally {
      setSyncingStudents(false);
    }
  };

  const handleClearPersistentCaches = async () => {
    setClearingCache(true);
    setConfirmClearCache(false);
    setCacheFeedback(null);
    try {
      await clearAllPersistentCaches();
      invalidatePublishedCurriculumCache();
      invalidateAdminCollectionsCache();
      invalidatePublishedLearningResourcesCache();
      invalidateAdminLearningResourcesCache();
      invalidatePublishedSimulationsCache();
      invalidateCloudSessionsCache();
      invalidateStudentCountCaches();
      invalidateGamificationConfigCache();
      invalidateGamificationUserCaches();
      invalidateQuestDefinitionCache();
      invalidateMiniGameConfigCache();
      const nextStats = await getPersistentCacheStats();
      setCacheStats(nextStats);
      setCacheFeedback(
        'Đã làm sạch toàn bộ bộ nhớ đệm cục bộ trên trình duyệt này. Lần mở tiếp theo sẽ tải dữ liệu mới nhất từ Cloud.',
      );
    } finally {
      setClearingCache(false);
    }
  };

  const handleEnableZeroReadBaselineMode = async () => {
    setEnablingZeroReadMode(true);
    setCacheFeedback(null);
    try {
      await resetCurriculumToBaselineOnlyInCloud();
      setCacheFeedback(
        'Đã bật Chế độ Học liệu Gốc 0-Read trên Cloud (tốn 1 lượt ghi). Từ nay mọi học sinh mở trình duyệt mới sẽ dùng bộ học liệu gốc tích hợp sẵn với 0 lượt đọc Cloud Catalog.',
      );
    } catch (err) {
      setCacheFeedback(
        err instanceof Error
          ? err.message
          : 'Không thể cập nhật chế độ Học liệu Gốc 0-Read lúc này.',
      );
    } finally {
      setEnablingZeroReadMode(false);
    }
  };

  const statusStyles = {
    safe: {
      card: 'bg-emerald-50/90 border-emerald-200',
      badge: 'bg-emerald-600 text-white',
      badgeLabel: 'AN TOÀN',
      title: 'text-emerald-950',
      desc: 'text-emerald-800',
      Icon: ShieldCheck,
      iconColor: 'text-emerald-600',
    },
    warning: {
      card: 'bg-amber-50 border-amber-300',
      badge: 'bg-amber-500 text-slate-950',
      badgeLabel: 'CẢNH BÁO SỚM',
      title: 'text-amber-950',
      desc: 'text-amber-900',
      Icon: AlertTriangle,
      iconColor: 'text-amber-600',
    },
    critical: {
      card: 'bg-rose-50 border-rose-300',
      badge: 'bg-rose-600 text-white',
      badgeLabel: 'NGUY CƠ CAO',
      title: 'text-rose-950',
      desc: 'text-rose-900',
      Icon: AlertOctagon,
      iconColor: 'text-rose-600',
    },
    exceeded: {
      card: 'bg-rose-50 border-rose-400',
      badge: 'bg-rose-700 text-white',
      badgeLabel: 'ĐÃ CHẠM HẠN MỨC',
      title: 'text-rose-950',
      desc: 'text-rose-900',
      Icon: AlertOctagon,
      iconColor: 'text-rose-700',
    },
  }[health.alertLevel];

  const StatusIcon = statusStyles.Icon;

  const renderProgressBar = (pct: number, warningPct: number, criticalPct: number) => {
    const clamped = Math.min(100, Math.max(0, pct));
    const barColor =
      pct >= criticalPct
        ? 'bg-rose-600'
        : pct >= warningPct
          ? 'bg-amber-500'
          : 'bg-emerald-600';

    return (
      <div className="relative h-2.5 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${barColor}`}
          style={{ width: `${clamped}%` }}
        />
        <div
          title={`Ngưỡng cảnh báo sớm (${warningPct}%)`}
          className="absolute top-0 bottom-0 w-0.5 bg-amber-600/80"
          style={{ left: `${warningPct}%` }}
        />
        <div
          title={`Ngưỡng cảnh báo đỏ (${criticalPct}%)`}
          className="absolute top-0 bottom-0 w-0.5 bg-rose-700/85"
          style={{ left: `${criticalPct}%` }}
        />
      </div>
    );
  };

  const { breakdown } = health.projection;

  return (
    <div className="space-y-6">
      {/* 1. Live Health Status & Countdown Banner */}
      <div className={`rounded-2xl border p-5 sm:p-6 ${statusStyles.card}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/90 border border-black/5 flex items-center justify-center shrink-0">
              <StatusIcon className={`w-6 h-6 ${statusStyles.iconColor}`} />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold tracking-wide ${statusStyles.badge}`}
                >
                  {statusStyles.badgeLabel}
                </span>
                <span className="text-xs text-slate-600 tabular-nums">
                  Ngày hạn mức (Pacific):{' '}
                  <strong className="font-mono text-slate-800">{health.metrics.pacificDateKey}</strong>
                </span>
              </div>
              <h2 className={`font-display text-lg font-bold ${statusStyles.title}`}>
                {health.alertHeadline}
              </h2>
              <p className={`text-sm leading-relaxed ${statusStyles.desc}`}>
                {health.alertDetail}
              </p>
              {health.metrics.lastQuotaExceededAtIso && (
                <p className="text-xs text-rose-800 pt-1 tabular-nums">
                  Ghi nhận vượt hạn mức gần nhất:{' '}
                  <strong>
                    {new Date(health.metrics.lastQuotaExceededAtIso).toLocaleString('vi-VN')}
                  </strong>{' '}
                  ({health.metrics.quotaExceededCountToday} lần hôm nay)
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="px-3.5 py-2 rounded-xl bg-white/95 border border-slate-200 text-xs">
              <div className="flex items-center gap-1.5 text-slate-500 font-semibold">
                <Clock className="w-3.5 h-3.5 text-sky-600" />
                <span>Đặt lại hạn mức sau</span>
              </div>
              <p className="text-sm font-bold text-slate-950 mt-0.5 tabular-nums">
                {resetInfo.hoursRemaining}g {resetInfo.minutesRemaining}p ·{' '}
                <span className="font-medium text-slate-600">{resetInfo.vietnamResetLabel}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => void handleCopySummary()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700">Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-500" />
                  <span>Sao chép báo cáo</span>
                </>
              )}
            </button>

            <a
              href={usageConsoleUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold"
            >
              <Activity className="w-4 h-4" />
              <span>Xem Firebase Console</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            {health.metrics.quotaExceededCountToday > 0 && (
              <button
                type="button"
                onClick={clearQuotaExceededFlag}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-rose-300 hover:bg-rose-100 text-rose-800 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Xóa cờ cảnh báo</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Daily Read & Write Meters (Spark Limits: Classroom Forecast vs Local Measured) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Read Units Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                Lượt đọc Firestore / ngày · Dự báo toàn lớp
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                  {health.projection.projectedReads.toLocaleString('vi-VN')}
                </span>
                <span className="text-xs text-slate-500 tabular-nums">
                  / {SPARK_DAILY_READ_LIMIT.toLocaleString('vi-VN')} lượt (Spark)
                </span>
              </div>
            </div>
            <span
              className={`font-mono text-sm font-bold px-2.5 py-1 rounded-lg tabular-nums ${
                health.effectiveReadPercent >= health.settings.criticalPercent
                  ? 'bg-rose-100 text-rose-800'
                  : health.effectiveReadPercent >= health.settings.warningPercent
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {health.effectiveReadPercent.toFixed(1)}%
            </span>
          </div>

          {renderProgressBar(
            health.effectiveReadPercent,
            health.settings.warningPercent,
            health.settings.criticalPercent,
          )}

          <p className="text-[11px] text-slate-500 tabular-nums">
            HS học lại: <strong className="text-slate-700">{breakdown.returningReads.toLocaleString('vi-VN')}</strong>
            {' · '}
            Máy mới: <strong className="text-slate-700">{breakdown.coldReads.toLocaleString('vi-VN')}</strong>
            {' · '}
            Quản trị: <strong className="text-slate-700">{breakdown.teacherReads.toLocaleString('vi-VN')}</strong>
          </p>

          <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600">
              Thực đo máy này hôm nay:{' '}
              <strong className="font-mono text-slate-950 tabular-nums">
                {health.metrics.readsToday.toLocaleString('vi-VN')}
              </strong>{' '}
              <span className="text-slate-500 tabular-nums">({health.localReadPercent.toFixed(2)}%)</span>
            </span>
            <span className="text-slate-500 tabular-nums">
              Phiên này: <strong className="font-mono text-sky-700">+{health.sessionReads.toLocaleString('vi-VN')}</strong>
            </span>
          </div>
        </div>

        {/* Write Units Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                Lượt ghi Firestore / ngày · Dự báo toàn lớp
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                  {health.projection.projectedWrites.toLocaleString('vi-VN')}
                </span>
                <span className="text-xs text-slate-500 tabular-nums">
                  / {SPARK_DAILY_WRITE_LIMIT.toLocaleString('vi-VN')} lượt (Spark)
                </span>
              </div>
            </div>
            <span
              className={`font-mono text-sm font-bold px-2.5 py-1 rounded-lg tabular-nums ${
                health.effectiveWritePercent >= health.settings.criticalPercent
                  ? 'bg-rose-100 text-rose-800'
                  : health.effectiveWritePercent >= health.settings.warningPercent
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {health.effectiveWritePercent.toFixed(1)}%
            </span>
          </div>

          {renderProgressBar(
            health.effectiveWritePercent,
            health.settings.warningPercent,
            health.settings.criticalPercent,
          )}

          <p className="text-[11px] text-slate-500 tabular-nums">
            HS nộp bài: <strong className="text-slate-700">{breakdown.returningWrites.toLocaleString('vi-VN')}</strong>
            {' · '}
            Máy mới: <strong className="text-slate-700">{breakdown.coldWrites.toLocaleString('vi-VN')}</strong>
            {' · '}
            Quản trị: <strong className="text-slate-700">{breakdown.teacherWrites.toLocaleString('vi-VN')}</strong>
          </p>

          <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600">
              Thực đo máy này hôm nay:{' '}
              <strong className="font-mono text-slate-950 tabular-nums">
                {health.metrics.writesToday.toLocaleString('vi-VN')}
              </strong>{' '}
              <span className="text-slate-500 tabular-nums">({health.localWritePercent.toFixed(2)}%)</span>
            </span>
            <span className="text-slate-500 tabular-nums">
              Phiên này: <strong className="font-mono text-sky-700">+{health.sessionWrites.toLocaleString('vi-VN')}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* 3. Interactive Classroom Scale Simulator & Local Measured Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-slate-950 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-sky-600" />
                <span>Cấu hình sĩ số lớp & Ngưỡng cảnh báo sớm</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Xử lý hoàn toàn cục bộ trên trình duyệt — tự bật thanh cảnh báo đầu trang Quản trị khi vượt ngưỡng.
              </p>
            </div>
            <button
              type="button"
              disabled={syncingStudents}
              onClick={() => void handleSyncRealStudentCount()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncingStudents ? 'animate-spin' : ''}`} />
              <span>Lấy sĩ số thật (1 lượt đọc)</span>
            </button>
          </div>

          {/* Quick Local Scale Presets (0 Cloud reads) */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Thử nhanh quy mô:</span>
            {CLASSROOM_PRESETS.map((preset) => {
              const isSelected =
                health.settings.estimatedActiveStudents === preset.active &&
                health.settings.avgLessonsPerStudentPerDay === preset.lessons &&
                health.settings.estimatedNewStudentsToday === preset.newToday;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() =>
                    updateQuotaMonitorSettings({
                      estimatedActiveStudents: preset.active,
                      avgLessonsPerStudentPerDay: preset.lessons,
                      estimatedNewStudentsToday: preset.newToday,
                    })
                  }
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {syncFeedback && (
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2.5 text-xs font-medium text-sky-900">
              {syncFeedback}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span>Số học sinh học trong ngày</span>
              </span>
              <FreeNumberInput
                min={1}
                max={5000}
                value={health.settings.estimatedActiveStudents}
                onChangeValue={(next) =>
                  updateQuotaMonitorSettings({ estimatedActiveStudents: next })
                }
                ariaLabel="Số học sinh học trong ngày"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-sm font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                Số bài luyện tập TB / HS / ngày
              </span>
              <FreeNumberInput
                min={1}
                max={20}
                value={health.settings.avgLessonsPerStudentPerDay}
                onChangeValue={(next) =>
                  updateQuotaMonitorSettings({ avgLessonsPerStudentPerDay: next })
                }
                ariaLabel="Số bài luyện tập trung bình mỗi học sinh mỗi ngày"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-sm font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                Số học sinh mở máy mới hôm nay
              </span>
              <FreeNumberInput
                min={0}
                max={500}
                value={health.settings.estimatedNewStudentsToday}
                onChangeValue={(next) =>
                  updateQuotaMonitorSettings({ estimatedNewStudentsToday: next })
                }
                ariaLabel="Số học sinh đăng nhập máy mới hôm nay"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-sm font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-slate-400" />
                <span>Tài liệu kho câu hỏi trên Cloud</span>
              </span>
              <FreeNumberInput
                min={0}
                max={10000}
                value={health.settings.cloudCurriculumDocCount}
                onChangeValue={(next) =>
                  updateQuotaMonitorSettings({ cloudCurriculumDocCount: next })
                }
                ariaLabel="Số tài liệu ngân hàng câu hỏi trên Cloud"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-sm font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="border-t border-slate-200 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-800 flex items-center gap-1.5">
                  <BellRing className="w-3.5 h-3.5" />
                  <span>Ngưỡng cảnh báo sớm (Vàng)</span>
                </span>
                <span className="font-mono font-bold text-amber-800 tabular-nums">
                  {health.settings.warningPercent}%
                </span>
              </div>
              <input
                type="range"
                min={40}
                max={85}
                step={5}
                value={health.settings.warningPercent}
                onChange={(e) =>
                  updateQuotaMonitorSettings({ warningPercent: Number(e.target.value) })
                }
                className="w-full accent-amber-500 cursor-pointer"
              />
            </label>

            <label className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-rose-800 flex items-center gap-1.5">
                  <AlertOctagon className="w-3.5 h-3.5" />
                  <span>Ngưỡng cảnh báo đỏ</span>
                </span>
                <span className="font-mono font-bold text-rose-800 tabular-nums">
                  {health.settings.criticalPercent}%
                </span>
              </div>
              <input
                type="range"
                min={Math.min(95, health.settings.warningPercent + 5)}
                max={95}
                step={5}
                value={health.settings.criticalPercent}
                onChange={(e) =>
                  updateQuotaMonitorSettings({ criticalPercent: Number(e.target.value) })
                }
                className="w-full accent-rose-600 cursor-pointer"
              />
            </label>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-slate-500">
                Sức chịu tải an toàn tối đa trên gói Spark (chừa 20% dự phòng)
              </p>
              <p className="text-base font-bold text-slate-950">
                Khoảng{' '}
                <span className="font-mono text-emerald-700 tabular-nums">
                  {health.projection.maxSafeDailyStudents.toLocaleString('vi-VN')} học sinh/ngày
                </span>{' '}
                <span className="text-xs font-normal text-slate-600">
                  (~{breakdown.perReturningReads} đọc · ~{breakdown.perReturningWrites} ghi/HS)
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={pricingUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700"
              >
                Bảng giá
              </a>
              <a
                href={upgradeConsoleUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold"
              >
                Nâng cấp khi cần
              </a>
            </div>
          </div>
        </div>

        {/* Local Device Measured Breakdown + 7-Day Mini Trend + Recent Activity */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-slate-950">
                  Chi tiết đọc/ghi trên trình duyệt này
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Đo cục bộ từng nhóm chức năng để phát hiện ngay điểm tiêu thụ cao.
                </p>
              </div>
              {confirmResetCounters ? (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      resetTodayLocalQuotaMetrics();
                      setConfirmResetCounters(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-semibold cursor-pointer"
                  >
                    Đặt lại
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetCounters(false)}
                    className="px-2 py-1 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 text-[11px] font-semibold cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmResetCounters(true)}
                  title="Đặt lại bộ đếm cục bộ hôm nay"
                  className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800 cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              <div className="grid grid-cols-12 bg-slate-50 px-3.5 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                <span className="col-span-6">Nhóm chức năng</span>
                <span className="col-span-3 text-right">Đọc</span>
                <span className="col-span-3 text-right">Ghi</span>
              </div>
              {ORDERED_CATEGORIES.map((cat) => {
                const reads = health.metrics.readsByCategory[cat] ?? 0;
                const writes = health.metrics.writesByCategory[cat] ?? 0;
                const total = reads + writes;
                const barWidth = total > 0 ? Math.max(4, Math.round((total / maxCategoryOps) * 100)) : 0;
                return (
                  <div key={cat} className="px-3.5 py-2 bg-white space-y-1">
                    <div className="grid grid-cols-12 items-center text-xs">
                      <span className="col-span-6 font-medium text-slate-800 truncate pr-2">
                        {QUOTA_CATEGORY_LABELS[cat]}
                      </span>
                      <span
                        className={`col-span-3 text-right font-mono tabular-nums ${
                          reads > 0 ? 'font-semibold text-slate-950' : 'text-slate-400'
                        }`}
                      >
                        {reads.toLocaleString('vi-VN')}
                      </span>
                      <span
                        className={`col-span-3 text-right font-mono tabular-nums ${
                          writes > 0 ? 'font-semibold text-sky-700' : 'text-slate-400'
                        }`}
                      >
                        {writes.toLocaleString('vi-VN')}
                      </span>
                    </div>
                    {barWidth > 0 && (
                      <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-sky-500/75"
                          style={{ width: `${barWidth}%` }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 7-Day Local Usage Mini Trend (0 Cloud reads) */}
            {health.historyLast7Days.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">
                    Xu hướng {health.historyLast7Days.length} ngày gần nhất (máy này)
                  </span>
                  <span className="text-[11px] text-slate-500">Đọc (xanh đậm) · Ghi (xanh nhạt)</span>
                </div>
                <div className="grid grid-cols-7 gap-1.5 items-end h-16 pt-1">
                  {health.historyLast7Days.map((pt) => {
                    const total = pt.reads + pt.writes;
                    const totalPct = total > 0 ? Math.max(12, Math.round((total / maxHistoryTotal) * 100)) : 4;
                    const readShare = total > 0 ? Math.round((pt.reads / total) * 100) : 100;
                    const isToday = pt.pacificDateKey === health.metrics.pacificDateKey;
                    return (
                      <div
                        key={pt.pacificDateKey}
                        title={`${pt.pacificDateKey}: ${pt.reads.toLocaleString('vi-VN')} đọc · ${pt.writes.toLocaleString('vi-VN')} ghi`}
                        className="flex flex-col items-center justify-end h-full gap-1"
                      >
                        <div className="w-full max-w-[26px] flex-1 flex items-end">
                          <div
                            className="w-full rounded-t-md overflow-hidden flex flex-col justify-end bg-sky-200"
                            style={{ height: `${totalPct}%` }}
                          >
                            <div
                              className={`w-full ${isToday ? 'bg-sky-600' : 'bg-slate-600'}`}
                              style={{ height: `${readShare}%` }}
                            />
                          </div>
                        </div>
                        <span
                          className={`text-[10px] tabular-nums leading-none ${
                            isToday ? 'font-bold text-sky-700' : 'text-slate-500'
                          }`}
                        >
                          {isToday ? 'Nay' : formatShortDateKey(pt.pacificDateKey)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Collapsible Recent Local Operations Feed (0 Cloud reads) */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setShowRecentLog((prev) => !prev)}
                className="w-full px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100/80 flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5 text-slate-500" />
                  <span>Nhật ký đọc/ghi gần đây ({health.recentEvents.length})</span>
                </span>
                {showRecentLog ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {showRecentLog && (
                <div className="bg-white border-t border-slate-200">
                  {health.recentEvents.length === 0 ? (
                    <p className="px-3.5 py-4 text-xs text-slate-500 text-center">
                      Chưa ghi nhận lượt đọc/ghi Cloud nào trong phiên gần đây (đang chạy từ bộ nhớ đệm).
                    </p>
                  ) : (
                    <>
                      <div className="max-h-52 overflow-y-auto divide-y divide-slate-100">
                        {health.recentEvents.map((ev) => (
                          <div
                            key={ev.id}
                            className="px-3.5 py-2 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                                  ev.op === 'read'
                                    ? 'bg-slate-100 text-slate-700'
                                    : 'bg-sky-100 text-sky-800'
                                }`}
                              >
                                {ev.op === 'read' ? 'Đọc' : 'Ghi'}
                              </span>
                              <span className="text-slate-700 truncate">
                                {QUOTA_CATEGORY_LABELS[ev.category]}
                                {ev.detail ? ` · ${ev.detail}` : ''}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 tabular-nums">
                              <span className="font-mono font-bold text-slate-900">
                                +{ev.count.toLocaleString('vi-VN')}
                              </span>
                              <span className="text-[11px] text-slate-400">
                                {new Date(ev.timestampIso).toLocaleTimeString('vi-VN', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                  second: '2-digit',
                                })}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="px-3.5 py-2 bg-slate-50 border-t border-slate-100 flex justify-end">
                        <button
                          type="button"
                          onClick={clearRecentQuotaEvents}
                          className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                          Xóa danh sách nhật ký
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed flex items-start gap-2.5">
            <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <span>
              Trình duyệt chỉ đo được lượt đọc/ghi của máy này và ước tính toàn lớp theo sĩ số. Để xem{' '}
              <strong className="text-slate-900">số liệu tổng chính xác tuyệt đối</strong>, mở{' '}
              <a
                href={usageConsoleUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-sky-700 underline"
              >
                Firebase Console → Usage
              </a>
              .
            </span>
          </div>
        </div>
      </div>

      {/* 4. Active Anti-Quota-Leak Safeguards & Safe Cache Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-950">
              6 lớp bảo vệ & Caching Firestore đang bật toàn hệ thống
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Ưu tiên xử lý cục bộ trên trình duyệt để giữ lượt đọc/ghi ở mức tối thiểu trên gói Spark.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {cacheStats && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs tabular-nums">
                <Database className="w-3.5 h-3.5 text-sky-600" />
                <span>
                  IndexedDB (
                  {getFirestorePersistenceMode() === 'multi-tab-indexeddb'
                    ? 'Đa tab'
                    : getFirestorePersistenceMode() === 'single-tab-indexeddb'
                      ? 'Đơn tab'
                      : 'RAM'}
                  ): <strong>{cacheStats.idbEntryCount}</strong> mục · RAM:{' '}
                  <strong>{cacheStats.l1EntryCount}</strong>
                </span>
              </span>
            )}
            <button
              type="button"
              disabled={enablingZeroReadMode}
              onClick={() => void handleEnableZeroReadBaselineMode()}
              title="Đặt lại cờ đồng bộ học liệu trên Cloud để học sinh dùng thẳng kho gốc (0 lượt đọc 414 mục Catalog cũ)"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                {enablingZeroReadMode ? 'Đang kích hoạt...' : 'Chế độ 0-Read Học liệu Gốc'}
              </span>
            </button>
            <button
              type="button"
              disabled={clearingCache}
              onClick={() => setConfirmClearCache((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{clearingCache ? 'Đang xóa đệm...' : 'Xóa bộ nhớ đệm cục bộ'}</span>
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Đang bật (6/6)</span>
            </span>
          </div>
        </div>

        {confirmClearCache && (
          <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-950">
            <span>
              <strong>Lưu ý:</strong> Xóa bộ nhớ đệm cục bộ sẽ khiến lần tải lại tới phải đọc lại kho câu hỏi và dữ liệu từ Cloud. Bạn chắc chắn muốn xóa?
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => void handleClearPersistentCaches()}
                className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold cursor-pointer"
              >
                Xác nhận xóa đệm
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearCache(false)}
                className="px-3 py-1.5 rounded-lg border border-amber-300 bg-white hover:bg-amber-100 text-amber-900 font-semibold cursor-pointer"
              >
                Hủy
              </button>
            </div>
          </div>
        )}

        {cacheFeedback && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-medium text-emerald-900">
            {cacheFeedback}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SAFEGUARD_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
            >
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-slate-900 leading-snug">{item.title}</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-6">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
