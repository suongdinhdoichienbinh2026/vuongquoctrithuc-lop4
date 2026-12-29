import { LearningResourceRecord } from '../firebase/learningResourceService';
import { MathSimulationMeta } from '../firebase/simulationService';
import { matchesVietnameseQuery } from './catalogSmartHelper';

export type ResourceLibrarySortOption = 'default' | 'todo_first';

const RECENT_RESOURCE_STORAGE_KEY = 'edu_recent_learning_resource_v1';
const RECENT_SIMULATION_STORAGE_KEY = 'edu_recent_math_simulation_v1';

interface RecentEntryMap {
  [subjectId: string]: {
    id: string;
    openedAtMs: number;
  };
}

function readRecentMap(storageKey: string): RecentEntryMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as RecentEntryMap;
  } catch {
    return {};
  }
}

function writeRecentMap(storageKey: string, map: RecentEntryMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(map));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function recordRecentLearningResource(subjectId: string, resourceId: string): void {
  if (!subjectId || !resourceId) return;
  const map = readRecentMap(RECENT_RESOURCE_STORAGE_KEY);
  map[subjectId] = { id: resourceId, openedAtMs: Date.now() };
  writeRecentMap(RECENT_RESOURCE_STORAGE_KEY, map);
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
  kind: 'recent' | 'next_todo';
  kicker: string;
  item: T;
}

/**
 * Pure client-side quick suggestion for Learning Resources or Math Simulations (0 server reads/writes).
 * Priority:
 *  1. Most recently opened item in this subject (if unlocked & present in current scope and still unfinished, or fallback if all finished)
 *  2. First unlocked unfinished item in the current scope
 *  3. Most recently opened unlocked item (when everything in scope is already done)
 */
export function pickLibraryQuickSuggestion<T extends { id: string }>(params: {
  items: T[];
  recentId: string | null;
  isLocked?: (item: T) => boolean;
  isCompleted: (id: string) => boolean;
}): LibraryQuickSuggestion<T> | null {
  const { items, recentId, isLocked = () => false, isCompleted } = params;
  const unlocked = items.filter((item) => !isLocked(item));
  if (unlocked.length === 0) return null;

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
