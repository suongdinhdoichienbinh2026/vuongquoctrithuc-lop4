import React, { Suspense, useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { AlertTriangle, ArrowUpRight, Loader2, Lock, LogIn, Megaphone, UserPlus, X } from 'lucide-react';
import { AuthProvider, useAuth } from './firebase/authContext';
import {
  deleteCloudDraftSession,
  deleteLocalSession,
  fetchCloudSessions,
  loadLocalSessions,
  loadMockExamTimerConfig,
  mergeLocalAndCloudSessions,
  MockExamTimerConfig,
  saveLocalSession,
  saveLocalSessionsList,
  saveMockExamTimerConfig,
  syncSessionToCloud,
} from './firebase/progressService';
import {
  SharedCurriculumProvider,
  useSharedCurriculum,
} from './firebase/sharedCurriculumContext';
import {
  saveAppSettingsToCloud,
  syncStudentAttemptAndAnswersToCloud,
} from './firebase/sharedDbService';
import {
  MathSimulationMeta,
  resolveLinkedLessonForSimulation,
  subscribePublishedSimulations,
} from './firebase/simulationService';
import {
  PracticeMode,
  Question,
  QuestionGradeResult,
  SavedSession,
  StudyMode,
  SubjectId,
} from './types/curriculum';
import {
  gradeQuestion,
  shuffleIds,
  shuffleQuestionIdsPreservingParts,
} from './utils/gradingEngine';
import { ReportSemesterFilter } from './utils/semesterUtils';
import { getFeatureLabel, resolveCatalogEntryAccess } from './utils/accessControl';
import {
  clearMasteredInWrongBank,
  getWrongBankStats,
  loadRawWrongBank,
  markQuestionMasteredInBank,
  recordSessionIntoWrongBank,
  recordSingleCheckIntoWrongBank,
  removeQuestionFromWrongBank,
  requeueQuestionInBank,
  setWrongBankStorageUser,
  syncWrongBankWithSessionsAndCurriculum,
  WrongQuestionBankMap,
} from './utils/wrongQuestionBank';
import { GameSettingsProvider, useGameSettings } from './game/gameSettingsContext';
import { GamificationProvider, useGamification } from './game/gamification/gamificationContext';
import { QuestProvider, useQuests } from './game/quests/questContext';
import { QuestActionTarget } from './game/quests/questTypes';
import { MiniGameProvider } from './game/minigames/miniGameContext';
import { getKingdomTheme } from './game/kingdomThemes';
import { AmbientSkyCanvas } from './game/animation/AmbientSkyCanvas';
import {
  AchievementUnlockToast,
  LevelUpOverlay,
} from './game/animation/LevelUpOverlay';
import { QuestClaimOverlay } from './game/animation/QuestClaimOverlay';
import {
  PortalDestination,
  PortalTransitionOverlay,
} from './game/animation/PortalTransitionOverlay';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header, AppRoute, NavRoute } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { WorldMapHome } from './components/views/WorldMapHome';
import { StudentAccessGate } from './components/auth/StudentAccessGate';
import { shouldShowMobileBottomNav } from './utils/mobileNavHelper';
import { WorksheetPrintRequest } from './utils/worksheetPrintBuilder';

import { lazyWithRetry } from './utils/lazyWithRetry';

// Route-level code splitting keeps heavy Admin tools (docx/mammoth/pdfjs-dist)
// and secondary views out of the initial student bundle.
const QuestCenterView = lazyWithRetry(() =>
  import('./components/views/QuestCenterView').then((m) => ({ default: m.QuestCenterView })),
);
const MiniGameWorldView = lazyWithRetry(() =>
  import('./components/views/MiniGameWorldView').then((m) => ({ default: m.MiniGameWorldView })),
);
const CatalogView = lazyWithRetry(() =>
  import('./components/views/CatalogView').then((m) => ({ default: m.CatalogView })),
);
const TrainingValleyView = lazyWithRetry(() =>
  import('./components/views/TrainingValleyView').then((m) => ({ default: m.TrainingValleyView })),
);
const PracticeArena = lazyWithRetry(() =>
  import('./components/views/PracticeArena').then((m) => ({ default: m.PracticeArena })),
);
const SummaryView = lazyWithRetry(() =>
  import('./components/views/SummaryView').then((m) => ({ default: m.SummaryView })),
);
const ProgressView = lazyWithRetry(() =>
  import('./components/views/ProgressView').then((m) => ({ default: m.ProgressView })),
);
const MathSimulationViewer = lazyWithRetry(() =>
  import('./components/views/MathSimulationViewer').then((m) => ({
    default: m.MathSimulationViewer,
  })),
);
const AdminDashboardShell = lazyWithRetry(() =>
  import('./components/admin/AdminDashboardShell').then((m) => ({
    default: m.AdminDashboardShell,
  })),
);
const AdminLoginGate = lazyWithRetry(() =>
  import('./components/admin/AdminLoginGate').then((m) => ({ default: m.AdminLoginGate })),
);
const PrintWorksheetModal = lazyWithRetry(() =>
  import('./components/print/PrintWorksheetModal').then((m) => ({
    default: m.PrintWorksheetModal,
  })),
);
const QrListeningPage = lazyWithRetry(() =>
  import('./components/print/QrListeningPage').then((m) => ({
    default: m.QrListeningPage,
  })),
);

const RouteLoadingFallback: React.FC<{ label?: string }> = ({
  label = 'Đang tải nội dung học tập...',
}) => (
  <div className="min-h-[320px] flex flex-col items-center justify-center gap-3 text-slate-700 py-12">
    <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shadow-xs">
      <Loader2 className="w-6 h-6 animate-spin" />
    </div>
    <p className="text-sm font-bold text-slate-700">{label}</p>
  </div>
);

function createSessionId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function isAdminUrlLocation(): boolean {
  if (typeof window === 'undefined') return false;
  const p = window.location.pathname.toLowerCase();
  const h = window.location.hash.toLowerCase();
  return p === '/admin' || p.startsWith('/admin/') || h === '#/admin' || h.startsWith('#/admin/');
}

function getListenQuestionIdFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('listen')?.trim();
    return id && id.length > 0 ? id : null;
  } catch {
    return null;
  }
}

