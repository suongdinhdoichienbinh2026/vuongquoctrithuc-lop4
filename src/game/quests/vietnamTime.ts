import { StudyCalendarDay, StudyRhythmSummary } from './questTypes';

export const VIETNAM_TIMEZONE = 'Asia/Ho_Chi_Minh';

interface VietnamDateParts {
  year: number;
  month: number;
  day: number;
  weekdayIndex: number; // 1 = Monday ... 7 = Sunday
}

const vnFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: VIETNAM_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  weekday: 'short',
});

const WEEKDAY_MAP: Record<string, number> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 7,
};

const VI_WEEKDAY_SHORT: Record<number, string> = {
  1: 'T2',
  2: 'T3',
  3: 'T4',
  4: 'T5',
  5: 'T6',
  6: 'T7',
  7: 'CN',
};

export function getVietnamDateParts(date: Date = new Date()): VietnamDateParts {
  const parts = vnFormatter.formatToParts(date);
  let year = 2026;
  let month = 1;
  let day = 1;
  let weekday = 'Mon';

  for (const p of parts) {
    if (p.type === 'year') year = Number(p.value);
    else if (p.type === 'month') month = Number(p.value);
    else if (p.type === 'day') day = Number(p.value);
    else if (p.type === 'weekday') weekday = p.value;
  }

  return {
    year,
    month,
    day,
    weekdayIndex: WEEKDAY_MAP[weekday] ?? 1,
  };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Formats a calendar date in Asia/Ho_Chi_Minh as 'YYYY-MM-DD'.
 */
export function getVietnamDateKey(date: Date = new Date()): string {
  const { year, month, day } = getVietnamDateParts(date);
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

/**
 * Parses an ISO string safely and returns its 'YYYY-MM-DD' date key in Asia/Ho_Chi_Minh.
 */
export function isoToVietnamDateKey(iso: string): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return getVietnamDateKey(d);
}

/**
 * Shift a YYYY-MM-DD calendar date by `deltaDays` (pure UTC calendar arithmetic, no DST in VN).
 */
export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utc = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + deltaDays));
  return `${utc.getUTCFullYear()}-${pad2(utc.getUTCMonth() + 1)}-${pad2(utc.getUTCDate())}`;
}

export interface VietnamWeekRange {
  /** ISO-style Monday-based week key, e.g. '2026-W50' anchored to Asia/Ho_Chi_Minh */
  weekKey: string;
  mondayDateKey: string;
  sundayDateKey: string;
  rangeLabel: string;
}

/**
 * Returns the Monday–Sunday week range strictly in Asia/Ho_Chi_Minh timezone.
 */
export function getVietnamWeekRange(date: Date = new Date()): VietnamWeekRange {
  const parts = getVietnamDateParts(date);
  const todayKey = `${parts.year}-${pad2(parts.month)}-${pad2(parts.day)}`;
  const daysSinceMonday = parts.weekdayIndex - 1;
  const mondayDateKey = shiftDateKey(todayKey, -daysSinceMonday);
  const sundayDateKey = shiftDateKey(mondayDateKey, 6);

  // ISO week number from the Thursday of this Monday-Sunday week
  const thursdayKey = shiftDateKey(mondayDateKey, 3);
  const [ty, tm, td] = thursdayKey.split('-').map(Number);
  const thursdayUtc = new Date(Date.UTC(ty, tm - 1, td));
  const jan1Utc = new Date(Date.UTC(ty, 0, 1));
  const diffDays = Math.floor((thursdayUtc.getTime() - jan1Utc.getTime()) / 86_400_000);
  const weekNum = Math.floor(diffDays / 7) + 1;

  const [, monM, monD] = mondayDateKey.split('-');
  const [, sunM, sunD] = sundayDateKey.split('-');

  return {
    weekKey: `${ty}-W${pad2(weekNum)}`,
    mondayDateKey,
    sundayDateKey,
    rangeLabel: `Thứ Hai ${monD}/${monM} – Chủ nhật ${sunD}/${sunM}`,
  };
}

export function isDateKeyInRange(
  dateKey: string | null,
  startKey: string,
  endKey: string,
): boolean {
  if (!dateKey) return false;
  return dateKey >= startKey && dateKey <= endKey;
}

export function isIsoInVietnamDate(iso: string, vnDateKey: string): boolean {
  return isoToVietnamDateKey(iso) === vnDateKey;
}

