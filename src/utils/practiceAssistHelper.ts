import { MistakeNoteMap, hasMistakeNoteContent } from './mistakeNotes';

export type PracticeTextScale = 'normal' | 'large';
export type ValleySortMode = 'default' | 'most_missed' | 'newest';

export interface ValleyLocalPrefs {
  sprintSize: 5 | 10;
  sortMode: ValleySortMode;
}

export const PRACTICE_TEXT_SCALE_STORAGE_KEY = 'vqtt_practice_text_scale_v1';
export const VALLEY_PREFS_STORAGE_KEY = 'vqtt_valley_prefs_v1';

export type EliminatedOptionsMap = Record<string, string[]>;

export function loadPracticeTextScale(): PracticeTextScale {
  if (typeof window === 'undefined') return 'normal';
  try {
    return window.localStorage.getItem(PRACTICE_TEXT_SCALE_STORAGE_KEY) === 'large'
      ? 'large'
      : 'normal';
  } catch {
    return 'normal';
  }
}

export function savePracticeTextScale(scale: PracticeTextScale): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PRACTICE_TEXT_SCALE_STORAGE_KEY, scale);
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function loadValleyPrefs(): ValleyLocalPrefs {
  const defaults: ValleyLocalPrefs = { sprintSize: 10, sortMode: 'default' };
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(VALLEY_PREFS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<ValleyLocalPrefs>;
    const sprintSize: 5 | 10 = parsed.sprintSize === 5 ? 5 : 10;
    const sortMode: ValleySortMode =
      parsed.sortMode === 'most_missed' || parsed.sortMode === 'newest'
        ? parsed.sortMode
        : 'default';
    return { sprintSize, sortMode };
  } catch {
    return defaults;
  }
}

export function saveValleyPrefs(prefs: ValleyLocalPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(VALLEY_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function toggleEliminatedOption(
  map: EliminatedOptionsMap,
  questionId: string,
  optionId: string,
): EliminatedOptionsMap {
  if (!questionId || !optionId) return map;
  const current = map[questionId] ?? [];
  const exists = current.includes(optionId);
  const nextList = exists
    ? current.filter((id) => id !== optionId)
    : [...current, optionId];
  if (nextList.length === 0) {
    if (!map[questionId]) return map;
    const copy = { ...map };
    delete copy[questionId];
    return copy;
  }
  return {
    ...map,
    [questionId]: nextList,
  };
}

export function uneliminateOption(
  map: EliminatedOptionsMap,
  questionId: string,
  optionId: string,
): EliminatedOptionsMap {
  const current = map[questionId];
  if (!current || !current.includes(optionId)) return map;
  const nextList = current.filter((id) => id !== optionId);
  if (nextList.length === 0) {
    const copy = { ...map };
    delete copy[questionId];
    return copy;
  }
  return {
    ...map,
    [questionId]: nextList,
  };
}

export type HorizontalSwipeDirection = 'left' | 'right' | null;

/**
 * Safely detects intentional horizontal swipes on touch devices without
 * interfering with vertical scrolling or slow drag gestures.
 */
export function detectHorizontalSwipe(
  dx: number,
  dy: number,
  elapsedMs: number,
): HorizontalSwipeDirection {
  if (elapsedMs <= 0 || elapsedMs > 700) return null;
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);
  if (absX < 68) return null;
  if (absX < absY * 1.85) return null;
  return dx < 0 ? 'left' : 'right';
}

export function buildTargetedRetryIds(
  orderedItems: ReadonlyArray<{ questionId: string; status: 'correct' | 'partial' | 'wrong' }>,
  mode: 'wrong' | 'flagged' | 'noted',
  flaggedSet: ReadonlySet<string>,
  mistakeNotes: MistakeNoteMap,
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of orderedItems) {
    if (!item.questionId || seen.has(item.questionId)) continue;
    const matches =
      mode === 'wrong'
        ? item.status !== 'correct'
        : mode === 'flagged'
          ? flaggedSet.has(item.questionId)
          : hasMistakeNoteContent(mistakeNotes[item.questionId]);
    if (matches) {
      seen.add(item.questionId);
      result.push(item.questionId);
    }
  }
  return result;
}

export interface SortableValleyEntry {
  record: {
    wrongCount: number;
    lastWrongAtIso: string;
  };
}

export function sortValleyLessonEntries<T extends SortableValleyEntry>(
  entries: readonly T[],
  sortMode: ValleySortMode,
): T[] {
  if (sortMode === 'default' || entries.length <= 1) {
    return [...entries];
  }
  return [...entries].sort((a, b) => {
    if (sortMode === 'most_missed') {
      const diff = b.record.wrongCount - a.record.wrongCount;
      if (diff !== 0) return diff;
      return b.record.lastWrongAtIso.localeCompare(a.record.lastWrongAtIso);
    }
    const timeDiff = b.record.lastWrongAtIso.localeCompare(a.record.lastWrongAtIso);
    if (timeDiff !== 0) return timeDiff;
    return b.record.wrongCount - a.record.wrongCount;
  });
}
