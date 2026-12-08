import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AudioConfig, audioManager, DEFAULT_AUDIO_CONFIG } from './audioManager';
import { setSoundPreference } from '../firebase/progressService';

export type GraphicsQuality = 'high' | 'standard' | 'low';
export type HeroAvatarId = 'warrior_boy' | 'warrior_girl';

export interface GameSettings {
  graphicsQuality: GraphicsQuality;
  reduceMotion: boolean;
  heroAvatar: HeroAvatarId;
  audio: AudioConfig;
}

const GAME_SETTINGS_KEY = 'vqtt_game_settings_v1';
const CELEBRATED_SESSIONS_KEY = 'vqtt_celebrated_perfect_sessions_v1';

function detectSystemReduceMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function loadStoredSettings(): GameSettings {
  const defaults: GameSettings = {
    graphicsQuality: 'high',
    reduceMotion: detectSystemReduceMotion(),
    heroAvatar: 'warrior_boy',
    audio: { ...DEFAULT_AUDIO_CONFIG },
  };
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(GAME_SETTINGS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return {
      graphicsQuality:
        parsed.graphicsQuality === 'high' ||
        parsed.graphicsQuality === 'standard' ||
        parsed.graphicsQuality === 'low'
          ? parsed.graphicsQuality
          : defaults.graphicsQuality,
      reduceMotion:
        typeof parsed.reduceMotion === 'boolean'
          ? parsed.reduceMotion
          : defaults.reduceMotion,
      heroAvatar:
        parsed.heroAvatar === 'warrior_girl' ? 'warrior_girl' : 'warrior_boy',
      audio: {
        masterVolume:
          typeof parsed.audio?.masterVolume === 'number'
            ? Math.min(1, Math.max(0, parsed.audio.masterVolume))
            : defaults.audio.masterVolume,
        bgmVolume:
          typeof parsed.audio?.bgmVolume === 'number'
            ? Math.min(1, Math.max(0, parsed.audio.bgmVolume))
            : defaults.audio.bgmVolume,
        sfxVolume:
          typeof parsed.audio?.sfxVolume === 'number'
            ? Math.min(1, Math.max(0, parsed.audio.sfxVolume))
            : defaults.audio.sfxVolume,
        bgmEnabled:
          typeof parsed.audio?.bgmEnabled === 'boolean'
            ? parsed.audio.bgmEnabled
            : defaults.audio.bgmEnabled,
        sfxEnabled:
          typeof parsed.audio?.sfxEnabled === 'boolean'
            ? parsed.audio.sfxEnabled
            : defaults.audio.sfxEnabled,
        mutedAll:
          typeof parsed.audio?.mutedAll === 'boolean'
            ? parsed.audio.mutedAll
            : defaults.audio.mutedAll,
      },
    };
  } catch {
    return defaults;
  }
}

export function hasSessionBeenCelebrated(sessionId: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(CELEBRATED_SESSIONS_KEY);
    if (!raw) return false;
    const list = JSON.parse(raw) as unknown;
    return Array.isArray(list) && list.includes(sessionId);
  } catch {
    return false;
  }
}

export function markSessionCelebrated(sessionId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(CELEBRATED_SESSIONS_KEY);
    const list = raw ? (JSON.parse(raw) as string[]) : [];
    const next = Array.isArray(list) ? list.filter((id) => id !== sessionId) : [];
    next.push(sessionId);
    window.localStorage.setItem(
      CELEBRATED_SESSIONS_KEY,
      JSON.stringify(next.slice(-200)),
    );
  } catch {
    // ignore storage errors
  }
}

interface GameSettingsContextValue {
  settings: GameSettings;
  isSoundEffectivelyOn: boolean;
  setGraphicsQuality: (q: GraphicsQuality) => void;
  setReduceMotion: (val: boolean) => void;
  setHeroAvatar: (avatar: HeroAvatarId) => void;
  updateAudio: (patch: Partial<AudioConfig>) => void;
  toggleMuteAll: () => void;
}

const GameSettingsContext = createContext<GameSettingsContextValue | null>(null);

export const GameSettingsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState<GameSettings>(() => loadStoredSettings());

  // Sync settings to DOM attributes (for CSS Animation Engine) & AudioManager
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.graphics = settings.graphicsQuality;
      document.documentElement.dataset.reduceMotion = settings.reduceMotion
        ? 'true'
        : 'false';
    }
    audioManager.setConfig(settings.audio);
    setSoundPreference(!settings.audio.mutedAll && settings.audio.sfxEnabled);
    try {
      window.localStorage.setItem(GAME_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage quota errors
    }
  }, [settings]);

  // Unlock browser Web Audio cleanly on first user interaction
  useEffect(() => {
    const unlock = () => {
      audioManager.unlockFromGesture();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const setGraphicsQuality = useCallback((graphicsQuality: GraphicsQuality) => {
    setSettings((prev) => ({ ...prev, graphicsQuality }));
  }, []);

  const setReduceMotion = useCallback((reduceMotion: boolean) => {
    setSettings((prev) => ({ ...prev, reduceMotion }));
  }, []);

  const setHeroAvatar = useCallback((heroAvatar: HeroAvatarId) => {
    setSettings((prev) => ({ ...prev, heroAvatar }));
  }, []);

  const updateAudio = useCallback((patch: Partial<AudioConfig>) => {
    audioManager.unlockFromGesture();
    setSettings((prev) => ({
      ...prev,
      audio: { ...prev.audio, ...patch },
    }));
  }, []);

  const toggleMuteAll = useCallback(() => {
    audioManager.unlockFromGesture();
    setSettings((prev) => ({
      ...prev,
      audio: {
        ...prev.audio,
        mutedAll: !prev.audio.mutedAll,
      },
    }));
  }, []);

  const isSoundEffectivelyOn =
    !settings.audio.mutedAll && settings.audio.sfxEnabled;

  const value = useMemo<GameSettingsContextValue>(
    () => ({
      settings,
      isSoundEffectivelyOn,
      setGraphicsQuality,
      setReduceMotion,
      setHeroAvatar,
      updateAudio,
      toggleMuteAll,
    }),
    [
      isSoundEffectivelyOn,
      setGraphicsQuality,
      setHeroAvatar,
      setReduceMotion,
      settings,
      toggleMuteAll,
      updateAudio,
    ],
  );

  return (
    <GameSettingsContext.Provider value={value}>
      {children}
    </GameSettingsContext.Provider>
  );
};

export function useGameSettings(): GameSettingsContextValue {
  const ctx = useContext(GameSettingsContext);
  if (!ctx) {
    throw new Error('useGameSettings must be used inside GameSettingsProvider');
  }
  return ctx;
}
