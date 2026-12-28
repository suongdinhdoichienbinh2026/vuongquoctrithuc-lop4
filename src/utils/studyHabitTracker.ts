import { SavedSession } from '../types/curriculum';

export const DAILY_GOAL_PRESETS = [10, 15, 20, 30] as const;
export type DailyGoalMinutesPreset = (typeof DAILY_GOAL_PRESETS)[number];

export const DEFAULT_DAILY_GOAL_MINUTES: DailyGoalMinutesPreset = 15;
export const DAILY_GOAL_STORAGE_KEY = 'vqtt_daily_goal_minutes_v1';

export interface DailyHabitDayEntry {
  dateKey: string;
  weekdayLabel: string;
  dayNumber: number;
  minutes: number;
  completedSessions: number;
  isToday: boolean;
  hasStudied: boolean;
  goalMet: boolean;
}

export interface StudyHabitSummary {
  goalMinutes: number;
  todaySeconds: number;
  todayMinutes: number;
  todayCompletedSessions: number;
  remainingMinutes: number;
  progressPercent: number;
  isTodayGoalMet: boolean;
  currentStreakDays: number;
  bestStreakDays: number;
  streakActiveToday: boolean;
  needsStudyTodayToKeepStreak: boolean;
  weekActiveDaysCount: number;
  weekGoalMetDaysCount: number;
  weekTotalMinutes: number;
  last7Days: DailyHabitDayEntry[];
  encouragementMessage: string;
}

const WEEKDAY_SHORT_VI = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'] as const;

export function sanitizeDailyGoalMinutes(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return DEFAULT_DAILY_GOAL_MINUTES;
  const rounded = Math.round(num);
  if (rounded < 5) return 10;
  if (rounded > 120) return 60;
  return rounded;
}

export function loadDailyGoalMinutes(): number {
  if (typeof window === 'undefined') return DEFAULT_DAILY_GOAL_MINUTES;
  try {
    const raw = window.localStorage.getItem(DAILY_GOAL_STORAGE_KEY);
    if (!raw) return DEFAULT_DAILY_GOAL_MINUTES;
    return sanitizeDailyGoalMinutes(Number(raw));
  } catch {
    return DEFAULT_DAILY_GOAL_MINUTES;
  }
}

export function saveDailyGoalMinutes(minutes: number): number {
  const safe = sanitizeDailyGoalMinutes(minutes);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DAILY_GOAL_STORAGE_KEY, String(safe));
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }
  return safe;
}

