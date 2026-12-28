export type MistakeReasonTagId =
  | 'missed_detail'
  | 'calc_error'
  | 'forgot_rule'
  | 'misread_question';

export interface MistakeReasonTagOption {
  id: MistakeReasonTagId;
  label: string;
}

export const MISTAKE_REASON_TAGS: readonly MistakeReasonTagOption[] = [
  { id: 'missed_detail', label: 'Đọc sót đề' },
  { id: 'calc_error', label: 'Tính nhầm' },
  { id: 'forgot_rule', label: 'Quên công thức / từ mới' },
  { id: 'misread_question', label: 'Hiểu nhầm câu hỏi' },
] as const;

const VALID_TAG_IDS = new Set<MistakeReasonTagId>(
  MISTAKE_REASON_TAGS.map((item) => item.id),
);

export const MISTAKE_NOTES_STORAGE_KEY = 'vqtt_mistake_notes_v1';
export const MAX_MISTAKE_NOTE_LENGTH = 400;

export interface MistakeNoteRecord {
  questionId: string;
  tags: MistakeReasonTagId[];
  note: string;
  updatedAtIso: string;
}

export type MistakeNoteMap = Record<string, MistakeNoteRecord>;

function sanitizeTags(tags: unknown): MistakeReasonTagId[] {
  if (!Array.isArray(tags)) return [];
  const seen = new Set<MistakeReasonTagId>();
  const clean: MistakeReasonTagId[] = [];
  for (const tag of tags) {
    if (typeof tag === 'string' && VALID_TAG_IDS.has(tag as MistakeReasonTagId)) {
      const typed = tag as MistakeReasonTagId;
      if (!seen.has(typed)) {
        seen.add(typed);
        clean.push(typed);
      }
    }
  }
  return clean;
}

function sanitizeNoteText(note: unknown): string {
  if (typeof note !== 'string') return '';
  return note.slice(0, MAX_MISTAKE_NOTE_LENGTH);
}

export function hasMistakeNoteContent(record?: MistakeNoteRecord | null): boolean {
  if (!record) return false;
  return record.tags.length > 0 || record.note.trim().length > 0;
}

export function formatMistakeReasonLabels(tags: MistakeReasonTagId[]): string[] {
  const byId = new Map<MistakeReasonTagId, string>(
    MISTAKE_REASON_TAGS.map((item) => [item.id, item.label]),
  );
  return tags
    .map((id) => byId.get(id))
    .filter((label): label is string => Boolean(label));
}

export function loadMistakeNotes(): MistakeNoteMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MISTAKE_NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: MistakeNoteMap = {};
    for (const [questionId, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!questionId || !value || typeof value !== 'object') continue;
      const candidate = value as Partial<MistakeNoteRecord>;
      const record: MistakeNoteRecord = {
        questionId,
        tags: sanitizeTags(candidate.tags),
        note: sanitizeNoteText(candidate.note),
        updatedAtIso:
          typeof candidate.updatedAtIso === 'string' && candidate.updatedAtIso
            ? candidate.updatedAtIso
            : new Date().toISOString(),
      };
      if (hasMistakeNoteContent(record)) {
        result[questionId] = record;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveMistakeNotes(map: MistakeNoteMap): void {
  if (typeof window === 'undefined') return;
  try {
    const cleanMap: MistakeNoteMap = {};
    for (const [questionId, record] of Object.entries(map)) {
      if (hasMistakeNoteContent(record)) {
        cleanMap[questionId] = {
          questionId,
          tags: sanitizeTags(record.tags),
          note: sanitizeNoteText(record.note),
          updatedAtIso: record.updatedAtIso,
        };
      }
    }
    window.localStorage.setItem(MISTAKE_NOTES_STORAGE_KEY, JSON.stringify(cleanMap));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function upsertMistakeNote(
  map: MistakeNoteMap,
  questionId: string,
  patch: { tags?: MistakeReasonTagId[]; note?: string },
  nowIso: string = new Date().toISOString(),
): MistakeNoteMap {
  if (!questionId) return map;
  const existing = map[questionId];
  const nextTags =
    patch.tags !== undefined ? sanitizeTags(patch.tags) : existing?.tags ?? [];
  const nextNote =
    patch.note !== undefined ? sanitizeNoteText(patch.note) : existing?.note ?? '';

  const nextRecord: MistakeNoteRecord = {
    questionId,
    tags: nextTags,
    note: nextNote,
    updatedAtIso: nowIso,
  };

  if (!hasMistakeNoteContent(nextRecord)) {
    if (!existing) return map;
    const copy = { ...map };
    delete copy[questionId];
    return copy;
  }

  return {
    ...map,
    [questionId]: nextRecord,
  };
}

export function toggleMistakeReasonTag(
  map: MistakeNoteMap,
  questionId: string,
  tagId: MistakeReasonTagId,
  nowIso: string = new Date().toISOString(),
): MistakeNoteMap {
  if (!questionId || !VALID_TAG_IDS.has(tagId)) return map;
  const existingTags = map[questionId]?.tags ?? [];
  const hasTag = existingTags.includes(tagId);
  const nextTags = hasTag
    ? existingTags.filter((id) => id !== tagId)
    : [...existingTags, tagId];
  return upsertMistakeNote(map, questionId, { tags: nextTags }, nowIso);
}

export function clearMistakeNote(
  map: MistakeNoteMap,
  questionId: string,
): MistakeNoteMap {
  if (!map[questionId]) return map;
  const copy = { ...map };
  delete copy[questionId];
  return copy;
}
