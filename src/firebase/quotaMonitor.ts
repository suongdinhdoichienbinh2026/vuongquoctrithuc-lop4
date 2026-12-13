import { useEffect, useState } from 'react';

export const SPARK_DAILY_READ_LIMIT = 50_000;
export const SPARK_DAILY_WRITE_LIMIT = 40_000;

export type QuotaCategory =
  | 'curriculum'
  | 'students'
  | 'progress'
  | 'quests_games'
  | 'simulations'
  | 'learning_resources'
  | 'admin'
  | 'profile';

export const QUOTA_CATEGORY_LABELS: Record<QuotaCategory, string> = {
  curriculum: 'Ngân hàng câu hỏi & Bài học',
  students: 'Học sinh & Thiết bị',
  progress: 'Bài làm & Tiến độ học tập',
  quests_games: 'Nhiệm vụ, Mini Game & XP',
  simulations: 'Xưởng Mô phỏng HTML',
  learning_resources: 'Học liệu & Game Ô chữ',
  admin: 'Trang Quản trị & Nhật ký',
  profile: 'Hồ sơ & Kết nối',
};

export interface DailyQuotaMetrics {
  pacificDateKey: string;
  readsToday: number;
  writesToday: number;
  readsByCategory: Record<QuotaCategory, number>;
  writesByCategory: Record<QuotaCategory, number>;
  quotaExceededCountToday: number;
  lastQuotaExceededAtIso: string | null;
  lastQuotaExceededDetail: string | null;
  updatedAtIso: string;
}

export interface QuotaMonitorSettings {
  warningPercent: number; // default 70%
  criticalPercent: number; // default 90%
  estimatedActiveStudents: number; // default 40
  avgLessonsPerStudentPerDay: number; // default 3
  estimatedNewStudentsToday: number; // default 2
  cloudCurriculumDocCount: number; // default 650
}

export type QuotaAlertLevel = 'safe' | 'warning' | 'critical' | 'exceeded';

export interface ClassroomQuotaProjection {
  projectedReads: number;
  projectedWrites: number;
  readPercent: number;
  writePercent: number;
  maxSafeDailyStudents: number;
}

export interface QuotaHealthSnapshot {
  metrics: DailyQuotaMetrics;
  settings: QuotaMonitorSettings;
  localReadPercent: number;
  localWritePercent: number;
  projection: ClassroomQuotaProjection;
  effectiveReadPercent: number;
  effectiveWritePercent: number;
  alertLevel: QuotaAlertLevel;
  alertHeadline: string;
  alertDetail: string;
}

const METRICS_STORAGE_KEY = 'vqtt_firestore_quota_metrics_v1';
const SETTINGS_STORAGE_KEY = 'vqtt_firestore_quota_settings_v1';

const DEFAULT_SETTINGS: QuotaMonitorSettings = {
  warningPercent: 70,
  criticalPercent: 90,
  estimatedActiveStudents: 40,
  avgLessonsPerStudentPerDay: 3,
  estimatedNewStudentsToday: 2,
  cloudCurriculumDocCount: 650,
};

function emptyCategoryMap(): Record<QuotaCategory, number> {
  return {
    curriculum: 0,
    students: 0,
    progress: 0,
    quests_games: 0,
    simulations: 0,
    learning_resources: 0,
    admin: 0,
    profile: 0,
  };
}

/**
 * Firestore Spark/Enterprise daily quotas reset at 00:00 America/Los_Angeles (Pacific Time).
 */
export function getPacificDateKey(now = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(now);
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

/**
 * Computes milliseconds remaining until next 00:00 America/Los_Angeles (Pacific Time)
 * and the equivalent Vietnam local reset hour (14:00 during PDT, 15:00 during PST).
 */
export function getNextQuotaResetInfo(now = new Date()): {
  msRemaining: number;
  hoursRemaining: number;
  minutesRemaining: number;
  vietnamResetLabel: string;
} {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).formatToParts(now);

    const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24;
    const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const s = Number(parts.find((p) => p.type === 'second')?.value ?? 0);

    const secondsSincePacificMidnight = h * 3600 + m * 60 + s;
    const secondsRemaining = Math.max(60, 86400 - secondsSincePacificMidnight);
    const msRemaining = secondsRemaining * 1000;
    const hoursRemaining = Math.floor(secondsRemaining / 3600);
    const minutesRemaining = Math.floor((secondsRemaining % 3600) / 60);

    const nextResetDate = new Date(now.getTime() + msRemaining);
    const vnTime = new Intl.DateTimeFormat('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
    }).format(nextResetDate);

    return {
      msRemaining,
      hoursRemaining,
      minutesRemaining,
      vietnamResetLabel: `${vnTime} (giờ VN)`,
    };
  } catch {
    return {
      msRemaining: 0,
      hoursRemaining: 0,
      minutesRemaining: 0,
      vietnamResetLabel: '14:00–15:00 (giờ VN)',
    };
  }
}

