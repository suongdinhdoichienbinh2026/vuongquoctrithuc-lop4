import { EXAMS, LESSONS, TOPICS } from '../data/curriculumMeta';
import { ExamMeta, LessonMeta, SemesterId, TopicMeta } from '../types/curriculum';

export type ReportSemesterFilter = 'all' | SemesterId;
export type ResolvedAttemptSemester = SemesterId | 'unknown';

export interface SemesterLookupMaps {
  examSemesterById: Map<string, SemesterId>;
  topicSemesterById: Map<string, SemesterId>;
  lessonSemesterById: Map<string, SemesterId>;
}

let cachedBaselineLookup: SemesterLookupMaps | null = null;

function getBaselineLookup(): SemesterLookupMaps {
  if (cachedBaselineLookup) return cachedBaselineLookup;
  const examSemesterById = new Map<string, SemesterId>();
  const topicSemesterById = new Map<string, SemesterId>();
  const lessonSemesterById = new Map<string, SemesterId>();

  for (const e of EXAMS) {
    if (e.semester === 'hk1' || e.semester === 'hk2') {
      examSemesterById.set(e.id, e.semester);
    }
  }
  for (const t of TOPICS) {
    if (t.semester === 'hk1' || t.semester === 'hk2') {
      topicSemesterById.set(t.id, t.semester);
    }
  }
  for (const l of LESSONS) {
    if (l.semester === 'hk1' || l.semester === 'hk2') {
      lessonSemesterById.set(l.id, l.semester);
    }
  }

  cachedBaselineLookup = {
    examSemesterById,
    topicSemesterById,
    lessonSemesterById,
  };
  return cachedBaselineLookup;
}

/**
 * Builds combined baseline + live cloud lookup maps for resolving an attempt's semester.
 */
export function buildSemesterLookupMaps(params?: {
  exams?: ExamMeta[];
  topics?: TopicMeta[];
  lessons?: LessonMeta[];
}): SemesterLookupMaps {
  const base = getBaselineLookup();
  if (!params) return base;

  const examSemesterById = new Map(base.examSemesterById);
  const topicSemesterById = new Map(base.topicSemesterById);
  const lessonSemesterById = new Map(base.lessonSemesterById);

  for (const e of params.exams ?? []) {
    if (e.semester === 'hk1' || e.semester === 'hk2') {
      examSemesterById.set(e.id, e.semester);
    }
  }
  for (const t of params.topics ?? []) {
    if (t.semester === 'hk1' || t.semester === 'hk2') {
      topicSemesterById.set(t.id, t.semester);
    }
  }
  for (const l of params.lessons ?? []) {
    if (l.semester === 'hk1' || l.semester === 'hk2') {
      lessonSemesterById.set(l.id, l.semester);
    }
  }

  return { examSemesterById, topicSemesterById, lessonSemesterById };
}

export function getSemesterFilterLabel(filter: ReportSemesterFilter): string {
  if (filter === 'hk1') return 'Học kỳ 1';
  if (filter === 'hk2') return 'Học kỳ 2';
  return 'Cả năm (HK1 + HK2)';
}

export function getSemesterShortLabel(semester: ResolvedAttemptSemester): string | null {
  if (semester === 'hk1') return 'HK1';
  if (semester === 'hk2') return 'HK2';
  return null;
}

const HK1_TEXT_PATTERN =
  /(?:^|[\s_\-(/])(?:hk\s*1|học\s*k[ỳì]\s*1|hoc\s*k[yi]\s*1|giữa\s*k[ỳì]\s*1|cuối\s*k[ỳì]\s*1|k[ỳì]\s*1|semester\s*1)(?:$|[\s_\-)/.,:])/i;
const HK2_TEXT_PATTERN =
  /(?:^|[\s_\-(/])(?:hk\s*2|học\s*k[ỳì]\s*2|hoc\s*k[yi]\s*2|giữa\s*k[ỳì]\s*2|cuối\s*k[ỳì]\s*2|k[ỳì]\s*2|semester\s*2)(?:$|[\s_\-)/.,:])/i;

/**
 * Deterministically classifies a student practice/exam attempt into HK1, HK2, or unknown.
 * Priority:
 * 1. Exact ID match against curriculum metadata (exams, lessons, topics — baseline + cloud).
 * 2. Explicit semester keywords in targetId or title (`HK1`/`HK2`, `Học kỳ 1`/`Học kỳ 2`).
 * 3. Grade 4 unit / week ranges (`Unit 1–10` -> HK1, `Unit 11–20` -> HK2; `Tuần 1–18` -> HK1, `Tuần 19–35` -> HK2).
 */
export function resolveAttemptSemester(
  input: {
    targetId?: string;
    targetType?: string;
    title?: string;
  },
  lookup?: SemesterLookupMaps,
): ResolvedAttemptSemester {
  const maps = lookup ?? getBaselineLookup();
  const targetId = (input.targetId ?? '').trim();

  if (targetId) {
    if (input.targetType === 'exam') {
      const fromExam = maps.examSemesterById.get(targetId);
      if (fromExam) return fromExam;
    } else if (input.targetType === 'lesson') {
      const fromLesson = maps.lessonSemesterById.get(targetId);
      if (fromLesson) return fromLesson;
    } else if (input.targetType === 'topic') {
      const fromTopic = maps.topicSemesterById.get(targetId);
      if (fromTopic) return fromTopic;
    }

    const fallbackMatch =
      maps.examSemesterById.get(targetId) ??
      maps.lessonSemesterById.get(targetId) ??
      maps.topicSemesterById.get(targetId);
    if (fallbackMatch) return fallbackMatch;
  }

  const combined = `${targetId} ${input.title ?? ''}`.trim();
  if (!combined) return 'unknown';

  const hasHk1 = HK1_TEXT_PATTERN.test(combined);
  const hasHk2 = HK2_TEXT_PATTERN.test(combined);
  if (hasHk1 && !hasHk2) return 'hk1';
  if (hasHk2 && !hasHk1) return 'hk2';

  const unitMatch = /\bunit\s*(\d{1,2})\b/i.exec(combined);
  if (unitMatch) {
    const unitNum = Number(unitMatch[1]);
    if (unitNum >= 1 && unitNum <= 10) return 'hk1';
    if (unitNum >= 11 && unitNum <= 20) return 'hk2';
  }

  const weekMatch = /\btuần\s*(\d{1,2})\b/i.exec(combined);
  if (weekMatch) {
    const weekNum = Number(weekMatch[1]);
    if (weekNum >= 1 && weekNum <= 18) return 'hk1';
    if (weekNum >= 19 && weekNum <= 35) return 'hk2';
  }

  return 'unknown';
}

export function matchesSemesterFilter(
  resolved: ResolvedAttemptSemester,
  filter: ReportSemesterFilter,
): boolean {
  if (filter === 'all') return true;
  return resolved === filter;
}
