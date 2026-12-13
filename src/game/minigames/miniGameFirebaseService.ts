import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  Unsubscribe,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../../firebase/config';
import { trackFirestoreRead, trackFirestoreWrite } from '../../firebase/quotaMonitor';
import { writeAdminLogDoc } from '../../firebase/sharedDbService';
import { sanitizeRewardEventId } from '../gamification/gamificationEngine';
import {
  LiveMiniGameTemplateId,
  MiniGameConfigRecord,
  MiniGameRunRecord,
} from './miniGameTypes';

export const MINIGAME_COLLECTIONS = {
  configs: 'miniGameConfigs',
  runs: 'miniGameRuns',
} as const;

function tsToIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string' && val.length > 0) return val;
  return new Date().toISOString();
}

function mapDocToMiniGameConfig(
  docId: string,
  d: Record<string, unknown>,
): MiniGameConfigRecord {
  return {
    configId: String(d.configId ?? docId),
    gameTemplateId:
      (d.gameTemplateId as LiveMiniGameTemplateId) ?? 'racing_knowledge',
    title: String(d.title ?? ''),
    description: String(d.description ?? ''),
    subjectId: String(d.subjectId ?? 'toan'),
    sourceScope:
      (d.sourceScope as MiniGameConfigRecord['sourceScope']) ?? 'subject',
    targetId:
      typeof d.targetId === 'string' && d.targetId.length > 0 ? d.targetId : undefined,
    difficulty:
      (d.difficulty as MiniGameConfigRecord['difficulty']) ?? 'all',
    questionCount: Number(d.questionCount ?? 8),
    timerMode: (d.timerMode as MiniGameConfigRecord['timerMode']) ?? 'off',
    secondsPerQuestion: Number(d.secondsPerQuestion ?? 0),
    winAccuracyPercent: Number(d.winAccuracyPercent ?? 70),
    botSpeed:
      (d.botSpeed as MiniGameConfigRecord['botSpeed']) ?? 'normal',
    strictNoLifelines: Boolean(d.strictNoLifelines ?? false),
    xpReward: Number(d.xpReward ?? 35),
    victoryBonusXp: Number(d.victoryBonusXp ?? 25),
    starReward: Number(d.starReward ?? 2),
    victoryBonusStars: Number(d.victoryBonusStars ?? 2),
    badgeLabel:
      typeof d.badgeLabel === 'string' && d.badgeLabel.length > 0
        ? d.badgeLabel
        : undefined,
    enabled: Boolean(d.enabled ?? true),
    status: (d.status as MiniGameConfigRecord['status']) ?? 'published',
    order: Number(d.order ?? 100),
    updatedAtIso: tsToIso(d.updatedAt),
  };
}

const MINIGAME_CACHE_KEY = 'vqtt_cache_published_minigames_v1';
const MINIGAME_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours (invalidated on admin edits)
let adminMiniGameMemCache: { fetchedAtMs: number; data: MiniGameConfigRecord[] } | null = null;

export function invalidateMiniGameConfigCache(): void {
  adminMiniGameMemCache = null;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(MINIGAME_CACHE_KEY);
  } catch {
    // Ignore
  }
}

/**
 * Quota-safe cached loader for published Mini Game configurations.
 */
export function subscribePublishedMiniGameConfigs(
  onUpdate: (configs: MiniGameConfigRecord[]) => void,
): Unsubscribe {
  let cancelled = false;
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(MINIGAME_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { fetchedAtMs: number; data: MiniGameConfigRecord[] };
        if (
          parsed &&
          Array.isArray(parsed.data) &&
          Date.now() - parsed.fetchedAtMs < MINIGAME_CACHE_TTL_MS
        ) {
          onUpdate(parsed.data);
          return () => {
            cancelled = true;
          };
        }
      }
    } catch {
      // Ignore
    }
  }

  const q = query(
    collection(db, MINIGAME_COLLECTIONS.configs),
    where('status', '==', 'published'),
    limit(150),
  );
  void getDocs(q)
    .then((snap) => {
      if (cancelled) return;
      trackFirestoreRead('quests_games', Math.max(1, snap.size));
      const list = snap.docs
        .map((d) => mapDocToMiniGameConfig(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => a.order - b.order);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(
            MINIGAME_CACHE_KEY,
            JSON.stringify({ fetchedAtMs: Date.now(), data: list }),
          );
        } catch {
          // Ignore
        }
      }
      onUpdate(list);
    })
    .catch((err) => {
      if (cancelled) return;
      console.warn(
        'MiniGameConfigs fetch fallback to defaults:',
        err instanceof Error ? err.message : err,
      );
      onUpdate([]);
    });

  return () => {
    cancelled = true;
  };
}

