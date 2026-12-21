import { SUBJECTS } from '../data/subjects';
import { formatDateVi } from '../firebase/gmailService';
import { AdminStudentProgressSnapshot } from '../firebase/studentProgressAdminService';
import { SavedSession, SubjectId } from '../types/curriculum';
import {
  getSemesterFilterLabel,
  matchesSemesterFilter,
  ReportSemesterFilter,
  resolveAttemptSemester,
  SemesterLookupMaps,
} from './semesterUtils';
import { isRecordDueForSrs, WrongQuestionBankMap } from './wrongQuestionBank';

export interface LearningReportSubjectRow {
  subjectId: SubjectId;
  subjectName: string;
  attempts: number;
  bestPercent: number;
  avgPercent: number;
  statusLabel: 'Xuất sắc' | 'Khá tốt' | 'Cần ôn thêm' | 'Chưa làm bài';
}

export interface LearningReportData {
  studentName: string;
  className: string;
  email: string;
  generatedAtIso: string;
  generatedDateVi: string;
  periodLabel: string;
  semester: ReportSemesterFilter;
  semesterLabel: string;
  level: number;
  totalXp: number;
  studyDays: number;
  totalCompletedAttempts: number;
  weeklyAttempts: number;
  weeklyMinutes: number;
  overallAvgPercent: number;
  srsDueCount: number | null;
  essayGradedCount: number;
  essayPendingCount: number;
  subjectRows: LearningReportSubjectRow[];
  strongSubjects: string[];
  focusSubjects: string[];
  teacherRemark: string;
  parentActionTips: string[];
}

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function getSubjectStatusLabel(
  attempts: number,
  avgPercent: number,
  bestPercent: number,
): LearningReportSubjectRow['statusLabel'] {
  if (attempts === 0 && bestPercent === 0) return 'Chưa làm bài';
  const metric = avgPercent > 0 ? avgPercent : bestPercent;
  if (metric >= 85) return 'Xuất sắc';
  if (metric >= 70) return 'Khá tốt';
  return 'Cần ôn thêm';
}

