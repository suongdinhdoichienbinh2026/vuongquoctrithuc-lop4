import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  Unsubscribe,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  getDocCacheFirst,
  getDocsCacheFirst,
  handleFirestoreError,
  OperationType,
} from '../../firebase/config';
import {
  deleteCachedEntriesByPrefix,
  deleteCachedEntry,
  fetchWithPersistentCache,
  getCachedEnvelope,
  patchCachedValue,
  setCachedEnvelopeSync,
} from '../../firebase/persistentCache';
import { trackFirestoreRead, trackFirestoreWrite } from '../../firebase/quotaMonitor';
import { writeAdminLogDoc } from '../../firebase/sharedDbService';
import {
  AchievementDefinitionRecord,
  LevelDefinitionRecord,
  PlayerAchievementRecord,
  PlayerProfileRecord,
  RewardEventRecord,
  RewardSettingsRecord,
  XpTransactionRecord,
} from './gamificationTypes';
import { sanitizeRewardEventId } from './gamificationEngine';

export const GAMIFICATION_COLLECTIONS = {
  playerProfiles: 'playerProfiles',
  xpTransactions: 'xpTransactions',
  levelDefinitions: 'levelDefinitions',
  achievementDefinitions: 'achievementDefinitions',
  playerAchievements: 'playerAchievements',
  rewardEvents: 'rewardEvents',
  rewardSettings: 'rewardSettings',
} as const;

function tsToIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string' && val.length > 0) return val;
  return new Date().toISOString();
}

const GAMIFICATION_CONFIG_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (invalidated immediately on admin edits)
const PLAYER_PROFILE_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (write-through updated on every sync)
const GAMIFICATION_AUDIT_TTL_MS = 15 * 60 * 1000; // 15 minutes

const REWARD_SETTINGS_CACHE_KEY = 'vqtt_idb_reward_settings_v2';
const LEVEL_DEFS_CACHE_KEY = 'vqtt_idb_level_defs_v2';
const ACH_DEFS_CACHE_KEY = 'vqtt_idb_ach_defs_v2';
const PLAYER_PROFILE_CACHE_PREFIX = 'vqtt_idb_player_profile_v1_';
const MY_XP_TXS_CACHE_PREFIX = 'vqtt_idb_my_xp_txs_v2_';
const GAMIFICATION_AUDIT_CACHE_KEY = 'vqtt_idb_gamification_audit_v1';
const SYNCED_TX_EVENTS_LS_PREFIX = 'vqtt_synced_xp_events_v1_';
const SYNCED_PLAYER_ACH_LS_PREFIX = 'vqtt_synced_player_ach_v1_';

function loadLocalSyncedSet(storageKey: string): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function markLocalSyncedId(storageKey: string, id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const set = loadLocalSyncedSet(storageKey);
    if (set.has(id)) return;
    set.add(id);
    const trimmed = Array.from(set).slice(-300);
    window.localStorage.setItem(storageKey, JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota errors
  }
}

function isAlreadyExistsOrImmutableError(err: unknown): boolean {
  const code = String((err as { code?: unknown })?.code ?? '').toLowerCase();
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return (
    code.includes('already-exists') ||
    code.includes('permission-denied') ||
    msg.includes('already exists') ||
    msg.includes('missing or insufficient permissions')
  );
}

function isNotFoundFirestoreErr(err: unknown): boolean {
  const code = String((err as { code?: unknown })?.code ?? '').toLowerCase();
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return code === 'not-found' || msg.includes('no document to update') || msg.includes('not-found');
}

function sameStringArray(a: readonly string[] | undefined, b: readonly string[] | undefined): boolean {
  const left = a ?? [];
  const right = b ?? [];
  if (left.length !== right.length) return false;
  for (let i = 0; i < left.length; i++) {
    if (left[i] !== right[i]) return false;
  }
  return true;
}

interface SentinelCacheValue<T> {
  found: boolean;
  data: T | null;
}

export function invalidateGamificationConfigCache(): void {
  deleteCachedEntry(REWARD_SETTINGS_CACHE_KEY);
  deleteCachedEntry(LEVEL_DEFS_CACHE_KEY);
  deleteCachedEntry(ACH_DEFS_CACHE_KEY);
  deleteCachedEntry(GAMIFICATION_AUDIT_CACHE_KEY);
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem('vqtt_cache_reward_settings_v1');
    window.localStorage.removeItem('vqtt_cache_level_defs_v1');
    window.localStorage.removeItem('vqtt_cache_ach_defs_v1');
  } catch {
    // Ignore
  }
}

export function invalidateGamificationUserCaches(): void {
  deleteCachedEntriesByPrefix(PLAYER_PROFILE_CACHE_PREFIX);
  deleteCachedEntriesByPrefix(MY_XP_TXS_CACHE_PREFIX);
}

/**
 * Quota-safe persistent cached loader for published global RewardSettings.
 * Uses sentinel wrapper so missing/draft docs also cache for 6 hours (0 reads on reload).
 */
