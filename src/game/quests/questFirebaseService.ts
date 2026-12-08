import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  Unsubscribe,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../../firebase/config';
import { writeAdminLogDoc } from '../../firebase/sharedDbService';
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

/**
 * Subscribe to all published quest definitions for students on every device.
 */
export function subscribePublishedQuestDefinitions(
  onUpdate: (quests: QuestDefinitionRecord[]) => void,
): Unsubscribe {
  const q = query(
    collection(db, QUEST_COLLECTIONS.questDefinitions),
    where('status', '==', 'published'),
    limit(200),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => mapDocToQuestDefinition(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => a.order - b.order);
      onUpdate(list);
    },
    (err) => {
      console.warn('QuestDefinitions snapshot fallback to defaults:', err.message);
      onUpdate([]);
    },
  );
}

/**
 * Owner-only subscription to ALL quest definitions (published, draft, archived).
 */
export function subscribeAdminQuestDefinitions(
  onUpdate: (quests: QuestDefinitionRecord[]) => void,
): Unsubscribe {
  const q = query(collection(db, QUEST_COLLECTIONS.questDefinitions), limit(300));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => mapDocToQuestDefinition(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => a.order - b.order);
      onUpdate(list);
    },
    (err) => {
      handleFirestoreError(err, OperationType.LIST, QUEST_COLLECTIONS.questDefinitions);
    },
  );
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
  const ref = doc(db, QUEST_COLLECTIONS.playerQuestClaims, safeClaimId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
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
    }
  } catch (err) {
    console.warn('PlayerQuestClaim cloud sync skipped:', err);
  }
}

/**
 * Subscribe to the signed-in student's own quest claims from Firestore.
 */
export function subscribeMyQuestClaims(
  uid: string,
  onUpdate: (claims: Record<string, PlayerQuestClaimRecord>) => void,
): Unsubscribe {
  const q = query(
    collection(db, QUEST_COLLECTIONS.playerQuestClaims),
    where('userId', '==', uid),
    limit(200),
  );
  return onSnapshot(
    q,
    (snap) => {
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
      onUpdate(map);
    },
    (err) => {
      console.warn('MyQuestClaims snapshot fallback to local:', err.message);
    },
  );
}

/**
 * Owner-only fetch recent playerQuestClaims for Admin Quest completion statistics.
 */
export async function fetchAllCloudQuestClaimsForAdmin(): Promise<
  PlayerQuestClaimRecord[]
> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return [];
  try {
    const snap = await getDocs(
      query(
        collection(db, QUEST_COLLECTIONS.playerQuestClaims),
        orderBy('createdAt', 'desc'),
        limit(300),
      ),
    );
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
  } catch {
    return [];
  }
}
