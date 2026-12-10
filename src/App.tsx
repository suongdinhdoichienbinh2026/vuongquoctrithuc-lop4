import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { AuthProvider, useAuth } from './firebase/authContext';
import {
  deleteCloudDraftSession,
  deleteLocalSession,
  loadLocalSessions,
  loadMockExamTimerConfig,
  MockExamTimerConfig,
  saveLocalSession,
  saveMockExamTimerConfig,
  syncMasteryToCloud,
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
  shuffleIds,
  shuffleQuestionIdsPreservingParts,
} from './utils/gradingEngine';
import {
  clearMasteredInWrongBank,
  getWrongBankStats,
  loadRawWrongBank,
  markQuestionMasteredInBank,
  recordSessionIntoWrongBank,
  recordSingleCheckIntoWrongBank,
  removeQuestionFromWrongBank,
  requeueQuestionInBank,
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
import { WorldMapHome } from './components/views/WorldMapHome';
import { QuestCenterView } from './components/views/QuestCenterView';
import { MiniGameWorldView } from './components/views/MiniGameWorldView';
import { CatalogView } from './components/views/CatalogView';
import { TrainingValleyView } from './components/views/TrainingValleyView';
import { PracticeArena } from './components/views/PracticeArena';
import { SummaryView } from './components/views/SummaryView';
import { ProgressView } from './components/views/ProgressView';
import { MathSimulationViewer } from './components/views/MathSimulationViewer';
import { AdminDashboardShell } from './components/admin/AdminDashboardShell';
import { AdminLoginGate } from './components/admin/AdminLoginGate';
import { StudentAccessGate } from './components/auth/StudentAccessGate';

function createSessionId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function isAdminUrlLocation(): boolean {
  if (typeof window === 'undefined') return false;
  const p = window.location.pathname.toLowerCase();
  const h = window.location.hash.toLowerCase();
  return p === '/admin' || p.startsWith('/admin/') || h === '#/admin' || h.startsWith('#/admin/');
}

const AppShell: React.FC = () => {
  const {
    user,
    isOwner,
    canAccessApp,
    isSigningIn,
    updateLearnerStats,
    authError,
    authErrorCode,
    clearAuthError,
    signInWithGoogleRedirect,
  } = useAuth();
  const {
    questionMap,
    appSettings,
    cloudMockTimerConfig,
    getSubjectMetaById,
    getLessonsBySubject,
    getQuestionsByLesson,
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
  const [catalogModeOverride, setCatalogModeOverride] = useState<
    'adventure' | PracticeMode | undefined
  >(undefined);
  const [studyMode, setStudyMode] = useState<StudyMode>('practice');
  const [localTimerFallback, setLocalTimerFallback] = useState<MockExamTimerConfig>(() =>
    loadMockExamTimerConfig(),
  );
  const mockTimerConfig: MockExamTimerConfig =
    Object.keys(cloudMockTimerConfig).length > 0 ? cloudMockTimerConfig : localTimerFallback;

  const [sessions, setSessions] = useState<SavedSession[]>(() => loadLocalSessions());
  const [publishedSimulations, setPublishedSimulations] = useState<MathSimulationMeta[]>([]);
  const [overlaySimulation, setOverlaySimulation] = useState<MathSimulationMeta | null>(null);
  const [wrongBank, setWrongBank] = useState<WrongQuestionBankMap>(() =>
    loadRawWrongBank(),
  );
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
  const [portalState, setPortalState] = useState<{
    destination: PortalDestination;
    onArrive: () => void;
  } | null>(null);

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
    if (!canAccessApp) return;
    const unsub = subscribePublishedSimulations(simulationSubjectId, setPublishedSimulations);
    return () => unsub();
  }, [canAccessApp, simulationSubjectId]);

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
          allowGuestPractice: appSettings?.allowGuestPractice ?? true,
          mockExamLowTimePercent: appSettings?.mockExamLowTimePercent ?? 20,
          mockExamTimers: nextConfig,
          announcementBanner: appSettings?.announcementBanner ?? '',
        });
      }
    },
    [appSettings, isOwner, user],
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
      const resolvedStudyMode: StudyMode = params.studyMode ?? studyMode;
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
      const updatedList = saveLocalSession(newSession);
      setSessions(updatedList);
      setRoute('practice');
    },
    [buildOptionOrderMap, mockTimerConfig, questionMap, shuffleOptions, studyMode],
  );

  const handleResumeSession = useCallback((session: SavedSession) => {
    setSelectedSubjectId(session.subjectId);
    setStudyMode(session.studyMode ?? 'practice');
    setActiveSession(session);
    setIsFreshSummary(false);
    setRoute('practice');
  }, []);

  const handleUpdateSession = useCallback((next: SavedSession) => {
    setActiveSession(next);
    const updatedList = saveLocalSession(next);
    setSessions(updatedList);
  }, []);

  const handleSaveAndExit = useCallback(
    async (snapshot: SavedSession) => {
      const updatedList = saveLocalSession(snapshot);
      setSessions(updatedList);
      setActiveSession(snapshot);

      if (user && user.emailVerified) {
        try {
          const alreadyCloud = Boolean(syncedSessionIds[snapshot.sessionId]);
          const ok = await syncSessionToCloud(snapshot, alreadyCloud);
          if (ok) {
            setSyncedSessionIds((prev) => ({ ...prev, [snapshot.sessionId]: true }));
          }
        } catch (err) {
          console.error('Cloud draft save failed (local backup preserved):', err);
        }
      }
      setRoute('progress');
    },
    [syncedSessionIds, user],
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
      const updatedList = saveLocalSession(completedSession);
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

      if (user && user.emailVerified) {
        try {
          const alreadyCloud = Boolean(syncedSessionIds[completedSession.sessionId]);
          const ok = await syncSessionToCloud(completedSession, alreadyCloud);
          if (ok) {
            setSyncedSessionIds((prev) => ({
              ...prev,
              [completedSession.sessionId]: true,
            }));
          }

          const subjDone = updatedList.filter(
            (s) =>
              s.status === 'completed' && s.subjectId === completedSession.subjectId,
          );
          const completedIds = Array.from(new Set(subjDone.map((s) => s.targetId)));
          const bestPercent = Math.max(
            ...subjDone.map((s) => s.accuracyPercent),
            completedSession.accuracyPercent,
          );
          await syncMasteryToCloud(
            completedSession.subjectId,
            completedIds,
            bestPercent,
            subjDone.length,
          );

          // Sync to top-level shared collections (studentAttempts, studentAnswers, studentProgress, achievements)
          await syncStudentAttemptAndAnswersToCloud(
            completedSession,
            grades,
            subjDone,
          );

          const earnedXp = Math.round(completedSession.score * 20);
          await updateLearnerStats(
            earnedXp,
            completedSession.accuracyPercent === 100,
          );
        } catch (err) {
          console.error('Cloud completion sync warning (local copy saved):', err);
        }
      }
    },
    [awardSessionCompleted, questionMap, route, syncedSessionIds, updateLearnerStats, user, wrongBank],
  );

  const handleDeleteDraft = useCallback(
    async (sessionId: string) => {
      const next = deleteLocalSession(sessionId);
      setSessions(next);
      if (user && user.emailVerified && syncedSessionIds[sessionId]) {
        try {
          await deleteCloudDraftSession(sessionId);
        } catch (err) {
          console.error('Cloud draft delete warning:', err);
        }
      }
    },
    [syncedSessionIds, user],
  );

  const handleOpenValley = useCallback((focusSubjectId?: SubjectId) => {
    setValleyFocusSubjectId(focusSubjectId);
    setRoute('valley');
  }, []);

  const handlePortalToKingdom = useCallback(
    (subjectId: SubjectId) => {
      recordKingdomExplored(subjectId);
      const subject = getSubjectMetaById(subjectId);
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
    [getSubjectMetaById, recordKingdomExplored],
  );

  const handlePortalToValley = useCallback((focusSubjectId?: SubjectId) => {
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
  }, []);

  const handleCompletePortal = useCallback(() => {
    setPortalState((prev) => {
      if (prev) prev.onArrive();
      return null;
    });
  }, []);

  const handleNavigate = useCallback((nextRoute: NavRoute) => {
    if (nextRoute === 'admin') {
      window.history.pushState(null, '', '/admin');
      setRoute('admin');
      return;
    }
    if (isAdminUrlLocation()) {
      window.history.pushState(null, '', '/');
    }
    if (nextRoute === 'valley') {
      setValleyFocusSubjectId(undefined);
    }
    if (nextRoute === 'catalog') {
      setCatalogModeOverride(undefined);
    }
    setRoute(nextRoute);
  }, []);

  // Dedicated standalone Admin Area (/admin) — completely distinct from student game shell
  if (route === 'admin') {
    if (!user || !isOwner) {
      return <AdminLoginGate onBackToStudentApp={exitAdminToStudent} />;
    }
    return (
      <AdminDashboardShell
        sessions={sessions}
        mockTimerConfig={mockTimerConfig}
        onUpdateMockTimerConfig={handleUpdateMockTimerConfig}
        onExitToStudentApp={exitAdminToStudent}
      />
    );
  }

  // Mandatory Registered-Student Gate (Google + Whitelist/Approval + 1-2 Device Lock + Single Active Session)
  if (!canAccessApp) {
    return <StudentAccessGate onOpenAdmin={() => handleNavigate('admin')} />;
  }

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
          claimableQuestCount={evaluateQuests(sessions, wrongBank).claimableCount}
          onNavigate={handleNavigate}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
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
              onSelectSubject={handlePortalToKingdom}
              onResumeSession={handleResumeSession}
              onOpenQuests={() => setRoute('quests')}
              onOpenMiniGames={() => setRoute('minigames')}
              onOpenCatalog={() => {
                setCatalogModeOverride(undefined);
                setRoute('catalog');
              }}
              onOpenValley={handlePortalToValley}
              onOpenProgress={() => setRoute('progress')}
            />
          )}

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
              studyMode={studyMode}
              onChangeStudyMode={setStudyMode}
              mockTimerConfig={mockTimerConfig}
              sessions={sessions}
              wrongBank={wrongBank}
              publishedSimulations={publishedSimulations}
              initialCatalogMode={catalogModeOverride}
              shuffleOptions={shuffleOptions}
              onToggleShuffle={() => setShuffleOptions((v) => !v)}
              soundEnabled={isSoundEffectivelyOn}
              onToggleSound={toggleMuteAll}
              onStartPractice={handleStartPractice}
              onResumeSession={handleResumeSession}
              onOpenQuests={() => setRoute('quests')}
              onBackToMap={() => setRoute('map')}
            />
          )}

          {route === 'valley' && (
            <TrainingValleyView
              wrongBank={wrongBank}
              initialSubjectId={valleyFocusSubjectId}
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
              onOpenLinkedSimulation={(sim) => setOverlaySimulation(sim)}
              onSaveAndExit={handleSaveAndExit}
              onFinishSession={handleFinishSession}
            />
          )}

          {route === 'summary' && activeSession && (
            <SummaryView
              session={activeSession}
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
              onOpenLinkedSimulation={(sim) => setOverlaySimulation(sim)}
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
        </main>

        <Footer onNavigate={handleNavigate} />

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
          );
        })()}
      </div>
    </div>
  );
};

export default function App() {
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
