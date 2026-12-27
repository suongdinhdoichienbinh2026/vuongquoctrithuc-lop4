import { ExamMeta, Question, ViolympicLevelId } from '../types/curriculum';

export type ViolympicLevelFilter = 'all' | ViolympicLevelId;

export interface ViolympicLevelDefinition {
  id: ViolympicLevelId;
  label: string;
  shortLabel: string;
  sectionTitle: string;
  description: string;
}

export const VIOLYMPIC_LEVEL_DEFS: readonly ViolympicLevelDefinition[] = [
  {
    id: 'cap_truong',
    label: 'Cấp trường',
    shortLabel: 'Cấp trường',
    sectionTitle: 'Cấp trường (Vòng trường & Vòng 7)',
    description: 'Ôn luyện các đề thi Violympic Vòng cấp trường và Vòng 7 cấp trường.',
  },
  {
    id: 'cap_phuong_xa',
    label: 'Cấp Phường/xã',
    shortLabel: 'Cấp Phường/xã',
    sectionTitle: 'Cấp Phường/xã (Vòng 8)',
    description: 'Ôn luyện bộ đề Violympic Vòng 8 cấp Phường/xã.',
  },
  {
    id: 'cap_tinh_tp',
    label: 'Cấp Tỉnh/TP',
    shortLabel: 'Cấp Tỉnh/TP',
    sectionTitle: 'Cấp Tỉnh / Thành phố',
    description: 'Ôn luyện bộ đề Violympic cấp Tỉnh / Thành phố.',
  },
  {
    id: 'cap_quoc_gia',
    label: 'Cấp Quốc gia',
    shortLabel: 'Cấp Quốc gia',
    sectionTitle: 'Cấp Quốc gia',
    description: 'Ôn luyện bộ đề Violympic cấp Quốc gia.',
  },
] as const;

const LEVEL_DEF_MAP = new Map<ViolympicLevelId, ViolympicLevelDefinition>(
  VIOLYMPIC_LEVEL_DEFS.map((def) => [def.id, def]),
);

export function getViolympicLevelDef(levelId: ViolympicLevelId): ViolympicLevelDefinition {
  return LEVEL_DEF_MAP.get(levelId) ?? VIOLYMPIC_LEVEL_DEFS[0];
}

export function getViolympicLevelFilterLabel(filter: ViolympicLevelFilter): string {
  if (filter === 'all') return 'Tất cả các cấp';
  return getViolympicLevelDef(filter).label;
}

/**
 * Infers a Violympic competition level from an exam ID or title when explicit metadata is absent.
 */
export function inferViolympicLevelFromText(text: string): ViolympicLevelId {
  const normalized = text.toLowerCase();
  if (/quốc\s*gia|quoc_gia|v10\b|vòng\s*10\b|vio_v10/.test(normalized)) {
    return 'cap_quoc_gia';
  }
  if (/cấp\s*tỉnh|thành\s*phố|tinh_tp|v9\b|vòng\s*9\b|vio_v9/.test(normalized)) {
    return 'cap_tinh_tp';
  }
  if (/phường|cấp\s*xã|cap_xa|cap_phuong|v8\b|vòng\s*8\b|vio_v8/.test(normalized)) {
    return 'cap_phuong_xa';
  }
  return 'cap_truong';
}

export function resolveViolympicExamLevel(
  exam: Pick<ExamMeta, 'id' | 'code' | 'title' | 'violympicLevel'>,
): ViolympicLevelId {
  if (exam.violympicLevel) return exam.violympicLevel;
  return inferViolympicLevelFromText(`${exam.id} ${exam.code} ${exam.title}`);
}

export function buildViolympicExamLevelMap(exams: ExamMeta[]): Map<string, ViolympicLevelId> {
  const map = new Map<string, ViolympicLevelId>();
  for (const ex of exams) {
    if (ex.subjectId !== 'toan_violympic') continue;
    map.set(ex.id, resolveViolympicExamLevel(ex));
  }
  return map;
}

export function resolveViolympicQuestionLevels(
  q: Pick<Question, 'id' | 'examIds'>,
  examLevelById?: Map<string, ViolympicLevelId>,
): ViolympicLevelId[] {
  const levels = new Set<ViolympicLevelId>();
  for (const examId of q.examIds) {
    const mapped = examLevelById?.get(examId);
    levels.add(mapped ?? inferViolympicLevelFromText(examId));
  }
  if (levels.size === 0) {
    levels.add(inferViolympicLevelFromText(q.id));
  }
  return Array.from(levels);
}

export function questionMatchesViolympicLevel(
  q: Pick<Question, 'id' | 'examIds'>,
  filter: ViolympicLevelFilter,
  examLevelById?: Map<string, ViolympicLevelId>,
): boolean {
  if (filter === 'all') return true;
  return resolveViolympicQuestionLevels(q, examLevelById).includes(filter);
}

export function getAvailableViolympicLevels(exams: ExamMeta[]): ViolympicLevelDefinition[] {
  const present = new Set<ViolympicLevelId>();
  for (const ex of exams) {
    if (ex.subjectId !== 'toan_violympic') continue;
    present.add(resolveViolympicExamLevel(ex));
  }
  return VIOLYMPIC_LEVEL_DEFS.filter((def) => present.has(def.id));
}

export function buildViolympicScopedTargetId(
  baseId: string,
  level: ViolympicLevelFilter,
): string {
  return level === 'all' ? baseId : `${baseId}__${level}`;
}
