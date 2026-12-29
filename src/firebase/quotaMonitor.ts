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

export interface DailyQuotaHistoryPoint {
  pacificDateKey: string;
  reads: number;
  writes: number;
  quotaExceededCount: number;
}

export interface QuotaActivityEvent {
  id: string;
  timestampIso: string;
  op: 'read' | 'write';
  category: QuotaCategory;
  count: number;
  detail?: string;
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

export interface ClassroomQuotaBreakdown {
  perReturningReads: number;
  perReturningWrites: number;
  returningReads: number;
  returningWrites: number;
  coldReads: number;
  coldWrites: number;
  teacherReads: number;
  teacherWrites: number;
}

export interface ClassroomQuotaProjection {
  projectedReads: number;
  projectedWrites: number;
  readPercent: number;
  writePercent: number;
  maxSafeDailyStudents: number;
  breakdown: ClassroomQuotaBreakdown;
}

export interface QuotaHealthSnapshot {
  metrics: DailyQuotaMetrics;
  settings: QuotaMonitorSettings;
  localReadPercent: number;
  localWritePercent: number;
  sessionReads: number;
  sessionWrites: number;
  topReadCategory: { category: QuotaCategory; count: number } | null;
  topWriteCategory: { category: QuotaCategory; count: number } | null;
  historyLast7Days: DailyQuotaHistoryPoint[];
  recentEvents: QuotaActivityEvent[];
  projection: ClassroomQuotaProjection;
  effectiveReadPercent: number;
  effectiveWritePercent: number;
  alertLevel: QuotaAlertLevel;
  alertHeadline: string;
  alertDetail: string;
}

const METRICS_STORAGE_KEY = 'vqtt_firestore_quota_metrics_v1';
const SETTINGS_STORAGE_KEY = 'vqtt_firestore_quota_settings_v1';
const HISTORY_STORAGE_KEY = 'vqtt_firestore_quota_history_v1';
const EVENTS_STORAGE_KEY = 'vqtt_firestore_quota_events_v1';
const MAX_HISTORY_DAYS = 7;
const MAX_RECENT_EVENTS = 25;
const COALESCE_WINDOW_MS = 1500;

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
let cachedHistory: DailyQuotaHistoryPoint[] | null = null;
let cachedRecentEvents: QuotaActivityEvent[] | null = null;
let sessionReads = 0;
let sessionWrites = 0;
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

function loadHistoryFromStorage(): DailyQuotaHistoryPoint[] {
  if (cachedHistory) return cachedHistory;
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          cachedHistory = parsed
            .filter(
              (item): item is DailyQuotaHistoryPoint =>
                Boolean(item) && typeof item.pacificDateKey === 'string',
            )
            .map((item) => ({
              pacificDateKey: item.pacificDateKey,
              reads: Math.max(0, Number(item.reads ?? 0)),
              writes: Math.max(0, Number(item.writes ?? 0)),
              quotaExceededCount: Math.max(0, Number(item.quotaExceededCount ?? 0)),
            }))
            .sort((a, b) => a.pacificDateKey.localeCompare(b.pacificDateKey))
            .slice(-MAX_HISTORY_DAYS);
          return cachedHistory;
        }
      }
    } catch {
      // Ignore storage errors
    }
  }
  cachedHistory = [];
  return cachedHistory;
}

function syncTodayIntoHistory(metrics: DailyQuotaMetrics): void {
  const existing = loadHistoryFromStorage();
  const map = new Map<string, DailyQuotaHistoryPoint>();
  for (const pt of existing) {
    map.set(pt.pacificDateKey, pt);
  }
  map.set(metrics.pacificDateKey, {
    pacificDateKey: metrics.pacificDateKey,
    reads: metrics.readsToday,
    writes: metrics.writesToday,
    quotaExceededCount: metrics.quotaExceededCountToday,
  });
  const next = Array.from(map.values())
    .sort((a, b) => a.pacificDateKey.localeCompare(b.pacificDateKey))
    .slice(-MAX_HISTORY_DAYS);
  cachedHistory = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
}

