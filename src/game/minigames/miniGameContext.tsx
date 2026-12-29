import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useAuth } from '../../firebase/authContext';
import { SavedSession } from '../../types/curriculum';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { useGamification } from '../gamification/gamificationContext';
import {
  buildMiniGameRewardEventId,
  computeMiniGameResult,
  loadActiveMiniGameRun,
  loadLocalMiniGameRuns,
  mergeLocalMiniGameRuns,
  saveActiveMiniGameRun,
  saveLocalMiniGameRun,
} from './miniGameEngine';
import {
  deleteMiniGameConfigInCloud,
  fetchMyCloudMiniGameRuns,
  saveMiniGameConfigToCloud,
  subscribeAdminMiniGameConfigs,
  subscribePublishedMiniGameConfigs,
  syncMiniGameRunToCloud,
} from './miniGameFirebaseService';
import {
  DEFAULT_MINI_GAME_CONFIGS,
  LIVE_MINI_GAME_TEMPLATES,
} from './miniGameRegistry';
import {
  LiveMiniGameTemplateId,
  MiniGameConfigRecord,
  MiniGameResultSummary,
  MiniGameRunRecord,
  MiniGameRunSnapshot,
} from './miniGameTypes';

const TEMPLATE_TOGGLE_STORAGE_KEY = 'vqtt_minigame_template_toggles_v1';

type TemplateToggleMap = Record<LiveMiniGameTemplateId, boolean>;

const DEFAULT_TEMPLATE_TOGGLES: TemplateToggleMap = {
  racing_knowledge: true,
  golden_bell: true,
  junior_millionaire: true,
  carrot_rabbit: true,
};

function loadLocalTemplateToggles(): TemplateToggleMap {
  if (typeof window === 'undefined') return { ...DEFAULT_TEMPLATE_TOGGLES };
  try {
    const raw = window.localStorage.getItem(TEMPLATE_TOGGLE_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_TEMPLATE_TOGGLES };
    return { ...DEFAULT_TEMPLATE_TOGGLES, ...(JSON.parse(raw) as Partial<TemplateToggleMap>) };
  } catch {
    return { ...DEFAULT_TEMPLATE_TOGGLES };
  }
}

interface MiniGameContextValue {
  /** Published reusable configs visible to students */
  publishedConfigs: MiniGameConfigRecord[];
  /** All configs (published + draft + archived) for Owner Admin */
  adminConfigs: MiniGameConfigRecord[];
  /** Global enabled state per live template */
  templateEnabledMap: TemplateToggleMap;
  /** Currently saved unfinished student run (supports exact-order resume after reload) */
  activeRun: MiniGameRunSnapshot | null;
  /** Recent completed runs stored locally */
  recentRuns: MiniGameRunRecord[];
  /** Persist or update an active run snapshot */
  persistActiveRun: (run: MiniGameRunSnapshot | null) => void;
  /** Finalize a run, sync XP/Stars/Achievements once, and return complete Result Summary */
  finalizeMiniGameRun: (params: {
    completedRun: MiniGameRunSnapshot;
    allSessions: SavedSession[];
    wrongBank: WrongQuestionBankMap;
  }) => MiniGameResultSummary;
  /** Lazy-load Cloud mini-game configs and runs only when Mini Game World or Admin opens (0 reads on Home/Admin boot) */
  ensureMiniGamesCloudLoaded: (mode?: 'student' | 'admin') => void;
  /** Owner Admin actions */
  adminSaveConfig: (cfg: MiniGameConfigRecord) => Promise<void>;
  adminDeleteConfig: (configId: string) => Promise<void>;
  adminSetTemplateEnabled: (
    templateId: LiveMiniGameTemplateId,
    enabled: boolean,
  ) => void;
}

const MiniGameContext = createContext<MiniGameContextValue | null>(null);

