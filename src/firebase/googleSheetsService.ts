/**
 * Google Sheets API v4 client service for syncing Grade 4 Class Gradebook,
 * per-subject accuracy matrix, and Weekly Learning Reports directly from
 * the authenticated teacher/owner's Google account.
 *
 * Security:
 * - Access tokens are passed in memory from AuthContext and NEVER persisted.
 * - Always reads target spreadsheet metadata before writing (never assumes "Sheet1").
 */

import { SUBJECTS } from '../data/subjects';
import {
  getSemesterFilterLabel,
  matchesSemesterFilter,
  ReportSemesterFilter,
  resolveAttemptSemester,
  SemesterLookupMaps,
} from '../utils/semesterUtils';
import { formatDateVi } from './gmailService';
import { AdminStudentProgressSnapshot } from './studentProgressAdminService';

export interface ClassGradebookStudentRow {
  uid?: string;
  studentName: string;
  className: string;
  email: string;
  statusLabel: string;
  expiresAtIso?: string;
  devicesText: string;
  snapshot?: AdminStudentProgressSnapshot | null;
}

export interface SyncedSpreadsheetInfo {
  spreadsheetId: string;
  spreadsheetUrl: string;
  title: string;
  syncedAtIso: string;
  studentCount: number;
}

const LAST_SHEET_META_KEY = 'vqtt_last_gradebook_sheet_v1';

const TAB_OVERVIEW = 'Tổng quan lớp';
const TAB_SUBJECTS = 'Chi tiết môn học';
const TAB_WEEKLY = 'Báo cáo tuần';

export function loadLastSyncedSpreadsheet(): SyncedSpreadsheetInfo | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LAST_SHEET_META_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SyncedSpreadsheetInfo;
    if (parsed && typeof parsed.spreadsheetId === 'string' && parsed.spreadsheetId.trim()) {
      return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function saveLastSyncedSpreadsheet(info: SyncedSpreadsheetInfo): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LAST_SHEET_META_KEY, JSON.stringify(info));
  } catch {
    // Ignore storage errors
  }
}

export function extractSpreadsheetId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  const urlMatch = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/.exec(trimmed);
  if (urlMatch) return urlMatch[1];
  if (/^[a-zA-Z0-9-_]{15,}$/.test(trimmed)) return trimmed;
  return '';
}

function escapeA1SheetTitle(title: string): string {
  return `'${title.replace(/'/g, "''")}'`;
}

function computeStudentMetrics(
  row: ClassGradebookStudentRow,
  semester: ReportSemesterFilter,
  semesterLookup?: SemesterLookupMaps,
) {
  const snap = row.snapshot;
  const allCompleted = (snap?.attempts ?? []).filter((a) => a.status === 'completed');

  let hk1CompletedCount = 0;
  let hk2CompletedCount = 0;
  const completed = allCompleted.filter((a) => {
    const resolved = resolveAttemptSemester(
      { targetId: a.targetId, targetType: a.targetType, title: a.title },
      semesterLookup,
    );
    if (resolved === 'hk1') hk1CompletedCount += 1;
    else if (resolved === 'hk2') hk2CompletedCount += 1;
    return matchesSemesterFilter(resolved, semester);
  });

  const sevenDaysAgoMs = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const weeklyCompleted = completed.filter(
    (a) => new Date(a.updatedAtIso).getTime() >= sevenDaysAgoMs,
  );

  const avgAccuracy =
    completed.length > 0
      ? Math.round(completed.reduce((s, a) => s + a.accuracyPercent, 0) / completed.length)
      : 0;
  const weeklyAccuracy =
    weeklyCompleted.length > 0
      ? Math.round(
          weeklyCompleted.reduce((s, a) => s + a.accuracyPercent, 0) / weeklyCompleted.length,
        )
      : 0;
  const weeklyMinutes = Math.round(
    weeklyCompleted.reduce((s, a) => s + (a.elapsedSeconds || 0), 0) / 60,
  );

  const subjectBestById: Record<string, number> = {};
  const progressBySub = new Map((snap?.subjectProgress ?? []).map((p) => [p.subjectId, p]));
  for (const sub of SUBJECTS) {
    const p = progressBySub.get(sub.id);
    const subAttempts = completed.filter((a) => a.subjectId === sub.id);
    const maxFromAttempts =
      subAttempts.length > 0 ? Math.max(...subAttempts.map((a) => a.accuracyPercent)) : 0;
    subjectBestById[sub.id] =
      semester === 'all' ? Math.max(p?.bestPercent ?? 0, maxFromAttempts) : maxFromAttempts;
  }

  return {
    totalCompleted: completed.length,
    hk1CompletedCount,
    hk2CompletedCount,
    avgAccuracy,
    weeklyCompletedCount: weeklyCompleted.length,
    weeklyAccuracy,
    weeklyMinutes,
    level: snap?.profile?.currentLevel ?? 1,
    totalXp: snap?.profile?.totalXp ?? 0,
    studyDays: snap?.profile?.activeStudyDates.length ?? 0,
    subjectBestById,
  };
}