function createFreshMetrics(dateKey = getPacificDateKey()): DailyQuotaMetrics {
  return {
    pacificDateKey: dateKey,
    readsToday: 0,
    writesToday: 0,
    readsByCategory: emptyCategoryMap(),
    writesByCategory: emptyCategoryMap(),
    quotaExceededCountToday: 0,
    lastQuotaExceededAtIso: null,
    lastQuotaExceededDetail: null,
    updatedAtIso: new Date().toISOString(),
  };
}

let cachedMetrics: DailyQuotaMetrics | null = null;
let cachedSettings: QuotaMonitorSettings | null = null;
const listeners = new Set<() => void>();

function notifyListeners(): void {
  for (const fn of listeners) {
    try {
      fn();
    } catch {
      // Ignore subscriber errors
    }
  }
}

export function getDailyQuotaMetrics(): DailyQuotaMetrics {
  const todayKey = getPacificDateKey();
  if (cachedMetrics && cachedMetrics.pacificDateKey === todayKey) {
    return cachedMetrics;
  }

  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(METRICS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DailyQuotaMetrics>;
        if (parsed && parsed.pacificDateKey === todayKey) {
          cachedMetrics = {
            pacificDateKey: todayKey,
            readsToday: Number(parsed.readsToday ?? 0),
            writesToday: Number(parsed.writesToday ?? 0),
            readsByCategory: { ...emptyCategoryMap(), ...(parsed.readsByCategory ?? {}) },
            writesByCategory: { ...emptyCategoryMap(), ...(parsed.writesByCategory ?? {}) },
            quotaExceededCountToday: Number(parsed.quotaExceededCountToday ?? 0),
            lastQuotaExceededAtIso:
              typeof parsed.lastQuotaExceededAtIso === 'string'
                ? parsed.lastQuotaExceededAtIso
                : null,
            lastQuotaExceededDetail:
              typeof parsed.lastQuotaExceededDetail === 'string'
                ? parsed.lastQuotaExceededDetail
                : null,
            updatedAtIso:
              typeof parsed.updatedAtIso === 'string'
                ? parsed.updatedAtIso
                : new Date().toISOString(),
          };
          return cachedMetrics;
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  cachedMetrics = createFreshMetrics(todayKey);
  persistMetrics(cachedMetrics);
  return cachedMetrics;
}

function persistMetrics(metrics: DailyQuotaMetrics): void {
  cachedMetrics = metrics;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(METRICS_STORAGE_KEY, JSON.stringify(metrics));
    } catch {
      // Ignore storage quota errors
    }
  }
}

export function getQuotaMonitorSettings(): QuotaMonitorSettings {
  if (cachedSettings) return cachedSettings;
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<QuotaMonitorSettings>;
        cachedSettings = {
          warningPercent: Math.max(
            30,
            Math.min(90, Math.round(Number(parsed.warningPercent ?? DEFAULT_SETTINGS.warningPercent))),
          ),
          criticalPercent: Math.max(
            50,
            Math.min(99, Math.round(Number(parsed.criticalPercent ?? DEFAULT_SETTINGS.criticalPercent))),
          ),
          estimatedActiveStudents: Math.max(
            1,
            Math.min(
              5000,
              Math.round(
                Number(parsed.estimatedActiveStudents ?? DEFAULT_SETTINGS.estimatedActiveStudents),
              ),
            ),
          ),
          avgLessonsPerStudentPerDay: Math.max(
            1,
            Math.min(
              20,
              Math.round(
                Number(
                  parsed.avgLessonsPerStudentPerDay ??
                    DEFAULT_SETTINGS.avgLessonsPerStudentPerDay,
                ),
              ),
            ),
          ),
          estimatedNewStudentsToday: Math.max(
            0,
            Math.min(
              500,
              Math.round(
                Number(
                  parsed.estimatedNewStudentsToday ??
                    DEFAULT_SETTINGS.estimatedNewStudentsToday,
                ),
              ),
            ),
          ),
          cloudCurriculumDocCount: Math.max(
            0,
            Math.min(
              10000,
              Math.round(
                Number(parsed.cloudCurriculumDocCount ?? DEFAULT_SETTINGS.cloudCurriculumDocCount),
              ),
            ),
          ),
        };
        return cachedSettings;
      }
    } catch {
      // Ignore
    }
  }
  cachedSettings = { ...DEFAULT_SETTINGS };
  return cachedSettings;
}