export function subscribePublishedRewardSettings(
  onUpdate: (settings: RewardSettingsRecord | null) => void,
): Unsubscribe {
  let cancelled = false;

  void fetchWithPersistentCache<SentinelCacheValue<RewardSettingsRecord>>(
    REWARD_SETTINGS_CACHE_KEY,
    async () => {
      const { snap, fromLocalCache } = await getDocCacheFirst(
        doc(db, GAMIFICATION_COLLECTIONS.rewardSettings, 'global'),
      );
      if (!fromLocalCache) {
        trackFirestoreRead('quests_games', 1);
      }
      if (!snap.exists()) {
        return { found: false, data: null };
      }
      const d = snap.data();
      if (d.status !== 'published') {
        return { found: false, data: null };
      }
      const mapped: RewardSettingsRecord = {
        id: String(d.id ?? 'global'),
        enabled: Boolean(d.enabled),
        xpRewards: d.xpRewards,
        enabledRules: d.enabledRules,
        starRewards: d.starRewards,
        maxRepeatRewardsPerDay: Number(d.maxRepeatRewardsPerDay ?? 3),
        dailyXpCap: Number(d.dailyXpCap ?? 1500),
        status: d.status,
        updatedAtIso: tsToIso(d.updatedAt),
      };
      return { found: true, data: mapped };
    },
    { ttlMs: GAMIFICATION_CONFIG_TTL_MS },
  )
    .then((res) => {
      if (cancelled) return;
      onUpdate(res.found ? res.data : null);
    })
    .catch((err) => {
      if (cancelled) return;
      console.warn(
        'RewardSettings fetch fallback to defaults:',
        err instanceof Error ? err.message : err,
      );
      onUpdate(null);
    });

  return () => {
    cancelled = true;
  };
}

/**
 * Quota-safe persistent cached loader for published level definitions (IndexedDB + single-flight).
 */
export function subscribePublishedLevelDefinitions(
  onUpdate: (levels: LevelDefinitionRecord[]) => void,
): Unsubscribe {
  let cancelled = false;

  void fetchWithPersistentCache<LevelDefinitionRecord[]>(
    LEVEL_DEFS_CACHE_KEY,
    async () => {
      const q = query(
        collection(db, GAMIFICATION_COLLECTIONS.levelDefinitions),
        where('status', '==', 'published'),
        limit(30),
      );
      const { snap, fromLocalCache } = await getDocsCacheFirst(q);
      if (!fromLocalCache) {
        trackFirestoreRead('quests_games', Math.max(1, snap.size));
      }
      return snap.docs.map((d) => {
        const data = d.data();
        return {
          id: String(data.id ?? d.id),
          level: Number(data.level ?? 1),
          title: String(data.title ?? ''),
          minXp: Number(data.minXp ?? 0),
          badgeTier: data.badgeTier ?? 'sky',
          congratsMessage: String(data.congratsMessage ?? ''),
          unlockCosmeticId:
            typeof data.unlockCosmeticId === 'string' && data.unlockCosmeticId.length > 0
              ? data.unlockCosmeticId
              : undefined,
          status: data.status ?? 'published',
          updatedAtIso: tsToIso(data.updatedAt),
        };
      });
    },
    { ttlMs: GAMIFICATION_CONFIG_TTL_MS },
  )
    .then((data) => {
      if (cancelled) return;
      onUpdate(data);
    })
    .catch((err) => {
      if (cancelled) return;
      console.warn(
        'LevelDefinitions fetch fallback to defaults:',
        err instanceof Error ? err.message : err,
      );
      onUpdate([]);
    });

  return () => {
    cancelled = true;
  };
}

/**
 * Quota-safe persistent cached loader for published achievement definitions (IndexedDB + single-flight).
 */
export function subscribePublishedAchievementDefinitions(
  onUpdate: (achievements: AchievementDefinitionRecord[]) => void,
): Unsubscribe {
  let cancelled = false;

  void fetchWithPersistentCache<AchievementDefinitionRecord[]>(
    ACH_DEFS_CACHE_KEY,
    async () => {
      const q = query(
        collection(db, GAMIFICATION_COLLECTIONS.achievementDefinitions),
        where('status', '==', 'published'),
        limit(100),
      );
      const { snap, fromLocalCache } = await getDocsCacheFirst(q);
      if (!fromLocalCache) {
        trackFirestoreRead('quests_games', Math.max(1, snap.size));
      }
      const list: AchievementDefinitionRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: String(data.id ?? d.id),
          code: String(data.code ?? d.id),
          title: String(data.title ?? ''),
          description: String(data.description ?? ''),
          group: data.group ?? 'study',
          tier: data.tier ?? 'sky',
          conditionType: data.conditionType ?? 'total_completed_sessions',
          conditionSubjectId:
            typeof data.conditionSubjectId === 'string' &&
            data.conditionSubjectId.length > 0
              ? (data.conditionSubjectId as AchievementDefinitionRecord['conditionSubjectId'])
              : undefined,
          targetValue: Number(data.targetValue ?? 1),
          xpReward: Number(data.xpReward ?? 30),
          starReward: Number(data.starReward ?? 2),
          isActive: Boolean(data.isActive ?? true),
          order: Number(data.order ?? 1),
          status: data.status ?? 'published',
          updatedAtIso: tsToIso(data.updatedAt),
        };
      });
      list.sort((a, b) => a.order - b.order);
      return list;
    },
    { ttlMs: GAMIFICATION_CONFIG_TTL_MS },
  )
    .then((data) => {
      if (cancelled) return;
      onUpdate(data);
    })
    .catch((err) => {
      if (cancelled) return;
      console.warn(
        'AchievementDefinitions fetch fallback to defaults:',
        err instanceof Error ? err.message : err,
      );
      onUpdate([]);
    });

  return () => {
    cancelled = true;
  };
}