export function buildGradebookSheetPayloads(
  rows: ClassGradebookStudentRow[],
  classLabel: string,
  options?: {
    semester?: ReportSemesterFilter;
    semesterLookup?: SemesterLookupMaps;
  },
): {
  overviewValues: (string | number)[][];
  subjectValues: (string | number)[][];
  weeklyValues: (string | number)[][];
} {
  const semester: ReportSemesterFilter = options?.semester ?? 'all';
  const semesterLabel = getSemesterFilterLabel(semester);
  const generatedAt = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

  const overviewHeader: (string | number)[] =
    semester === 'all'
      ? [
          'STT',
          'Họ và tên học sinh',
          'Lớp',
          'Email Google',
          'Trạng thái',
          'Hạn sử dụng',
          'Thiết bị',
          'Tổng bài xong',
          'Bài HK1',
          'Bài HK2',
          'Chính xác TB (%)',
          'Cấp độ',
          'Tổng XP',
          'Số ngày học',
        ]
      : [
          'STT',
          'Họ và tên học sinh',
          'Lớp',
          'Email Google',
          'Trạng thái',
          'Hạn sử dụng',
          'Thiết bị',
          `Bài hoàn thành (${semesterLabel})`,
          `Chính xác TB (${semesterLabel}) (%)`,
          'Cấp độ',
          'Tổng XP',
          'Số ngày học',
        ];

  const overviewValues: (string | number)[][] = [
    [`VƯƠNG QUỐC TRI THỨC LỚP 4 — BẢNG ĐIỂM & TIẾN ĐỘ LỚP (${semesterLabel.toUpperCase()})`],
    [
      `Phạm vi lớp: ${classLabel}`,
      `Học kỳ: ${semesterLabel}`,
      `Cập nhật lúc: ${generatedAt}`,
      `Sĩ số: ${rows.length} học sinh`,
    ],
    [],
    overviewHeader,
  ];

  const subjectValues: (string | number)[][] = [
    [`TIẾN ĐỘ ĐIỂM CAO NHẤT (%) THEO 7 MÔN HỌC LỚP 4 — ${semesterLabel.toUpperCase()}`],
    [`Phạm vi lớp: ${classLabel}`, `Học kỳ: ${semesterLabel}`, `Cập nhật lúc: ${generatedAt}`],
    [],
    ['STT', 'Họ và tên', 'Lớp', ...SUBJECTS.map((s) => `${s.name} (%)`)],
  ];

  let totalWeeklyAttempts = 0;
  let totalWeeklyMinutes = 0;
  let activeWeeklyStudents = 0;
  const accuracyPool: number[] = [];
  const needSupportRows: (string | number)[][] = [];
  const starStudentsRows: (string | number)[][] = [];

  rows.forEach((row, idx) => {
    const m = computeStudentMetrics(row, semester, options?.semesterLookup);

    if (semester === 'all') {
      overviewValues.push([
        idx + 1,
        row.studentName,
        row.className || '—',
        row.email,
        row.statusLabel,
        formatDateVi(row.expiresAtIso),
        row.devicesText,
        m.totalCompleted,
        m.hk1CompletedCount,
        m.hk2CompletedCount,
        m.avgAccuracy,
        m.level,
        m.totalXp,
        m.studyDays,
      ]);
    } else {
      overviewValues.push([
        idx + 1,
        row.studentName,
        row.className || '—',
        row.email,
        row.statusLabel,
        formatDateVi(row.expiresAtIso),
        row.devicesText,
        m.totalCompleted,
        m.avgAccuracy,
        m.level,
        m.totalXp,
        m.studyDays,
      ]);
    }

    subjectValues.push([
      idx + 1,
      row.studentName,
      row.className || '—',
      ...SUBJECTS.map((s) => m.subjectBestById[s.id] ?? 0),
    ]);

    totalWeeklyAttempts += m.weeklyCompletedCount;
    totalWeeklyMinutes += m.weeklyMinutes;
    if (m.weeklyCompletedCount > 0) {
      activeWeeklyStudents += 1;
      accuracyPool.push(m.weeklyAccuracy);
    }

    if (m.weeklyCompletedCount > 0 && m.weeklyAccuracy >= 85) {
      starStudentsRows.push([
        row.studentName,
        row.className || '—',
        m.weeklyCompletedCount,
        `${m.weeklyAccuracy}%`,
        `${m.weeklyMinutes} phút`,
      ]);
    } else if (m.weeklyCompletedCount === 0 || m.weeklyAccuracy < 70) {
      needSupportRows.push([
        row.studentName,
        row.className || '—',
        m.weeklyCompletedCount,
        m.weeklyCompletedCount > 0 ? `${m.weeklyAccuracy}%` : 'Chưa làm bài tuần này',
        m.weeklyCompletedCount === 0
          ? 'Nhắc nhở em ôn 15 phút mỗi ngày theo Kế hoạch học thông minh'
          : 'Ôn lại câu sai trong Thung Lũng Rèn Luyện (SRS)',
      ]);
    }
  });

  const classWeeklyAvg =
    accuracyPool.length > 0
      ? Math.round(accuracyPool.reduce((a, b) => a + b, 0) / accuracyPool.length)
      : 0;

  const weeklyValues: (string | number)[][] = [
    [`BÁO CÁO HỌC TẬP TUẦN (7 NGÀY GẦN NHẤT) — ${semesterLabel.toUpperCase()}`],
    [`Lớp: ${classLabel}`, `Học kỳ: ${semesterLabel}`, `Ngày xuất báo cáo: ${generatedAt}`],
    [],
    ['CHỈ SỐ TỔNG QUAN TUẦN', 'GIÁ TRỊ'],
    ['Tổng số học sinh trong danh sách', rows.length],
    ['Số học sinh tích cực làm bài tuần này', activeWeeklyStudents],
    ['Tổng số lượt hoàn thành bài tuần này', totalWeeklyAttempts],
    ['Độ chính xác trung bình toàn lớp tuần này', `${classWeeklyAvg}%`],
    ['Tổng thời gian tự học cả lớp tuần này', `${totalWeeklyMinutes} phút`],
    [],
    ['HỌC SINH TIÊU BIỂU TUẦN NÀY (CHÍNH XÁC >= 85%)'],
    ['Họ và tên', 'Lớp', 'Số bài tuần này', 'Chính xác TB', 'Thời gian học'],
    ...(starStudentsRows.length > 0
      ? starStudentsRows
      : [['Chưa có dữ liệu học sinh đạt >= 85% trong 7 ngày qua', '', '', '', '']]),
    [],
    ['HỌC SINH CẦN QUAN TÂM & NHẮC NHỞ TUẦN NÀY'],
    ['Họ và tên', 'Lớp', 'Số bài tuần này', 'Kết quả tuần', 'Gợi ý đồng hành'],
    ...(needSupportRows.length > 0
      ? needSupportRows
      : [['Tất cả học sinh trong lớp đều duy trì tiến độ tốt tuần này!', '', '', '', '']]),
  ];

  return { overviewValues, subjectValues, weeklyValues };
}

