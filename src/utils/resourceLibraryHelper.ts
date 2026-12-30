import { LearningResourceRecord } from '../firebase/learningResourceService';
import { MathSimulationMeta } from '../firebase/simulationService';
import { matchesVietnameseQuery } from './catalogSmartHelper';
import { extractCrosswordLetters, stripVietnameseAccents } from './crosswordEngine';

export type ResourceLibrarySortOption = 'default' | 'todo_first';

const RECENT_RESOURCE_STORAGE_KEY = 'edu_recent_learning_resource_v1';
const RECENT_SIMULATION_STORAGE_KEY = 'edu_recent_math_simulation_v1';
const BOOKMARKED_RESOURCES_STORAGE_KEY = 'edu_bookmarked_learning_resources_v1';
const RESOURCE_NOTES_STORAGE_KEY = 'edu_learning_resource_notes_v1';
const CROSSWORD_DRAFTS_STORAGE_KEY = 'edu_crossword_drafts_v1';
const CROSSWORD_BEST_TIMES_STORAGE_KEY = 'edu_crossword_best_times_v1';

export const RESOURCE_META_CHANGE_EVENT = 'vqtt_resource_meta_changed';

function notifyResourceMetaChanged(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new Event(RESOURCE_META_CHANGE_EVENT));
  } catch {
    // Ignore event dispatch errors in restricted environments
  }
}

interface RecentEntryMap {
  [subjectId: string]: {
    id: string;
    openedAtMs: number;
  };
}