/**
 * Owner-only save global RewardSettings to Cloud Firestore.
 */
export async function saveRewardSettingsToCloud(
  settings: RewardSettingsRecord,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const ref = doc(db, GAMIFICATION_COLLECTIONS.rewardSettings, 'global');
  try {
    const snap = await getDoc(ref);
    trackFirestoreRead('quests_games', 1);
    const payload = {
      id: 'global',
      enabled: settings.enabled,
      xpRewards: settings.xpRewards,
      enabledRules: settings.enabledRules,
      starRewards: settings.starRewards,
      maxRepeatRewardsPerDay: Math.max(1, Math.min(50, Math.round(settings.maxRepeatRewardsPerDay))),
      dailyXpCap: Math.max(50, Math.min(10000, Math.round(settings.dailyXpCap))),
      status: settings.status,
      updatedAt: serverTimestamp(),
    };
    if (snap.exists()) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
      });
    }
    trackFirestoreWrite('quests_games', 1);
    invalidateGamificationConfigCache();
    await writeAdminLogDoc({
      section: 'Cài đặt Gamification',
      action: 'Cập nhật cấu hình XP & Phần thưởng',
      targetCollection: GAMIFICATION_COLLECTIONS.rewardSettings,
      targetId: 'global',
      detail: `Trạng thái: ${settings.enabled ? 'Đang bật' : 'Tạm tắt'}, giới hạn lặp/ngày: ${settings.maxRepeatRewardsPerDay}, trần XP/ngày: ${settings.dailyXpCap}.`,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'rewardSettings/global');
  }
}

/**
 * Owner-only upsert single LevelDefinition to Cloud Firestore.
 */
export async function saveLevelDefinitionToCloud(
  levelDef: LevelDefinitionRecord,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeId = sanitizeRewardEventId(levelDef.id || `level_${levelDef.level}`);
  const ref = doc(db, GAMIFICATION_COLLECTIONS.levelDefinitions, safeId);
  try {
    const snap = await getDoc(ref);
    trackFirestoreRead('quests_games', 1);
    const payload: Record<string, unknown> = {
      id: safeId,
      level: Math.max(1, Math.min(20, Math.round(levelDef.level))),
      title: levelDef.title.trim().slice(0, 100),
      minXp: Math.max(0, Math.min(100000, Math.round(levelDef.minXp))),
      badgeTier: levelDef.badgeTier,
      congratsMessage: levelDef.congratsMessage.trim().slice(0, 300),
      status: levelDef.status,
      updatedAt: serverTimestamp(),
    };
    if (levelDef.unlockCosmeticId) {
      payload.unlockCosmeticId = sanitizeRewardEventId(levelDef.unlockCosmeticId);
    }
    if (snap.exists()) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    trackFirestoreWrite('quests_games', 1);
    invalidateGamificationConfigCache();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `levelDefinitions/${safeId}`);
  }
}

/**
 * Owner-only upsert single AchievementDefinition to Cloud Firestore.
 */
export async function saveAchievementDefinitionToCloud(
  ach: AchievementDefinitionRecord,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeId = sanitizeRewardEventId(ach.id);
  const ref = doc(db, GAMIFICATION_COLLECTIONS.achievementDefinitions, safeId);
  try {
    const snap = await getDoc(ref);
    trackFirestoreRead('quests_games', 1);
    const payload: Record<string, unknown> = {
      id: safeId,
      code: sanitizeRewardEventId(ach.code).slice(0, 64),
      title: ach.title.trim().slice(0, 120),
      description: ach.description.trim().slice(0, 400),
      group: ach.group,
      tier: ach.tier,
      conditionType: ach.conditionType,
      targetValue: Math.max(1, Math.min(1000, Math.round(ach.targetValue))),
      xpReward: Math.max(0, Math.min(1000, Math.round(ach.xpReward))),
      starReward: Math.max(0, Math.min(50, Math.round(ach.starReward))),
      isActive: Boolean(ach.isActive),
      order: Math.max(1, Math.min(500, Math.round(ach.order))),
      status: ach.status,
      updatedAt: serverTimestamp(),
    };
    if (ach.conditionSubjectId) {
      payload.conditionSubjectId = ach.conditionSubjectId;
    }
    if (snap.exists()) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    trackFirestoreWrite('quests_games', 1);
    invalidateGamificationConfigCache();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `achievementDefinitions/${safeId}`);
  }
}