function loadRecentEventsFromStorage(): QuotaActivityEvent[] {
  if (cachedRecentEvents) return cachedRecentEvents;
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(EVENTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          cachedRecentEvents = parsed
            .filter(
              (item): item is QuotaActivityEvent =>
                Boolean(item) &&
                typeof item.id === 'string' &&
                (item.op === 'read' || item.op === 'write') &&
                typeof item.category === 'string',
            )
            .slice(0, MAX_RECENT_EVENTS);
          return cachedRecentEvents;
        }
      }
    } catch {
      // Ignore
    }
  }
  cachedRecentEvents = [];
  return cachedRecentEvents;
}

function persistRecentEvents(events: QuotaActivityEvent[]): void {
  cachedRecentEvents = events.slice(0, MAX_RECENT_EVENTS);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(cachedRecentEvents));
    } catch {
      // Ignore
    }
  }
}

function recordQuotaActivity(
  op: 'read' | 'write',
  category: QuotaCategory,
  count: number,
  detail?: string,
): void {
  const now = new Date();
  const nowIso = now.toISOString();
  const current = loadRecentEventsFromStorage();
  const cleanDetail = detail?.trim() ? detail.trim().slice(0, 100) : undefined;
  const head = current[0];

  if (
    head &&
    head.op === op &&
    head.category === category &&
    head.detail === cleanDetail &&
    now.getTime() - new Date(head.timestampIso).getTime() <= COALESCE_WINDOW_MS
  ) {
    const merged: QuotaActivityEvent = {
      ...head,
      count: head.count + count,
      timestampIso: nowIso,
    };
    persistRecentEvents([merged, ...current.slice(1)]);
    return;
  }

  const nextEvent: QuotaActivityEvent = {
    id: `${op}_${now.getTime()}_${Math.random().toString(36).slice(2, 6)}`,
    timestampIso: nowIso,
    op,
    category,
    count,
    ...(cleanDetail ? { detail: cleanDetail } : {}),
  };
  persistRecentEvents([nextEvent, ...current]);
}

export function getQuotaHistoryLast7Days(): DailyQuotaHistoryPoint[] {
  const metrics = getDailyQuotaMetrics();
  const list = loadHistoryFromStorage();
  if (!list.some((item) => item.pacificDateKey === metrics.pacificDateKey)) {
    syncTodayIntoHistory(metrics);
  }
  return cachedHistory ?? [];
}

export function getRecentQuotaEvents(): QuotaActivityEvent[] {
  return loadRecentEventsFromStorage();
}