export function isIsoInVietnamWeek(
  iso: string,
  weekRange: VietnamWeekRange,
): boolean {
  const key = isoToVietnamDateKey(iso);
  return isDateKeyInRange(key, weekRange.mondayDateKey, weekRange.sundayDateKey);
}

/**
 * Builds a positive, zero-penalty study rhythm calendar over the past 14 days
 * in Asia/Ho_Chi_Minh timezone. Never penalizes missed days or uses threatening copy.
 */
export function buildPositiveStudyCalendar(
  rawDateKeys: string[],
  now: Date = new Date(),
): StudyRhythmSummary {
  const todayDateKey = getVietnamDateKey(now);
  const weekRange = getVietnamWeekRange(now);
  const studiedSet = new Set(
    rawDateKeys
      .map((k) => (k.includes('T') ? isoToVietnamDateKey(k) : k))
      .filter((k): k is string => Boolean(k && /^\d{4}-\d{2}-\d{2}$/.test(k))),
  );

  const calendarDays: StudyCalendarDay[] = [];
  for (let offset = -13; offset <= 0; offset++) {
    const dateKey = shiftDateKey(todayDateKey, offset);
    const [y, m, d] = dateKey.split('-').map(Number);
    // Compute weekday for this dateKey
    const utcDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun..6=Sat
    const weekdayIdx = utcDay === 0 ? 7 : utcDay;
    calendarDays.push({
      dateKey,
      dayOfWeekLabel: VI_WEEKDAY_SHORT[weekdayIdx] ?? 'T2',
      dayNumber: d,
      monthNumber: m,
      studied: studiedSet.has(dateKey),
      isToday: dateKey === todayDateKey,
    });
  }

  // Active days within current Mon-Sun Vietnam week
  let activeDaysThisWeek = 0;
  for (let i = 0; i < 7; i++) {
    const dk = shiftDateKey(weekRange.mondayDateKey, i);
    if (studiedSet.has(dk)) activeDaysThisWeek++;
  }

  // Gentle current streak (counts consecutive days up to today or yesterday so taking today to rest still feels warm)
  let currentGentleStreak = 0;
  const startCursor = studiedSet.has(todayDateKey)
    ? todayDateKey
    : studiedSet.has(shiftDateKey(todayDateKey, -1))
      ? shiftDateKey(todayDateKey, -1)
      : null;

  if (startCursor) {
    let cursor = startCursor;
    while (studiedSet.has(cursor) && currentGentleStreak < 365) {
      currentGentleStreak++;
      cursor = shiftDateKey(cursor, -1);
    }
  }

  // Longest steady run across all recorded study dates
  const sortedDates = Array.from(studiedSet).sort();
  let longestGentleStreak = 0;
  let running = 0;
  let prev: string | null = null;
  for (const dk of sortedDates) {
    if (prev && shiftDateKey(prev, 1) === dk) {
      running++;
    } else {
      running = 1;
    }
    if (running > longestGentleStreak) longestGentleStreak = running;
    prev = dk;
  }

  const studiedToday = studiedSet.has(todayDateKey);
  const totalStudyDays = studiedSet.size;

  let encouragementMessage =
    'Chào mừng con quay lại Vương Quốc Tri Thức! Chỉ cần 10–15 phút ôn nhẹ mỗi lần là kiến thức đã vững hơn rất nhiều.';
  if (studiedToday && activeDaysThisWeek >= 4) {
    encouragementMessage = `Tuyệt vời quá! Con đã duy trì nhịp học đều đặn ${activeDaysThisWeek} ngày trong tuần này.`;
  } else if (studiedToday) {
    encouragementMessage =
      'Hôm nay con đã hoàn thành hoạt động học tập rồi! Giữ tinh thần thoải mái và khám phá thêm khi con thích nhé.';
  } else if (totalStudyDays > 0) {
    encouragementMessage = `Con đã tích lũy được ${totalStudyDays} ngày học đáng nhớ. Mọi thành tích và vật phẩm của con luôn được giữ nguyên vẹn!`;
  }

  const restReminderMessage =
    'Nghỉ ngơi hợp lý cũng là một phần của việc học giỏi: con không bao giờ bị trừ XP hay mất vật phẩm khi nghỉ học.';

  return {
    todayDateKey,
    weekKey: weekRange.weekKey,
    weekRangeLabel: weekRange.rangeLabel,
    studiedToday,
    activeDaysThisWeek,
    totalStudyDays,
    currentGentleStreak,
    longestGentleStreak,
    calendarDays,
    encouragementMessage,
    restReminderMessage,
  };
}