export function toLocalDateKey(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getLocalMidnightDate(ms: number): Date {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function addLocalDays(baseMidnight: Date, deltaDays: number): Date {
  const next = new Date(baseMidnight.getTime());
  next.setDate(next.getDate() + deltaDays);
  return next;
}

function parseDateKeyToLocalMidnight(dateKey: string): Date | null {
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function diffCalendarDays(earlier: Date, later: Date): number {
  const utcA = Date.UTC(earlier.getFullYear(), earlier.getMonth(), earlier.getDate());
  const utcB = Date.UTC(later.getFullYear(), later.getMonth(), later.getDate());
  return Math.round((utcB - utcA) / 86_400_000);
}

export function computeStudyHabitSummary(
  sessions: SavedSession[],
  goalMinutesInput: number = DEFAULT_DAILY_GOAL_MINUTES,
  nowMs: number = Date.now(),
): StudyHabitSummary {
  const goalMinutes = sanitizeDailyGoalMinutes(goalMinutesInput);
  const todayMidnight = getLocalMidnightDate(nowMs);
  const todayKey = toLocalDateKey(todayMidnight.getTime());
  const yesterdayKey = toLocalDateKey(addLocalDays(todayMidnight, -1).getTime());

  const dayStats = new Map<string, { seconds: number; completedSessions: number }>();

  for (const session of sessions) {
    const rawIso = session.updatedAtIso || session.createdAtIso;
    if (!rawIso) continue;
    const ms = Date.parse(rawIso);
    if (!Number.isFinite(ms)) continue;
    const key = toLocalDateKey(ms);
    const cur = dayStats.get(key) ?? { seconds: 0, completedSessions: 0 };
    cur.seconds += Math.max(0, Number(session.elapsedSeconds) || 0);
    if (session.status === 'completed') {
      cur.completedSessions += 1;
    }
    dayStats.set(key, cur);
  }

  const getMinutesForDay = (stat?: { seconds: number; completedSessions: number }): number => {
    if (!stat) return 0;
    if (stat.seconds <= 0) return 0;
    const rounded = Math.round(stat.seconds / 60);
    if (rounded === 0 && (stat.completedSessions > 0 || stat.seconds >= 30)) {
      return 1;
    }
    return rounded;
  };

  const isDayActive = (stat?: { seconds: number; completedSessions: number }): boolean => {
    if (!stat) return false;
    return stat.completedSessions >= 1 || stat.seconds >= 60;
  };

  const activeDateKeys = Array.from(dayStats.entries())
    .filter(([, stat]) => isDayActive(stat))
    .map(([key]) => key)
    .sort();
  const activeKeySet = new Set(activeDateKeys);

  // Best streak across entire history
  let bestStreakDays = 0;
  let runningStreak = 0;
  let prevDate: Date | null = null;
  for (const key of activeDateKeys) {
    const curDate = parseDateKeyToLocalMidnight(key);
    if (!curDate) continue;
    if (prevDate && diffCalendarDays(prevDate, curDate) === 1) {
      runningStreak += 1;
    } else {
      runningStreak = 1;
    }
    if (runningStreak > bestStreakDays) {
      bestStreakDays = runningStreak;
    }
    prevDate = curDate;
  }

  // Current live streak: counts backward from today if active today,
  // otherwise counts backward from yesterday (grace window until midnight)
  const streakActiveToday = activeKeySet.has(todayKey);
  let currentStreakDays = 0;
  let cursor: Date | null = streakActiveToday
    ? todayMidnight
    : activeKeySet.has(yesterdayKey)
      ? addLocalDays(todayMidnight, -1)
      : null;

  while (cursor) {
    const key = toLocalDateKey(cursor.getTime());
    if (!activeKeySet.has(key)) break;
    currentStreakDays += 1;
    cursor = addLocalDays(cursor, -1);
  }

  if (currentStreakDays > bestStreakDays) {
    bestStreakDays = currentStreakDays;
  }

  const needsStudyTodayToKeepStreak = !streakActiveToday && currentStreakDays > 0;

  // Today's goal metrics
  const todayStat = dayStats.get(todayKey);
  const todaySeconds = todayStat?.seconds ?? 0;
  const todayMinutes = getMinutesForDay(todayStat);
  const todayCompletedSessions = todayStat?.completedSessions ?? 0;
  const remainingMinutes = Math.max(0, goalMinutes - todayMinutes);
  const progressPercent = Math.min(100, Math.round((todayMinutes / goalMinutes) * 100));
  const isTodayGoalMet = todayMinutes >= goalMinutes;

  // Last 7 local calendar days (oldest -> today)
  const last7Days: DailyHabitDayEntry[] = [];
  for (let offset = -6; offset <= 0; offset += 1) {
    const dayDate = addLocalDays(todayMidnight, offset);
    const key = toLocalDateKey(dayDate.getTime());
    const stat = dayStats.get(key);
    const minutes = getMinutesForDay(stat);
    const completedSessions = stat?.completedSessions ?? 0;
    const hasStudied = isDayActive(stat);
    const goalMet = minutes >= goalMinutes;
    last7Days.push({
      dateKey: key,
      weekdayLabel: WEEKDAY_SHORT_VI[dayDate.getDay()],
      dayNumber: dayDate.getDate(),
      minutes,
      completedSessions,
      isToday: offset === 0,
      hasStudied,
      goalMet,
    });
  }

  const weekActiveDaysCount = last7Days.filter((d) => d.hasStudied).length;
  const weekGoalMetDaysCount = last7Days.filter((d) => d.goalMet).length;
  const weekTotalMinutes = last7Days.reduce((sum, d) => sum + d.minutes, 0);

  let encouragementMessage = `Hôm nay chỉ cần ${goalMinutes} phút tự học để khởi động chuỗi ngày đều đặn nhé!`;
  if (isTodayGoalMet) {
    encouragementMessage =
      currentStreakDays >= 2
        ? `Tuyệt vời! Con đã hoàn thành mục tiêu ${goalMinutes} phút và giữ vững chuỗi ${currentStreakDays} ngày liên tiếp!`
        : `Xuất sắc! Con đã hoàn thành mục tiêu ${goalMinutes} phút hôm nay rồi!`;
  } else if (todayMinutes > 0) {
    encouragementMessage = `Con đã học ${todayMinutes}/${goalMinutes} phút rồi — chỉ còn ${remainingMinutes} phút nữa là đạt mục tiêu hôm nay!`;
  } else if (needsStudyTodayToKeepStreak) {
    encouragementMessage = `Học ngay 1 bài ngắn hôm nay để nối dài chuỗi ${currentStreakDays} ngày liên tiếp nhé!`;
  }

  return {
    goalMinutes,
    todaySeconds,
    todayMinutes,
    todayCompletedSessions,
    remainingMinutes,
    progressPercent,
    isTodayGoalMet,
    currentStreakDays,
    bestStreakDays,
    streakActiveToday,
    needsStudyTodayToKeepStreak,
    weekActiveDaysCount,
    weekGoalMetDaysCount,
    weekTotalMinutes,
    last7Days,
    encouragementMessage,
  };
}