function getMyXpTransactionsCacheKey(uid: string): string {
  return `${MY_XP_TXS_CACHE_PREFIX}${sanitizeRewardEventId(uid)}`;
}

function getPlayerProfileCacheKey(uid: string): string {
  return `${PLAYER_PROFILE_CACHE_PREFIX}${sanitizeRewardEventId(uid)}`;
}

/**
 * Quota-safe persistent cached loader for the signed-in student's milestone xpTransactions
 * (simulations, learning resources, mini-games, quests, completed sessions).
 * Restores completed simulations, learning resources & XP ledger on Device 2 with
 * 1 bounded query per 6 hours (0 reads on reloads + single-flight deduplication).
 */
export async function fetchMyCloudXpTransactions(
  uid: string,
  forceRefresh = false,
): Promise<XpTransactionRecord[]> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified || user.uid !== uid) return [];

  const cacheKey = getMyXpTransactionsCacheKey(uid);
  try {
    return await fetchWithPersistentCache<XpTransactionRecord[]>(
      cacheKey,
      async () => {
        const q = query(
          collection(db, GAMIFICATION_COLLECTIONS.xpTransactions),
          where('userId', '==', uid),
          limit(25),
        );
        const { snap, fromLocalCache } = forceRefresh
          ? { snap: await getDocs(q), fromLocalCache: false }
          : await getDocsCacheFirst(q);
        if (!fromLocalCache) {
          trackFirestoreRead('quests_games', Math.max(1, snap.size));
        }

        return snap.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              eventId: String(data.eventId ?? d.id),
              userId: String(data.userId ?? uid),
              type: data.type ?? 'first_time_correct',
              xpDelta: Number(data.xpDelta ?? 0),
              starDelta: Number(data.starDelta ?? 0),
              reason: String(data.reason ?? ''),
              sourceId: typeof data.sourceId === 'string' ? data.sourceId : undefined,
              subjectId: typeof data.subjectId === 'string' ? data.subjectId : undefined,
              adminNote: typeof data.adminNote === 'string' ? data.adminNote : undefined,
              actorEmail: typeof data.actorEmail === 'string' ? data.actorEmail : undefined,
              createdAtIso: tsToIso(data.createdAt),
            };
          })
          .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
      },
      { ttlMs: GAMIFICATION_CONFIG_TTL_MS, forceRefresh },
    );
  } catch (err) {
    console.warn('My xpTransactions cloud fetch skipped:', err);
    return [];
  }
}

/**
 * Authenticated sync: append-only create for milestone XpTransaction & RewardEvent (doc ID = eventId).
 * Caller should invoke syncPlayerProfileToCloud ONCE per batch rather than per transaction.
 */
export async function syncGamificationTransactionToCloud(
  tx: XpTransactionRecord,
  _event: RewardEventRecord,
  _profile?: PlayerProfileRecord,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;

  const safeEventId = sanitizeRewardEventId(`${user.uid}_${tx.eventId}`);
  const syncedKey = `${SYNCED_TX_EVENTS_LS_PREFIX}${user.uid}`;
  if (loadLocalSyncedSet(syncedKey).has(safeEventId)) {
    return;
  }

  const txRef = doc(db, GAMIFICATION_COLLECTIONS.xpTransactions, safeEventId);

  try {
    // Quota optimization:
    // 1. xpTransactions is append-only (create-only in rules) -> direct setDoc with 0 pre-reads.
    // 2. Write ONLY xpTransactions (skip duplicate rewardEvents mirror write -> saves 50% transaction writes!).
    const txDoc: Record<string, unknown> = {
      id: safeEventId,
      eventId: sanitizeRewardEventId(tx.eventId),
      userId: user.uid,
      type: tx.type,
      xpDelta: tx.xpDelta,
      starDelta: tx.starDelta,
      reason: tx.reason.slice(0, 220),
      createdAt: serverTimestamp(),
    };
    if (tx.sourceId) txDoc.sourceId = tx.sourceId.slice(0, 128);
    if (tx.subjectId) txDoc.subjectId = tx.subjectId.slice(0, 64);
    if (tx.adminNote) txDoc.adminNote = tx.adminNote.slice(0, 400);
    if (tx.actorEmail) txDoc.actorEmail = tx.actorEmail.slice(0, 160);

    try {
      await setDoc(txRef, txDoc);
      trackFirestoreWrite('quests_games', 1);
    } catch (txErr) {
      if (!isAlreadyExistsOrImmutableError(txErr)) {
        throw txErr;
      }
    }

    // Update persistent per-UID xpTransactions cache in-place so reloads cost 0 reads
    const cacheKey = getMyXpTransactionsCacheKey(user.uid);
    const normalizedEventId = sanitizeRewardEventId(tx.eventId);
    void patchCachedValue<XpTransactionRecord[]>(cacheKey, (cachedTxs) =>
      [
        { ...tx, id: safeEventId, eventId: normalizedEventId, userId: user.uid },
        ...cachedTxs.filter(
          (item) => item.eventId !== normalizedEventId && item.eventId !== tx.eventId,
        ),
      ].slice(0, 120),
    );

    markLocalSyncedId(syncedKey, safeEventId);
  } catch (err) {
    console.warn('Gamification tx cloud sync skipped:', err);
  }
}