export function clearRecentQuotaEvents(): void {
  persistRecentEvents([]);
  notifyListeners();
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
          syncTodayIntoHistory(cachedMetrics);
          return cachedMetrics;
        }
        // Archive previous day's final metrics before rolling over to today
        if (parsed && typeof parsed.pacificDateKey === 'string' && parsed.pacificDateKey !== todayKey) {
          const prevMetrics: DailyQuotaMetrics = {
            ...createFreshMetrics(parsed.pacificDateKey),
            readsToday: Number(parsed.readsToday ?? 0),
            writesToday: Number(parsed.writesToday ?? 0),
            quotaExceededCountToday: Number(parsed.quotaExceededCountToday ?? 0),
          };
          syncTodayIntoHistory(prevMetrics);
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
  syncTodayIntoHistory(metrics);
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

export function trackFirestoreRead(
  category: QuotaCategory,
  count = 1,
  detail?: string,
): void {
  const safeCount = Math.max(0, Math.round(count));
  if (safeCount === 0) return;
  sessionReads += safeCount;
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
  recordQuotaActivity('read', category, safeCount, detail);
  notifyListeners();
}

export function trackFirestoreWrite(
  category: QuotaCategory,
  count = 1,
  detail?: string,
): void {
  const safeCount = Math.max(0, Math.round(count));
  if (safeCount === 0) return;
  sessionWrites += safeCount;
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
  recordQuotaActivity('write', category, safeCount, detail);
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
  sessionReads = 0;
  sessionWrites = 0;
  const fresh = createFreshMetrics();
  persistMetrics(fresh);
  persistRecentEvents([]);
  notifyListeners();
}

/**
 * Computes estimated classroom-wide daily Firestore load using current post-optimization unit costs:
 * - Returning student (warm 24h IndexedDB cache, 2h version probe, 120s profile debounce,
 *   0-read direct creates, no duplicate mastery/rewardEvents writes, optimized rules order):
 *   ~2 base reads + ~1 read & ~3 writes per completed lesson.
 * - First-time cold-cache student/device login (skips Admin-only collections):
 *   cloudCurriculumDocCount + 12 reads + ~4 writes.
 * - Teacher admin session overhead (10-min cached student directory, 1-query audit log, lazy per-tab cache):
 *   ~65 reads + ~20 writes.
 */
export function computeClassroomProjection(
  settings: QuotaMonitorSettings,
): ClassroomQuotaProjection {
  const perReturningReads = 2 + settings.avgLessonsPerStudentPerDay * 1;
  const perReturningWrites = 1 + settings.avgLessonsPerStudentPerDay * 3;

  const returningReads = settings.estimatedActiveStudents * perReturningReads;
  const returningWrites = settings.estimatedActiveStudents * perReturningWrites;

  const coldReads = settings.estimatedNewStudentsToday * (settings.cloudCurriculumDocCount + 12);
  const coldWrites = settings.estimatedNewStudentsToday * 4;

  const teacherReads = 65;
  const teacherWrites = 20;

  const projectedReads = returningReads + coldReads + teacherReads;
  const projectedWrites = returningWrites + coldWrites + teacherWrites;

  const readPercent = Math.round((projectedReads / SPARK_DAILY_READ_LIMIT) * 1000) / 10;
  const writePercent = Math.round((projectedWrites / SPARK_DAILY_WRITE_LIMIT) * 1000) / 10;

  // How many returning students fit safely within 80% of Spark's daily cap (leaving 20% headroom)
  const safeReadBudget = Math.max(0, SPARK_DAILY_READ_LIMIT * 0.8 - coldReads - teacherReads);
  const safeWriteBudget = Math.max(
    0,
    SPARK_DAILY_WRITE_LIMIT * 0.8 - coldWrites - teacherWrites,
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
    breakdown: {
      perReturningReads,
      perReturningWrites,
      returningReads,
      returningWrites,
      coldReads,
      coldWrites,
      teacherReads,
      teacherWrites,
    },
  };
}

function getTopCategory(
  map: Record<QuotaCategory, number>,
): { category: QuotaCategory; count: number } | null {
  let topCat: QuotaCategory | null = null;
  let topVal = 0;
  for (const [cat, val] of Object.entries(map) as [QuotaCategory, number][]) {
    if (val > topVal) {
      topVal = val;
      topCat = cat;
    }
  }
  return topCat ? { category: topCat, count: topVal } : null;
}

export function getQuotaHealthSnapshot(): QuotaHealthSnapshot {
  const metrics = getDailyQuotaMetrics();
  const settings = getQuotaMonitorSettings();
  const projection = computeClassroomProjection(settings);
  const historyLast7Days = getQuotaHistoryLast7Days();
  const recentEvents = getRecentQuotaEvents();

  const localReadPercent =
    Math.round((metrics.readsToday / SPARK_DAILY_READ_LIMIT) * 1000) / 10;
  const localWritePercent =
    Math.round((metrics.writesToday / SPARK_DAILY_WRITE_LIMIT) * 1000) / 10;

  const effectiveReadPercent = Math.max(localReadPercent, projection.readPercent);
  const effectiveWritePercent = Math.max(localWritePercent, projection.writePercent);
  const peakPercent = Math.max(effectiveReadPercent, effectiveWritePercent);

  let alertLevel: QuotaAlertLevel = 'safe';
  let alertHeadline = 'Hạn mức Spark đang ở mức an toàn';
  let alertDetail = `Dự báo toàn lớp khoảng ${peakPercent.toFixed(1)}% hạn mức ngày — còn dư rộng khoảng an toàn cho lớp học.`;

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
      'Mức tiêu thụ đã vượt ngưỡng cảnh báo đã đặt. Nên hạn chế làm mới ngân hàng câu hỏi trong giờ cao điểm và kiểm tra Firebase Console.';
  }

  return {
    metrics,
    settings,
    localReadPercent,
    localWritePercent,
    sessionReads,
    sessionWrites,
    topReadCategory: getTopCategory(metrics.readsByCategory),
    topWriteCategory: getTopCategory(metrics.writesByCategory),
    historyLast7Days,
    recentEvents,
    projection,
    effectiveReadPercent,
    effectiveWritePercent,
    alertLevel,
    alertHeadline,
    alertDetail,
  };
}