async function sheetsFetch<T>(
  url: string,
  accessToken: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('SHEETS_TOKEN_EXPIRED');
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(
      `Google Sheets API lỗi (${response.status}): ${errText.slice(0, 200) || response.statusText}`,
    );
  }

  return (await response.json()) as T;
}

async function ensureTabsAndWriteValues(params: {
  accessToken: string;
  spreadsheetId: string;
  overviewValues: (string | number)[][];
  subjectValues: (string | number)[][];
  weeklyValues: (string | number)[][];
}): Promise<void> {
  const { accessToken, spreadsheetId, overviewValues, subjectValues, weeklyValues } = params;

  // 1. Always inspect existing sheet tabs first (never assume "Sheet1")
  const meta = await sheetsFetch<{
    sheets?: Array<{ properties?: { sheetId?: number; title?: string } }>;
  }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=sheets.properties`,
    accessToken,
  );

  const existingTitles = new Set(
    (meta.sheets ?? [])
      .map((s) => s.properties?.title)
      .filter((t): t is string => Boolean(t)),
  );

  const requiredTabs = [TAB_OVERVIEW, TAB_SUBJECTS, TAB_WEEKLY];
  const missingTabs = requiredTabs.filter((title) => !existingTitles.has(title));

  if (missingTabs.length > 0) {
    await sheetsFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}:batchUpdate`,
      accessToken,
      {
        method: 'POST',
        body: JSON.stringify({
          requests: missingTabs.map((title) => ({
            addSheet: { properties: { title } },
          })),
        }),
      },
    );
  }

  // 2. Clear target tabs so stale trailing rows from earlier syncs are removed cleanly
  await sheetsFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values:batchClear`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        ranges: requiredTabs.map((t) => `${escapeA1SheetTitle(t)}!A1:Z1000`),
      }),
    },
  );

  // 3. Batch-update all 3 tabs with USER_ENTERED formatting
  await sheetsFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values:batchUpdate`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        valueInputOption: 'USER_ENTERED',
        data: [
          { range: `${escapeA1SheetTitle(TAB_OVERVIEW)}!A1`, values: overviewValues },
          { range: `${escapeA1SheetTitle(TAB_SUBJECTS)}!A1`, values: subjectValues },
          { range: `${escapeA1SheetTitle(TAB_WEEKLY)}!A1`, values: weeklyValues },
        ],
      }),
    },
  );
}

