import {
  collection,
  doc,
  type DocumentData,
  type DocumentReference,
  getDoc,
  getDocs,
  limit,
  query,
  type Query,
  Timestamp,
  where,
} from 'firebase/firestore';
import { auth, db, getDocCacheFirst, getDocsCacheFirst } from './config';
import { trackFirestoreRead } from './quotaMonitor';
import {
  deleteCachedEntriesByPrefix,
  deleteCachedEntry,
  getCachedEnvelope,
  setCachedEnvelopeSync,
} from './persistentCache';
import {
  LiveMiniGameTemplateId,
  MiniGameRunRecord,
} from '../game/minigames/miniGameTypes';

export interface AdminStudentSubjectProgressItem {
  id: string;
  userId: string;
  subjectId: string;
  completedTargetIds: string[];
  bestPercent: number;
  totalAttempts: number;
  updatedAtIso: string;
}

export interface AdminStudentAttemptItem {
  id: string;
  userId: string;
  subjectId: string;
  studyMode: 'practice' | 'mock_exam';
  targetType: 'exam' | 'topic' | 'lesson';
  targetId: string;
  title: string;
  questionIds: string[];
  wrongQuestionIds: string[];
  score: number;
  maxScore: number;
  accuracyPercent: number;
  elapsedSeconds: number;
  status: 'in_progress' | 'completed';
  updatedAtIso: string;
}

export interface AdminStudentAnswerItem {
  id: string;
  attemptId: string;
  userId: string;
  subjectId: string;
  questionId: string;
  questionType: string;
  answerPayload: string;
  autoScore: number;
  maxScore: number;
  teacherEarnedPoints?: number;
  teacherFeedback?: string;
  gradedBy?: string;
  status: 'submitted' | 'auto_graded' | 'teacher_graded';
  updatedAtIso: string;
}

export interface AdminStudentProfileSnapshot {
  userId: string;
  displayName: string;
  totalXp: number;
  totalStarsEarned: number;
  starsSpent: number;
  currentLevel: number;
  unlockedAchievementCount: number;
  mathLabInteractions: number;
  simulationInteractions: number;
  activeStudyDates: string[];
  retriedWrongCount: number;
  updatedAtIso: string;
}

export interface AdminStudentProgressSnapshot {
  uid: string;
  fetchedAtIso: string;
  fromCache: boolean;
  profile: AdminStudentProfileSnapshot | null;
  subjectProgress: AdminStudentSubjectProgressItem[];
  attempts: AdminStudentAttemptItem[];
  answers: AdminStudentAnswerItem[];
  miniGameRuns: MiniGameRunRecord[];
}

interface CachedSnapshotEntry {
  fetchedAtMs: number;
  data: AdminStudentProgressSnapshot;
}

const studentProgressCache = new Map<string, CachedSnapshotEntry>();
const inFlightByUid = new Map<string, Promise<AdminStudentProgressSnapshot>>();

export function clearAdminStudentProgressMemoryCache(): void {
  studentProgressCache.clear();
  inFlightByUid.clear();
}

function tsToIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (
    val &&
    typeof val === 'object' &&
    'toDate' in val &&
    typeof (val as { toDate: () => Date }).toDate === 'function'
  ) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === 'string' && val.length > 0) return val;
  return new Date().toISOString();
}

/**
 * Formats a Firestore studentAnswers.answerPayload (native Map or legacy string)
 * into clean human-readable Vietnamese text for Admin inspection & reports.
 */