/**
 * Generates a concise plain-text quota report (100% local, 0 Cloud reads)
 * for quick pasting into teacher notes or troubleshooting messages.
 */
export function buildQuotaSummaryText(snapshot: QuotaHealthSnapshot): string {
  const statusLabel = {
    safe: 'An toàn',
    warning: 'Cảnh báo sớm',
    critical: 'Nguy cơ cao',
    exceeded: 'Đã chạm hạn mức',
  }[snapshot.alertLevel];

  const lines = [
    `Báo cáo hạn mức Firestore (${snapshot.metrics.pacificDateKey}) — Trạng thái: ${statusLabel}`,
    `- Thực đo máy này hôm nay: ${snapshot.metrics.readsToday.toLocaleString('vi-VN')} đọc (${snapshot.localReadPercent.toFixed(2)}%) · ${snapshot.metrics.writesToday.toLocaleString('vi-VN')} ghi (${snapshot.localWritePercent.toFixed(2)}%)`,
    `- Dự báo lớp (${snapshot.settings.estimatedActiveStudents} HS · ${snapshot.settings.avgLessonsPerStudentPerDay} bài/ngày · ${snapshot.settings.estimatedNewStudentsToday} máy mới): ${snapshot.projection.projectedReads.toLocaleString('vi-VN')}/${SPARK_DAILY_READ_LIMIT.toLocaleString('vi-VN')} đọc (${snapshot.projection.readPercent.toFixed(1)}%) · ${snapshot.projection.projectedWrites.toLocaleString('vi-VN')}/${SPARK_DAILY_WRITE_LIMIT.toLocaleString('vi-VN')} ghi (${snapshot.projection.writePercent.toFixed(1)}%)`,
    `- Sức chịu tải an toàn tối đa (chừa 20%): ~${snapshot.projection.maxSafeDailyStudents.toLocaleString('vi-VN')} HS/ngày`,
  ];

  if (snapshot.topReadCategory) {
    lines.push(
      `- Nhóm đọc nhiều nhất trên máy này: ${QUOTA_CATEGORY_LABELS[snapshot.topReadCategory.category]} (${snapshot.topReadCategory.count.toLocaleString('vi-VN')} lượt)`,
    );
  }
  if (snapshot.metrics.quotaExceededCountToday > 0) {
    lines.push(`- Số lần ghi nhận chạm hạn mức hôm nay: ${snapshot.metrics.quotaExceededCountToday}`);
  }
  return lines.join('\n');
}

export function useQuotaMonitor(): QuotaHealthSnapshot {
  const [snapshot, setSnapshot] = useState<QuotaHealthSnapshot>(() => getQuotaHealthSnapshot());

  useEffect(() => {
    const sync = () => setSnapshot(getQuotaHealthSnapshot());
    listeners.add(sync);

    const onStorage = (e: StorageEvent) => {
      if (
        e.key === METRICS_STORAGE_KEY ||
        e.key === SETTINGS_STORAGE_KEY ||
        e.key === HISTORY_STORAGE_KEY ||
        e.key === EVENTS_STORAGE_KEY
      ) {
        cachedMetrics = null;
        cachedSettings = null;
        cachedHistory = null;
        cachedRecentEvents = null;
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