/**
 * Quota-safe cached loader for Owner-visible Mini Game configs.
 */
export function subscribeAdminMiniGameConfigs(
  onUpdate: (configs: MiniGameConfigRecord[]) => void,
): Unsubscribe {
  let cancelled = false;
  if (
    adminMiniGameMemCache &&
    Date.now() - adminMiniGameMemCache.fetchedAtMs < MINIGAME_CACHE_TTL_MS
  ) {
    onUpdate(adminMiniGameMemCache.data);
    return () => {
      cancelled = true;
    };
  }

  const q = query(collection(db, MINIGAME_COLLECTIONS.configs), limit(250));
  void getDocs(q)
    .then((snap) => {
      if (cancelled) return;
      trackFirestoreRead('quests_games', Math.max(1, snap.size));
      const list = snap.docs
        .map((d) => mapDocToMiniGameConfig(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => a.order - b.order);
      adminMiniGameMemCache = { fetchedAtMs: Date.now(), data: list };
      onUpdate(list);
    })
    .catch((err) => {
      if (cancelled) return;
      console.warn(
        'Admin MiniGameConfigs fetch warning:',
        err instanceof Error ? err.message : err,
      );
      onUpdate([]);
    });

  return () => {
    cancelled = true;
  };
}

/**
 * Owner-only create/update for a reusable Mini Game configuration + audit log.
 */
export async function saveMiniGameConfigToCloud(
  cfg: MiniGameConfigRecord,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Cần đăng nhập tài khoản Chủ sở hữu đã xác minh để lưu cấu hình Mini Game.');
  }

  const safeId = sanitizeRewardEventId(cfg.configId).slice(0, 120);
  const docRef = doc(db, MINIGAME_COLLECTIONS.configs, safeId);

  // Clamp every field to exact firebase-blueprint.json & firestore.rules boundaries
  const basePayload: Record<string, unknown> = {
    configId: safeId,
    gameTemplateId: cfg.gameTemplateId,
    title: cfg.title.trim().slice(0, 160) || 'Cấu hình Mini Game',
    description: cfg.description.trim().slice(0, 400) || 'Ôn tập kiến thức qua trò chơi tương tác.',
    subjectId: String(cfg.subjectId || 'toan').slice(0, 64),
    sourceScope: cfg.sourceScope,
    difficulty: cfg.difficulty,
    questionCount: Math.max(3, Math.min(30, Math.round(cfg.questionCount))),
    timerMode: cfg.timerMode,
    secondsPerQuestion: Math.max(0, Math.min(180, Math.round(cfg.secondsPerQuestion))),
    winAccuracyPercent: Math.max(30, Math.min(100, Math.round(cfg.winAccuracyPercent))),
    botSpeed: cfg.botSpeed ?? 'normal',
    strictNoLifelines: Boolean(cfg.strictNoLifelines),
    xpReward: Math.max(0, Math.min(300, Math.round(cfg.xpReward))),
    victoryBonusXp: Math.max(0, Math.min(300, Math.round(cfg.victoryBonusXp))),
    starReward: Math.max(0, Math.min(15, Math.round(cfg.starReward))),
    victoryBonusStars: Math.max(0, Math.min(15, Math.round(cfg.victoryBonusStars))),
    enabled: Boolean(cfg.enabled),
    status: cfg.status,
    order: Math.max(1, Math.min(1000, Math.round(cfg.order || 100))),
    updatedAt: serverTimestamp(),
  };

  if (cfg.targetId && cfg.targetId.trim()) {
    basePayload.targetId = cfg.targetId.trim().slice(0, 128);
  }
  if (cfg.badgeLabel && cfg.badgeLabel.trim()) {
    basePayload.badgeLabel = cfg.badgeLabel.trim().slice(0, 120);
  }

  try {
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const { configId: _ignore, ...updateFields } = basePayload;
      await updateDoc(docRef, updateFields);
    } else {
      await setDoc(docRef, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }

    invalidateMiniGameConfigCache();
    await writeAdminLogDoc({
      section: 'Quản lý Mini Game',
      action: snap.exists() ? 'Cập nhật cấu hình Mini Game' : 'Tạo cấu hình Mini Game',
      detail: `${safeId} — ${String(basePayload.title)} (${cfg.gameTemplateId}, ${cfg.status})`,
    });
  } catch (err) {
    handleFirestoreError(
      err,
      OperationType.WRITE,
      `${MINIGAME_COLLECTIONS.configs}/${safeId}`,
    );
  }
}

