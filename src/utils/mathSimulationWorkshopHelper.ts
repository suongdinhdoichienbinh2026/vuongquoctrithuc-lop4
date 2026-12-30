import { MathSimulationMeta } from '../firebase/simulationService';
import {
  matchesMathSimulationSearch,
  ResourceLibrarySortOption,
  sortByCompletionPriority,
} from './resourceLibraryHelper';

export type SimulationStatusFilter = 'all' | 'unexplored' | 'explored' | 'bookmarked';

export const SIMULATION_BOOKMARKS_STORAGE_KEY = 'edu_math_sim_bookmarks_v1';
export const SIMULATION_NOTES_STORAGE_KEY = 'edu_math_sim_notes_v1';
export const SIMULATION_NOTE_MAX_LENGTH = 240;

export const MATH_SIM_BOOKMARKS_EVENT = 'edu:math-sim-bookmarks-changed';
export const MATH_SIM_NOTES_EVENT = 'edu:math-sim-notes-changed';

export function loadBookmarkedSimulationIds(storage?: Storage): string[] {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return [];
  try {
    const raw = store.getItem(SIMULATION_BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const unique: string[] = [];
    const seen = new Set<string>();
    for (const item of parsed) {
      if (typeof item === 'string' && item.trim() && !seen.has(item)) {
        seen.add(item);
        unique.push(item);
      }
    }
    return unique;
  } catch {
    return [];
  }
}

export function saveBookmarkedSimulationIds(ids: string[], storage?: Storage): string[] {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const clean = Array.from(new Set(ids.filter((id) => typeof id === 'string' && id.trim().length > 0)));
  if (store) {
    try {
      store.setItem(SIMULATION_BOOKMARKS_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  }
  if (!storage && typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(MATH_SIM_BOOKMARKS_EVENT, { detail: clean }));
  }
  return clean;
}

export function toggleBookmarkedSimulationId(simId: string, storage?: Storage): string[] {
  if (!simId) return loadBookmarkedSimulationIds(storage);
  const current = loadBookmarkedSimulationIds(storage);
  const exists = current.includes(simId);
  const next = exists ? current.filter((id) => id !== simId) : [simId, ...current];
  return saveBookmarkedSimulationIds(next, storage);
}

export function loadMathSimulationNotes(storage?: Storage): Record<string, string> {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return {};
  try {
    const raw = store.getItem(SIMULATION_NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: Record<string, string> = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof val === 'string' && val.trim().length > 0) {
        out[key] = val.trim().slice(0, SIMULATION_NOTE_MAX_LENGTH);
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function saveMathSimulationNote(
  simId: string,
  rawText: string,
  storage?: Storage,
): Record<string, string> {
  const notes = loadMathSimulationNotes(storage);
  if (!simId) return notes;
  const trimmed = rawText.trim().slice(0, SIMULATION_NOTE_MAX_LENGTH);
  if (trimmed.length === 0) {
    delete notes[simId];
  } else {
    notes[simId] = trimmed;
  }
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (store) {
    try {
      store.setItem(SIMULATION_NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  }
  if (!storage && typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(MATH_SIM_NOTES_EVENT, { detail: notes }));
  }
  return notes;
}

export interface SimulationFilterCounts {
  all: number;
  unexplored: number;
  explored: number;
  bookmarked: number;
}

export function computeSimulationFilterCounts(params: {
  simulations: MathSimulationMeta[];
  isExplored: (id: string) => boolean;
  bookmarkedIds: ReadonlySet<string>;
}): SimulationFilterCounts {
  const { simulations, isExplored, bookmarkedIds } = params;
  let explored = 0;
  let unexplored = 0;
  let bookmarked = 0;

  for (const sim of simulations) {
    if (isExplored(sim.id)) {
      explored += 1;
    } else {
      unexplored += 1;
    }
    if (bookmarkedIds.has(sim.id)) {
      bookmarked += 1;
    }
  }

  return {
    all: simulations.length,
    unexplored,
    explored,
    bookmarked,
  };
}

export interface TopicSimulationProgress {
  exploredCount: number;
  totalCount: number;
  percent: number;
  isCompleted: boolean;
}

export function computeTopicSimulationProgress(
  items: MathSimulationMeta[],
  isExplored: (id: string) => boolean,
): TopicSimulationProgress {
  const totalCount = items.length;
  if (totalCount === 0) {
    return { exploredCount: 0, totalCount: 0, percent: 0, isCompleted: false };
  }
  let exploredCount = 0;
  for (const item of items) {
    if (isExplored(item.id)) exploredCount += 1;
  }
  const percent = Math.round((exploredCount / totalCount) * 100);
  return {
    exploredCount,
    totalCount,
    percent,
    isCompleted: exploredCount === totalCount,
  };
}

export function filterSimulationsForWorkshop(params: {
  simulations: MathSimulationMeta[];
  searchQuery: string;
  statusFilter: SimulationStatusFilter;
  topicFilter: string;
  sortBy: ResourceLibrarySortOption;
  isExplored: (id: string) => boolean;
  bookmarkedIds: ReadonlySet<string>;
}): MathSimulationMeta[] {
  const {
    simulations,
    searchQuery,
    statusFilter,
    topicFilter,
    sortBy,
    isExplored,
    bookmarkedIds,
  } = params;

  const matched = simulations.filter((sim) => {
    const explored = isExplored(sim.id);
    if (statusFilter === 'unexplored' && explored) return false;
    if (statusFilter === 'explored' && !explored) return false;
    if (statusFilter === 'bookmarked' && !bookmarkedIds.has(sim.id)) return false;

    if (topicFilter !== 'all' && sim.topicTitle !== topicFilter) {
      return false;
    }
    return matchesMathSimulationSearch(sim, searchQuery);
  });

  return sortByCompletionPriority(matched, sortBy, isExplored);
}