function readJsonStorage<T>(storageKey: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    if (parsed === null || parsed === undefined) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(storageKey: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

function readRecentMap(storageKey: string): RecentEntryMap {
  const parsed = readJsonStorage<unknown>(storageKey, {});
  return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
    ? (parsed as RecentEntryMap)
    : {};
}

function writeRecentMap(storageKey: string, map: RecentEntryMap): void {
  writeJsonStorage(storageKey, map);
}

export function recordRecentLearningResource(subjectId: string, resourceId: string): void {
  if (!subjectId || !resourceId) return;
  const map = readRecentMap(RECENT_RESOURCE_STORAGE_KEY);
  map[subjectId] = { id: resourceId, openedAtMs: Date.now() };
  writeRecentMap(RECENT_RESOURCE_STORAGE_KEY, map);
  notifyResourceMetaChanged();
}

export function getRecentLearningResourceId(subjectId: string): string | null {
  if (!subjectId) return null;
  const map = readRecentMap(RECENT_RESOURCE_STORAGE_KEY);
  return map[subjectId]?.id ?? null;
}

export function recordRecentMathSimulation(subjectId: string, simulationId: string): void {
  if (!subjectId || !simulationId) return;
  const map = readRecentMap(RECENT_SIMULATION_STORAGE_KEY);
  map[subjectId] = { id: simulationId, openedAtMs: Date.now() };
  writeRecentMap(RECENT_SIMULATION_STORAGE_KEY, map);
}

export function getRecentMathSimulationId(subjectId: string): string | null {
  if (!subjectId) return null;
  const map = readRecentMap(RECENT_SIMULATION_STORAGE_KEY);
  return map[subjectId]?.id ?? null;
}

// ============================================================================
// Bookmarks (100% Client-Side localStorage — 0 Firestore Reads/Writes)
// ============================================================================

export function getBookmarkedLearningResourceIds(): string[] {
  const raw = readJsonStorage<unknown>(BOOKMARKED_RESOURCES_STORAGE_KEY, []);
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
}

export function isLearningResourceBookmarked(resourceId: string): boolean {
  if (!resourceId) return false;
  return getBookmarkedLearningResourceIds().includes(resourceId);
}

export function toggleBookmarkedLearningResource(resourceId: string): boolean {
  if (!resourceId) return false;
  const current = getBookmarkedLearningResourceIds();
  const exists = current.includes(resourceId);
  const next = exists
    ? current.filter((id) => id !== resourceId)
    : [resourceId, ...current.filter((id) => id !== resourceId)].slice(0, 250);
  writeJsonStorage(BOOKMARKED_RESOURCES_STORAGE_KEY, next);
  notifyResourceMetaChanged();
  return !exists;
}

// ============================================================================
// Personal Study Notes (100% Client-Side localStorage — 0 Firestore Reads/Writes)
// ============================================================================

interface StoredResourceNoteEntry {
  text: string;
  updatedAtMs: number;
}

type StoredResourceNoteMap = Record<string, StoredResourceNoteEntry>;

function readResourceNotesMap(): StoredResourceNoteMap {
  const raw = readJsonStorage<unknown>(RESOURCE_NOTES_STORAGE_KEY, {});
  return raw && typeof raw === 'object' && !Array.isArray(raw)
    ? (raw as StoredResourceNoteMap)
    : {};
}

export function getLearningResourceNote(resourceId: string): string {
  if (!resourceId) return '';
  const map = readResourceNotesMap();
  const entry = map[resourceId];
  return typeof entry?.text === 'string' ? entry.text : '';
}

export function getAllLearningResourceNoteIds(): Set<string> {
  const map = readResourceNotesMap();
  const ids = new Set<string>();
  for (const [id, entry] of Object.entries(map)) {
    if (typeof entry?.text === 'string' && entry.text.trim().length > 0) {
      ids.add(id);
    }
  }
  return ids;
}

export function saveLearningResourceNote(resourceId: string, rawText: string): string {
  if (!resourceId) return '';
  const cleaned = rawText.slice(0, 600);
  const trimmed = cleaned.trim();
  const map = readResourceNotesMap();
  if (!trimmed) {
    delete map[resourceId];
  } else {
    map[resourceId] = { text: cleaned, updatedAtMs: Date.now() };
    // Keep at most 120 most recently updated notes to stay lightweight in localStorage
    const entries = Object.entries(map);
    if (entries.length > 120) {
      entries.sort((a, b) => (b[1]?.updatedAtMs ?? 0) - (a[1]?.updatedAtMs ?? 0));
      const trimmedMap: StoredResourceNoteMap = {};
      for (const [k, v] of entries.slice(0, 120)) {
        trimmedMap[k] = v;
      }
      writeJsonStorage(RESOURCE_NOTES_STORAGE_KEY, trimmedMap);
      notifyResourceMetaChanged();
      return cleaned;
    }
  }
  writeJsonStorage(RESOURCE_NOTES_STORAGE_KEY, map);
  notifyResourceMetaChanged();
  return cleaned;
}

// ============================================================================
// Crossword Draft Auto-Save & Best Time (100% localStorage — 0 Firestore R/W)
// ============================================================================

export interface CrosswordDraftRecord {
  rowSignature: string;
  answers: string[][];
  solvedRows: boolean[];
  hintsUsed: number;
  elapsedSeconds: number;
  updatedAtMs: number;
}

export interface CrosswordDraftProgressSummary {
  solvedCount: number;
  totalRows: number;
  filledCells: number;
}

type CrosswordDraftMap = Record<string, CrosswordDraftRecord>;

export function buildCrosswordRowSignature(rowLengths: number[]): string {
  return rowLengths.map((len) => Math.max(0, Math.round(len))).join(',');
}

function readCrosswordDraftsMap(): CrosswordDraftMap {
  const raw = readJsonStorage<unknown>(CROSSWORD_DRAFTS_STORAGE_KEY, {});
  return raw && typeof raw === 'object' && !Array.isArray(raw)
    ? (raw as CrosswordDraftMap)
    : {};
}

export function saveCrosswordDraft(resourceId: string, draft: CrosswordDraftRecord): void {
  if (!resourceId || !draft.rowSignature) return;
  const map = readCrosswordDraftsMap();
  map[resourceId] = { ...draft, updatedAtMs: Date.now() };
  const entries = Object.entries(map);
  if (entries.length > 30) {
    entries.sort((a, b) => (b[1]?.updatedAtMs ?? 0) - (a[1]?.updatedAtMs ?? 0));
    const bounded: CrosswordDraftMap = {};
    for (const [k, v] of entries.slice(0, 30)) {
      bounded[k] = v;
    }
    writeJsonStorage(CROSSWORD_DRAFTS_STORAGE_KEY, bounded);
    notifyResourceMetaChanged();
    return;
  }
  writeJsonStorage(CROSSWORD_DRAFTS_STORAGE_KEY, map);
  notifyResourceMetaChanged();
}

export function loadCrosswordDraft(
  resourceId: string,
  expectedRowSignature: string,
): CrosswordDraftRecord | null {
  if (!resourceId || !expectedRowSignature) return null;
  const map = readCrosswordDraftsMap();
  const entry = map[resourceId];
  if (!entry || entry.rowSignature !== expectedRowSignature) return null;
  if (!Array.isArray(entry.answers) || !Array.isArray(entry.solvedRows)) return null;
  return entry;
}

export function clearCrosswordDraft(resourceId: string): void {
  if (!resourceId) return;
  const map = readCrosswordDraftsMap();
  if (!(resourceId in map)) return;
  delete map[resourceId];
  writeJsonStorage(CROSSWORD_DRAFTS_STORAGE_KEY, map);
  notifyResourceMetaChanged();
}

export function getCrosswordDraftProgressSummary(
  resourceId: string,
  expectedRowLengths?: number[],
): CrosswordDraftProgressSummary | null {
  if (!resourceId) return null;
  const map = readCrosswordDraftsMap();
  const entry = map[resourceId];
  if (!entry || !Array.isArray(entry.answers) || !Array.isArray(entry.solvedRows)) return null;
  if (expectedRowLengths && expectedRowLengths.length > 0) {
    const sig = buildCrosswordRowSignature(expectedRowLengths);
    if (entry.rowSignature !== sig) return null;
  }
  const totalRows = entry.solvedRows.length;
  if (totalRows === 0) return null;
  const solvedCount = entry.solvedRows.filter(Boolean).length;
  let filledCells = 0;
  for (const row of entry.answers) {
    if (!Array.isArray(row)) continue;
    for (const cell of row) {
      if (typeof cell === 'string' && cell.trim().length > 0) {
        filledCells += 1;
      }
    }
  }
  if (solvedCount === 0 && filledCells === 0) return null;
  if (solvedCount >= totalRows) return null;
  return { solvedCount, totalRows, filledCells };
}

interface CrosswordBestTimeEntry {
  bestSeconds: number;
  hintsUsed: number;
  achievedAtMs: number;
}

type CrosswordBestTimeMap = Record<string, CrosswordBestTimeEntry>;

function readCrosswordBestTimesMap(): CrosswordBestTimeMap {
  const raw = readJsonStorage<unknown>(CROSSWORD_BEST_TIMES_STORAGE_KEY, {});
  return raw && typeof raw === 'object' && !Array.isArray(raw)
    ? (raw as CrosswordBestTimeMap)
    : {};
}

export function getCrosswordBestTime(resourceId: string): number | null {
  if (!resourceId) return null;
  const map = readCrosswordBestTimesMap();
  const best = map[resourceId]?.bestSeconds;
  return typeof best === 'number' && Number.isFinite(best) && best > 0 ? best : null;
}

export function recordCrosswordBestTime(
  resourceId: string,
  elapsedSeconds: number,
  hintsUsed: number,
): { bestSeconds: number; isNewBest: boolean } {
  const safeSeconds = Math.max(1, Math.round(elapsedSeconds));
  if (!resourceId) return { bestSeconds: safeSeconds, isNewBest: false };
  const map = readCrosswordBestTimesMap();
  const prev = map[resourceId];
  const isNewBest = !prev || safeSeconds < prev.bestSeconds;
  if (isNewBest) {
    map[resourceId] = {
      bestSeconds: safeSeconds,
      hintsUsed: Math.max(0, Math.round(hintsUsed)),
      achievedAtMs: Date.now(),
    };
    const entries = Object.entries(map);
    if (entries.length > 80) {
      entries.sort((a, b) => (b[1]?.achievedAtMs ?? 0) - (a[1]?.achievedAtMs ?? 0));
      const bounded: CrosswordBestTimeMap = {};
      for (const [k, v] of entries.slice(0, 80)) {
        bounded[k] = v;
      }
      writeJsonStorage(CROSSWORD_BEST_TIMES_STORAGE_KEY, bounded);
    } else {
      writeJsonStorage(CROSSWORD_BEST_TIMES_STORAGE_KEY, map);
    }
  }
  return {
    bestSeconds: isNewBest ? safeSeconds : prev.bestSeconds,
    isNewBest,
  };
}

export function formatDurationMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Converts a full typed word/phrase (e.g. "Số chẵn" or "SO CHAN") into a fixed-length
 * array of cell letters for smooth mobile/tablet crossword row entry.
 */
export function applyWordStringToCrosswordRow(
  rawWord: string,
  rowLength: number,
  stripAccents: boolean,
): string[] {
  const safeLen = Math.max(0, Math.round(rowLength));
  const letters = extractCrosswordLetters(rawWord)
    .map((ch) => (stripAccents ? stripVietnameseAccents(ch) : ch))
    .slice(0, safeLen);
  const out = Array<string>(safeLen).fill('');
  for (let i = 0; i < letters.length; i += 1) {
    out[i] = letters[i];
  }
  return out;
}

/**
 * Vietnamese diacritic-insensitive search across resource title, topic, description, and lesson number.
 * Example: "phan so", "bai 12", or "12" matches "Bài 12: Khái niệm phân số".
 */
export function matchesLearningResourceSearch(
  res: LearningResourceRecord,
  rawQuery: string,
): boolean {
  const trimmed = rawQuery.trim();
  if (!trimmed) return true;
  if (
    matchesVietnameseQuery(res.title, trimmed) ||
    matchesVietnameseQuery(res.topicTitle, trimmed) ||
    matchesVietnameseQuery(res.description, trimmed)
  ) {
    return true;
  }
  if (res.lessonNumber > 0) {
    const lessonText = `Bài ${res.lessonNumber}`;
    if (matchesVietnameseQuery(lessonText, trimmed)) return true;
  }
  return false;
}

/**
 * Vietnamese diacritic-insensitive search across math simulation title, topic, description, and lesson number.
 */
export function matchesMathSimulationSearch(
  sim: MathSimulationMeta,
  rawQuery: string,
): boolean {
  const trimmed = rawQuery.trim();
  if (!trimmed) return true;
  if (
    matchesVietnameseQuery(sim.title, trimmed) ||
    matchesVietnameseQuery(sim.topicTitle, trimmed) ||
    matchesVietnameseQuery(sim.description, trimmed)
  ) {
    return true;
  }
  if (sim.lessonNumber > 0) {
    const lessonText = `Bài ${sim.lessonNumber}`;
    if (matchesVietnameseQuery(lessonText, trimmed)) return true;
  }
  return false;
}

export interface LibraryQuickSuggestion<T> {
  kind: 'recent' | 'next_todo' | 'in_progress';
  kicker: string;
  item: T;
}

/**
 * Pure client-side quick suggestion for Learning Resources or Math Simulations (0 server reads/writes).
 * Priority:
 *  1. Any unlocked unfinished item with active local draft progress (e.g. half-solved crossword)
 *  2. Most recently opened item in this subject (if unlocked & present in current scope and still unfinished)
 *  3. First unlocked unfinished item in the current scope
 *  4. Most recently opened unlocked item (when everything in scope is already done)
 */
export function pickLibraryQuickSuggestion<T extends { id: string }>(params: {
  items: T[];
  recentId: string | null;
  isLocked?: (item: T) => boolean;
  isCompleted: (id: string) => boolean;
  getInProgressLabel?: (item: T) => string | null;
}): LibraryQuickSuggestion<T> | null {
  const { items, recentId, isLocked = () => false, isCompleted, getInProgressLabel } = params;
  const unlocked = items.filter((item) => !isLocked(item));
  if (unlocked.length === 0) return null;

  if (getInProgressLabel) {
    for (const item of unlocked) {
      if (isCompleted(item.id)) continue;
      const progressLabel = getInProgressLabel(item);
      if (progressLabel) {
        return {
          kind: 'in_progress',
          kicker: `Tiếp tục giải dở · ${progressLabel}`,
          item,
        };
      }
    }
  }

  const recentItem = recentId ? unlocked.find((item) => item.id === recentId) ?? null : null;
  const firstTodo = unlocked.find((item) => !isCompleted(item.id)) ?? null;

  // If the student recently opened an item that isn't completed yet, resume it immediately
  if (recentItem && !isCompleted(recentItem.id)) {
    return {
      kind: 'recent',
      kicker: 'Tiếp tục xem gần đây',
      item: recentItem,
    };
  }

  // Otherwise guide them to the next unfinished item in sequence
  if (firstTodo) {
    return {
      kind: 'next_todo',
      kicker: 'Gợi ý học tiếp',
      item: firstTodo,
    };
  }

  // Everything in scope is completed -> offer quick revisit to most recent item
  if (recentItem) {
    return {
      kind: 'recent',
      kicker: 'Xem lại gần đây',
      item: recentItem,
    };
  }

  return null;
}

export function sortByCompletionPriority<T extends { id: string }>(
  items: T[],
  sortBy: ResourceLibrarySortOption,
  isCompleted: (id: string) => boolean,
): T[] {
  if (sortBy === 'default') return items;
  return [...items].sort((a, b) => {
    const da = isCompleted(a.id) ? 1 : 0;
    const db = isCompleted(b.id) ? 1 : 0;
    return da - db;
  });
}