const AppShell: React.FC = () => {
  const {
    user,
    authReady,
    accessStatus,
    isOwner,
    isRegisteredMember,
    isGuestMode,
    guestOptedOutToLogin,
    canAccessApp,
    isSigningIn,
    updateLearnerStats,
    authError,
    authErrorCode,
    clearAuthError,
    enterGuestMode,
    exitGuestMode,
    signInWithGoogleRedirect,
  } = useAuth();
  const {
    subjects,
    allUnfilteredSubjects,
    questionMap,
    appSettings,
    publicSettingsLoaded,
    accessControl,
    viewerRole,
    getFeatureAccess,
    getKingdomAccess,
    patchAppSettingsLocally,
    cloudMockTimerConfig,
    getSubjectMetaById,
    getLessonsBySubject,
    getQuestionsByLesson,
    ensureSubjectCloudQuestionsLoaded,
  } = useSharedCurriculum();
  const { isSoundEffectivelyOn, toggleMuteAll } = useGameSettings();
  const {
    state: gamificationState,
    pendingLevelUp,
    pendingAchievementToast,
    dismissLevelUp,
    dismissAchievementToast,
    recordKingdomExplored,
    recordMathLabInteraction,
    recordSimulationInteraction,
    awardQuestionChecked,
    awardSessionCompleted,
  } = useGamification();
  const {
    pendingCelebration: pendingQuestCelebration,
    dismissCelebration: dismissQuestCelebration,
    evaluateQuests,
  } = useQuests();

  const [route, setRoute] = useState<AppRoute>(() =>
    isAdminUrlLocation() ? 'admin' : 'map',
  );
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>('toan');
  const [selectedSemester, setSelectedSemester] = useState<ReportSemesterFilter>(() => {
    if (typeof window === 'undefined') return 'all';
    try {
      const saved = window.localStorage.getItem('vqtt_selected_semester_v1');
      if (saved === 'hk1' || saved === 'hk2' || saved === 'all') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'all';
  });
  const handleChangeSemester = useCallback((next: ReportSemesterFilter) => {
    setSelectedSemester(next);
    try {
      window.localStorage.setItem('vqtt_selected_semester_v1', next);
    } catch {
      // Ignore storage access errors
    }
  }, []);
  const [catalogModeOverride, setCatalogModeOverride] = useState<
    'adventure' | PracticeMode | undefined
  >(undefined);
  const [studyMode, setStudyMode] = useState<StudyMode>('practice');
  const [localTimerFallback, setLocalTimerFallback] = useState<MockExamTimerConfig>(() =>
    loadMockExamTimerConfig(),
  );
  const mockTimerConfig: MockExamTimerConfig =
    Object.keys(cloudMockTimerConfig).length > 0 ? cloudMockTimerConfig : localTimerFallback;

  const activeUid = user?.uid ?? null;
  const activeUidRef = useRef<string | null>(activeUid);
  activeUidRef.current = activeUid;
  const hydratedSessionsUidRef = useRef<string | null>(null);

  const [sessions, setSessions] = useState<SavedSession[]>(() => {
    setWrongBankStorageUser(activeUid);
    return loadLocalSessions(activeUid);
  });
  const [publishedSimulations, setPublishedSimulations] = useState<MathSimulationMeta[]>([]);
  const [overlaySimulation, setOverlaySimulation] = useState<MathSimulationMeta | null>(null);
  const [printRequest, setPrintRequest] = useState<WorksheetPrintRequest | null>(null);
  const [wrongBank, setWrongBank] = useState<WrongQuestionBankMap>(() => {
    setWrongBankStorageUser(activeUid);
    return loadRawWrongBank();
  });
  const [valleyFocusSubjectId, setValleyFocusSubjectId] = useState<SubjectId | undefined>(
    undefined,
  );
  const [lastValleyUpdate, setLastValleyUpdate] = useState<{
    newlyAddedCount: number;
    newlyMasteredCount: number;
  } | null>(null);
  const [activeSession, setActiveSession] = useState<SavedSession | null>(null);
  const [isFreshSummary, setIsFreshSummary] = useState<boolean>(false);
  const [syncedSessionIds, setSyncedSessionIds] = useState<Record<string, boolean>>({});
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(true);
  const [pendingLeaveRoute, setPendingLeaveRoute] = useState<NavRoute | null>(null);
  const [isLeavingAndSaving, setIsLeavingAndSaving] = useState(false);
  const [dismissedBannerText, setDismissedBannerText] = useState<string | null>(null);
  const [memberPromptTarget, setMemberPromptTarget] = useState<string | null>(null);
  const [portalState, setPortalState] = useState<{
    destination: PortalDestination;
    onArrive: () => void;
  } | null>(null);

  // Switch isolated per-account localStorage cleanly whenever signed-in user changes
  useEffect(() => {
    setWrongBankStorageUser(activeUid);
    setSessions(loadLocalSessions(activeUid));
    setWrongBank(loadRawWrongBank());
    setActiveSession(null);
    setSyncedSessionIds({});
    setLastValleyUpdate(null);
    setPendingLeaveRoute(null);
    if (!activeUid) {
      hydratedSessionsUidRef.current = null;
    }
  }, [activeUid]);

  // One-time-per-login Cloud progress hydration AND Local->Cloud backfill (registered members only; Guests stay 100% local)
  useEffect(() => {
    if (!isRegisteredMember || !user || !user.emailVerified) return;
    if (hydratedSessionsUidRef.current === user.uid) return;
    hydratedSessionsUidRef.current = user.uid;

    let cancelled = false;
    const uid = user.uid;
    const existingLocalSnapshot = loadLocalSessions(uid);

    // Quota optimization: on a returning device that ALREADY has local sessions saved,
    // skip the eager Cloud `users/{uid}/progress` collection scan on boot (0 reads!).
    // Blank devices (Device 2 / new browser) still auto-restore up to 20 sessions from Cloud,
    // and students can manually sync anytime from ProgressView.
    if (existingLocalSnapshot.length > 0) {
      return;
    }

    void fetchCloudSessions().then(async (cloudSessions) => {
      if (cancelled) return;

      const cloudById = new Map(cloudSessions.map((cs) => [cs.sessionId, cs]));
      if (cloudSessions.length > 0) {
        setSyncedSessionIds((prev) => {
          const next = { ...prev };
          for (const cs of cloudSessions) {
            next[cs.sessionId] = true;
          }
          return next;
        });
      }

      const localSnapshot = loadLocalSessions(uid);
      const mergedSessions = mergeLocalAndCloudSessions(localSnapshot, cloudSessions);
      if (cloudSessions.length > 0) {
        setSessions(mergedSessions);
        saveLocalSessionsList(mergedSessions, uid);
      }

      // Quota-safe Local -> Cloud backfill for sessions completed/saved locally before Cloud sync succeeded
      const unsyncedCompleted = localSnapshot
        .filter((ls) => {
          if (ls.status !== 'completed') return false;
          const cloudMatch = cloudById.get(ls.sessionId);
          return !cloudMatch || cloudMatch.status !== 'completed';
        })
        .slice(0, 10);

      const unsyncedDrafts = localSnapshot
        .filter(
          (ls) =>
            ls.status === 'in_progress' &&
            Object.keys(ls.answers).length > 0 &&
            !cloudById.has(ls.sessionId),
        )
        .slice(0, 3);

      const toBackfill = [...unsyncedCompleted, ...unsyncedDrafts];
      if (toBackfill.length === 0 || cancelled) return;

      for (const localSess of toBackfill) {
        if (cancelled) return;
        const alreadyOnCloud = cloudById.has(localSess.sessionId);

        try {
          const ok = await syncSessionToCloud(localSess, alreadyOnCloud);
          if (ok && !cancelled) {
            setSyncedSessionIds((prev) => ({ ...prev, [localSess.sessionId]: true }));
          }
        } catch (err) {
          console.warn('Backfill users/progress skipped:', err);
        }

        if (localSess.status === 'completed') {
          try {
            const grades: Record<string, QuestionGradeResult> = {};
            for (const [qId, ans] of Object.entries(localSess.answers)) {
              const q = questionMap[qId];
              if (q) {
                grades[qId] = gradeQuestion(q, ans);
              }
            }
            const subjDone = mergedSessions.filter(
              (s) => s.status === 'completed' && s.subjectId === localSess.subjectId,
            );
            await syncStudentAttemptAndAnswersToCloud(localSess, grades, subjDone);
          } catch (err) {
            console.warn('Backfill studentAttempts skipped:', err);
          }
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isRegisteredMember, questionMap, user]);

  // When Guest Mode is ON, new signed-out visitors enter the Home screen directly in Guest Mode
  // unless they explicitly clicked Sign In / Sign Out to view the login screen.
  useEffect(() => {
    if (
      route !== 'admin' &&
      authReady &&
      publicSettingsLoaded &&
      !isRegisteredMember &&
      accessStatus === 'signed_out' &&
      accessControl.guestModeEnabled &&
      !isGuestMode &&
      !guestOptedOutToLogin
    ) {
      enterGuestMode();
    }
  }, [
    accessControl.guestModeEnabled,
    accessStatus,
    authReady,
    enterGuestMode,
    guestOptedOutToLogin,
    isGuestMode,
    isRegisteredMember,
    publicSettingsLoaded,
    route,
  ]);

  // If Admin turns off Guest Mode while a Guest is browsing, return cleanly to the access gate
  useEffect(() => {
    if (isGuestMode && !isRegisteredMember && appSettings && !accessControl.guestModeEnabled) {
      exitGuestMode();
    }
  }, [accessControl.guestModeEnabled, appSettings, exitGuestMode, isGuestMode, isRegisteredMember]);

  // On-demand per-subject Cloud question hydration (0 Firestore reads if subject has no Cloud overrides or is cached 7 days in IndexedDB)
  useEffect(() => {
    if (!canAccessApp) return;
    if (
      route === 'catalog' ||
      route === 'practice' ||
      route === 'summary' ||
      route === 'valley'
    ) {
      void ensureSubjectCloudQuestionsLoaded(selectedSubjectId);
    }
    if (activeSession?.subjectId) {
      void ensureSubjectCloudQuestionsLoaded(activeSession.subjectId);
    }
    if (route === 'valley' && valleyFocusSubjectId) {
      void ensureSubjectCloudQuestionsLoaded(valleyFocusSubjectId);
    }
  }, [
    activeSession?.subjectId,
    canAccessApp,
    ensureSubjectCloudQuestionsLoaded,
    route,
    selectedSubjectId,
    valleyFocusSubjectId,
  ]);

  // Enforce live route access if Admin hides/restricts the currently active screen
  useEffect(() => {
    if (route === 'quests' && getFeatureAccess('quests') !== 'allowed') {
      setRoute('map');
    } else if (route === 'minigames' && getFeatureAccess('minigames') !== 'allowed') {
      setRoute('map');
    } else if (route === 'valley' && getFeatureAccess('valley') !== 'allowed') {
      setRoute('map');
    } else if (route === 'progress' && getFeatureAccess('progress') !== 'allowed') {
      setRoute('map');
    } else if (route === 'catalog') {
      const catAccess = resolveCatalogEntryAccess(
        accessControl,
        viewerRole,
        allUnfilteredSubjects.map((s) => s.id),
      );
      if (catAccess !== 'allowed') {
        setRoute('map');
      }
    }
  }, [accessControl, allUnfilteredSubjects, getFeatureAccess, route, viewerRole]);

  useEffect(() => {
    setWrongBank((prev) =>
      syncWrongBankWithSessionsAndCurriculum(prev, sessions, questionMap),
    );
  }, [questionMap, sessions]);

  const wrongBankStats = useMemo(
    () => getWrongBankStats(wrongBank, questionMap),
    [questionMap, wrongBank],
  );

  useEffect(() => {
    if (appSettings) {
      setShuffleOptions(appSettings.defaultShuffleOptions);
    }
  }, [appSettings]);

  const simulationSubjectId: SubjectId =
    (route === 'practice' || route === 'summary') && activeSession
      ? activeSession.subjectId
      : selectedSubjectId;

  useEffect(() => {
    if (
      !canAccessApp ||
      (route !== 'catalog' && route !== 'practice' && route !== 'summary')
    ) {
      return;
    }
    const unsub = subscribePublishedSimulations(simulationSubjectId, setPublishedSimulations);
    return () => unsub();
  }, [canAccessApp, route, simulationSubjectId, user?.uid, isRegisteredMember]);

  useEffect(() => {
    if (route !== 'practice' && route !== 'summary') {
      setOverlaySimulation(null);
    }
  }, [route]);

  const activeSessionLinkedSimulation = useMemo(() => {
    if (!activeSession || activeSession.mode !== 'lesson' || publishedSimulations.length === 0) {
      return null;
    }
    const subjectLessons = getLessonsBySubject(activeSession.subjectId);
    for (const sim of publishedSimulations) {
      const matched = resolveLinkedLessonForSimulation(sim, subjectLessons);
      if (matched && matched.id === activeSession.targetId) {
        return sim;
      }
    }
    // Fallback: match by lesson number in session title (e.g. "Ôn lại câu sai — Bài 2. ...")
    const titleMatch = activeSession.targetTitle.match(/bài\s*0*(\d{1,3})(?!\d)/i);
    const num = titleMatch ? Number.parseInt(titleMatch[1], 10) : 0;
    if (num > 0) {
      return (
        publishedSimulations.find(
          (sim) =>
            sim.subjectId === activeSession.subjectId &&
            (sim.lessonNumber === num ||
              new RegExp(`(?:^|[^\\p{L}\\d])bài\\s*0*${num}(?!\\d)`, 'iu').test(sim.title)),
        ) ?? null
      );
    }
    return null;
  }, [activeSession, getLessonsBySubject, publishedSimulations]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  // Keep /admin URL synced with browser history (Back/Forward and direct URL /admin)
  useEffect(() => {
    const syncFromUrl = () => {
      if (isAdminUrlLocation()) {
        setRoute('admin');
      } else {
        setRoute((prev) => (prev === 'admin' ? 'map' : prev));
      }
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  const exitAdminToStudent = useCallback(() => {
    if (isAdminUrlLocation()) {
      window.history.pushState(null, '', '/');
    }
    setRoute('map');
  }, []);

  const handleUpdateMockTimerConfig = useCallback(
    (nextConfig: MockExamTimerConfig) => {
      setLocalTimerFallback(nextConfig);
      saveMockExamTimerConfig(nextConfig);
      if (user && user.emailVerified && isOwner) {
        void saveAppSettingsToCloud({
          appDisplayName: appSettings?.appDisplayName ?? 'Vương Quốc Tri Thức',
          defaultShuffleOptions: appSettings?.defaultShuffleOptions ?? true,
          defaultSoundEnabled: appSettings?.defaultSoundEnabled ?? true,
          allowGuestPractice: appSettings?.allowGuestPractice ?? false,
          mockExamLowTimePercent: appSettings?.mockExamLowTimePercent ?? 20,
          mockExamTimers: nextConfig,
          announcementBanner: appSettings?.announcementBanner ?? '',
          accessControl: appSettings?.accessControl,
        }).then((saved) => {
          patchAppSettingsLocally(saved);
        });
      }
    },
    [appSettings, isOwner, patchAppSettingsLocally, user],
  );

  const buildOptionOrderMap = useCallback(
    (questionIds: string[], shouldShuffle: boolean): Record<string, string[]> => {
      const map: Record<string, string[]> = {};
      for (const qId of questionIds) {
        const q = questionMap[qId];
        if (q && q.type === 'multiple_choice') {
          const ids = q.options.map((o) => o.id);
          map[qId] = shouldShuffle ? shuffleIds(ids, true) : ids;
        } else if (q && q.type === 'matching_pairs') {
          const ids = q.pairs.map((p) => p.id);
          map[qId] = shouldShuffle
            ? shuffleIds(ids, true)
            : q.rightOrder && q.rightOrder.length === ids.length
              ? q.rightOrder
              : shuffleIds(ids, true);
        } else if (q && q.type === 'multi_part_choice') {
          const ids = q.statements.map((s) => s.id);
          map[qId] = shouldShuffle ? shuffleIds(ids, true) : ids;
        } else if (q && q.type === 'sentence_order') {
          const idxIds = q.words.map((_, idx) => String(idx));
          map[qId] = shouldShuffle ? shuffleIds(idxIds, true) : idxIds;
        }
      }
      return map;
    },
    [questionMap],
  );

  const handleStartPractice = useCallback(
    (params: {
      mode: PracticeMode;
      studyMode?: StudyMode;
      durationMinutes?: number;
      subjectId: SubjectId;
      targetId: string;
      targetTitle: string;
      questionIds: string[];
      shuffleQuestions?: boolean;
      forceShuffleOptions?: boolean;
    }) => {
      // Defense-in-depth access control verification for kingdom, mode feature, and mock exam
      const kingdomAccess = getKingdomAccess(params.subjectId);
      if (kingdomAccess === 'hidden') return;
      if (kingdomAccess === 'locked_member_only') {
        const subj = getSubjectMetaById(params.subjectId);
        setMemberPromptTarget(`${subj.islandName} (${subj.name})`);
        return;
      }

      const isValleySession = params.targetId.startsWith('valley_');
      const modeFeatureKey = isValleySession
        ? 'valley'
        : params.mode === 'exam'
          ? 'catalog_exams'
          : params.mode === 'topic'
            ? 'catalog_topics'
            : 'catalog_lessons';
      const modeFeatureAccess = getFeatureAccess(modeFeatureKey);
      if (modeFeatureAccess === 'hidden') return;
      if (modeFeatureAccess === 'locked_member_only') {
        setMemberPromptTarget(getFeatureLabel(modeFeatureKey));
        return;
      }

      const requestedStudyMode: StudyMode = params.studyMode ?? studyMode;
      if (params.studyMode === 'mock_exam') {
        const mockAccess = getFeatureAccess('mock_exam');
        if (mockAccess === 'hidden') return;
        if (mockAccess === 'locked_member_only') {
          setMemberPromptTarget(getFeatureLabel('mock_exam'));
          return;
        }
      }
      const resolvedStudyMode: StudyMode =
        requestedStudyMode === 'mock_exam' && getFeatureAccess('mock_exam') !== 'allowed'
          ? 'practice'
          : requestedStudyMode;
      const orderedQuestionIds = params.shuffleQuestions
        ? shuffleQuestionIdsPreservingParts(params.questionIds, questionMap)
        : params.questionIds;
      const effectiveShuffleOptions = params.forceShuffleOptions
        ? true
        : shuffleOptions;
      const maxScore = orderedQuestionIds.reduce(
        (sum, id) => sum + (questionMap[id]?.points ?? 0),
        0,
      );

      let timeLimitSeconds: number | null = null;
      if (resolvedStudyMode === 'mock_exam') {
        const adminMinutes = mockTimerConfig[params.subjectId];
        const fallbackMinutes =
          params.durationMinutes ??
          Math.max(10, Math.min(60, Math.ceil(orderedQuestionIds.length * 2.5)));
        const finalMinutes = adminMinutes ?? fallbackMinutes;
        timeLimitSeconds = finalMinutes * 60;
      }

      const nowIso = new Date().toISOString();
      const newSession: SavedSession = {
        sessionId: createSessionId(
          resolvedStudyMode === 'mock_exam'
            ? `mock_${params.subjectId}`
            : `sess_${params.subjectId}`,
        ),
        mode: params.mode,
        studyMode: resolvedStudyMode,
        timeLimitSeconds,
        flaggedQuestionIds: [],
        submittedByTimeout: false,
        subjectId: params.subjectId,
        targetId: params.targetId,
        targetTitle: params.targetTitle,
        status: 'in_progress',
        questionIds: orderedQuestionIds,
        shuffleOptions: effectiveShuffleOptions,
        optionOrderMap: buildOptionOrderMap(orderedQuestionIds, effectiveShuffleOptions),
        currentIndex: 0,
        answers: {},
        checkedMap: {},
        hintLevels: {},
        score: 0,
        maxScore: Math.round(maxScore * 100) / 100,
        accuracyPercent: 0,
        wrongQuestionIds: [],
        elapsedSeconds: 0,
        createdAtIso: nowIso,
        updatedAtIso: nowIso,
      };
      setSelectedSubjectId(params.subjectId);
      setActiveSession(newSession);
      setIsFreshSummary(false);
      const updatedList = saveLocalSession(newSession, activeUidRef.current);
      setSessions(updatedList);
      setRoute('practice');
    },
    [
      buildOptionOrderMap,
      getFeatureAccess,
      getKingdomAccess,
      getSubjectMetaById,
      mockTimerConfig,
      questionMap,
      shuffleOptions,
      studyMode,
    ],
  );

  const handleResumeSession = useCallback(
    (session: SavedSession) => {
      const kingdomAccess = getKingdomAccess(session.subjectId);
      if (kingdomAccess === 'hidden') return;
      if (kingdomAccess === 'locked_member_only') {
        const subj = getSubjectMetaById(session.subjectId);
        setMemberPromptTarget(`${subj.islandName} (${subj.name})`);
        return;
      }
      if (session.studyMode === 'mock_exam') {
        const mockAccess = getFeatureAccess('mock_exam');
        if (mockAccess === 'hidden') return;
        if (mockAccess === 'locked_member_only') {
          setMemberPromptTarget(getFeatureLabel('mock_exam'));
          return;
        }
      }
      setSelectedSubjectId(session.subjectId);
      setStudyMode(session.studyMode ?? 'practice');
      setActiveSession(session);
      setIsFreshSummary(false);
      setRoute('practice');
    },
    [getFeatureAccess, getKingdomAccess, getSubjectMetaById],
  );

  const handleUpdateSession = useCallback((next: SavedSession) => {
    setActiveSession(next);
    const updatedList = saveLocalSession(next, activeUidRef.current);
    setSessions(updatedList);
  }, []);

  const handleSaveAndExit = useCallback(
    async (snapshot: SavedSession) => {
      const updatedList = saveLocalSession(snapshot, activeUidRef.current);
      setSessions(updatedList);
      setActiveSession(snapshot);

      if (isRegisteredMember && user && user.emailVerified) {
        const alreadyCloud = Boolean(syncedSessionIds[snapshot.sessionId]);
        if (alreadyCloud || Object.keys(snapshot.answers).length > 0) {
          try {
            const ok = await syncSessionToCloud(snapshot, alreadyCloud);
            if (ok) {
              setSyncedSessionIds((prev) => ({ ...prev, [snapshot.sessionId]: true }));
            }
          } catch (err) {
            console.error('Cloud draft save failed (local backup preserved):', err);
          }
        }
      }
      setRoute(getFeatureAccess('progress') === 'allowed' ? 'progress' : 'map');
    },
    [getFeatureAccess, isRegisteredMember, syncedSessionIds, user],
  );

  const handleQuestionChecked = useCallback(
    (
      sessionId: string,
      sourceTitle: string,
      question: Question,
      grade: QuestionGradeResult,
    ) => {
      const wasPreviouslyWrong = wrongBank[question.id]?.status === 'needs_review';
      setWrongBank((prev) =>
        recordSingleCheckIntoWrongBank(prev, sessionId, sourceTitle, question, grade),
      );
      awardQuestionChecked({
        question,
        grade,
        wasPreviouslyWrong,
        isAdminPreview: route === 'admin',
      });
    },
    [awardQuestionChecked, route, wrongBank],
  );

  const handleFinishSession = useCallback(
    async (
      completedSession: SavedSession,
      grades: Record<string, QuestionGradeResult>,
    ) => {
      const updatedList = saveLocalSession(completedSession, activeUidRef.current);
      setSessions(updatedList);
      setActiveSession(completedSession);
      setIsFreshSummary(true);

      // Update personal Wrong-Question Bank (record mistakes & mark conquered questions mastered)
      const valleyRes = recordSessionIntoWrongBank(
        wrongBank,
        completedSession,
        grades,
        questionMap,
      );
      setWrongBank(valleyRes.nextBank);
      setLastValleyUpdate({
        newlyAddedCount: valleyRes.newlyAddedCount,
        newlyMasteredCount: valleyRes.newlyMasteredCount,
      });

      // Award verified XP, Stars, Level-Up & Achievements (strictly independent of exam score)
      awardSessionCompleted({
        completedSession,
        allSessions: updatedList,
        wrongBank: valleyRes.nextBank,
        newlyMasteredWrongCount: valleyRes.newlyMasteredCount,
        isAdminPreview: route === 'admin',
      });

      setRoute('summary');

      if (isRegisteredMember && user && user.emailVerified) {
        const alreadyCloud = Boolean(syncedSessionIds[completedSession.sessionId]);
        const subjDone = updatedList.filter(
          (s) =>
            s.status === 'completed' && s.subjectId === completedSession.subjectId,
        );

        // Run each Cloud sync step independently so a failure in one collection never blocks the others
        try {
          const ok = await syncSessionToCloud(completedSession, alreadyCloud);
          if (ok) {
            setSyncedSessionIds((prev) => ({
              ...prev,
              [completedSession.sessionId]: true,
            }));
          }
        } catch (err) {
          console.error('Cloud session sync warning (local copy saved):', err);
        }

        // Quota optimization: /studentProgress/{uid}_{subjectId} synced below is the single
        // authoritative mastery record (eliminates duplicate users/{uid}/mastery write per lesson).

        try {
          // Sync to top-level shared collections (studentAttempts, studentAnswers, studentProgress, achievements)
          await syncStudentAttemptAndAnswersToCloud(
            completedSession,
            grades,
            subjDone,
          );
        } catch (err) {
          console.error('Cloud attempt/answers sync warning (local copy saved):', err);
        }

        try {
          const earnedXp = Math.round(completedSession.score * 20);
          await updateLearnerStats(
            earnedXp,
            completedSession.accuracyPercent === 100,
          );
        } catch (err) {
          console.error('Cloud learner stats sync warning (local copy saved):', err);
        }
      }
    },
    [
      awardSessionCompleted,
      isRegisteredMember,
      questionMap,
      route,
      syncedSessionIds,
      updateLearnerStats,
      user,
      wrongBank,
    ],
  );

  const handleDeleteDraft = useCallback(
    async (sessionId: string) => {
      const next = deleteLocalSession(sessionId, activeUidRef.current);
      setSessions(next);
      if (isRegisteredMember && user && user.emailVerified && syncedSessionIds[sessionId]) {
        try {
          await deleteCloudDraftSession(sessionId);
        } catch (err) {
          console.error('Cloud draft delete warning:', err);
        }
      }
    },
    [isRegisteredMember, syncedSessionIds, user],
  );

  const handleOpenValley = useCallback(
    (focusSubjectId?: SubjectId) => {
      const access = getFeatureAccess('valley');
      if (access === 'hidden') return;
      if (access === 'locked_member_only') {
        setMemberPromptTarget(getFeatureLabel('valley'));
        return;
      }
      setValleyFocusSubjectId(focusSubjectId);
      setRoute('valley');
    },
    [getFeatureAccess],
  );

  const handlePortalToKingdom = useCallback(
    (subjectId: SubjectId) => {
      const kingdomAccess = getKingdomAccess(subjectId);
      if (kingdomAccess === 'hidden') return;
      const subject = getSubjectMetaById(subjectId);
      if (kingdomAccess === 'locked_member_only') {
        setMemberPromptTarget(`${subject.islandName} (${subject.name})`);
        return;
      }
      recordKingdomExplored(subjectId);
      const theme = getKingdomTheme(subjectId);
      setPortalState({
        destination: {
          kind: 'kingdom',
          subjectId,
          title: `${theme.kingdomVietnamese} — ${subject.name}`,
          subtitle: theme.landmarkLabel,
        },
        onArrive: () => {
          setSelectedSubjectId(subjectId);
          setCatalogModeOverride(undefined);
          setRoute('catalog');
        },
      });
    },
    [getKingdomAccess, getSubjectMetaById, recordKingdomExplored],
  );

  const handlePortalToValley = useCallback(
    (focusSubjectId?: SubjectId) => {
      const access = getFeatureAccess('valley');
      if (access === 'hidden') return;
      if (access === 'locked_member_only') {
        setMemberPromptTarget(getFeatureLabel('valley'));
        return;
      }
      setPortalState({
        destination: {
          kind: 'valley',
          subjectId: focusSubjectId,
          title: 'Thung lũng Rèn luyện',
          subtitle: 'Ngân hàng câu sai riêng · Luyện vững từng bài học',
        },
        onArrive: () => {
          setValleyFocusSubjectId(focusSubjectId);
          setRoute('valley');
        },
      });
    },
    [getFeatureAccess],
  );

  const handleCompletePortal = useCallback(() => {
    setPortalState((prev) => {
      if (prev) prev.onArrive();
      return null;
    });
  }, []);

  const performNavigate = useCallback(
    (nextRoute: NavRoute) => {
      if (nextRoute === 'admin') {
        window.history.pushState(null, '', '/admin');
        setRoute('admin');
        return;
      }
      if (isAdminUrlLocation()) {
        window.history.pushState(null, '', '/');
      }
      if (nextRoute === 'quests') {
        const access = getFeatureAccess('quests');
        if (access === 'hidden') return;
        if (access === 'locked_member_only') {
          setMemberPromptTarget(getFeatureLabel('quests'));
          return;
        }
      } else if (nextRoute === 'minigames') {
        const access = getFeatureAccess('minigames');
        if (access === 'hidden') return;
        if (access === 'locked_member_only') {
          setMemberPromptTarget(getFeatureLabel('minigames'));
          return;
        }
      } else if (nextRoute === 'valley') {
        const access = getFeatureAccess('valley');
        if (access === 'hidden') return;
        if (access === 'locked_member_only') {
          setMemberPromptTarget(getFeatureLabel('valley'));
          return;
        }
        setValleyFocusSubjectId(undefined);
      } else if (nextRoute === 'progress') {
        const access = getFeatureAccess('progress');
        if (access === 'hidden') return;
        if (access === 'locked_member_only') {
          setMemberPromptTarget(getFeatureLabel('progress'));
          return;
        }
      } else if (nextRoute === 'catalog') {
        const catAccess = resolveCatalogEntryAccess(
          accessControl,
          viewerRole,
          allUnfilteredSubjects.map((s) => s.id),
        );
        if (catAccess === 'hidden') return;
        if (catAccess === 'locked_member_only') {
          setMemberPromptTarget('Kho bài học & Bộ đề');
          return;
        }
        if (getKingdomAccess(selectedSubjectId) !== 'allowed') {
          const firstAllowed = subjects.find((s) => getKingdomAccess(s.id) === 'allowed');
          if (firstAllowed) {
            setSelectedSubjectId(firstAllowed.id);
          }
        }
        setCatalogModeOverride(undefined);
      }
      setRoute(nextRoute);
    },
    [
      accessControl,
      allUnfilteredSubjects,
      getFeatureAccess,
      getKingdomAccess,
      selectedSubjectId,
      subjects,
      viewerRole,
    ],
  );

  const handleNavigate = useCallback(
    (nextRoute: NavRoute) => {
      // Guard against accidental clicks away from an active practice/exam session
      if (route === 'practice' && activeSession?.status === 'in_progress') {
        setPendingLeaveRoute(nextRoute);
        return;
      }
      performNavigate(nextRoute);
    },
    [activeSession?.status, performNavigate, route],
  );

  const handleConfirmSaveAndLeave = useCallback(async () => {
    const targetRoute = pendingLeaveRoute;
    if (!targetRoute) return;
    setIsLeavingAndSaving(true);
    try {
      if (activeSession && activeSession.status === 'in_progress') {
        const snapshot: SavedSession = {
          ...activeSession,
          updatedAtIso: new Date().toISOString(),
        };
        const updatedList = saveLocalSession(snapshot, activeUidRef.current);
        setSessions(updatedList);
        setActiveSession(snapshot);

        if (isRegisteredMember && user && user.emailVerified) {
          const alreadyCloud = Boolean(syncedSessionIds[snapshot.sessionId]);
          if (alreadyCloud || Object.keys(snapshot.answers).length > 0) {
            try {
              const ok = await syncSessionToCloud(snapshot, alreadyCloud);
              if (ok) {
                setSyncedSessionIds((prev) => ({ ...prev, [snapshot.sessionId]: true }));
              }
            } catch (err) {
              console.error('Cloud draft save before leave failed (local backup preserved):', err);
            }
          }
        }
      }
    } finally {
      setIsLeavingAndSaving(false);
      setPendingLeaveRoute(null);
      performNavigate(targetRoute);
    }
  }, [activeSession, isRegisteredMember, pendingLeaveRoute, performNavigate, syncedSessionIds, user]);

  const handleOpenLinkedSimulation = useCallback(
    (sim: MathSimulationMeta) => {
      const access = getFeatureAccess('simulations');
      if (access === 'hidden') return;
      if (access === 'locked_member_only') {
        setMemberPromptTarget(getFeatureLabel('simulations'));
        return;
      }
      setOverlaySimulation(sim);
    },
    [getFeatureAccess],
  );

  const claimableQuestCount = useMemo(
    () => (canAccessApp ? evaluateQuests(sessions, wrongBank).claimableCount : 0),
    [canAccessApp, evaluateQuests, sessions, wrongBank],
  );

  // Dedicated standalone Admin Area (/admin) — completely distinct from student game shell
  if (route === 'admin') {
    if (!user || !isOwner) {
      return (
        <Suspense fallback={<RouteLoadingFallback label="Đang tải cổng Quản trị..." />}>
          <AdminLoginGate onBackToStudentApp={exitAdminToStudent} />
        </Suspense>
      );
    }
    return (
      <Suspense fallback={<RouteLoadingFallback label="Đang tải Bảng điều khiển Quản trị..." />}>
        <AdminDashboardShell
          sessions={sessions}
          mockTimerConfig={mockTimerConfig}
          onUpdateMockTimerConfig={handleUpdateMockTimerConfig}
          onExitToStudentApp={exitAdminToStudent}
        />
      </Suspense>
    );
  }

  // Mandatory Registered-Student Gate (Google + Whitelist/Approval + 1-2 Device Lock + Single Active Session)
  // Avoid flashing the login gate while checking whether Guest Mode auto-entry is enabled.
  if (!canAccessApp) {
    const waitingForGuestAutoEntry =
      !authReady ||
      (accessStatus === 'signed_out' && !guestOptedOutToLogin && !publicSettingsLoaded) ||
      (accessStatus === 'signed_out' &&
        !guestOptedOutToLogin &&
        publicSettingsLoaded &&
        accessControl.guestModeEnabled);
    if (waitingForGuestAutoEntry) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F6F8FB] px-4">
          <RouteLoadingFallback label="Đang tải Vương Quốc Tri Thức..." />
        </div>
      );
    }
    return <StudentAccessGate onOpenAdmin={() => handleNavigate('admin')} />;
  }

  const announcementBannerText = appSettings?.announcementBanner?.trim() ?? '';
  const showAnnouncementBanner =
    announcementBannerText.length > 0 && dismissedBannerText !== announcementBannerText;
  const showMobileBottomBar = shouldShowMobileBottomNav(route);

  // Student Educational Game Shell
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#E6F2FE] via-[#EEF4FA] to-[#F4F7FB] text-slate-900 relative overflow-x-clip">
      <AmbientSkyCanvas />

      <PortalTransitionOverlay
        destination={portalState?.destination ?? null}
        onComplete={handleCompletePortal}
      />

      <LevelUpOverlay
        payload={pendingLevelUp}
        equippedOutfit={gamificationState.profile.equippedOutfit}
        equippedAccessory={gamificationState.profile.equippedAccessory}
        equippedPet={gamificationState.profile.equippedPet}
        onDismiss={dismissLevelUp}
      />

      <AchievementUnlockToast
        payload={pendingAchievementToast}
        onDismiss={dismissAchievementToast}
      />

      <QuestClaimOverlay
        payload={pendingQuestCelebration}
        onClose={dismissQuestCelebration}
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          activeRoute={route}
          pendingWrongCount={wrongBankStats.pendingCount}
          claimableQuestCount={claimableQuestCount}
          onNavigate={handleNavigate}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 py-3.5 sm:py-5">
          {showAnnouncementBanner && (
            <div
              role="status"
              className="mb-4 rounded-2xl bg-sky-50/90 border border-sky-200 px-3.5 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-slate-900 flex items-center justify-between gap-3 shadow-xs"
            >
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <Megaphone className="w-4 h-4" />
                </span>
                <p className="font-bold text-slate-900 leading-snug break-words">
                  {announcementBannerText}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDismissedBannerText(announcementBannerText)}
                aria-label="Ẩn thông báo"
                className="w-9 h-9 rounded-lg hover:bg-white/80 text-slate-600 hover:text-slate-900 inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {authError && (
            <div
              role="alert"
              className="mb-6 rounded-2xl bg-rose-50 border-2 border-rose-200 px-5 py-4 text-sm text-rose-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <p className="font-semibold leading-relaxed">{authError}</p>
              <div className="flex items-center gap-2 shrink-0">
                {authErrorCode !== 'auth/owner-only' && (
                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => void signInWithGoogleRedirect()}
                    className="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold whitespace-nowrap cursor-pointer disabled:opacity-50"
                  >
                    Thử đăng nhập chuyển hướng
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearAuthError}
                  className="px-3 py-2 rounded-xl bg-white border border-rose-300 hover:bg-rose-100 text-rose-800 text-xs font-bold cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            </div>
          )}

          {route === 'map' && (
            <WorldMapHome
              sessions={sessions}
              wrongBank={wrongBank}
              wrongBankStats={wrongBankStats}
              selectedSemester={selectedSemester}
              onChangeSemester={handleChangeSemester}
              onSelectSubject={handlePortalToKingdom}
              onResumeSession={handleResumeSession}
              onDeleteDraft={(sessionId) => void handleDeleteDraft(sessionId)}
              onStartPractice={handleStartPractice}
              onOpenQuests={() => performNavigate('quests')}
              onOpenMiniGames={() => performNavigate('minigames')}
              onOpenCatalog={() => performNavigate('catalog')}
              onOpenValley={handlePortalToValley}
              onOpenProgress={() => performNavigate('progress')}
              onRequireMember={(label) => setMemberPromptTarget(label)}
            />
          )}

          <Suspense fallback={<RouteLoadingFallback />}>
            {route === 'minigames' && (
            <MiniGameWorldView
              sessions={sessions}
              wrongBank={wrongBank}
              onQuestionGraded={handleQuestionChecked}
              onRetryWrongQuestions={({ subjectId, title, wrongIds }) =>
                handleStartPractice({
                  mode: 'lesson',
                  studyMode: 'practice',
                  subjectId,
                  targetId: `minigame_retry_${Date.now()}`,
                  targetTitle: title,
                  questionIds: wrongIds,
                  shuffleQuestions: true,
                  forceShuffleOptions: true,
                })
              }
              onBackToMap={() => setRoute('map')}
              onRequireMember={(label) => setMemberPromptTarget(label)}
            />
          )}

          {route === 'quests' && (
            <QuestCenterView
              sessions={sessions}
              wrongBank={wrongBank}
              onExecuteQuestAction={(action: QuestActionTarget) => {
                if (
                  action.kind === 'start_practice' &&
                  action.subjectId &&
                  action.questionIds &&
                  action.questionIds.length > 0
                ) {
                  handleStartPractice({
                    mode: action.practiceMode ?? 'lesson',
                    studyMode: 'practice',
                    subjectId: action.subjectId,
                    targetId: action.targetId ?? 'quest_target',
                    targetTitle: action.targetTitle ?? 'Nhiệm vụ học tập',
                    questionIds: action.questionIds,
                  });
                  return;
                }
                if (action.kind === 'open_valley') {
                  handleOpenValley(action.subjectId);
                  return;
                }
                if (action.kind === 'open_progress') {
                  setRoute('progress');
                  return;
                }
                if (action.subjectId) {
                  setSelectedSubjectId(action.subjectId);
                  recordKingdomExplored(action.subjectId);
                }
                setCatalogModeOverride(action.practiceMode ?? 'adventure');
                setRoute('catalog');
              }}
              onBackToMap={() => setRoute('map')}
            />
          )}

          {route === 'catalog' && (
            <CatalogView
              selectedSubjectId={selectedSubjectId}
              onChangeSubject={(subj) => {
                setSelectedSubjectId(subj);
                recordKingdomExplored(subj);
              }}
              selectedSemester={selectedSemester}
              onChangeSemester={handleChangeSemester}
              studyMode={studyMode}
              onChangeStudyMode={setStudyMode}
              mockTimerConfig={mockTimerConfig}
              sessions={sessions}
              wrongBank={wrongBank}
              publishedSimulations={publishedSimulations.filter(
                (s) => s.subjectId === selectedSubjectId,
              )}
              initialCatalogMode={catalogModeOverride}
              shuffleOptions={shuffleOptions}
              onToggleShuffle={() => setShuffleOptions((v) => !v)}
              soundEnabled={isSoundEffectivelyOn}
              onToggleSound={toggleMuteAll}
              onStartPractice={handleStartPractice}
              onResumeSession={handleResumeSession}
              onOpenQuests={() => performNavigate('quests')}
              onBackToMap={() => setRoute('map')}
              onRequireMember={(label) => setMemberPromptTarget(label)}
              onOpenPrintWorksheet={setPrintRequest}
            />
          )}

          {route === 'valley' && (
            <TrainingValleyView
              wrongBank={wrongBank}
              initialSubjectId={valleyFocusSubjectId}
              selectedSemester={selectedSemester}
              onSelectSemester={handleChangeSemester}
              onStartPractice={handleStartPractice}
              onMarkMastered={(qId) =>
                setWrongBank((prev) => markQuestionMasteredInBank(prev, qId))
              }
              onRequeueQuestion={(qId) =>
                setWrongBank((prev) => requeueQuestionInBank(prev, qId))
              }
              onRemoveQuestion={(qId) =>
                setWrongBank((prev) => removeQuestionFromWrongBank(prev, qId))
              }
              onClearMastered={(subjId) =>
                setWrongBank((prev) => clearMasteredInWrongBank(prev, subjId))
              }
              onOpenCatalog={(subjId) => {
                if (subjId) setSelectedSubjectId(subjId);
                setCatalogModeOverride(undefined);
                setRoute('catalog');
              }}
              onBackToMap={() => setRoute('map')}
              onOpenPrintWorksheet={setPrintRequest}
            />
          )}

          {route === 'practice' && activeSession && (
            <PracticeArena
              session={activeSession}
              soundEnabled={isSoundEffectivelyOn}
              onToggleSound={toggleMuteAll}
              onUpdateSession={handleUpdateSession}
              onQuestionChecked={handleQuestionChecked}
              onMathLabInteract={recordMathLabInteraction}
              onSimulationInteract={recordSimulationInteraction}
              linkedSimulation={activeSessionLinkedSimulation}
              onOpenLinkedSimulation={handleOpenLinkedSimulation}
              onSaveAndExit={handleSaveAndExit}
              onFinishSession={handleFinishSession}
            />
          )}

          {route === 'summary' && activeSession && (
            <SummaryView
              session={activeSession}
              allSessions={sessions}
              soundEnabled={isSoundEffectivelyOn}
              isFreshCompletion={isFreshSummary}
              valleyUpdateSummary={lastValleyUpdate}
              onRetryWrongOnly={(wrongIds) =>
                handleStartPractice({
                  mode: activeSession.mode,
                  studyMode: 'practice',
                  subjectId: activeSession.subjectId,
                  targetId: activeSession.targetId,
                  targetTitle: `Ôn lại câu sai — ${activeSession.targetTitle}`,
                  questionIds: wrongIds,
                  shuffleQuestions: true,
                  forceShuffleOptions: true,
                })
              }
              onRetryAll={(overrideStudyMode) => {
                const nextStudyMode = overrideStudyMode ?? activeSession.studyMode ?? 'practice';
                const prevLimitMins = activeSession.timeLimitSeconds
                  ? Math.round(activeSession.timeLimitSeconds / 60)
                  : undefined;
                handleStartPractice({
                  mode: activeSession.mode,
                  studyMode: nextStudyMode,
                  durationMinutes: prevLimitMins,
                  subjectId: activeSession.subjectId,
                  targetId: activeSession.targetId,
                  targetTitle: activeSession.targetTitle,
                  questionIds: activeSession.questionIds,
                  shuffleQuestions: true,
                  forceShuffleOptions: true,
                });
              }}
              onOpenValley={handleOpenValley}
              linkedSimulation={activeSessionLinkedSimulation}
              onOpenLinkedSimulation={handleOpenLinkedSimulation}
              onOpenPrintWorksheet={setPrintRequest}
              onBackToCatalog={() => {
                setSelectedSubjectId(activeSession.subjectId);
                setCatalogModeOverride(undefined);
                setRoute('catalog');
              }}
              onBackToMap={() => setRoute('map')}
            />
          )}

            {route === 'progress' && (
              <ProgressView
                sessions={sessions}
                wrongBank={wrongBank}
                pendingWrongCount={wrongBankStats.pendingCount}
                selectedSemester={selectedSemester}
                onSelectSemester={handleChangeSemester}
                onResumeSession={handleResumeSession}
                onViewCompletedSummary={(completedSession) => {
                  setSelectedSubjectId(completedSession.subjectId);
                  setActiveSession(completedSession);
                  setIsFreshSummary(false);
                  setLastValleyUpdate(null);
                  setRoute('summary');
                }}
                onDeleteDraft={handleDeleteDraft}
                onOpenCatalog={() => {
                  setCatalogModeOverride(undefined);
                  setRoute('catalog');
                }}
                onOpenValley={() => handleOpenValley()}
                onBackToMap={() => setRoute('map')}
              />
            )}
          </Suspense>
        </main>

        {route !== 'practice' && (
          <Footer hasBottomNav={showMobileBottomBar} onNavigate={handleNavigate} />
        )}

        <MobileBottomNav
          activeRoute={route}
          pendingWrongCount={wrongBankStats.pendingCount}
          claimableQuestCount={claimableQuestCount}
          onNavigate={handleNavigate}
        />

        <ScrollToTopButton activeRoute={route} hasBottomNav={showMobileBottomBar} />

        {/* Leave-Practice Safety Modal: prevents accidental click away during active exercise or mock exam */}
        {pendingLeaveRoute && activeSession && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="leave-practice-modal-title"
            className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="max-w-md w-full rounded-3xl bg-white border-2 border-slate-200 shadow-2xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h2
                    id="leave-practice-modal-title"
                    className="font-display text-lg font-extrabold text-slate-950"
                  >
                    {activeSession.studyMode === 'mock_exam'
                      ? 'Em đang trong giờ Thi thử!'
                      : 'Em đang làm dở bài luyện tập!'}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Nếu chuyển sang trang khác ngay bây giờ, hệ thống sẽ{' '}
                    <span className="font-bold text-slate-800">lưu lại bài làm dang dở</span> để em
                    có thể quay lại làm tiếp sau.
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={isLeavingAndSaving}
                  onClick={() => void handleConfirmSaveAndLeave()}
                  className="px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  {isLeavingAndSaving ? 'Đang lưu nháp...' : 'Lưu nháp & chuyển trang'}
                </button>
                <button
                  type="button"
                  disabled={isLeavingAndSaving}
                  onClick={() => setPendingLeaveRoute(null)}
                  className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold game-btn-primary cursor-pointer disabled:opacity-60"
                >
                  Tiếp tục làm bài
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Member-Only Prompt Modal: Shown when a Guest clicks a locked Member-only kingdom, feature, resource, or mini game */}
        {memberPromptTarget && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="member-only-modal-title"
            className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setMemberPromptTarget(null)}
          >
            <div
              className="max-w-md w-full rounded-3xl bg-white border-2 border-amber-200 shadow-2xl p-6 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold text-amber-800">
                    Khu vực dành riêng cho Thành viên
                  </p>
                  <h2
                    id="member-only-modal-title"
                    className="font-display text-lg font-extrabold text-slate-950 leading-snug"
                  >
                    {memberPromptTarget}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Đây là khu vực dành cho <strong>thành viên đã đăng ký</strong>. Bạn có muốn điền
                    phiếu đăng ký thành viên để mở khóa đầy đủ toàn bộ vương quốc, học liệu, trò
                    chơi và lưu tiến độ học tập không?
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href="https://forms.gle/cGSkbv6Z36Ld4MqU8"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMemberPromptTarget(null)}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
                >
                  <UserPlus className="w-4 h-4 shrink-0" />
                  <span>Đồng ý — Mở Form đăng ký thành viên</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => setMemberPromptTarget(null)}
                  className="w-full inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
                >
                  Không, tiếp tục học các khu vực được phép
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMemberPromptTarget(null);
                    exitGuestMode();
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 pt-1 text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>Đã có tài khoản thành viên? Đăng nhập bằng Google</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Overlay Simulation Viewer when opened from PracticeArena or SummaryView */}
        {overlaySimulation && (() => {
          const simLessons = getLessonsBySubject(overlaySimulation.subjectId);
          const matchedLesson = resolveLinkedLessonForSimulation(overlaySimulation, simLessons);
          const matchedQuestions = matchedLesson ? getQuestionsByLesson(matchedLesson.id) : [];
          const hasMatchingDraft = matchedLesson
            ? sessions.some(
                (s) =>
                  s.status === 'in_progress' &&
                  s.mode === 'lesson' &&
                  s.targetId === matchedLesson.id,
              )
            : false;

          return (
            <Suspense fallback={null}>
              <MathSimulationViewer
                simulation={overlaySimulation}
                allSimulations={publishedSimulations}
                sessions={sessions}
                wrongBank={wrongBank}
                linkedPractice={
                  matchedLesson
                    ? {
                        lessonId: matchedLesson.id,
                        lessonTitle: matchedLesson.title,
                        lessonNumber: overlaySimulation.lessonNumber,
                        questionCount: matchedQuestions.length,
                        hasDraft: hasMatchingDraft,
                      }
                    : null
                }
                onLaunchLinkedPractice={(lessonId) => {
                  setOverlaySimulation(null);
                  if (
                    route === 'practice' &&
                    activeSession?.mode === 'lesson' &&
                    activeSession.targetId === lessonId
                  ) {
                    // Already inside this exact lesson's practice session — just return to it
                    return;
                  }
                  const targetLesson = simLessons.find((l) => l.id === lessonId);
                  const qs = getQuestionsByLesson(lessonId);
                  if (!targetLesson || qs.length === 0) return;
                  const existingDraft = sessions.find(
                    (s) =>
                      s.status === 'in_progress' &&
                      s.mode === 'lesson' &&
                      s.targetId === targetLesson.id,
                  );
                  if (existingDraft) {
                    handleResumeSession(existingDraft);
                    return;
                  }
                  const adminOverride = mockTimerConfig[targetLesson.subjectId];
                  handleStartPractice({
                    mode: 'lesson',
                    studyMode,
                    durationMinutes: adminOverride ?? Math.max(5, targetLesson.estimatedMinutes),
                    subjectId: targetLesson.subjectId,
                    targetId: targetLesson.id,
                    targetTitle: targetLesson.title,
                    questionIds: qs.map((q) => q.id),
                  });
                }}
                onSelectSimulation={(nextSim) => setOverlaySimulation(nextSim)}
                onClose={() => setOverlaySimulation(null)}
              />
            </Suspense>
          );
        })()}

        {printRequest && (
          <Suspense fallback={null}>
            <PrintWorksheetModal
              request={printRequest}
              sessions={sessions}
              wrongBank={wrongBank}
              onClose={() => setPrintRequest(null)}
            />
          </Suspense>
        )}

        <OfflineIndicator hasBottomNav={showMobileBottomBar} />
      </div>
    </div>
  );
};

export default function App() {
  const [listenQuestionId, setListenQuestionId] = useState<string | null>(() =>
    getListenQuestionIdFromUrl(),
  );

  const handleExitListeningQr = useCallback(() => {
    setListenQuestionId(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('listen');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }, []);

  if (listenQuestionId) {
    return (
      <ErrorBoundary>
        <Suspense fallback={<RouteLoadingFallback label="Đang mở góc nghe Tiếng Anh..." />}>
          <QrListeningPage
            questionId={listenQuestionId}
            onBackToApp={handleExitListeningQr}
          />
        </Suspense>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <GameSettingsProvider>
        <AuthProvider>
          <SharedCurriculumProvider>
            <GamificationProvider>
              <QuestProvider>
                <MiniGameProvider>
                  <AppShell />
                </MiniGameProvider>
              </QuestProvider>
            </GamificationProvider>
          </SharedCurriculumProvider>
        </AuthProvider>
      </GameSettingsProvider>
    </ErrorBoundary>
  );
}