export async function deleteMiniGameConfigInCloud(configId: string): Promise<void> {
  const safeId = sanitizeRewardEventId(configId).slice(0, 120);
  try {
    await deleteDoc(doc(db, MINIGAME_COLLECTIONS.configs, safeId));
    invalidateMiniGameConfigCache();
    await writeAdminLogDoc({
      section: 'Quản lý Mini Game',
      action: 'Xóa cấu hình Mini Game',
      detail: safeId,
    });
  } catch (err) {
    handleFirestoreError(
      err,
      OperationType.DELETE,
      `${MINIGAME_COLLECTIONS.configs}/${safeId}`,
    );
  }
}

function getMyMiniGameRunsCacheKey(uid: string): string {
  return `vqtt_cache_my_minigame_runs_v1_${sanitizeRewardEventId(uid)}`;
}

function readMyMiniGameRunsCache(uid: string): MiniGameRunRecord[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getMyMiniGameRunsCacheKey(uid));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { fetchedAtMs: number; data: MiniGameRunRecord[] };
    if (
      parsed &&
      Array.isArray(parsed.data) &&
      typeof parsed.fetchedAtMs === 'number' &&
      Date.now() - parsed.fetchedAtMs < MINIGAME_CACHE_TTL_MS
    ) {
      return parsed.data;
    }
  } catch {
    // Ignore
  }
  return null;
}

function writeMyMiniGameRunsCache(uid: string, runs: MiniGameRunRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      getMyMiniGameRunsCacheKey(uid),
      JSON.stringify({ fetchedAtMs: Date.now(), data: runs.slice(0, 40) }),
    );
  } catch {
    // Ignore
  }
}

/**
 * Quota-safe cached loader for the signed-in student's Mini Game runs (1 bounded query per 6 hours).
 */
export async function fetchMyCloudMiniGameRuns(
  uid: string,
): Promise<MiniGameRunRecord[]> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified || user.uid !== uid) return [];

  const cached = readMyMiniGameRunsCache(uid);
  if (cached) return cached;

  try {
    const q = query(
      collection(db, MINIGAME_COLLECTIONS.runs),
      where('userId', '==', uid),
      limit(30),
    );
    const snap = await getDocs(q);
    trackFirestoreRead('quests_games', Math.max(1, snap.size));

    const list: MiniGameRunRecord[] = snap.docs
      .map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: String(data.id ?? d.id),
          runId: String(data.runId ?? d.id),
          userId: String(data.userId ?? uid),
          gameTemplateId:
            (data.gameTemplateId as LiveMiniGameTemplateId) ?? 'racing_knowledge',
          configId: typeof data.configId === 'string' ? data.configId : undefined,
          subjectId: String(data.subjectId ?? 'toan'),
          title: String(data.title ?? ''),
          gameScore: Number(data.gameScore ?? 0),
          correctCount: Number(data.correctCount ?? 0),
          wrongCount: Number(data.wrongCount ?? 0),
          totalCount: Number(data.totalCount ?? 1),
          knowledgeAccuracyPercent: Number(data.knowledgeAccuracyPercent ?? 0),
          achievedVictory: Boolean(data.achievedVictory ?? false),
          xpAwarded: Number(data.xpAwarded ?? 0),
          starsAwarded: Number(data.starsAwarded ?? 0),
          elapsedSeconds: Number(data.elapsedSeconds ?? 0),
          completedAtIso: tsToIso(data.createdAt),
        };
      })
      .sort((a, b) => b.completedAtIso.localeCompare(a.completedAtIso));

    writeMyMiniGameRunsCache(uid, list);
    return list;
  } catch (err) {
    console.warn('My miniGameRuns cloud fetch skipped:', err);
    return [];
  }
}

