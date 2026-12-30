import {
  collection,
  deleteDoc,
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
  getDocsCacheFirst,
  handleFirestoreError,
  OperationType,
} from '../../firebase/config';
import {
  deleteCachedEntry,
  fetchWithPersistentCache,
  patchCachedValue,
  setCachedEnvelopeSync,
} from '../../firebase/persistentCache';
import { trackFirestoreRead, trackFirestoreWrite } from '../../firebase/quotaMonitor';
import {
  getCachedContentManifest,
  syncContentManifestPatchToCloud,
  writeAdminLogDoc,
} from '../../firebase/sharedDbService';
import { shouldSkipCollectionByManifestFlag } from '../../utils/firestoreQuotaHelpers';
import { sanitizeRewardEventId } from '../gamification/gamificationEngine';
import { PlayerQuestClaimRecord, QuestDefinitionRecord } from './questTypes';

export const QUEST_COLLECTIONS = {
  questDefinitions: 'questDefinitions',
  playerQuestClaims: 'playerQuestClaims',
} as const;

function tsToIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string' && val.length > 0) return val;
  return new Date().toISOString();
}

function mapDocToQuestDefinition(
  docId: string,
  d: Record<string, unknown>,
): QuestDefinitionRecord {
  return {
    missionId: String(d.missionId ?? docId),
    title: String(d.title ?? ''),
    description: String(d.description ?? ''),
    type: (d.type as QuestDefinitionRecord['type']) ?? 'daily',
    subjectId: (d.subjectId as QuestDefinitionRecord['subjectId']) ?? 'all',
    targetMode:
      typeof d.targetMode === 'string'
        ? (d.targetMode as QuestDefinitionRecord['targetMode'])
        : undefined,
    targetId: typeof d.targetId === 'string' && d.targetId.length > 0 ? d.targetId : undefined,
    conditionType:
      (d.conditionType as QuestDefinitionRecord['conditionType']) ??
      'activity_completed_today',
    targetValue: Number(d.targetValue ?? 1),
    startAtIso: String(d.startAtIso ?? '2025-09-01T00:00:00.000Z'),
    endAtIso: typeof d.endAtIso === 'string' && d.endAtIso.length > 0 ? d.endAtIso : undefined,
    xpReward: Number(d.xpReward ?? 30),
    starReward: Number(d.starReward ?? 1),
    badgeLabel:
      typeof d.badgeLabel === 'string' && d.badgeLabel.length > 0 ? d.badgeLabel : undefined,
    cosmeticRewardId:
      typeof d.cosmeticRewardId === 'string' && d.cosmeticRewardId.length > 0
        ? d.cosmeticRewardId
        : undefined,
    enabled: Boolean(d.enabled ?? true),
    status: (d.status as QuestDefinitionRecord['status']) ?? 'published',
    order: Number(d.order ?? 100),
    updatedAtIso: tsToIso(d.updatedAt),
  };
}

const LEGACY_QUEST_CACHE_KEY = 'vqtt_cache_published_quests_v1';
const PUBLISHED_QUESTS_IDB_KEY = 'vqtt_idb_published_quests_v2';
const ADMIN_QUESTS_IDB_KEY = 'vqtt_idb_admin_quests_v2';
const ADMIN_QUEST_CLAIMS_IDB_KEY = 'vqtt_idb_admin_quest_claims_v1';
const MY_QUEST_CLAIMS_IDB_PREFIX = 'vqtt_idb_my_quest_claims_v2_';

const QUEST_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (invalidated immediately on admin edits)
const MY_QUEST_CLAIMS_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (write-through patched on every claim)
const ADMIN_QUEST_CLAIMS_TTL_MS = 15 * 60 * 1000; // 15 minutes
const SYNCED_QUEST_CLAIMS_LS_PREFIX = 'vqtt_synced_quest_claims_v1_';