function buildPedagogicalSummary(params: {
  studentName: string;
  semester: ReportSemesterFilter;
  totalCompletedAttempts: number;
  weeklyAttempts: number;
  overallAvgPercent: number;
  srsDueCount: number | null;
  strongSubjects: string[];
  focusSubjects: string[];
}): { teacherRemark: string; parentActionTips: string[] } {
  const {
    studentName,
    semester,
    totalCompletedAttempts,
    weeklyAttempts,
    overallAvgPercent,
    srsDueCount,
    strongSubjects,
    focusSubjects,
  } = params;

  const semesterPhrase =
    semester === 'hk1'
      ? 'trong Học kỳ 1'
      : semester === 'hk2'
        ? 'trong Học kỳ 2'
        : 'trong chương trình Lớp 4 (HK1 & HK2)';

  const advancedSetSuggestion =
    semester === 'hk1'
      ? 'các bộ đề ôn tập Học kỳ 1 và Toán Violympic'
      : semester === 'hk2'
        ? 'các bộ đề tổng hợp Học kỳ 2 và Toán Violympic'
        : 'các bộ đề tổng hợp Học kỳ 1 – Học kỳ 2 và Toán Violympic';

  let teacherRemark: string;
  if (totalCompletedAttempts === 0) {
    teacherRemark = `Em ${studentName} chưa hoàn thành bài luyện tập nào ${semesterPhrase} trên Vương Quốc Tri Thức Lớp 4. Gia đình có thể đồng hành cùng em khởi động 15 phút mỗi ngày theo Kế hoạch Tự học Hôm nay để hình thành nếp học đều đặn.`;
  } else if (overallAvgPercent >= 85) {
    const strongNote =
      strongSubjects.length > 0
        ? ` Em đặc biệt nổi bật ở các môn: ${strongSubjects.slice(0, 3).join(', ')}.`
        : '';
    teacherRemark = `Em ${studentName} đang duy trì phong độ học tập rất tốt ${semesterPhrase} (độ chính xác trung bình ${overallAvgPercent}%, hoàn thành ${totalCompletedAttempts} lượt luyện tập).${strongNote} Em có thể thử sức thêm ${advancedSetSuggestion} để phát triển tư duy nâng cao.`;
  } else if (overallAvgPercent >= 70) {
    const focusNote =
      focusSubjects.length > 0
        ? ` Gia đình khuyến khích em dành thêm thời gian củng cố môn: ${focusSubjects.slice(0, 3).join(', ')}.`
        : '';
    teacherRemark = `Em ${studentName} có thái độ tự học tích cực và nắm được kiến thức nền tảng ${semesterPhrase} (độ chính xác trung bình ${overallAvgPercent}%, ${weeklyAttempts} lượt làm bài trong 7 ngày qua).${focusNote}`;
  } else {
    const focusNote =
      focusSubjects.length > 0
        ? ` Trọng tâm tuần tới là ôn chắc lại kiến thức nền ở: ${focusSubjects.slice(0, 3).join(', ')}.`
        : '';
    teacherRemark = `Em ${studentName} đã cố gắng thực hành ${totalCompletedAttempts} lượt bài tập ${semesterPhrase} (trung bình ${overallAvgPercent}%). Em nên sử dụng đầy đủ Gợi ý 3 bước và Bảng nháp điện tử khi làm bài để hiểu sâu bản chất thay vì làm vội.${focusNote}`;
  }

  const tips: string[] = [];
  if (srsDueCount !== null && srsDueCount > 0) {
    tips.push(
      `Dành 5 phút đầu buổi mở Thung lũng Rèn luyện để ôn dứt điểm ${srsDueCount} câu hỏi đến hạn nhắc lại (SRS 1–3–7–14 ngày).`,
    );
  } else {
    tips.push(
      'Duy trì khung giờ tự học ngắn 15–20 phút mỗi ngày theo Kế hoạch Tự học Hôm nay trên màn hình chính.',
    );
  }

  if (focusSubjects.length > 0) {
    tips.push(
      `Ưu tiên luyện theo từng Bài học SGK Kết nối tri thức ở môn ${focusSubjects[0]} và dùng Bảng nháp điện tử hoặc Gợi ý 3 bước khi gặp câu khó.`,
    );
  } else {
    tips.push(
      'Kết hợp xen kẽ 1 bài luyện tập SGK và 1 đề thi thử tổng hợp mỗi tuần để rèn kỹ năng phân bổ thời gian làm bài.',
    );
  }

  tips.push(
    'Khích lệ em giải thích lại bằng lời 1 câu hỏi vừa làm đúng hoặc vừa sửa sai — đây là cách ghi nhớ sâu và bền vững nhất cho học sinh lớp 4.',
  );

  return { teacherRemark, parentActionTips: tips };
}