/**
 * Upsert private playerProfile ONCE per completed session/milestone batch.
 * Uses warm persistent cache as merge baseline to avoid redundant pre-write getDoc reads
 * and skips no-op writes when profile fields are unchanged.
 */
export async function syncPlayerProfileToCloud(
  profile: PlayerProfileRecord,
): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;

  const profRef = doc(db, GAMIFICATION_COLLECTIONS.playerProfiles, user.uid);
  const cacheKey = getPlayerProfileCacheKey(user.uid);

  const buildMergedPayload = (existing: Record<string, unknown> | Partial<PlayerProfileRecord> | null) => {
    const safeDisplayName = (
      profile.displayName?.trim() ||
      (typeof existing?.displayName === 'string' ? existing.displayName.trim() : '') ||
      user.displayName?.trim() ||
      'Chiến binh Tri thức'
    ).slice(0, 80);

    const existingXp = typeof existing?.totalXp === 'number' ? existing.totalXp : 0;
    const existingStars =
      typeof existing?.totalStarsEarned === 'number' ? existing.totalStarsEarned : 0;
    const existingSpent = typeof existing?.starsSpent === 'number' ? existing.starsSpent : 0;
    const existingLevel =
      typeof existing?.currentLevel === 'number' ? existing.currentLevel : 1;
    const existingCelebrated =
      typeof existing?.highestCelebratedLevel === 'number'
        ? existing.highestCelebratedLevel
        : 1;
    const existingAchCount =
      typeof existing?.unlockedAchievementCount === 'number'
        ? existing.unlockedAchievementCount
        : 0;
    const existingMathLab =
      typeof existing?.mathLabInteractions === 'number' ? existing.mathLabInteractions : 0;
    const existingSim =
      typeof existing?.simulationInteractions === 'number'
        ? existing.simulationInteractions
        : 0;
    const existingRetried =
      typeof existing?.retriedWrongCount === 'number' ? existing.retriedWrongCount : 0;

    const mergedCosmetics = Array.from(
      new Set([
        ...(Array.isArray(existing?.unlockedCosmeticIds)
          ? existing.unlockedCosmeticIds.filter((x: unknown): x is string => typeof x === 'string')
          : []),
        ...profile.unlockedCosmeticIds,
      ]),
    ).slice(0, 30);

    const mergedKingdoms = Array.from(
      new Set([
        ...(Array.isArray(existing?.exploredKingdomIds)
          ? existing.exploredKingdomIds.filter((x: unknown): x is string => typeof x === 'string')
          : []),
        ...profile.exploredKingdomIds,
      ]),
    ).slice(0, 20);

    const mergedStudyDates = Array.from(
      new Set([
        ...(Array.isArray(existing?.activeStudyDates)
          ? existing.activeStudyDates.filter((x: unknown): x is string => typeof x === 'string')
          : []),
        ...profile.activeStudyDates,
      ]),
    )
      .sort()
      .slice(-60);

    const totalXp = Math.min(1000000, Math.max(0, Math.round(Math.max(existingXp, profile.totalXp))));
    const totalStarsEarned = Math.min(
      100000,
      Math.max(0, Math.round(Math.max(existingStars, profile.totalStarsEarned))),
    );
    const starsSpent = Math.min(
      totalStarsEarned,
      Math.max(0, Math.round(Math.max(existingSpent, profile.starsSpent))),
    );
    const currentLevel = Math.min(
      20,
      Math.max(1, Math.round(Math.max(existingLevel, profile.currentLevel))),
    );
    const highestCelebratedLevel = Math.min(
      20,
      Math.max(1, Math.round(Math.max(existingCelebrated, profile.highestCelebratedLevel))),
    );

    const profPayload = {
      id: user.uid,
      userId: user.uid,
      displayName: safeDisplayName,
      equippedOutfit: profile.equippedOutfit || 'default',
      equippedAccessory: profile.equippedAccessory || 'none',
      equippedPet: profile.equippedPet || 'none',
      unlockedCosmeticIds: mergedCosmetics,
      totalXp,
      totalStarsEarned,
      starsSpent,
      currentLevel,
      highestCelebratedLevel,
      unlockedAchievementCount: Math.min(
        200,
        Math.max(0, Math.round(Math.max(existingAchCount, profile.unlockedAchievementCount))),
      ),
      mathLabInteractions: Math.min(
        100000,
        Math.max(0, Math.round(Math.max(existingMathLab, profile.mathLabInteractions))),
      ),
      simulationInteractions: Math.min(
        100000,
        Math.max(0, Math.round(Math.max(existingSim, profile.simulationInteractions))),
      ),
      exploredKingdomIds: mergedKingdoms,
      activeStudyDates: mergedStudyDates,
      retriedWrongCount: Math.min(
        100000,
        Math.max(0, Math.round(Math.max(existingRetried, profile.retriedWrongCount))),
      ),
      updatedAt: serverTimestamp(),
    };

    const isUnchanged =
      existing !== null &&
      existing.displayName === profPayload.displayName &&
      existing.equippedOutfit === profPayload.equippedOutfit &&
      existing.equippedAccessory === profPayload.equippedAccessory &&
      existing.equippedPet === profPayload.equippedPet &&
      existingXp === profPayload.totalXp &&
      existingStars === profPayload.totalStarsEarned &&
      existingSpent === profPayload.starsSpent &&
      existingLevel === profPayload.currentLevel &&
      existingCelebrated === profPayload.highestCelebratedLevel &&
      existingAchCount === profPayload.unlockedAchievementCount &&
      existingMathLab === profPayload.mathLabInteractions &&
      existingSim === profPayload.simulationInteractions &&
      existingRetried === profPayload.retriedWrongCount &&
      sameStringArray(
        Array.isArray(existing.unlockedCosmeticIds) ? (existing.unlockedCosmeticIds as string[]) : [],
        profPayload.unlockedCosmeticIds,
      ) &&
      sameStringArray(
        Array.isArray(existing.exploredKingdomIds) ? (existing.exploredKingdomIds as string[]) : [],
        profPayload.exploredKingdomIds,
      ) &&
      sameStringArray(
        Array.isArray(existing.activeStudyDates) ? (existing.activeStudyDates as string[]) : [],
        profPayload.activeStudyDates,
      );

    return { profPayload, isUnchanged };
  };

  const persistCacheSnapshot = (profPayload: ReturnType<typeof buildMergedPayload>['profPayload']) => {
    setCachedEnvelopeSync<SentinelCacheValue<Partial<PlayerProfileRecord>>>(cacheKey, {
      found: true,
      data: {
        userId: user.uid,
        displayName: profPayload.displayName,
        equippedOutfit: profPayload.equippedOutfit,
        equippedAccessory: profPayload.equippedAccessory,
        equippedPet: profPayload.equippedPet,
        unlockedCosmeticIds: profPayload.unlockedCosmeticIds,
        totalXp: profPayload.totalXp,
        totalStarsEarned: profPayload.totalStarsEarned,
        starsSpent: profPayload.starsSpent,
        currentLevel: profPayload.currentLevel,
        highestCelebratedLevel: profPayload.highestCelebratedLevel,
        unlockedAchievementCount: profPayload.unlockedAchievementCount,
        mathLabInteractions: profPayload.mathLabInteractions,
        simulationInteractions: profPayload.simulationInteractions,
        exploredKingdomIds: profPayload.exploredKingdomIds,
        activeStudyDates: profPayload.activeStudyDates,
        retriedWrongCount: profPayload.retriedWrongCount,
        updatedAtIso: new Date().toISOString(),
      },
    });
  };

  try {
    // Fast path: reuse warm persistent cache baseline -> 0 reads, 1 write (or 0 writes if unchanged!)
    const cachedEnv = await getCachedEnvelope<SentinelCacheValue<Partial<PlayerProfileRecord>>>(
      cacheKey,
      { ttlMs: 24 * 60 * 60 * 1000 },
    );
    if (cachedEnv?.data?.found && cachedEnv.data.data) {
      const { profPayload, isUnchanged } = buildMergedPayload(cachedEnv.data.data);
      if (isUnchanged) {
        return true;
      }
      try {
        await updateDoc(profRef, profPayload);
        trackFirestoreWrite('quests_games', 1);
        persistCacheSnapshot(profPayload);
        return true;
      } catch (updateErr) {
        if (!isNotFoundFirestoreErr(updateErr)) {
          throw updateErr;
        }
        // Document not yet created on Cloud — fall through to safe create path
      }
    } else if (cachedEnv?.data && !cachedEnv.data.found) {
      // Cache already confirmed no Cloud profile doc yet -> direct create (0 reads, 1 write)
      const { profPayload } = buildMergedPayload(null);
      try {
        await setDoc(profRef, { ...profPayload, createdAt: serverTimestamp() });
        trackFirestoreWrite('quests_games', 1);
        persistCacheSnapshot(profPayload);
        return true;
      } catch (createErr) {
        if (!isAlreadyExistsOrImmutableError(createErr)) {
          throw createErr;
        }
        // Race with another tab/device -> fall through to read-merge-update
      }
    }

    // Fallback cold path: read once to merge safely
    const profSnap = await getDoc(profRef);
    trackFirestoreRead('quests_games', 1);
    const existing = profSnap.exists() ? (profSnap.data() as Record<string, unknown>) : null;
    const { profPayload, isUnchanged } = buildMergedPayload(existing);
    if (profSnap.exists() && isUnchanged) {
      persistCacheSnapshot(profPayload);
      return true;
    }
    if (profSnap.exists()) {
      await updateDoc(profRef, profPayload);
    } else {
      await setDoc(profRef, { ...profPayload, createdAt: serverTimestamp() });
    }
    trackFirestoreWrite('quests_games', 1);
    persistCacheSnapshot(profPayload);
    return true;
  } catch (err) {
    console.warn('PlayerProfile cloud sync skipped:', err);
    return false;
  }
}