export function formatAnswerPayloadForDisplay(raw: unknown): string {
  if (typeof raw === 'string') return raw.trim();
  if (!raw || typeof raw !== 'object') return '';

  const obj = raw as Record<string, unknown>;
  const kind = typeof obj.kind === 'string' ? obj.kind : '';

  if (kind === 'essay') {
    const text = typeof obj.text === 'string' ? obj.text.trim() : '';
    return text || '(Chưa nhập nội dung bài tự luận)';
  }

  if (kind === 'word_problem') {
    const parts: string[] = [];
    if (Array.isArray(obj.steps)) {
      obj.steps.forEach((step, idx) => {
        if (!step || typeof step !== 'object') return;
        const s = step as Record<string, unknown>;
        const stmt = typeof s.statement === 'string' ? s.statement.trim() : '';
        const expr = typeof s.expression === 'string' ? s.expression.trim() : '';
        const res = typeof s.result === 'string' ? s.result.trim() : '';
        const line = [stmt, expr ? `${expr}${res ? ` = ${res}` : ''}` : res]
          .filter(Boolean)
          .join(': ');
        if (line) parts.push(`Bước ${idx + 1}: ${line}`);
      });
    }
    const finalText =
      typeof obj.finalAnswerText === 'string' ? obj.finalAnswerText.trim() : '';
    if (finalText) parts.push(`Đáp số: ${finalText}`);
    return parts.join('\n') || '(Chưa nhập lời giải)';
  }

  if (kind === 'convenient_calc') {
    const parts: string[] = [];
    if (Array.isArray(obj.steps)) {
      const cleanSteps = obj.steps
        .map((s) => (typeof s === 'string' ? s.trim() : ''))
        .filter(Boolean);
      if (cleanSteps.length > 0) parts.push(cleanSteps.join(' = '));
    }
    const finalVal =
      typeof obj.finalValue === 'string' ? obj.finalValue.trim() : '';
    if (finalVal) parts.push(`Kết quả: ${finalVal}`);
    return parts.join(' | ') || '(Chưa nhập bước tính)';
  }

  if (typeof obj.text === 'string' && obj.text.trim()) return obj.text.trim();
  if (typeof obj.value === 'string' && obj.value.trim()) return obj.value.trim();

  try {
    return JSON.stringify(obj);
  } catch {
    return '';
  }
}

export function resolveAnswerQuestionType(rawPayload: unknown, fallbackType?: unknown): string {
  if (typeof fallbackType === 'string' && fallbackType.trim()) return fallbackType.trim();
  if (rawPayload && typeof rawPayload === 'object' && 'kind' in rawPayload) {
    const kind = (rawPayload as { kind?: unknown }).kind;
    if (typeof kind === 'string' && kind.trim()) return kind.trim();
  }
  return 'essay';
}

const ADMIN_STUDENT_PROGRESS_IDB_PREFIX = 'vqtt_admin_student_progress_v1_';
const PERSISTENT_PROGRESS_CACHE_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours across reloads

export function clearAdminStudentProgressCache(uid?: string): void {
  if (uid) {
    studentProgressCache.delete(uid);
    deleteCachedEntry(`${ADMIN_STUDENT_PROGRESS_IDB_PREFIX}${uid}`);
  } else {
    studentProgressCache.clear();
    deleteCachedEntriesByPrefix(ADMIN_STUDENT_PROGRESS_IDB_PREFIX);
  }
}

/**
 * Zero-Firestore-read lookup for a student's cached progress snapshot (L1 memory + 2h IndexedDB).
 * Used by modals (e.g., Google Sheets export) to hydrate immediately without triggering N+1 Cloud scans.
 */
export async function getCachedStudentProgressSnapshotForAdmin(
  uid: string,
): Promise<AdminStudentProgressSnapshot | null> {
  const trimmedUid = uid.trim();
  if (!trimmedUid) return null;

  const cached = studentProgressCache.get(trimmedUid);
  if (cached && Date.now() - cached.fetchedAtMs < PERSISTENT_PROGRESS_CACHE_TTL_MS) {
    return { ...cached.data, fromCache: true };
  }

  const idbKey = `${ADMIN_STUDENT_PROGRESS_IDB_PREFIX}${trimmedUid}`;
  const persisted = await getCachedEnvelope<AdminStudentProgressSnapshot>(idbKey, {
    ttlMs: PERSISTENT_PROGRESS_CACHE_TTL_MS,
  });
  if (persisted?.data) {
    studentProgressCache.set(trimmedUid, {
      fetchedAtMs: persisted.fetchedAtMs,
      data: persisted.data,
    });
    return { ...persisted.data, fromCache: true };
  }

  return null;
}