export function buildLearningReportFromSessions(params: {
  studentName: string;
  className?: string;
  email?: string;
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  level: number;
  totalXp: number;
  studyDays: number;
  essayGradedCount?: number;
  essayPendingCount?: number;
  semester?: ReportSemesterFilter;
  semesterLookup?: SemesterLookupMaps;
  nowMs?: number;
}): LearningReportData {
  const nowMs = params.nowMs ?? Date.now();
  const semester: ReportSemesterFilter = params.semester ?? 'all';
  const semesterLabel = getSemesterFilterLabel(semester);
  const generatedAtIso = new Date(nowMs).toISOString();

  const completed = params.sessions.filter((s) => {
    if (s.status !== 'completed') return false;
    if (semester === 'all') return true;
    const resolved = resolveAttemptSemester(
      { targetId: s.targetId, targetType: s.mode, title: s.targetTitle },
      params.semesterLookup,
    );
    return matchesSemesterFilter(resolved, semester);
  });

  const weekly = completed.filter((s) => {
    const ts = Date.parse(s.updatedAtIso);
    return Number.isFinite(ts) && nowMs - ts <= SEVEN_DAYS_MS;
  });

  const weeklySeconds = weekly.reduce((sum, s) => sum + (s.elapsedSeconds || 0), 0);
  const overallAvgPercent =
    completed.length > 0
      ? Math.round(
          completed.reduce((sum, s) => sum + s.accuracyPercent, 0) / completed.length,
        )
      : 0;

  const subjectRows: LearningReportSubjectRow[] = SUBJECTS.map((sub) => {
    const subCompleted = completed.filter((s) => s.subjectId === sub.id);
    const attempts = subCompleted.length;
    const bestPercent =
      attempts > 0 ? Math.max(...subCompleted.map((s) => s.accuracyPercent)) : 0;
    const avgPercent =
      attempts > 0
        ? Math.round(
            subCompleted.reduce((sum, s) => sum + s.accuracyPercent, 0) / attempts,
          )
        : 0;
    return {
      subjectId: sub.id,
      subjectName: sub.name,
      attempts,
      bestPercent,
      avgPercent,
      statusLabel: getSubjectStatusLabel(attempts, avgPercent, bestPercent),
    };
  });

  const srsDueCount = Object.values(params.wrongBank).filter((rec) =>
    isRecordDueForSrs(rec, nowMs),
  ).length;

  const strongSubjects = subjectRows
    .filter((r) => r.attempts > 0 && r.avgPercent >= 80)
    .sort((a, b) => b.avgPercent - a.avgPercent)
    .map((r) => r.subjectName);

  const focusSubjects = subjectRows
    .filter((r) => (r.attempts > 0 && r.avgPercent < 75) || (completed.length >= 3 && r.attempts === 0))
    .sort((a, b) => a.avgPercent - b.avgPercent)
    .map((r) => r.subjectName);

  const { teacherRemark, parentActionTips } = buildPedagogicalSummary({
    studentName: params.studentName,
    semester,
    totalCompletedAttempts: completed.length,
    weeklyAttempts: weekly.length,
    overallAvgPercent,
    srsDueCount,
    strongSubjects,
    focusSubjects,
  });

  return {
    studentName: params.studentName,
    className: params.className?.trim() || 'Lớp 4',
    email: params.email?.trim() || '',
    generatedAtIso,
    generatedDateVi: formatDateVi(generatedAtIso),
    periodLabel: `Báo cáo tiến độ 7 ngày & tổng hợp 7 môn · ${semesterLabel}`,
    semester,
    semesterLabel,
    level: params.level,
    totalXp: params.totalXp,
    studyDays: params.studyDays,
    totalCompletedAttempts: completed.length,
    weeklyAttempts: weekly.length,
    weeklyMinutes: Math.max(0, Math.round(weeklySeconds / 60)),
    overallAvgPercent,
    srsDueCount,
    essayGradedCount: params.essayGradedCount ?? 0,
    essayPendingCount: params.essayPendingCount ?? 0,
    subjectRows,
    strongSubjects,
    focusSubjects,
    teacherRemark,
    parentActionTips,
  };
}