/**
 * Persistent cached single-read loader for the signed-in learner's Cloud profile (XP, Stars, Level, Cosmetics).
 * Cached 30 minutes in IndexedDB + patched write-through on sync so reloads cost 0 reads.
 */
export async function fetchCloudPlayerProfile(
  uid: string,
  forceRefresh = false,
): Promise<Partial<PlayerProfileRecord> | null> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified || user.uid !== uid) return null;

  try {
    const res = await fetchWithPersistentCache<
      SentinelCacheValue<Partial<PlayerProfileRecord>>
    >(
      getPlayerProfileCacheKey(uid),
      async () => {
        const profRef = doc(db, GAMIFICATION_COLLECTIONS.playerProfiles, uid);
        const { snap, fromLocalCache } = forceRefresh
          ? { snap: await getDoc(profRef), fromLocalCache: false }
          : await getDocCacheFirst(profRef);
        if (!fromLocalCache) {
          trackFirestoreRead('quests_games', 1);
        }
        if (!snap.exists()) return { found: false, data: null };
        const d = snap.data();
        return {
          found: true,
          data: {
            userId: uid,
            displayName:
              typeof d.displayName === 'string' && d.displayName.trim()
                ? d.displayName
                : undefined,
            equippedOutfit: d.equippedOutfit,
            equippedAccessory: d.equippedAccessory,
            equippedPet: d.equippedPet,
            unlockedCosmeticIds: Array.isArray(d.unlockedCosmeticIds)
              ? d.unlockedCosmeticIds.filter((x: unknown): x is string => typeof x === 'string')
              : undefined,
            totalXp:
              typeof d.totalXp === 'number' && Number.isFinite(d.totalXp)
                ? Math.max(0, d.totalXp)
                : undefined,
            totalStarsEarned:
              typeof d.totalStarsEarned === 'number' && Number.isFinite(d.totalStarsEarned)
                ? Math.max(0, d.totalStarsEarned)
                : undefined,
            starsSpent:
              typeof d.starsSpent === 'number' && Number.isFinite(d.starsSpent)
                ? Math.max(0, d.starsSpent)
                : undefined,
            currentLevel:
              typeof d.currentLevel === 'number' && Number.isFinite(d.currentLevel)
                ? Math.max(1, d.currentLevel)
                : undefined,
            highestCelebratedLevel:
              typeof d.highestCelebratedLevel === 'number' &&
              Number.isFinite(d.highestCelebratedLevel)
                ? Math.max(1, d.highestCelebratedLevel)
                : undefined,
            unlockedAchievementCount:
              typeof d.unlockedAchievementCount === 'number' &&
              Number.isFinite(d.unlockedAchievementCount)
                ? Math.max(0, d.unlockedAchievementCount)
                : undefined,
            mathLabInteractions:
              typeof d.mathLabInteractions === 'number' &&
              Number.isFinite(d.mathLabInteractions)
                ? Math.max(0, d.mathLabInteractions)
                : undefined,
            simulationInteractions:
              typeof d.simulationInteractions === 'number' &&
              Number.isFinite(d.simulationInteractions)
                ? Math.max(0, d.simulationInteractions)
                : undefined,
            exploredKingdomIds: Array.isArray(d.exploredKingdomIds)
              ? d.exploredKingdomIds.filter((x: unknown): x is string => typeof x === 'string')
              : undefined,
            activeStudyDates: Array.isArray(d.activeStudyDates)
              ? d.activeStudyDates.filter((x: unknown): x is string => typeof x === 'string')
              : undefined,
            retriedWrongCount:
              typeof d.retriedWrongCount === 'number' && Number.isFinite(d.retriedWrongCount)
                ? Math.max(0, d.retriedWrongCount)
                : undefined,
            updatedAtIso: tsToIso(d.updatedAt),
          },
        };
      },
      { ttlMs: PLAYER_PROFILE_CACHE_TTL_MS, forceRefresh },
    );
    return res.found ? res.data : null;
  } catch (err) {
    console.warn('PlayerProfile cloud fetch skipped:', err);
    return null;
  }
}