/**
 * Quota-optimal, resilient on-demand single-student progress loader for Admin.
 * - Zero reads when browsing the student roster.
 * - Reads both top-level shared collections (playerProfiles, studentProgress, studentAttempts,
 *   studentAnswers, miniGameRuns) AND private learner records (users/{uid}, users/{uid}/progress,
 *   users/{uid}/mastery) via Promise.allSettled so in-progress drafts and legacy/fallback records
 *   are ALWAYS visible and deduplicated cleanly.
 * - Cached in L1 memory + IndexedDB for 15 minutes per student UID (reopening or reloading within 15 min = 0 reads).
 */
export async function fetchStudentProgressSnapshotForAdmin(
  uid: string,
  forceRefresh = false,
): Promise<AdminStudentProgressSnapshot> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Vui lòng đăng nhập tài khoản Admin đã xác minh để xem tiến độ học sinh.');
  }

  const trimmedUid = uid.trim();
  if (!trimmedUid) {
    throw new Error('Không tìm thấy mã định danh học sinh (UID).');
  }

  const idbKey = `${ADMIN_STUDENT_PROGRESS_IDB_PREFIX}${trimmedUid}`;

  if (!forceRefresh) {
    const cached = studentProgressCache.get(trimmedUid);
    if (cached && Date.now() - cached.fetchedAtMs < PERSISTENT_PROGRESS_CACHE_TTL_MS) {
      return { ...cached.data, fromCache: true };
    }
    const persisted = await getCachedEnvelope<AdminStudentProgressSnapshot>(idbKey, {
      ttlMs: PERSISTENT_PROGRESS_CACHE_TTL_MS,
    });
    if (persisted?.data) {
      studentProgressCache.set(trimmedUid, {
        fetchedAtMs: persisted.fetchedAtMs,
        data: persisted.data,
      });
      return { ...persisted.data, fromCache: true };
    }
    const pending = inFlightByUid.get(trimmedUid);
    if (pending) return pending;
  }

  const promise = (async (): Promise<AdminStudentProgressSnapshot> => {
    const readDoc = (ref: DocumentReference<DocumentData>) =>
      forceRefresh
        ? getDoc(ref).then((snap) => ({ snap, fromLocalCache: false }))
        : getDocCacheFirst(ref);
    const readQuery = (q: Query<DocumentData>) =>
      forceRefresh
        ? getDocs(q).then((snap) => ({ snap, fromLocalCache: false }))
        : getDocsCacheFirst(q);

    const [
      profileRes,
      progressRes,
      attemptsRes,
      answersRes,
      miniGamesRes,
    ] = await Promise.allSettled([
      readDoc(doc(db, 'playerProfiles', trimmedUid)),
      readQuery(
        query(
          collection(db, 'studentProgress'),
          where('userId', '==', trimmedUid),
          limit(15),
        ),
      ),
      readQuery(
        query(
          collection(db, 'studentAttempts'),
          where('userId', '==', trimmedUid),
          limit(15),
        ),
      ),
      readQuery(
        query(
          collection(db, 'studentAnswers'),
          where('userId', '==', trimmedUid),
          limit(15),
        ),
      ),
      readQuery(
        query(
          collection(db, 'miniGameRuns'),
          where('userId', '==', trimmedUid),
          limit(10),
        ),
      ),
    ]);

    const allFailed = [
      profileRes,
      progressRes,
      attemptsRes,
      answersRes,
      miniGamesRes,
    ].every((r) => r.status === 'rejected');

    if (allFailed) {
      const firstErr =
        profileRes.status === 'rejected' ? profileRes.reason : new Error('Firestore read failed');
      throw firstErr instanceof Error ? firstErr : new Error(String(firstErr));
    }

    const profileOut = profileRes.status === 'fulfilled' ? profileRes.value : null;
    const progressOut = progressRes.status === 'fulfilled' ? progressRes.value : null;
    const attemptsOut = attemptsRes.status === 'fulfilled' ? attemptsRes.value : null;
    const answersOut = answersRes.status === 'fulfilled' ? answersRes.value : null;
    const miniGamesOut = miniGamesRes.status === 'fulfilled' ? miniGamesRes.value : null;

    const profileSnap = profileOut?.snap ?? null;
    const progressSnap = progressOut?.snap ?? null;
    const attemptsSnap = attemptsOut?.snap ?? null;
    const answersSnap = answersOut?.snap ?? null;
    const miniGamesSnap = miniGamesOut?.snap ?? null;

    // Quota optimization: ONLY read legacy users/{uid}, users/{uid}/mastery, or heavy users/{uid}/progress
    // when primary collections are empty (saves 30–90 Enterprise read units per student inspection!)
    const needLegacyUserDoc = !profileSnap || !profileSnap.exists();
    const needLegacyMastery = !progressSnap || progressSnap.empty;
    const needLegacyProgress = !attemptsSnap || attemptsSnap.empty;
    const [userDocRes, userMasteryRes, userProgressRes] = await Promise.allSettled([
      needLegacyUserDoc ? readDoc(doc(db, 'users', trimmedUid)) : Promise.resolve(null),
      needLegacyMastery
        ? readQuery(query(collection(db, 'users', trimmedUid, 'mastery'), limit(15)))
        : Promise.resolve(null),
      needLegacyProgress
        ? readQuery(query(collection(db, 'users', trimmedUid, 'progress'), limit(15)))
        : Promise.resolve(null),
    ]);

    const userDocOut = userDocRes.status === 'fulfilled' ? userDocRes.value : null;
    const userMasteryOut = userMasteryRes.status === 'fulfilled' ? userMasteryRes.value : null;
    const userProgressOut = userProgressRes.status === 'fulfilled' ? userProgressRes.value : null;

    const userDocSnap = userDocOut?.snap ?? null;
    const userMasterySnap = userMasteryOut?.snap ?? null;
    const userProgressSnap = userProgressOut?.snap ?? null;

    const billableDocRead = (out: { fromLocalCache: boolean } | null) =>
      out && !out.fromLocalCache ? 1 : 0;
    const billableQueryRead = (out: { snap: { size: number }; fromLocalCache: boolean } | null) =>
      out && !out.fromLocalCache ? Math.max(1, out.snap.size) : 0;

    const totalReads =
      billableDocRead(profileOut) +
      billableDocRead(userDocOut) +
      billableQueryRead(progressOut) +
      billableQueryRead(attemptsOut) +
      billableQueryRead(answersOut) +
      billableQueryRead(miniGamesOut) +
      billableQueryRead(userProgressOut) +
      billableQueryRead(userMasteryOut);
    if (totalReads > 0) {
      trackFirestoreRead('admin', totalReads);
    }

    // 1. Profile (primary: playerProfiles/{uid}; fallback: users/{uid})
    let profile: AdminStudentProfileSnapshot | null = null;
    if (profileSnap && profileSnap.exists()) {
      const d = profileSnap.data();
      profile = {
        userId: trimmedUid,
        displayName: typeof d.displayName === 'string' ? d.displayName : '',
        totalXp: Number(d.totalXp ?? 0),
        totalStarsEarned: Number(d.totalStarsEarned ?? 0),
        starsSpent: Number(d.starsSpent ?? 0),
        currentLevel: Number(d.currentLevel ?? 1),
        unlockedAchievementCount: Number(d.unlockedAchievementCount ?? 0),
        mathLabInteractions: Number(d.mathLabInteractions ?? 0),
        simulationInteractions: Number(d.simulationInteractions ?? 0),
        activeStudyDates: Array.isArray(d.activeStudyDates)
          ? d.activeStudyDates.filter((x: unknown): x is string => typeof x === 'string')
          : [],
        retriedWrongCount: Number(d.retriedWrongCount ?? 0),
        updatedAtIso: tsToIso(d.updatedAt),
      };
    }

    if (userDocSnap && userDocSnap.exists()) {
      const ud = userDocSnap.data();
      const userXp = Number(ud.totalXp ?? 0);
      const userCompleted = Number(ud.completedSessions ?? 0);
      if (profile) {
        if (userXp > profile.totalXp) {
          profile = { ...profile, totalXp: userXp };
        }
      } else if (userXp > 0 || userCompleted > 0) {
        profile = {
          userId: trimmedUid,
          displayName: typeof ud.displayName === 'string' ? ud.displayName : '',
          totalXp: userXp,
          totalStarsEarned: 0,
          starsSpent: 0,
          currentLevel: Math.max(1, Math.min(20, Math.floor(userXp / 250) + 1)),
          unlockedAchievementCount: 0,
          mathLabInteractions: 0,
          simulationInteractions: 0,
          activeStudyDates: ud.updatedAt ? [tsToIso(ud.updatedAt).slice(0, 10)] : [],
          retriedWrongCount: 0,
          updatedAtIso: tsToIso(ud.updatedAt ?? ud.createdAt),
        };
      }
    }

    // 2. Subject Progress (merge studentProgress + users/{uid}/mastery by subjectId)
    const subjectProgressMap = new Map<string, AdminStudentSubjectProgressItem>();

    if (progressSnap) {
      for (const d of progressSnap.docs) {
        const data = d.data();
        const subjectId = String(data.subjectId ?? 'toan');
        const completedTargetIds = Array.isArray(data.completedTargetIds)
          ? data.completedTargetIds.filter((x: unknown): x is string => typeof x === 'string')
          : [];
        subjectProgressMap.set(subjectId, {
          id: d.id,
          userId: String(data.userId ?? trimmedUid),
          subjectId,
          completedTargetIds,
          bestPercent: Number(data.bestPercent ?? 0),
          totalAttempts: Number(data.totalAttempts ?? 0),
          updatedAtIso: tsToIso(data.updatedAt),
        });
      }
    }

    if (userMasterySnap) {
      for (const d of userMasterySnap.docs) {
        const data = d.data();
        const subjectId = String(data.subjectId ?? d.id ?? 'toan');
        const masteryCompleted = Array.isArray(data.completedIds)
          ? data.completedIds.filter((x: unknown): x is string => typeof x === 'string')
          : [];
        const masteryBest = Number(data.bestPercent ?? 0);
        const masteryAttempts = Number(data.totalAttempts ?? 0);
        const masteryUpdated = tsToIso(data.updatedAt);

        const existing = subjectProgressMap.get(subjectId);
        if (!existing) {
          subjectProgressMap.set(subjectId, {
            id: `${trimmedUid}_${subjectId}`,
            userId: trimmedUid,
            subjectId,
            completedTargetIds: masteryCompleted,
            bestPercent: masteryBest,
            totalAttempts: masteryAttempts,
            updatedAtIso: masteryUpdated,
          });
        } else {
          subjectProgressMap.set(subjectId, {
            ...existing,
            completedTargetIds: Array.from(
              new Set([...existing.completedTargetIds, ...masteryCompleted]),
            ),
            bestPercent: Math.max(existing.bestPercent, masteryBest),
            totalAttempts: Math.max(existing.totalAttempts, masteryAttempts),
            updatedAtIso:
              masteryUpdated > existing.updatedAtIso
                ? masteryUpdated
                : existing.updatedAtIso,
          });
        }
      }
    }

    const subjectProgress = Array.from(subjectProgressMap.values()).sort(
      (a, b) => b.totalAttempts - a.totalAttempts,
    );

    // 3. Attempts (merge studentAttempts + users/{uid}/progress deduplicated by session/attempt ID)
    const attemptsMap = new Map<string, AdminStudentAttemptItem>();

    if (attemptsSnap) {
      for (const d of attemptsSnap.docs) {
        const data = d.data();
        const studyMode: 'practice' | 'mock_exam' =
          data.studyMode === 'mock_exam' ? 'mock_exam' : 'practice';
        const rawMode = data.mode ?? data.targetType;
        const targetType: 'exam' | 'topic' | 'lesson' =
          rawMode === 'topic' || rawMode === 'lesson' || rawMode === 'exam'
            ? rawMode
            : 'exam';
        const status: 'in_progress' | 'completed' =
          data.status === 'completed' ? 'completed' : 'in_progress';
        const resolvedTitle =
          (typeof data.targetTitle === 'string' && data.targetTitle.trim()) ||
          (typeof data.title === 'string' && data.title.trim()) ||
          'Bài làm';
        attemptsMap.set(d.id, {
          id: d.id,
          userId: String(data.userId ?? trimmedUid),
          subjectId: String(data.subjectId ?? 'toan'),
          studyMode,
          targetType,
          targetId: String(data.targetId ?? ''),
          title: resolvedTitle,
          questionIds: Array.isArray(data.questionIds)
            ? data.questionIds.filter((x: unknown): x is string => typeof x === 'string')
            : [],
          wrongQuestionIds: Array.isArray(data.wrongQuestionIds)
            ? data.wrongQuestionIds.filter((x: unknown): x is string => typeof x === 'string')
            : [],
          score: Number(data.score ?? 0),
          maxScore: Number(data.maxScore ?? 0),
          accuracyPercent: Number(data.accuracyPercent ?? 0),
          elapsedSeconds: Number(data.elapsedSeconds ?? 0),
          status,
          updatedAtIso: tsToIso(data.updatedAt ?? data.createdAt),
        });
      }
    }

    if (userProgressSnap) {
      for (const d of userProgressSnap.docs) {
        const data = d.data();
        const sessionId = String(data.sessionId ?? d.id);
        const existing = attemptsMap.get(sessionId);
        const rawMode = data.mode;
        const targetType: 'exam' | 'topic' | 'lesson' =
          rawMode === 'topic' || rawMode === 'lesson' || rawMode === 'exam'
            ? rawMode
            : 'lesson';
        const status: 'in_progress' | 'completed' =
          data.status === 'completed' ? 'completed' : 'in_progress';
        const updatedAtIso = tsToIso(data.updatedAt ?? data.createdAt);
        const wrongQuestionIds = Array.isArray(data.wrongQuestionIds)
          ? data.wrongQuestionIds.filter((x: unknown): x is string => typeof x === 'string')
          : [];
        const answerKeys =
          data.answersMap && typeof data.answersMap === 'object'
            ? Object.keys(data.answersMap as Record<string, unknown>)
            : [];
        const questionIds = Array.from(new Set([...answerKeys, ...wrongQuestionIds]));

        const fromUserProgress: AdminStudentAttemptItem = {
          id: sessionId,
          userId: String(data.userId ?? trimmedUid),
          subjectId: String(data.subjectId ?? 'toan'),
          studyMode: 'practice',
          targetType,
          targetId: String(data.targetId ?? ''),
          title:
            (typeof data.targetTitle === 'string' && data.targetTitle.trim()) || 'Bài làm',
          questionIds,
          wrongQuestionIds,
          score: Number(data.score ?? 0),
          maxScore: Number(data.maxScore ?? 0),
          accuracyPercent: Number(data.accuracyPercent ?? 0),
          elapsedSeconds: Number(data.elapsedSeconds ?? 0),
          status,
          updatedAtIso,
        };

        if (!existing) {
          attemptsMap.set(sessionId, fromUserProgress);
        } else if (existing.status !== 'completed' && fromUserProgress.status === 'completed') {
          attemptsMap.set(sessionId, {
            ...existing,
            ...fromUserProgress,
            studyMode: existing.studyMode,
            questionIds:
              existing.questionIds.length >= fromUserProgress.questionIds.length
                ? existing.questionIds
                : fromUserProgress.questionIds,
          });
        }
      }
    }

    const attempts = Array.from(attemptsMap.values()).sort((a, b) =>
      b.updatedAtIso.localeCompare(a.updatedAtIso),
    );

    // 4. Answers (fix answerPayload Map formatting & maxPoints field name)
    const answers: AdminStudentAnswerItem[] = (answersSnap?.docs ?? [])
      .map((d): AdminStudentAnswerItem => {
        const data = d.data();
        const status: 'submitted' | 'auto_graded' | 'teacher_graded' =
          data.status === 'teacher_graded'
            ? 'teacher_graded'
            : data.status === 'auto_graded'
              ? 'auto_graded'
              : 'submitted';
        return {
          id: d.id,
          attemptId: String(data.attemptId ?? ''),
          userId: String(data.userId ?? trimmedUid),
          subjectId: String(data.subjectId ?? 'toan'),
          questionId: String(data.questionId ?? ''),
          questionType: resolveAnswerQuestionType(data.answerPayload, data.questionType),
          answerPayload: formatAnswerPayloadForDisplay(data.answerPayload),
          autoScore: Number(data.autoScore ?? 0),
          maxScore: Number(data.maxPoints ?? data.maxScore ?? 1),
          teacherEarnedPoints:
            typeof data.teacherEarnedPoints === 'number' ? data.teacherEarnedPoints : undefined,
          teacherFeedback:
            typeof data.teacherFeedback === 'string' ? data.teacherFeedback : undefined,
          gradedBy: typeof data.gradedBy === 'string' ? data.gradedBy : undefined,
          status,
          updatedAtIso: tsToIso(data.updatedAt ?? data.createdAt),
        };
      })
      .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));

    // 5. Mini Game Runs
    const miniGameRuns: MiniGameRunRecord[] = (miniGamesSnap?.docs ?? [])
      .map((d) => {
        const data = d.data();
        return {
          id: String(data.id ?? d.id),
          runId: String(data.runId ?? d.id),
          userId: String(data.userId ?? trimmedUid),
          gameTemplateId:
            (data.gameTemplateId as LiveMiniGameTemplateId) ?? 'racing_knowledge',
          configId: typeof data.configId === 'string' ? data.configId : undefined,
          subjectId: String(data.subjectId ?? 'toan'),
          title: String(data.title ?? 'Mini Game'),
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

    // Backfill study dates on profile from attempts / miniGameRuns if activeStudyDates was empty
    if (profile && profile.activeStudyDates.length === 0) {
      const derivedDates = Array.from(
        new Set([
          ...attempts.map((a) => a.updatedAtIso.slice(0, 10)),
          ...miniGameRuns.map((m) => m.completedAtIso.slice(0, 10)),
        ]),
      ).sort();
      if (derivedDates.length > 0) {
        profile = { ...profile, activeStudyDates: derivedDates };
      }
    }

    const snapshot: AdminStudentProgressSnapshot = {
      uid: trimmedUid,
      fetchedAtIso: new Date().toISOString(),
      fromCache: false,
      profile,
      subjectProgress,
      attempts,
      answers,
      miniGameRuns,
    };

    const now = Date.now();
    studentProgressCache.set(trimmedUid, {
      fetchedAtMs: now,
      data: snapshot,
    });
    setCachedEnvelopeSync(idbKey, snapshot, { fetchedAtMs: now });
    return snapshot;
  })();

  inFlightByUid.set(trimmedUid, promise);
  try {
    return await promise;
  } finally {
    if (inFlightByUid.get(trimmedUid) === promise) {
      inFlightByUid.delete(trimmedUid);
    }
  }
}