function loadSyncedQuestClaimIds(uid: string): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(`${SYNCED_QUEST_CLAIMS_LS_PREFIX}${uid}`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function markSyncedQuestClaimId(uid: string, id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const set = loadSyncedQuestClaimIds(uid);
    if (set.has(id)) return;
    set.add(id);
    window.localStorage.setItem(
      `${SYNCED_QUEST_CLAIMS_LS_PREFIX}${uid}`,
      JSON.stringify(Array.from(set).slice(-200)),
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function invalidateQuestDefinitionCache(): void {
  deleteCachedEntry(PUBLISHED_QUESTS_IDB_KEY);
  deleteCachedEntry(ADMIN_QUESTS_IDB_KEY);
  deleteCachedEntry(ADMIN_QUEST_CLAIMS_IDB_KEY);
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LEGACY_QUEST_CACHE_KEY);
  } catch {
    // Ignore
  }
}

/**
 * Quota-safe persistent cached loader for published quest definitions (IndexedDB + single-flight + admin cross-reuse).
 */
export function subscribePublishedQuestDefinitions(
  onUpdate: (quests: QuestDefinitionRecord[]) => void,
): Unsubscribe {
  let cancelled = false;

  void (async () => {
    try {
      // Phase 2 (P2-4): 0-read gating when Content Manifest confirms 0 published custom quests
      const manifest = getCachedContentManifest();
      if (shouldSkipCollectionByManifestFlag(manifest?.hasCustomQuests)) {
        if (!cancelled) onUpdate([]);
        return;
      }

      const data = await fetchWithPersistentCache<QuestDefinitionRecord[]>(
        PUBLISHED_QUESTS_IDB_KEY,
        async () => {
          const q = query(
            collection(db, QUEST_COLLECTIONS.questDefinitions),
            where('status', '==', 'published'),
            limit(150),
          );
          const { snap, fromLocalCache } = await getDocsCacheFirst(q);
          if (!fromLocalCache) {
            trackFirestoreRead('quests_games', Math.max(1, snap.size));
          }
          return snap.docs
            .map((d) => mapDocToQuestDefinition(d.id, d.data() as Record<string, unknown>))
            .sort((a, b) => a.order - b.order);
        },
        { ttlMs: QUEST_CACHE_TTL_MS },
      );
      if (!cancelled) onUpdate(data);
    } catch (err) {
      if (cancelled) return;
      console.warn(
        'QuestDefinitions fetch fallback to defaults:',
        err instanceof Error ? err.message : err,
      );
      onUpdate([]);
    }
  })();

  return () => {
    cancelled = true;
  };
}

/**
 * Quota-safe persistent cached loader for Owner-visible quest definitions (IndexedDB + single-flight).
 * Cross-populates published quest cache simultaneously so switching between Admin and Learner costs 0 reads.
 */
export function subscribeAdminQuestDefinitions(
  onUpdate: (quests: QuestDefinitionRecord[]) => void,
): Unsubscribe {
  let cancelled = false;

  void fetchWithPersistentCache<QuestDefinitionRecord[]>(
    ADMIN_QUESTS_IDB_KEY,
    async () => {
      const q = query(collection(db, QUEST_COLLECTIONS.questDefinitions), limit(250));
      const { snap, fromLocalCache } = await getDocsCacheFirst(q);
      if (!fromLocalCache) {
        trackFirestoreRead('quests_games', Math.max(1, snap.size));
      }
      const list = snap.docs
        .map((d) => mapDocToQuestDefinition(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => a.order - b.order);
      const published = list.filter((item) => item.status === 'published');
      // Cross-populate published cache simultaneously
      setCachedEnvelopeSync(PUBLISHED_QUESTS_IDB_KEY, published);
      void syncContentManifestPatchToCloud({ hasCustomQuests: published.length > 0 });
      return list;
    },
    { ttlMs: QUEST_CACHE_TTL_MS },
  )
    .then((data) => {
      if (!cancelled) onUpdate(data);
    })
    .catch((err) => {
      if (cancelled) return;
      console.warn(
        'Admin QuestDefinitions fetch warning:',
        err instanceof Error ? err.message : err,
      );
      onUpdate([]);
    });

  return () => {
    cancelled = true;
  };
}

/**
 * Owner-only upsert a QuestDefinitionRecord to Cloud Firestore + audit log.
 */
export async function saveQuestDefinitionToCloud(
  quest: QuestDefinitionRecord,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeMissionId = sanitizeRewardEventId(quest.missionId).slice(0, 120);
  const ref = doc(db, QUEST_COLLECTIONS.questDefinitions, safeMissionId);
  try {
    const snap = await getDoc(ref);
    trackFirestoreRead('quests_games', 1);
    const payload: Record<string, unknown> = {
      missionId: safeMissionId,
      title: quest.title.trim().slice(0, 160),
      description: quest.description.trim().slice(0, 400),
      type: quest.type,
      subjectId: String(quest.subjectId).slice(0, 64),
      conditionType: quest.conditionType,
      targetValue: Math.max(1, Math.min(500, Math.round(quest.targetValue))),
      startAtIso: (quest.startAtIso || new Date().toISOString()).slice(0, 64),
      xpReward: Math.max(0, Math.min(500, Math.round(quest.xpReward))),
      starReward: Math.max(0, Math.min(25, Math.round(quest.starReward))),
      enabled: Boolean(quest.enabled),
      status: quest.status,
      order: Math.max(1, Math.min(1000, Math.round(quest.order || 50))),
      updatedAt: serverTimestamp(),
    };
    if (quest.targetMode) payload.targetMode = quest.targetMode;
    if (quest.targetId && quest.targetId.trim()) {
      payload.targetId = quest.targetId.trim().slice(0, 128);
    }
    if (quest.endAtIso && quest.endAtIso.trim()) {
      payload.endAtIso = quest.endAtIso.trim().slice(0, 64);
    }
    if (quest.badgeLabel && quest.badgeLabel.trim()) {
      payload.badgeLabel = quest.badgeLabel.trim().slice(0, 120);
    }
    if (quest.cosmeticRewardId && quest.cosmeticRewardId.trim()) {
      payload.cosmeticRewardId = sanitizeRewardEventId(quest.cosmeticRewardId).slice(0, 128);
    }

    if (snap.exists()) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    trackFirestoreWrite('quests_games', 1);
    if (quest.status === 'published') {
      void syncContentManifestPatchToCloud({ hasCustomQuests: true });
    }

    invalidateQuestDefinitionCache();
    await writeAdminLogDoc({
      section: 'Quản lý Nhiệm vụ',
      action: snap.exists() ? 'Cập nhật nhiệm vụ' : 'Tạo nhiệm vụ mới',
      targetCollection: QUEST_COLLECTIONS.questDefinitions,
      targetId: safeMissionId,
      detail: `${quest.title} (${quest.type}) · Chỉ tiêu: ${quest.targetValue} · Thưởng: +${quest.xpReward} XP, +${quest.starReward} Sao · Trạng thái: ${quest.status}/${quest.enabled ? 'Bật' : 'Tắt'}.`,
    });
  } catch (err) {
    handleFirestoreError(
      err,
      OperationType.WRITE,
      `${QUEST_COLLECTIONS.questDefinitions}/${safeMissionId}`,
    );
  }
}

export async function deleteQuestDefinitionInCloud(
  missionId: string,
  title: string,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeId = sanitizeRewardEventId(missionId).slice(0, 120);
  const ref = doc(db, QUEST_COLLECTIONS.questDefinitions, safeId);
  try {
    await deleteDoc(ref);
    trackFirestoreWrite('quests_games', 1);
    invalidateQuestDefinitionCache();
    await writeAdminLogDoc({
      section: 'Quản lý Nhiệm vụ',
      action: 'Xóa nhiệm vụ tùy chỉnh',
      targetCollection: QUEST_COLLECTIONS.questDefinitions,
      targetId: safeId,
      detail: `Đã xóa nhiệm vụ "${title}" (${safeId}).`,
    });
  } catch (err) {
    handleFirestoreError(
      err,
      OperationType.DELETE,
      `${QUEST_COLLECTIONS.questDefinitions}/${safeId}`,
    );
  }
}

/**
 * Authenticated student append-only single-claim sync to /playerQuestClaims/{claimId}.
 */
export async function syncPlayerQuestClaimToCloud(
  claim: PlayerQuestClaimRecord,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeClaimId = sanitizeRewardEventId(`${user.uid}_${claim.rewardEventId}`).slice(0, 128);
  if (loadSyncedQuestClaimIds(user.uid).has(safeClaimId)) return;
  const ref = doc(db, QUEST_COLLECTIONS.playerQuestClaims, safeClaimId);
  try {
    // Quota optimization: playerQuestClaims is append-only (allow update: if false) -> direct setDoc (0 pre-reads!)
    try {
      await setDoc(ref, {
        id: safeClaimId,
        userId: user.uid,
        missionId: sanitizeRewardEventId(claim.missionId).slice(0, 120),
        periodKey: claim.periodKey.slice(0, 40),
        rewardEventId: sanitizeRewardEventId(claim.rewardEventId).slice(0, 128),
        xpAwarded: Math.max(0, Math.min(500, Math.round(claim.xpAwarded))),
        starsAwarded: Math.max(0, Math.min(25, Math.round(claim.starsAwarded))),
        createdAt: serverTimestamp(),
      });
      trackFirestoreWrite('quests_games', 1);
    } catch (createErr) {
      const code = String((createErr as { code?: unknown })?.code ?? '').toLowerCase();
      const msg = (createErr instanceof Error ? createErr.message : String(createErr)).toLowerCase();
      if (
        !code.includes('already-exists') &&
        !code.includes('permission-denied') &&
        !msg.includes('already exists') &&
        !msg.includes('missing or insufficient permissions')
      ) {
        throw createErr;
      }
    }
    markSyncedQuestClaimId(user.uid, safeClaimId);
    // Keep persistent cached claim map up to date so page reloads need 0 reads
    const cacheKey = `${MY_QUEST_CLAIMS_IDB_PREFIX}${user.uid}`;
    void patchCachedValue<Record<string, PlayerQuestClaimRecord>>(cacheKey, (existing) => ({
      ...(existing ?? {}),
      [claim.rewardEventId]: claim,
    }));
  } catch (err) {
    console.warn('PlayerQuestClaim cloud sync skipped:', err);
  }
}

/**
 * Quota-safe persistent cached loader for the signed-in student's own quest claims (IndexedDB + single-flight).
 */
export function subscribeMyQuestClaims(
  uid: string,
  onUpdate: (claims: Record<string, PlayerQuestClaimRecord>) => void,
): Unsubscribe {
  let cancelled = false;
  const cacheKey = `${MY_QUEST_CLAIMS_IDB_PREFIX}${uid}`;

  void fetchWithPersistentCache<Record<string, PlayerQuestClaimRecord>>(
    cacheKey,
    async () => {
      const q = query(
        collection(db, QUEST_COLLECTIONS.playerQuestClaims),
        where('userId', '==', uid),
        limit(30),
      );
      const { snap, fromLocalCache } = await getDocsCacheFirst(q);
      if (!fromLocalCache) {
        trackFirestoreRead('quests_games', Math.max(1, snap.size));
      }
      const map: Record<string, PlayerQuestClaimRecord> = {};
      for (const d of snap.docs) {
        const data = d.data();
        const eventId = String(data.rewardEventId ?? d.id);
        map[eventId] = {
          id: d.id,
          userId: String(data.userId ?? uid),
          missionId: String(data.missionId ?? ''),
          periodKey: String(data.periodKey ?? 'lifetime'),
          rewardEventId: eventId,
          xpAwarded: Number(data.xpAwarded ?? 0),
          starsAwarded: Number(data.starsAwarded ?? 0),
          claimedAtIso: tsToIso(data.createdAt),
        };
      }
      return map;
    },
    { ttlMs: MY_QUEST_CLAIMS_TTL_MS },
  )
    .then((data) => {
      if (!cancelled) onUpdate(data);
    })
    .catch((err) => {
      if (cancelled) return;
      console.warn(
        'MyQuestClaims fetch fallback to local:',
        err instanceof Error ? err.message : err,
      );
    });

  return () => {
    cancelled = true;
  };
}

/**
 * Owner-only fetch recent playerQuestClaims for Admin Quest completion statistics.
 * Cached in IndexedDB for 15 minutes (single-flight deduplicated).
 */
export async function fetchAllCloudQuestClaimsForAdmin(
  forceRefresh = false,
): Promise<PlayerQuestClaimRecord[]> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return [];
  try {
    return await fetchWithPersistentCache<PlayerQuestClaimRecord[]>(
      ADMIN_QUEST_CLAIMS_IDB_KEY,
      async () => {
        const q = query(
          collection(db, QUEST_COLLECTIONS.playerQuestClaims),
          orderBy('createdAt', 'desc'),
          limit(60),
        );
        const { snap, fromLocalCache } = forceRefresh
          ? { snap: await getDocs(q), fromLocalCache: false }
          : await getDocsCacheFirst(q);
        if (!fromLocalCache) {
          trackFirestoreRead('quests_games', Math.max(1, snap.size));
        }
        return snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: String(data.userId ?? ''),
            missionId: String(data.missionId ?? ''),
            periodKey: String(data.periodKey ?? 'lifetime'),
            rewardEventId: String(data.rewardEventId ?? d.id),
            xpAwarded: Number(data.xpAwarded ?? 0),
            starsAwarded: Number(data.starsAwarded ?? 0),
            claimedAtIso: tsToIso(data.createdAt),
          };
        });
      },
      { ttlMs: ADMIN_QUEST_CLAIMS_TTL_MS, forceRefresh },
    );
  } catch {
    return [];
  }
}
