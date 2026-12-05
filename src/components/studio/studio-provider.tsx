"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import { studioAudio, SoundscapeId } from "@/lib/studio-audio";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { FocusStudioDock } from "./focus-studio-dock";

export type PomodoroMode = "focus" | "deep" | "break";
export type StudioVibe = "default" | "obsidian" | "warm" | "midnight";

export const POMODORO_DURATIONS: Record<PomodoroMode, number> = {
  focus: 25 * 60,
  deep: 50 * 60,
  break: 5 * 60,
};

interface StudioContextValue {
  // Audio
  activeSound: SoundscapeId | null;
  isPlaying: boolean;
  volume: number;
  sfxEnabled: boolean;
  selectSoundscape: (id: SoundscapeId) => void;
  togglePlay: () => void;
  stopSound: () => void;
  setVolume: (v: number) => void;
  setSfxEnabled: (enabled: boolean) => void;
  playLessonChime: () => void;
  playRankUpChime: () => void;
  playCheerSound: () => void;
  playClickSound: () => void;

  // Pomodoro
  timerMode: PomodoroMode;
  secondsLeft: number;
  totalSeconds: number;
  isTimerRunning: boolean;
  sessionsToday: number;
  setTimerMode: (mode: PomodoroMode) => void;
  toggleTimer: () => void;
  resetTimer: () => void;
  startDeepWorkSession: (withSound?: boolean) => void;