export async function syncPlayerAchievementToCloud(
  pa: PlayerAchievementRecord,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeId = sanitizeRewardEventId(`${user.uid}_${pa.achievementId}`);
  const syncedKey = `${SYNCED_PLAYER_ACH_LS_PREFIX}${user.uid}`;
  if (loadLocalSyncedSet(syncedKey).has(safeId)) return;

  const ref = doc(db, GAMIFICATION_COLLECTIONS.playerAchievements, safeId);
  try {
    try {
      await setDoc(ref, {
        id: safeId,
        userId: user.uid,
        achievementId: sanitizeRewardEventId(pa.achievementId),
        code: sanitizeRewardEventId(pa.code),
        title: pa.title.slice(0, 120),
        group: pa.group,
        rewardEventId: sanitizeRewardEventId(pa.rewardEventId),
        createdAt: serverTimestamp(),
      });
      trackFirestoreWrite('quests_games', 1);
    } catch (createErr) {
      if (!isAlreadyExistsOrImmutableError(createErr)) {
        throw createErr;
      }
    }
    markLocalSyncedId(syncedKey, safeId);
  } catch (err) {
    console.warn('PlayerAchievement cloud sync skipped:', err);
  }
}

/**
 * Owner-only audited manual XP/Star adjustment — writes BOTH xpTransactions and adminLogs.
 */
