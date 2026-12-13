import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  Timestamp,
  where,
} from 'firebase/firestore';
import { auth, db } from './config';
import { trackFirestoreRead } from './quotaMonitor';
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

const PROGRESS_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes per student

interface CachedSnapshotEntry {
  fetchedAtMs: number;
  data: AdminStudentProgressSnapshot;
}

const studentProgressCache = new Map<string, CachedSnapshotEntry>();
const inFlightByUid = new Map<string, Promise<AdminStudentProgressSnapshot>>();

function tsToIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string' && val.length > 0) return val;
  return new Date().toISOString();
}

export function clearAdminStudentProgressCache(uid?: string): void {
  if (uid) {
    studentProgressCache.delete(uid);
  } else {
    studentProgressCache.clear();
  }
}

/**
 * Quota-optimal, on-demand single-student progress loader for Admin.
 * - Zero reads when browsing the student roster.
 * - Runs 1 doc get + 4 tiny bounded queries ONLY when Admin opens a student's detail modal.
 * - Cached in memory for 5 minutes per student UID (reopening within 5 min = 0 reads).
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

  if (!forceRefresh) {
    const cached = studentProgressCache.get(trimmedUid);
    if (cached && Date.now() - cached.fetchedAtMs < PROGRESS_CACHE_TTL_MS) {
      return { ...cached.data, fromCache: true };
    }
    const pending = inFlightByUid.get(trimmedUid);
    if (pending) return pending;
  }

  const promise = (async (): Promise<AdminStudentProgressSnapshot> => {
    const [profileSnap, progressSnap, attemptsSnap, answersSnap, miniGamesSnap] =
      await Promise.all([
        getDoc(doc(db, 'playerProfiles', trimmedUid)),
        getDocs(
          query(
            collection(db, 'studentProgress'),
            where('userId', '==', trimmedUid),
            limit(15),
          ),
        ),
        getDocs(
          query(
            collection(db, 'studentAttempts'),
            where('userId', '==', trimmedUid),
            limit(30),
          ),
        ),
        getDocs(
          query(
            collection(db, 'studentAnswers'),
            where('userId', '==', trimmedUid),
            limit(20),
          ),
        ),
        getDocs(
          query(
            collection(db, 'miniGameRuns'),
            where('userId', '==', trimmedUid),
            limit(15),
          ),
        ),
      ]);

    const totalReads =
      1 +
      Math.max(1, progressSnap.size) +
      Math.max(1, attemptsSnap.size) +
      Math.max(1, answersSnap.size) +
      Math.max(1, miniGamesSnap.size);
    trackFirestoreRead('admin', totalReads);

    let profile: AdminStudentProfileSnapshot | null = null;
    if (profileSnap.exists()) {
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

    const subjectProgress: AdminStudentSubjectProgressItem[] = progressSnap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: String(data.userId ?? trimmedUid),
          subjectId: String(data.subjectId ?? 'toan'),
          completedTargetIds: Array.isArray(data.completedTargetIds)
            ? data.completedTargetIds.filter((x: unknown): x is string => typeof x === 'string')
            : [],
          bestPercent: Number(data.bestPercent ?? 0),
          totalAttempts: Number(data.totalAttempts ?? 0),
          updatedAtIso: tsToIso(data.updatedAt),
        };
      })
      .sort((a, b) => b.totalAttempts - a.totalAttempts);

    const attempts: AdminStudentAttemptItem[] = attemptsSnap.docs
      .map((d): AdminStudentAttemptItem => {
        const data = d.data();
        const studyMode: 'practice' | 'mock_exam' =
          data.studyMode === 'mock_exam' ? 'mock_exam' : 'practice';
        const targetType: 'exam' | 'topic' | 'lesson' =
          data.targetType === 'topic' || data.targetType === 'lesson'
            ? data.targetType
            : 'exam';
        const status: 'in_progress' | 'completed' =
          data.status === 'completed' ? 'completed' : 'in_progress';
        return {
          id: d.id,
          userId: String(data.userId ?? trimmedUid),
          subjectId: String(data.subjectId ?? 'toan'),
          studyMode,
          targetType,
          targetId: String(data.targetId ?? ''),
          title: String(data.title ?? 'Bài làm'),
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
        };
      })
      .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));

    const answers: AdminStudentAnswerItem[] = answersSnap.docs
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
          questionType: String(data.questionType ?? 'essay'),
          answerPayload: String(data.answerPayload ?? ''),
          autoScore: Number(data.autoScore ?? 0),
          maxScore: Number(data.maxScore ?? 1),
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

    const miniGameRuns: MiniGameRunRecord[] = miniGamesSnap.docs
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

    studentProgressCache.set(trimmedUid, {
      fetchedAtMs: Date.now(),
      data: snapshot,
    });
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