export function updateQuotaMonitorSettings(
  patch: Partial<QuotaMonitorSettings>,
): QuotaMonitorSettings {
  const cur = getQuotaMonitorSettings();
  const nextWarning = Math.max(
    30,
    Math.min(90, Math.round(patch.warningPercent ?? cur.warningPercent)),
  );
  const nextCritical = Math.max(
    nextWarning + 5,
    Math.min(99, Math.round(patch.criticalPercent ?? cur.criticalPercent)),
  );
  const next: QuotaMonitorSettings = {
    warningPercent: nextWarning,
    criticalPercent: nextCritical,
    estimatedActiveStudents: Math.max(
      1,
      Math.min(5000, Math.round(patch.estimatedActiveStudents ?? cur.estimatedActiveStudents)),
    ),
    avgLessonsPerStudentPerDay: Math.max(
      1,
      Math.min(20, Math.round(patch.avgLessonsPerStudentPerDay ?? cur.avgLessonsPerStudentPerDay)),
    ),
    estimatedNewStudentsToday: Math.max(
      0,
      Math.min(500, Math.round(patch.estimatedNewStudentsToday ?? cur.estimatedNewStudentsToday)),
    ),
    cloudCurriculumDocCount: Math.max(
      0,
      Math.min(10000, Math.round(patch.cloudCurriculumDocCount ?? cur.cloudCurriculumDocCount)),
    ),
  };
  cachedSettings = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }
  notifyListeners();
  return next;
}

export function trackFirestoreRead(category: QuotaCategory, count = 1): void {
  const safeCount = Math.max(0, Math.round(count));
  if (safeCount === 0) return;
  const cur = getDailyQuotaMetrics();
  const next: DailyQuotaMetrics = {
    ...cur,
    readsToday: cur.readsToday + safeCount,
    readsByCategory: {
      ...cur.readsByCategory,
      [category]: (cur.readsByCategory[category] ?? 0) + safeCount,
    },
    updatedAtIso: new Date().toISOString(),
  };
  persistMetrics(next);
  notifyListeners();
}

export function trackFirestoreWrite(category: QuotaCategory, count = 1): void {
  const safeCount = Math.max(0, Math.round(count));
  if (safeCount === 0) return;
  const cur = getDailyQuotaMetrics();
  const next: DailyQuotaMetrics = {
    ...cur,
    writesToday: cur.writesToday + safeCount,
    writesByCategory: {
      ...cur.writesByCategory,
      [category]: (cur.writesByCategory[category] ?? 0) + safeCount,
    },
    updatedAtIso: new Date().toISOString(),
  };
  persistMetrics(next);
  notifyListeners();
}

export function trackFirestoreQuotaExceeded(detail?: string): void {
  const cur = getDailyQuotaMetrics();
  const next: DailyQuotaMetrics = {
    ...cur,
    quotaExceededCountToday: cur.quotaExceededCountToday + 1,
    lastQuotaExceededAtIso: new Date().toISOString(),
    lastQuotaExceededDetail: detail ? detail.slice(0, 240) : cur.lastQuotaExceededDetail,
    updatedAtIso: new Date().toISOString(),
  };
  persistMetrics(next);
  notifyListeners();
}

export function clearQuotaExceededFlag(): void {
  const cur = getDailyQuotaMetrics();
  const next: DailyQuotaMetrics = {
    ...cur,
    quotaExceededCountToday: 0,
    lastQuotaExceededAtIso: null,
    lastQuotaExceededDetail: null,
    updatedAtIso: new Date().toISOString(),
  };
  persistMetrics(next);
  notifyListeners();
}

export function resetTodayLocalQuotaMetrics(): void {
  const fresh = createFreshMetrics();
  persistMetrics(fresh);
  notifyListeners();
}

/**
 * Computes estimated classroom-wide daily Firestore load using post-optimization unit costs:
 * - Returning student with 7-day cache: ~3 base reads + ~7 reads & ~8 writes per completed lesson.
 * - First-time cold-cache student login: cloudCurriculumDocCount + 25 reads + ~5 writes.
 * - Teacher admin session overhead: ~250 reads + ~30 writes.
 */