export const MiniGameProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, isOwner, canAccessApp, isRegisteredMember } = useAuth();
  const { awardMiniGameCompleted } = useGamification();

  const [cloudPublishedConfigs, setCloudPublishedConfigs] = useState<MiniGameConfigRecord[]>([]);
  const [cloudAdminConfigs, setCloudAdminConfigs] = useState<MiniGameConfigRecord[]>([]);
  const [templateEnabledMap, setTemplateEnabledMap] = useState<TemplateToggleMap>(() =>
    loadLocalTemplateToggles(),
  );
  const activeUid = user?.uid ?? null;
  const [activeRun, setActiveRun] = useState<MiniGameRunSnapshot | null>(() =>
    loadActiveMiniGameRun(activeUid),
  );
  const [recentRuns, setRecentRuns] = useState<MiniGameRunRecord[]>(() =>
    loadLocalMiniGameRuns(activeUid),
  );

  const hydratedRunsUidRef = useRef<string | null>(null);
  const [cloudModeRequested, setCloudModeRequested] = useState<'none' | 'student' | 'admin'>('none');

  const ensureMiniGamesCloudLoaded = useCallback((mode: 'student' | 'admin' = 'student') => {
    setCloudModeRequested((prev) => {
      if (prev === 'admin') return prev;
      if (mode === 'admin') return 'admin';
      return prev === 'none' ? 'student' : prev;
    });
  }, []);

  // Reload isolated per-account mini-game state whenever the signed-in user changes
  useEffect(() => {
    setActiveRun(loadActiveMiniGameRun(activeUid));
    setRecentRuns(loadLocalMiniGameRuns(activeUid));
    if (!activeUid) {
      hydratedRunsUidRef.current = null;
    }
  }, [activeUid]);

  // Lazy one-time-per-login Cloud miniGameRuns hydration — ONLY when Mini Game World opens and local runs are empty
  useEffect(() => {
    if (cloudModeRequested === 'none') return;
    if (!isRegisteredMember || !user || !user.emailVerified) return;
    if (hydratedRunsUidRef.current === user.uid) return;
    if (loadLocalMiniGameRuns(user.uid).length > 0) {
      hydratedRunsUidRef.current = user.uid;
      return;
    }
    hydratedRunsUidRef.current = user.uid;

    let cancelled = false;
    void fetchMyCloudMiniGameRuns(user.uid).then((cloudRuns) => {
      if (cancelled || cloudRuns.length === 0) return;
      const merged = mergeLocalMiniGameRuns(cloudRuns, user.uid);
      setRecentRuns(merged);
    });

    return () => {
      cancelled = true;
    };
  }, [cloudModeRequested, isRegisteredMember, user]);

  // Lazy published Mini Game configs — ONLY when Mini Game World opens (Owner reuses admin fetch below)
  useEffect(() => {
    if (cloudModeRequested === 'none') return;
    if (!canAccessApp) return;
    if (user && user.emailVerified && isOwner && cloudModeRequested === 'admin') return;
    const unsub = subscribePublishedMiniGameConfigs((list) => {
      setCloudPublishedConfigs(list);
    });
    return unsub;
  }, [canAccessApp, cloudModeRequested, isOwner, user]);

  // Owner-only lazy fetch of all Mini Game configs — ONLY when Admin Mini Game Manager opens
  useEffect(() => {
    if (!user || !user.emailVerified || !isOwner) {
      setCloudAdminConfigs([]);
      return;
    }
    if (cloudModeRequested !== 'admin') return;
    const unsub = subscribeAdminMiniGameConfigs((list) => {
      setCloudAdminConfigs(list);
      setCloudPublishedConfigs(list.filter((c) => c.status === 'published'));
    });
    return unsub;
  }, [cloudModeRequested, isOwner, user]);

  // Merge cloud overrides with defaults cleanly
  const adminConfigs = useMemo(() => {
    const map = new Map<string, MiniGameConfigRecord>();
    for (const def of DEFAULT_MINI_GAME_CONFIGS) {
      map.set(def.configId, def);
    }
    for (const c of cloudAdminConfigs) {
      map.set(c.configId, c);
    }
    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }, [cloudAdminConfigs]);

  const publishedConfigs = useMemo(() => {
    const map = new Map<string, MiniGameConfigRecord>();
    for (const def of DEFAULT_MINI_GAME_CONFIGS) {
      map.set(def.configId, def);
    }
    for (const c of cloudPublishedConfigs) {
      map.set(c.configId, c);
    }
    return Array.from(map.values())
      .filter(
        (c) =>
          c.status === 'published' &&
          c.enabled &&
          templateEnabledMap[c.gameTemplateId] !== false,
      )
      .sort((a, b) => a.order - b.order);
  }, [cloudPublishedConfigs, templateEnabledMap]);

  const persistActiveRun = useCallback(
    (run: MiniGameRunSnapshot | null) => {
      if (run?.setup.isAdminPreview) {
        // Never overwrite student's active run during Admin Preview!
        return;
      }
      setActiveRun(run);
      saveActiveMiniGameRun(run, activeUid);
    },
    [activeUid],
  );

  const finalizeMiniGameRun = useCallback(
    (params: {
      completedRun: MiniGameRunSnapshot;
      allSessions: SavedSession[];
      wrongBank: WrongQuestionBankMap;
    }): MiniGameResultSummary => {
      const { completedRun, allSessions, wrongBank } = params;
      const isPreview = Boolean(completedRun.setup.isAdminPreview);

      // Compute preliminary knowledge result to determine victory bonus
      const prelim = computeMiniGameResult({
        run: completedRun,
        xpAwarded: 0,
        starsAwarded: 0,
      });

      const targetXp =
        completedRun.setup.xpReward +
        (prelim.achievedVictory ? completedRun.setup.victoryBonusXp : 0);
      const targetStars =
        completedRun.setup.starReward +
        (prelim.achievedVictory ? completedRun.setup.victoryBonusStars : 0);

      let xpAwarded = 0;
      let starsAwarded = 0;
      let rewardAlreadyClaimed = false;

      if (!isPreview) {
        // Clear unfinished draft once completed
        setActiveRun(null);
        saveActiveMiniGameRun(null, activeUid);

        const eventId = buildMiniGameRewardEventId(completedRun.runId);
        const rewardRes = awardMiniGameCompleted({
          eventId,
          runId: completedRun.runId,
          title: completedRun.setup.title,
          xpAmount: targetXp,
          starAmount: targetStars,
          subjectId: completedRun.setup.subjectId,
          allSessions,
          wrongBank,
          isAdminPreview: false,
        });

        if (rewardRes.granted) {
          xpAwarded = rewardRes.xpAwarded;
          starsAwarded = rewardRes.starsAwarded;
        } else if (rewardRes.blockedReason === 'blocked_duplicate') {
          rewardAlreadyClaimed = true;
        }
      }

      const finalSummary = computeMiniGameResult({
        run: completedRun,
        xpAwarded,
        starsAwarded,
        rewardAlreadyClaimed,
      });

      if (!isPreview) {
        const runRecord: MiniGameRunRecord = {
          id: completedRun.runId,
          runId: completedRun.runId,
          userId: user?.uid ?? 'guest_local',
          gameTemplateId: completedRun.setup.gameTemplateId,
          configId: completedRun.setup.configId,
          subjectId: completedRun.setup.subjectId,
          title: completedRun.setup.title,
          gameScore: finalSummary.gameScore,
          correctCount: finalSummary.correctCount,
          wrongCount: finalSummary.wrongCount,
          totalCount: finalSummary.totalCount,
          knowledgeAccuracyPercent: finalSummary.knowledgeAccuracyPercent,
          achievedVictory: finalSummary.achievedVictory,
          xpAwarded: finalSummary.xpAwarded,
          starsAwarded: finalSummary.starsAwarded,
          elapsedSeconds: finalSummary.elapsedSeconds,
          completedAtIso: finalSummary.completedAtIso,
        };

        const updatedHistory = saveLocalMiniGameRun(runRecord, activeUid);
        setRecentRuns(updatedHistory);

        if (isRegisteredMember && user && user.emailVerified) {
          void syncMiniGameRunToCloud(runRecord);
        }
      }

      return finalSummary;
    },
    [activeUid, awardMiniGameCompleted, isRegisteredMember, user],
  );

  const adminSaveConfig = useCallback(
    async (cfg: MiniGameConfigRecord) => {
      if (!isOwner) return;
      await saveMiniGameConfigToCloud(cfg);
      setCloudAdminConfigs((prev) => {
        const filtered = prev.filter((c) => c.configId !== cfg.configId);
        return [...filtered, cfg];
      });
      setCloudPublishedConfigs((prev) => {
        const filtered = prev.filter((c) => c.configId !== cfg.configId);
        return cfg.status === 'published' ? [...filtered, cfg] : filtered;
      });
    },
    [isOwner],
  );

  const adminDeleteConfig = useCallback(
    async (configId: string) => {
      if (!isOwner) return;
      await deleteMiniGameConfigInCloud(configId);
      setCloudAdminConfigs((prev) => prev.filter((c) => c.configId !== configId));
      setCloudPublishedConfigs((prev) => prev.filter((c) => c.configId !== configId));
    },
    [isOwner],
  );

  const adminSetTemplateEnabled = useCallback(
    (templateId: LiveMiniGameTemplateId, enabled: boolean) => {
      if (!isOwner) return;
      if (!LIVE_MINI_GAME_TEMPLATES.some((t) => t.gameTemplateId === templateId)) return;
      setTemplateEnabledMap((prev) => {
        const next = { ...prev, [templateId]: enabled };
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(TEMPLATE_TOGGLE_STORAGE_KEY, JSON.stringify(next));
          } catch {
            // ignore
          }
        }
        return next;
      });
    },
    [isOwner],
  );

  const value = useMemo<MiniGameContextValue>(
    () => ({
      publishedConfigs,
      adminConfigs,
      templateEnabledMap,
      activeRun,
      recentRuns,
      persistActiveRun,
      finalizeMiniGameRun,
      ensureMiniGamesCloudLoaded,
      adminSaveConfig,
      adminDeleteConfig,
      adminSetTemplateEnabled,
    }),
    [
      activeRun,
      adminConfigs,
      adminDeleteConfig,
      adminSaveConfig,
      adminSetTemplateEnabled,
      ensureMiniGamesCloudLoaded,
      finalizeMiniGameRun,
      persistActiveRun,
      publishedConfigs,
      recentRuns,
      templateEnabledMap,
    ],
  );

  return (
    <MiniGameContext.Provider value={value}>{children}</MiniGameContext.Provider>
  );
};

export function useMiniGames(): MiniGameContextValue {
  const ctx = useContext(MiniGameContext);
  if (!ctx) {
    throw new Error('useMiniGames must be used inside MiniGameProvider');
  }
  return ctx;
}