  // Ambiance & Console UI
  vibe: StudioVibe;
  setVibe: (vibe: StudioVibe) => void;
  isConsoleOpen: boolean;
  setIsConsoleOpen: (open: boolean) => void;
  toggleConsole: () => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

const STORAGE_KEY = "eensell_focus_studio_v1";

function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const [activeSound, setActiveSound] = useState<SoundscapeId | null>(null);
  const [lastSound, setLastSound] = useState<SoundscapeId>("lofi");
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.45);
  const [sfxEnabled, setSfxEnabledState] = useState(true);

  const [timerMode, setTimerModeState] = useState<PomodoroMode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(POMODORO_DURATIONS.focus);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [sessionsToday, setSessionsToday] = useState(0);

  const [vibe, setVibeState] = useState<StudioVibe>("default");
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);

  const sfxRef = useRef(sfxEnabled);
  sfxRef.current = sfxEnabled;

  // Only show Focus Studio Dock inside authenticated learning/building areas
  const isStudioRoute = Boolean(
    pathname?.startsWith("/dashboard") || pathname?.startsWith("/workspace")
  );

  // Hydrate persisted user preferences
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.volume === "number") {
        setVolumeState(saved.volume);
        studioAudio.setVolume(saved.volume);
      }
      if (typeof saved.sfxEnabled === "boolean") {
        setSfxEnabledState(saved.sfxEnabled);
      }
      if (saved.lastSound && ["rain", "lofi", "brown", "cafe"].includes(saved.lastSound)) {
        setLastSound(saved.lastSound);
      }
      if (saved.vibe && ["default", "obsidian", "warm", "midnight"].includes(saved.vibe)) {
        setVibeState(saved.vibe);
      }
      if (saved.sessionsDate === getTodayKey() && typeof saved.sessionsToday === "number") {
        setSessionsToday(saved.sessionsToday);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist preferences
  const persist = useCallback(
    (patch: Record<string, unknown>) => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const existing = raw ? JSON.parse(raw) : {};
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ ...existing, ...patch })
        );
      } catch {
        // ignore
      }
    },
    []
  );

  // Sync data-studio-vibe onto <html> only on studio routes
  useEffect(() => {
    const html = document.documentElement;
    if (isStudioRoute && vibe !== "default") {
      html.setAttribute("data-studio-vibe", vibe);
    } else {
      html.removeAttribute("data-studio-vibe");
    }
  }, [vibe, isStudioRoute]);

  // Keyboard shortcut: Alt+F toggles Focus Studio console
  useEffect(() => {
    if (!isStudioRoute) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "f") {
        e.preventDefault();
        setIsConsoleOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isStudioRoute]);

  // Pomodoro tick effect
  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setIsTimerRunning(false);
          studioAudio.playTimerCompleteChime(sfxRef.current);

          if (timerMode !== "break") {
            setSessionsToday((count) => {
              const next = count + 1;
              persist({ sessionsToday: next, sessionsDate: getTodayKey() });
              return next;
            });
            try {
              confetti({
                particleCount: 55,
                spread: 65,
                origin: { y: 0.78 },
                colors: ["#F59E0B", "#FF6B4A", "#FDE68A", "#FFFFFF"],
              });
            } catch {
              // ignore confetti error
            }
          }

          toast.success(t("studio_timer_done_title"), {
            description: t("studio_timer_done_desc"),
            duration: 6000,
          });
          return POMODORO_DURATIONS[timerMode];
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isTimerRunning, timerMode, persist, t]);

  // Clean up audio on full unmount
  useEffect(() => {
    return () => {
      studioAudio.stopSoundscape(true);
    };
  }, []);

  const selectSoundscape = useCallback(
    (id: SoundscapeId) => {
      if (activeSound === id && isPlaying) {
        studioAudio.stopSoundscape();
        setIsPlaying(false);
        setActiveSound(null);
        return;
      }
      studioAudio.setVolume(volume);
      studioAudio.startSoundscape(id);
      setActiveSound(id);
      setLastSound(id);
      setIsPlaying(true);
      persist({ lastSound: id });
    },
    [activeSound, isPlaying, volume, persist]
  );

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      studioAudio.stopSoundscape();
      setIsPlaying(false);
    } else {
      const target = activeSound || lastSound || "lofi";
      studioAudio.setVolume(volume);
      studioAudio.startSoundscape(target);
      setActiveSound(target);
      setIsPlaying(true);
    }
  }, [isPlaying, activeSound, lastSound, volume]);

  const stopSound = useCallback(() => {
    studioAudio.stopSoundscape();
    setIsPlaying(false);
    setActiveSound(null);
  }, []);

  const setVolume = useCallback(
    (v: number) => {
      setVolumeState(v);
      studioAudio.setVolume(v);
      persist({ volume: v });
    },
    [persist]
  );

  const setSfxEnabled = useCallback(
    (enabled: boolean) => {
      setSfxEnabledState(enabled);
      persist({ sfxEnabled: enabled });
      if (enabled) studioAudio.playSoftClick(true);
    },
    [persist]
  );

  const setTimerMode = useCallback((mode: PomodoroMode) => {
    setIsTimerRunning(false);
    setTimerModeState(mode);
    setSecondsLeft(POMODORO_DURATIONS[mode]);
    studioAudio.playSoftClick(sfxRef.current);
  }, []);

  const toggleTimer = useCallback(() => {
    setIsTimerRunning((prev) => !prev);
    studioAudio.playSoftClick(sfxRef.current);
  }, []);

  const resetTimer = useCallback(() => {
    setIsTimerRunning(false);
    setSecondsLeft(POMODORO_DURATIONS[timerMode]);
    studioAudio.playSoftClick(sfxRef.current);
  }, [timerMode]);

  const startDeepWorkSession = useCallback(
    (withSound = true) => {
      setTimerModeState("focus");
      setSecondsLeft(POMODORO_DURATIONS.focus);
      setIsTimerRunning(true);
      if (withSound && !isPlaying) {
        const target = activeSound || lastSound || "lofi";
        studioAudio.setVolume(volume);
        studioAudio.startSoundscape(target);
        setActiveSound(target);
        setIsPlaying(true);
      }
      setIsConsoleOpen(true);
      studioAudio.playSoftClick(sfxRef.current);
    },
    [activeSound, isPlaying, lastSound, volume]
  );

  const setVibe = useCallback(
    (nextVibe: StudioVibe) => {
      setVibeState(nextVibe);
      persist({ vibe: nextVibe });
      studioAudio.playSoftClick(sfxRef.current);
    },
    [persist]
  );

  const toggleConsole = useCallback(() => {
    setIsConsoleOpen((prev) => !prev);
  }, []);

  const playLessonChime = useCallback(() => {
    studioAudio.playLessonCompleteChime(sfxRef.current);
  }, []);

  const playRankUpChime = useCallback(() => {
    studioAudio.playRankUpFanfare(sfxRef.current);
  }, []);

  const playCheerSound = useCallback(() => {
    studioAudio.playCheerPop(sfxRef.current);
  }, []);

  const playClickSound = useCallback(() => {
    studioAudio.playSoftClick(sfxRef.current);
  }, []);

  return (
    <StudioContext.Provider
      value={{
        activeSound,
        isPlaying,
        volume,
        sfxEnabled,
        selectSoundscape,
        togglePlay,
        stopSound,
        setVolume,
        setSfxEnabled,
        playLessonChime,
        playRankUpChime,
        playCheerSound,
        playClickSound,
        timerMode,
        secondsLeft,
        totalSeconds: POMODORO_DURATIONS[timerMode],
        isTimerRunning,
        sessionsToday,
        setTimerMode,
        toggleTimer,
        resetTimer,
        startDeepWorkSession,
        vibe,
        setVibe,
        isConsoleOpen,
        setIsConsoleOpen,
        toggleConsole,
      }}
    >
      {children}
      {isStudioRoute && <FocusStudioDock />}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error("useStudio must be used within a StudioProvider");
  }
  return ctx;
}