/**
 * Append-only sync of a completed Mini Game run for authenticated learners.
 */
export async function syncMiniGameRunToCloud(run: MiniGameRunRecord): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;

  const safeDocId = sanitizeRewardEventId(`${user.uid}_${run.runId}`).slice(0, 128);
  const docRef = doc(db, MINIGAME_COLLECTIONS.runs, safeDocId);

  const payload: Record<string, unknown> = {
    id: safeDocId,
    runId: sanitizeRewardEventId(run.runId).slice(0, 128),
    userId: user.uid,
    gameTemplateId: run.gameTemplateId,
    subjectId: String(run.subjectId || 'toan').slice(0, 64),
    title: run.title.trim().slice(0, 160) || 'Lượt chơi Mini Game',
    gameScore: Math.max(0, Math.min(100000, Math.round(run.gameScore))),
    correctCount: Math.max(0, Math.min(200, Math.round(run.correctCount))),
    wrongCount: Math.max(0, Math.min(200, Math.round(run.wrongCount))),
    totalCount: Math.max(1, Math.min(200, Math.round(run.totalCount))),
    knowledgeAccuracyPercent: Math.max(
      0,
      Math.min(100, Math.round(run.knowledgeAccuracyPercent)),
    ),
    achievedVictory: Boolean(run.achievedVictory),
    xpAwarded: Math.max(0, Math.min(500, Math.round(run.xpAwarded))),
    starsAwarded: Math.max(0, Math.min(25, Math.round(run.starsAwarded))),
    elapsedSeconds: Math.max(0, Math.min(86400, Math.round(run.elapsedSeconds))),
    createdAt: serverTimestamp(),
  };

  if (run.configId && run.configId.trim()) {
    payload.configId = run.configId.trim().slice(0, 120);
  }

  try {
    const existing = await getDoc(docRef);
    trackFirestoreRead('quests_games', 1);
    if (!existing.exists()) {
      await setDoc(docRef, payload);
      trackFirestoreWrite('quests_games', 1);
    }

    // Update per-UID cache in-place so reloads cost 0 reads
    const cachedRuns = readMyMiniGameRunsCache(user.uid);
    if (cachedRuns) {
      const next = [
        { ...run, id: safeDocId, userId: user.uid },
        ...cachedRuns.filter((item) => item.runId !== run.runId),
      ];
      writeMyMiniGameRunsCache(user.uid, next);
    }
  } catch (err) {
    console.warn('MiniGameRun cloud sync warning (local backup kept):', err);
  }
}

/**
 * Owner-only fetch of recent Mini Game runs for Admin Game Manager statistics.
 */
export async function fetchAdminMiniGameRunStats(): Promise<MiniGameRunRecord[]> {
  try {
    const q = query(collection(db, MINIGAME_COLLECTIONS.runs), limit(250));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: String(data.id ?? d.id),
          runId: String(data.runId ?? d.id),
          userId: String(data.userId ?? ''),
          gameTemplateId:
            (data.gameTemplateId as LiveMiniGameTemplateId) ?? 'racing_knowledge',
          configId: typeof data.configId === 'string' ? data.configId : undefined,
          subjectId: String(data.subjectId ?? 'toan'),
          title: String(data.title ?? ''),
          gameScore: Number(data.gameScore ?? 0),
          correctCount: Number(data.correctCount ?? 0),
          wrongCount: Number(data.wrongCount ?? 0),
          totalCount: Number(data.totalCount ?? 1),
          knowledgeAccuracyPercent: Number(data.knowledgeAccuracyPercent ?? 0),
          achievedVictory: Boolean(data.achievedVictory ?? false),
          xpAwarded: Number(data.xpAwarded ?? 0),
          starsAwarded: Number(data.starsAwarded ?? 0),
          elapsedSeconds: Number(data.elapsedSeconds ?? 0),
          completedAtIso: tsToIso(data.createdAt),
        };
      })
      .sort((a, b) => b.completedAtIso.localeCompare(a.completedAtIso));
  } catch (err) {
    console.warn('Could not fetch admin miniGameRuns stats:', err);
    return [];
  }
}
