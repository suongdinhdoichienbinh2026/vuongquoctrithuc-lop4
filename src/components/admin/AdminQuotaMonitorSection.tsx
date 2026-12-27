import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  BellRing,
  CheckCircle2,
  Clock,
  Database,
  ExternalLink,
  Gauge,
  Info,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { getFirebaseProjectInfo } from '../../firebase/config';
import {
  clearAllPersistentCaches,
  getPersistentCacheStats,
  PersistentCacheStats,
} from '../../firebase/persistentCache';
import {
  clearQuotaExceededFlag,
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

const SAFEGUARD_ITEMS = [
  {
    title: 'Bộ nhớ đệm IndexedDB 100 MB đa tab toàn hệ thống',
    desc: 'Lưu đệm bền vững trên IndexedDB (không bị tràn 5 MB như localStorage) kết hợp chống gọi trùng đồng thời (single-flight).',
  },
  {
    title: 'Tải lười theo nhóm tab Quản trị (chặn tải ồ ạt 3.400 lượt đọc)',
    desc: 'Tab Tổng quan và các mục độc lập không còn tải trước kho câu hỏi; mỗi nhóm dữ liệu lưu đệm IndexedDB 30 phút – 24 giờ và vá tại chỗ.',
  },
  {
    title: 'Lưu đệm Tiến độ & Bài làm 2 giờ + cập nhật tại chỗ',
    desc: 'Lịch sử phiên học, bài tự luận và hồ sơ XP tự lưu đệm IndexedDB theo tài khoản; chuyển tab hoặc tải lại trang tốn 0 lượt đọc.',
  },
  {
    title: 'Dùng chung bộ đệm Admin ↔ Học sinh cho Học liệu, Mô phỏng, Mini Game',
    desc: 'Học liệu, mô phỏng HTML, nhiệm vụ và Mini Game lưu đệm 6–24 giờ và chia sẻ chéo giữa Admin và trang học (loại bỏ đọc kép 138 lượt).',
  },
  {
    title: 'Ngân hàng câu hỏi lưu đệm 7 ngày + kiểm tra phiên bản 30 phút/lần',
    desc: 'Học sinh tải lại trang trong 30 phút tốn 0 lượt đọc; chỉ đồng bộ lại khi giáo viên xuất bản chỉnh sửa mới.',
  },
  {
    title: 'Ghi gọn theo phiên & writeBatch (giảm 75–95% lượt ghi)',
    desc: 'Chỉ gửi bài tự luận lên kho chấm bài Cloud, gộp đồng bộ XP theo phiên hoàn thành và dùng writeBatch cho thao tác câu hỏi.',
  },
];

export const AdminQuotaMonitorSection: React.FC = () => {
  const health = useQuotaMonitor();
  const { projectId, databaseId } = getFirebaseProjectInfo();
  const [resetInfo, setResetInfo] = useState(() => getNextQuotaResetInfo());
  const [syncingStudents, setSyncingStudents] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);
  const [cacheStats, setCacheStats] = useState<PersistentCacheStats | null>(null);
  const [clearingCache, setClearingCache] = useState(false);
  const [cacheFeedback, setCacheFeedback] = useState<string | null>(null);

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
        setSyncFeedback(`Đã cập nhật sĩ số học sinh đã duyệt từ Cloud: ${count} học sinh (tốn 1 lượt đọc).`);
      }
    } finally {
      setSyncingStudents(false);
    }
  };

  const handleClearPersistentCaches = async () => {
    setClearingCache(true);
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

  const statusStyles = {
    safe: {
      card: 'bg-emerald-50 border-emerald-200',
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

  const renderProgressBar = (
    pct: number,
    warningPct: number,
    criticalPct: number,
  ) => {
    const clamped = Math.min(100, Math.max(0, pct));
    const barColor =
      pct >= criticalPct
        ? 'bg-rose-600'
        : pct >= warningPct
          ? 'bg-amber-500'
          : 'bg-emerald-600';

    return (
      <div className="relative h-3 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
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
                <span className="text-xs font-mono text-slate-600">
                  Ngày hạn mức (Pacific): {health.metrics.pacificDateKey}
                </span>
              </div>
              <h2 className={`font-display text-lg font-bold ${statusStyles.title}`}>
                {health.alertHeadline}
              </h2>
              <p className={`text-sm leading-relaxed ${statusStyles.desc}`}>
                {health.alertDetail}
              </p>
              {health.metrics.lastQuotaExceededAtIso && (
                <p className="text-xs font-mono text-rose-800 pt-1">
                  Ghi nhận vượt hạn mức gần nhất:{' '}
                  {new Date(health.metrics.lastQuotaExceededAtIso).toLocaleString('vi-VN')} (
                  {health.metrics.quotaExceededCountToday} lần hôm nay)
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="px-3.5 py-2 rounded-xl bg-white/90 border border-slate-200 text-xs">
              <div className="flex items-center gap-1.5 text-slate-500 font-semibold">
                <Clock className="w-3.5 h-3.5 text-sky-600" />
                <span>Đặt lại hạn mức sau</span>
              </div>
              <p className="font-mono text-sm font-bold text-slate-950 mt-0.5 tabular-nums">
                {resetInfo.hoursRemaining}g {resetInfo.minutesRemaining}p · {resetInfo.vietnamResetLabel}
              </p>
            </div>

            <a
              href={usageConsoleUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold"
            >
              <Activity className="w-4 h-4" />
              <span>Xem số liệu thực trên Firebase</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            {health.metrics.quotaExceededCountToday > 0 && (
              <button
                type="button"
                onClick={clearQuotaExceededFlag}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-rose-300 hover:bg-rose-100 text-rose-800 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Xóa cờ đã chạm hạn mức</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Daily Read & Write Meters (Spark Enterprise Limits) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Read Units Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                Lượt đọc Firestore / ngày (Gói Spark)
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                  {health.projection.projectedReads.toLocaleString('vi-VN')}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  / {SPARK_DAILY_READ_LIMIT.toLocaleString('vi-VN')} (dự báo lớp học)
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

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1">
            <span>
              Đo trực tiếp trên máy này hôm nay:{' '}
              <strong className="font-mono text-slate-900 tabular-nums">
                {health.metrics.readsToday.toLocaleString('vi-VN')}
              </strong>{' '}
              ({health.localReadPercent.toFixed(2)}%)
            </span>
            <span className="text-slate-500">
              Vạch vàng: {health.settings.warningPercent}% · Vạch đỏ: {health.settings.criticalPercent}%
            </span>
          </div>
        </div>

        {/* Write Units Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                Lượt ghi Firestore / ngày (Gói Spark)
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                  {health.projection.projectedWrites.toLocaleString('vi-VN')}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  / {SPARK_DAILY_WRITE_LIMIT.toLocaleString('vi-VN')} (dự báo lớp học)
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

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1">
            <span>
              Đo trực tiếp trên máy này hôm nay:{' '}
              <strong className="font-mono text-slate-900 tabular-nums">
                {health.metrics.writesToday.toLocaleString('vi-VN')}
              </strong>{' '}
              ({health.localWritePercent.toFixed(2)}%)
            </span>
            <span className="text-slate-500">
              Gói Spark Enterprise: 40.000 ghi/ngày
            </span>
          </div>
        </div>
      </div>

      {/* 3. Interactive Classroom Scale Simulator & Alert Thresholds */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-slate-950 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-sky-600" />
                <span>Cấu hình sĩ số lớp & Ngưỡng cảnh báo sớm</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tự động tính tải dự báo toàn hệ thống và bật thanh cảnh báo ngay trên đầu trang Quản trị khi vượt ngưỡng.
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
              <input
                type="number"
                min={1}
                max={5000}
                value={health.settings.estimatedActiveStudents}
                onChange={(e) =>
                  updateQuotaMonitorSettings({
                    estimatedActiveStudents: Number(e.target.value) || 1,
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-sm font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                Số bài luyện tập trung bình / HS / ngày
              </span>
              <input
                type="number"
                min={1}
                max={20}
                value={health.settings.avgLessonsPerStudentPerDay}
                onChange={(e) =>
                  updateQuotaMonitorSettings({
                    avgLessonsPerStudentPerDay: Number(e.target.value) || 1,
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-sm font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">
                Số học sinh đăng nhập mới / máy mới hôm nay
              </span>
              <input
                type="number"
                min={0}
                max={500}
                value={health.settings.estimatedNewStudentsToday}
                onChange={(e) =>
                  updateQuotaMonitorSettings({
                    estimatedNewStudentsToday: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-sm font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-slate-400" />
                <span>Số tài liệu ngân hàng câu hỏi trên Cloud</span>
              </span>
              <input
                type="number"
                min={0}
                max={10000}
                value={health.settings.cloudCurriculumDocCount}
                onChange={(e) =>
                  updateQuotaMonitorSettings({
                    cloudCurriculumDocCount: Math.max(0, Number(e.target.value) || 0),
                  })
                }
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
                <span className="font-mono font-bold text-amber-800">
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
                  <span>Ngưỡng cảnh báo đỏ (Nghiêm trọng)</span>
                </span>
                <span className="font-mono font-bold text-rose-800">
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
                <span className="font-mono text-emerald-700">
                  {health.projection.maxSafeDailyStudents.toLocaleString('vi-VN')} học sinh/ngày
                </span>{' '}
                (mỗi em làm {health.settings.avgLessonsPerStudentPerDay} bài/ngày)
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={pricingUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700"
              >
                Bảng giá Spark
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

        {/* Local Device Measured Breakdown */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-slate-950">
                  Chi tiết đọc/ghi trên trình duyệt này hôm nay
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Đo trực tiếp từng nhóm chức năng để phát hiện sớm điểm tiêu thụ bất thường.
                </p>
              </div>
              <button
                type="button"
                onClick={resetTodayLocalQuotaMetrics}
                title="Đặt lại bộ đếm cục bộ hôm nay"
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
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
                return (
                  <div
                    key={cat}
                    className="grid grid-cols-12 items-center px-3.5 py-2.5 text-xs bg-white"
                  >
                    <span className="col-span-6 font-medium text-slate-800 truncate pr-2">
                      {QUOTA_CATEGORY_LABELS[cat]}
                    </span>
                    <span className="col-span-3 text-right font-mono font-semibold text-slate-900 tabular-nums">
                      {reads.toLocaleString('vi-VN')}
                    </span>
                    <span className="col-span-3 text-right font-mono font-semibold text-slate-700 tabular-nums">
                      {writes.toLocaleString('vi-VN')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed flex items-start gap-2.5">
            <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <span>
              Trình duyệt chỉ đo được lượt đọc/ghi của chính máy này và ước tính tổng toàn lớp theo sĩ số. Để xem{' '}
              <strong className="text-slate-900">số liệu tổng chính xác tuyệt đối</strong> của tất cả học sinh gộp lại, bấm{' '}
              <a
                href={usageConsoleUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-sky-700 underline"
              >
                Firebase Console → Usage
              </a>{' '}
              (Dự án: <span className="font-mono">{projectId}</span>).
            </span>
          </div>
        </div>
      </div>

      {/* 4. Active Anti-Quota-Leak Safeguards Checklist */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-950">
              6 lớp bảo vệ & Caching Firestore đang bật toàn hệ thống
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Giúp hệ thống vận hành ổn định trên gói Spark miễn phí, triệt tiêu lượt đọc lặp khi chuyển tab hoặc tải lại trang.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {cacheStats && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono">
                <Database className="w-3.5 h-3.5 text-sky-600" />
                <span>
                  IndexedDB: {cacheStats.idbEntryCount} mục · RAM: {cacheStats.l1EntryCount}
                </span>
              </span>
            )}
            <button
              type="button"
              disabled={clearingCache}
              onClick={() => void handleClearPersistentCaches()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{clearingCache ? 'Đang xóa đệm...' : 'Xóa bộ nhớ đệm cục bộ'}</span>
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Đã kích hoạt (6/6)</span>
            </span>
          </div>
        </div>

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