export function computeClassroomProjection(
  settings: QuotaMonitorSettings,
): ClassroomQuotaProjection {
  const perReturningReads = 3 + settings.avgLessonsPerStudentPerDay * 7;
  const perReturningWrites = 1 + settings.avgLessonsPerStudentPerDay * 8;

  const coldReads = settings.estimatedNewStudentsToday * (settings.cloudCurriculumDocCount + 25);
  const coldWrites = settings.estimatedNewStudentsToday * 5;

  const teacherOverheadReads = 250;
  const teacherOverheadWrites = 30;

  const projectedReads =
    settings.estimatedActiveStudents * perReturningReads + coldReads + teacherOverheadReads;
  const projectedWrites =
    settings.estimatedActiveStudents * perReturningWrites + coldWrites + teacherOverheadWrites;

  const readPercent = Math.round((projectedReads / SPARK_DAILY_READ_LIMIT) * 1000) / 10;
  const writePercent = Math.round((projectedWrites / SPARK_DAILY_WRITE_LIMIT) * 1000) / 10;

  // How many returning students fit safely within 80% of Spark's daily cap (leaving 20% headroom)
  const safeReadBudget = Math.max(0, SPARK_DAILY_READ_LIMIT * 0.8 - coldReads - teacherOverheadReads);
  const safeWriteBudget = Math.max(
    0,
    SPARK_DAILY_WRITE_LIMIT * 0.8 - coldWrites - teacherOverheadWrites,
  );
  const maxSafeDailyStudents = Math.max(
    0,
    Math.floor(Math.min(safeReadBudget / perReturningReads, safeWriteBudget / perReturningWrites)),
  );

  return {
    projectedReads,
    projectedWrites,
    readPercent,
    writePercent,
    maxSafeDailyStudents,
  };
}

export function getQuotaHealthSnapshot(): QuotaHealthSnapshot {
  const metrics = getDailyQuotaMetrics();
  const settings = getQuotaMonitorSettings();
  const projection = computeClassroomProjection(settings);

  const localReadPercent =
    Math.round((metrics.readsToday / SPARK_DAILY_READ_LIMIT) * 1000) / 10;
  const localWritePercent =
    Math.round((metrics.writesToday / SPARK_DAILY_WRITE_LIMIT) * 1000) / 10;

  const effectiveReadPercent = Math.max(localReadPercent, projection.readPercent);
  const effectiveWritePercent = Math.max(localWritePercent, projection.writePercent);
  const peakPercent = Math.max(effectiveReadPercent, effectiveWritePercent);

  let alertLevel: QuotaAlertLevel = 'safe';
  let alertHeadline = 'Hạn mức Spark đang ở mức an toàn';
  let alertDetail = `Ước tính tiêu thụ khoảng ${peakPercent.toFixed(1)}% hạn mức ngày — còn dư nhiều khoảng an toàn cho lớp học.`;

  if (metrics.quotaExceededCountToday > 0) {
    alertLevel = 'exceeded';
    alertHeadline = 'Firestore đã chạm hạn mức miễn phí hôm nay';
    alertDetail =
      'Hệ thống ghi nhận phản hồi vượt hạn mức từ Firestore. Toàn bộ dữ liệu vẫn an toàn và sẽ tự mở lại sau giờ đặt lại hằng ngày.';
  } else if (peakPercent >= settings.criticalPercent) {
    alertLevel = 'critical';
    alertHeadline = `Cảnh báo nghiêm trọng: Đạt ${peakPercent.toFixed(1)}% hạn mức Spark`;
    alertDetail =
      'Mức tiêu thụ (đo thực tế hoặc dự báo theo sĩ số) đang rất sát ngưỡng 50.000 đọc / 40.000 ghi mỗi ngày. Nên kiểm tra Firebase Console hoặc cân nhắc gói Blaze.';
  } else if (peakPercent >= settings.warningPercent) {
    alertLevel = 'warning';
    alertHeadline = `Cảnh báo sớm: Đạt ${peakPercent.toFixed(1)}% hạn mức Spark`;
    alertDetail =
      'Mức tiêu thụ đã vượt ngưỡng cảnh báo bạn đặt. Hãy hạn chế đồng bộ lại ngân hàng câu hỏi trong giờ cao điểm và theo dõi trên Firebase Console.';
  }

  return {
    metrics,
    settings,
    localReadPercent,
    localWritePercent,
    projection,
    effectiveReadPercent,
    effectiveWritePercent,
    alertLevel,
    alertHeadline,
    alertDetail,
  };
}

export function useQuotaMonitor(): QuotaHealthSnapshot {
  const [snapshot, setSnapshot] = useState<QuotaHealthSnapshot>(() => getQuotaHealthSnapshot());

  useEffect(() => {
    const sync = () => setSnapshot(getQuotaHealthSnapshot());
    listeners.add(sync);

    const onStorage = (e: StorageEvent) => {
      if (e.key === METRICS_STORAGE_KEY || e.key === SETTINGS_STORAGE_KEY) {
        cachedMetrics = null;
        cachedSettings = null;
        sync();
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      listeners.delete(sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return snapshot;
}