export async function writeAuditedAdminAdjustmentToCloud(params: {
  targetUserId: string;
  eventId: string;
  xpDelta: number;
  starDelta: number;
  reason: string;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeId = sanitizeRewardEventId(params.eventId);
  const txRef = doc(db, GAMIFICATION_COLLECTIONS.xpTransactions, safeId);
  try {
    await setDoc(txRef, {
      id: safeId,
      eventId: safeId,
      userId: sanitizeRewardEventId(params.targetUserId),
      type: 'admin_adjustment',
      xpDelta: Math.round(params.xpDelta),
      starDelta: Math.round(params.starDelta),
      reason: `Điều chỉnh thủ công bởi Chủ sở hữu`,
      adminNote: params.reason.trim().slice(0, 400),
      actorEmail: (user.email ?? 'owner').slice(0, 160),
      createdAt: serverTimestamp(),
    });

    await writeAdminLogDoc({
      section: 'Cài đặt Gamification',
      action: 'Điều chỉnh XP/Sao thủ công',
      targetCollection: GAMIFICATION_COLLECTIONS.xpTransactions,
      targetId: safeId,
      detail: `Tài khoản ${params.targetUserId}: XP ${params.xpDelta >= 0 ? '+' : ''}${params.xpDelta}, Sao ${params.starDelta >= 0 ? '+' : ''}${params.starDelta}. Lý do: ${params.reason}`,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `xpTransactions/${safeId}`);
  }
}

/**
 * Owner-only fetch recent cloud xpTransactions & rewardEvents for inspection.
 * Cached in IndexedDB for 15 minutes (single-flight deduplicated) so switching tabs costs 0 reads.
 */
export async function fetchCloudGamificationAuditLogs(forceRefresh = false): Promise<{
  transactions: XpTransactionRecord[];
  events: RewardEventRecord[];
}> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return { transactions: [], events: [] };
  try {
    return await fetchWithPersistentCache<{
      transactions: XpTransactionRecord[];
      events: RewardEventRecord[];
    }>(
      GAMIFICATION_AUDIT_CACHE_KEY,
      async () => {
        const txQuery = query(
          collection(db, GAMIFICATION_COLLECTIONS.xpTransactions),
          orderBy('createdAt', 'desc'),
          limit(40),
        );
        const { snap: txSnap, fromLocalCache } = forceRefresh
          ? { snap: await getDocs(txQuery), fromLocalCache: false }
          : await getDocsCacheFirst(txQuery);
        if (!fromLocalCache) {
          trackFirestoreRead('quests_games', Math.max(1, txSnap.size));
        }

        const transactions: XpTransactionRecord[] = txSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            eventId: String(data.eventId ?? d.id),
            userId: String(data.userId ?? ''),
            type: data.type ?? 'first_time_correct',
            xpDelta: Number(data.xpDelta ?? 0),
            starDelta: Number(data.starDelta ?? 0),
            reason: String(data.reason ?? ''),
            sourceId: typeof data.sourceId === 'string' ? data.sourceId : undefined,
            subjectId: typeof data.subjectId === 'string' ? data.subjectId : undefined,
            adminNote: typeof data.adminNote === 'string' ? data.adminNote : undefined,
            actorEmail: typeof data.actorEmail === 'string' ? data.actorEmail : undefined,
            createdAtIso: tsToIso(data.createdAt),
          };
        });

        // Derive RewardEventRecord view directly from authoritative xpTransactions (saves 100 reads/open)
        const events: RewardEventRecord[] = transactions.map((tx) => ({
          id: tx.id,
          eventId: tx.eventId,
          userId: tx.userId,
          type: tx.type,
          status: 'granted',
          xpDelta: tx.xpDelta,
          starDelta: tx.starDelta,
          duplicateAttempts: 0,
          createdAtIso: tx.createdAtIso,
          lastAttemptAtIso: tx.createdAtIso,
        }));

        return { transactions, events };
      },
      { ttlMs: GAMIFICATION_AUDIT_TTL_MS, forceRefresh },
    );
  } catch {
    return { transactions: [], events: [] };
  }
}