export function buildLearningReportFromAdminSnapshot(params: {
  studentName: string;
  className?: string;
  email: string;
  snapshot: AdminStudentProgressSnapshot;
  semester?: ReportSemesterFilter;
  semesterLookup?: SemesterLookupMaps;
  nowMs?: number;
}): LearningReportData {
  const nowMs = params.nowMs ?? Date.now();
  const semester: ReportSemesterFilter = params.semester ?? 'all';
  const semesterLabel = getSemesterFilterLabel(semester);
  const generatedAtIso = new Date(nowMs).toISOString();
  const { snapshot } = params;

  const completed = snapshot.attempts.filter((a) => {
    if (a.status !== 'completed') return false;
    if (semester === 'all') return true;
    const resolved = resolveAttemptSemester(
      { targetId: a.targetId, targetType: a.targetType, title: a.title },
      params.semesterLookup,
    );
    return matchesSemesterFilter(resolved, semester);
  });

  const weekly = completed.filter((a) => {
    const ts = Date.parse(a.updatedAtIso);
    return Number.isFinite(ts) && nowMs - ts <= SEVEN_DAYS_MS;
  });

  const weeklySeconds = weekly.reduce((sum, a) => sum + (a.elapsedSeconds || 0), 0);
  const overallAvgPercent =
    completed.length > 0
      ? Math.round(
          completed.reduce((sum, a) => sum + a.accuracyPercent, 0) / completed.length,
        )
      : 0;

  const progBySubject = new Map(
    snapshot.subjectProgress.map((p) => [p.subjectId, p]),
  );

  const subjectRows: LearningReportSubjectRow[] = SUBJECTS.map((sub) => {
    const prog = progBySubject.get(sub.id);
    const subAttempts = completed.filter((a) => a.subjectId === sub.id);
    const attempts =
      semester === 'all'
        ? Math.max(prog?.totalAttempts ?? 0, subAttempts.length)
        : subAttempts.length;
    const attemptBest =
      subAttempts.length > 0
        ? Math.max(...subAttempts.map((a) => a.accuracyPercent))
        : 0;
    const bestPercent =
      semester === 'all'
        ? Math.max(prog?.bestPercent ?? 0, attemptBest)
        : attemptBest;
    const avgPercent =
      subAttempts.length > 0
        ? Math.round(
            subAttempts.reduce((sum, a) => sum + a.accuracyPercent, 0) /
              subAttempts.length,
          )
        : semester === 'all'
          ? bestPercent
          : 0;
    return {
      subjectId: sub.id,
      subjectName: sub.name,
      attempts,
      bestPercent,
      avgPercent,
      statusLabel: getSubjectStatusLabel(attempts, avgPercent, bestPercent),
    };
  });

  const strongSubjects = subjectRows
    .filter((r) => r.attempts > 0 && r.avgPercent >= 80)
    .sort((a, b) => b.avgPercent - a.avgPercent)
    .map((r) => r.subjectName);

  const focusSubjects = subjectRows
    .filter(
      (r) =>
        (r.attempts > 0 && r.avgPercent < 75) ||
        (completed.length >= 3 && r.attempts === 0),
    )
    .sort((a, b) => a.avgPercent - b.avgPercent)
    .map((r) => r.subjectName);

  const essayGradedCount = snapshot.answers.filter(
    (a) => a.status === 'teacher_graded',
  ).length;
  const essayPendingCount = snapshot.answers.filter(
    (a) => a.status === 'submitted',
  ).length;

  const { teacherRemark, parentActionTips } = buildPedagogicalSummary({
    studentName: params.studentName,
    semester,
    totalCompletedAttempts: completed.length,
    weeklyAttempts: weekly.length,
    overallAvgPercent,
    srsDueCount: null,
    strongSubjects,
    focusSubjects,
  });

  return {
    studentName: params.studentName,
    className: params.className?.trim() || 'Lớp 4',
    email: params.email.trim(),
    generatedAtIso,
    generatedDateVi: formatDateVi(generatedAtIso),
    periodLabel: `Báo cáo học tập gửi Phụ huynh · ${semesterLabel} (Dữ liệu đồng bộ Cloud)`,
    semester,
    semesterLabel,
    level: snapshot.profile?.currentLevel ?? 1,
    totalXp: snapshot.profile?.totalXp ?? 0,
    studyDays: snapshot.profile?.activeStudyDates.length ?? 0,
    totalCompletedAttempts: completed.length,
    weeklyAttempts: weekly.length,
    weeklyMinutes: Math.max(0, Math.round(weeklySeconds / 60)),
    overallAvgPercent,
    srsDueCount: null,
    essayGradedCount,
    essayPendingCount,
    subjectRows,
    strongSubjects,
    focusSubjects,
    teacherRemark,
    parentActionTips,
  };
}