/**
 * Creates a brand-new Google Spreadsheet and populates all 3 gradebook & weekly report tabs.
 */
export async function createAndSyncClassGradebookSheet(params: {
  accessToken: string;
  title: string;
  classLabel: string;
  rows: ClassGradebookStudentRow[];
  semester?: ReportSemesterFilter;
  semesterLookup?: SemesterLookupMaps;
}): Promise<SyncedSpreadsheetInfo> {
  if (!params.accessToken) throw new Error('SHEETS_TOKEN_MISSING');

  const created = await sheetsFetch<{
    spreadsheetId: string;
    spreadsheetUrl?: string;
    properties?: { title?: string };
  }>('https://sheets.googleapis.com/v4/spreadsheets', params.accessToken, {
    method: 'POST',
    body: JSON.stringify({
      properties: {
        title: params.title.trim() || 'Sổ điểm & Báo cáo tuần — Vương Quốc Tri Thức Lớp 4',
        locale: 'vi_VN',
      },
      sheets: [
        { properties: { title: TAB_OVERVIEW } },
        { properties: { title: TAB_SUBJECTS } },
        { properties: { title: TAB_WEEKLY } },
      ],
    }),
  });

  const { overviewValues, subjectValues, weeklyValues } = buildGradebookSheetPayloads(
    params.rows,
    params.classLabel,
    { semester: params.semester, semesterLookup: params.semesterLookup },
  );

  await ensureTabsAndWriteValues({
    accessToken: params.accessToken,
    spreadsheetId: created.spreadsheetId,
    overviewValues,
    subjectValues,
    weeklyValues,
  });

  const info: SyncedSpreadsheetInfo = {
    spreadsheetId: created.spreadsheetId,
    spreadsheetUrl:
      created.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${created.spreadsheetId}/edit`,
    title: created.properties?.title || params.title,
    syncedAtIso: new Date().toISOString(),
    studentCount: params.rows.length,
  };
  saveLastSyncedSpreadsheet(info);
  return info;
}

/**
 * Syncs gradebook & weekly report into an existing Google Spreadsheet ID.
 */
export async function syncToExistingClassGradebookSheet(params: {
  accessToken: string;
  spreadsheetId: string;
  classLabel: string;
  rows: ClassGradebookStudentRow[];
  semester?: ReportSemesterFilter;
  semesterLookup?: SemesterLookupMaps;
}): Promise<SyncedSpreadsheetInfo> {
  if (!params.accessToken) throw new Error('SHEETS_TOKEN_MISSING');
  const cleanId = extractSpreadsheetId(params.spreadsheetId);
  if (!cleanId) {
    throw new Error('Mã hoặc đường dẫn Google Sheets không hợp lệ.');
  }

  const meta = await sheetsFetch<{
    spreadsheetId: string;
    spreadsheetUrl?: string;
    properties?: { title?: string };
  }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(cleanId)}?fields=spreadsheetId,spreadsheetUrl,properties.title`,
    params.accessToken,
  );

  const { overviewValues, subjectValues, weeklyValues } = buildGradebookSheetPayloads(
    params.rows,
    params.classLabel,
    { semester: params.semester, semesterLookup: params.semesterLookup },
  );

  await ensureTabsAndWriteValues({
    accessToken: params.accessToken,
    spreadsheetId: cleanId,
    overviewValues,
    subjectValues,
    weeklyValues,
  });

  const info: SyncedSpreadsheetInfo = {
    spreadsheetId: cleanId,
    spreadsheetUrl:
      meta.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${cleanId}/edit`,
    title: meta.properties?.title || 'Bảng điểm Google Sheets',
    syncedAtIso: new Date().toISOString(),
    studentCount: params.rows.length,
  };
  saveLastSyncedSpreadsheet(info);
  return info;
}

/**
 * Offline CSV backup export (UTF-8 BOM so Excel displays Vietnamese diacritics cleanly).
 */
export function downloadClassGradebookCsv(
  rows: ClassGradebookStudentRow[],
  classLabel: string,
  options?: {
    semester?: ReportSemesterFilter;
    semesterLookup?: SemesterLookupMaps;
  },
): void {
  const semester = options?.semester ?? 'all';
  const { overviewValues } = buildGradebookSheetPayloads(rows, classLabel, options);
  const escapeCell = (val: string | number) => {
    const str = String(val ?? '');
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csvBody = overviewValues.map((r) => r.map(escapeCell).join(',')).join('\r\n');
  const blob = new Blob([`\uFEFF${csvBody}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateSlug = new Date().toISOString().slice(0, 10);
  const semSlug = semester === 'all' ? 'ca-nam' : semester;
  link.href = url;
  link.download = `so-diem-vuong-quoc-tri-thuc-${semSlug}-${dateSlug}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
