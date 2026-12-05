"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Headphones,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  CloudRain,
  Music2,
  Waves,
  Coffee,
  Sparkles,
  X,
  Flame,
  Bell,
  BellOff,
  SlidersHorizontal,
  Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { TranslationKey } from "@/lib/translations";
import { studioAudio, SoundscapeId } from "@/lib/studio-audio";
import { useStudio, PomodoroMode, StudioVibe } from "./studio-provider";

const SOUNDSCAPES: {
  id: SoundscapeId;
  titleKey: TranslationKey;
  subKey: TranslationKey;
  icon: typeof CloudRain;
  accent: string;
  glow: string;
  ring: string;
}[] = [
  {
    id: "lofi",
    titleKey: "studio_sound_lofi",
    subKey: "studio_sound_lofi_sub",
    icon: Music2,
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    glow: "text-amber-400",
    ring: "border-amber-500/45 shadow-[0_0_24px_rgba(245,158,11,0.18)]",
  },
  {
    id: "rain",
    titleKey: "studio_sound_rain",
    subKey: "studio_sound_rain_sub",
    icon: CloudRain,
    accent: "from-sky-500/20 via-indigo-500/10 to-transparent",
    glow: "text-sky-400",
    ring: "border-sky-500/45 shadow-[0_0_24px_rgba(56,189,248,0.18)]",
  },
  {
    id: "brown",
    titleKey: "studio_sound_brown",
    subKey: "studio_sound_brown_sub",
    icon: Waves,
    accent: "from-orange-500/20 via-rose-500/10 to-transparent",
    glow: "text-orange-400",
    ring: "border-orange-500/45 shadow-[0_0_24px_rgba(255,107,74,0.18)]",
  },
  {
    id: "cafe",
    titleKey: "studio_sound_cafe",
    subKey: "studio_sound_cafe_sub",
    icon: Coffee,
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    glow: "text-emerald-400",
    ring: "border-emerald-500/45 shadow-[0_0_24px_rgba(16,185,129,0.18)]",
  },
];

const VIBE_PRESETS: {
  id: StudioVibe;
  labelKey: TranslationKey;
  swatch: string;
}[] = [
  {
    id: "default",
    labelKey: "studio_vibe_default",
    swatch: "from-zinc-200 to-zinc-400 dark:from-zinc-700 dark:to-zinc-900",
  },
  {
    id: "obsidian",
    labelKey: "studio_vibe_obsidian",
    swatch: "from-amber-400 via-amber-600 to-zinc-950",
  },
  {
    id: "warm",
    labelKey: "studio_vibe_warm",
    swatch: "from-orange-200 via-amber-400 to-orange-700",
  },
  {
    id: "midnight",
    labelKey: "studio_vibe_midnight",
    swatch: "from-indigo-400 via-blue-700 to-slate-950",
  },
];

function formatTimer(totalSec: number) {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/** Reactive live equalizer bars powered by Web Audio AnalyserNode */
function LiveEqualizer({
  active,
  bars = 4,
  className,
}: {
  active: boolean;
  bars?: number;
  className?: string;
}) {
  const [levels, setLevels] = useState<number[]>(() => Array(bars).fill(0.25));

  useEffect(() => {
    if (!active) {
      setLevels(Array(bars).fill(0.22));
      return;
    }
    let rafId = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last > 85) {
        last = now;
        const sampled = studioAudio.getVisualizerLevels(bars);
        // Add subtle organic shimmer so even quiet rain/brown beds feel alive
        setLevels(
          sampled.map((v, i) =>
            Math.min(1, Math.max(0.22, v * 0.72 + Math.abs(Math.sin(now / 260 + i * 1.4)) * 0.36))
          )
        );
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, bars]);

  return (
    <div className={cn("flex items-end gap-[2.5px] h-3.5", className)}>
      {levels.map((lvl, i) => (
        <span
          key={i}
          className={cn(
            "w-[2.5px] rounded-full transition-all duration-100",
            active
              ? "bg-gradient-to-t from-amber-500 to-orange-300"
              : "bg-slate-500/70"
          )}
          style={{ height: `${Math.round(lvl * 100)}%` }}
        />
      ))}
    </div>
  );
}

export function FocusStudioDock() {
  const pathname = usePathname();
  const { t, dir } = useLanguage();
  const isRTL = dir === "rtl";
  const isWorkspace = Boolean(pathname?.startsWith("/workspace"));
  const {
    activeSound,
    isPlaying,
    volume,
    sfxEnabled,
    selectSoundscape,
    togglePlay,
    setVolume,
    setSfxEnabled,
    timerMode,
    secondsLeft,
    totalSeconds,
    isTimerRunning,
    sessionsToday,
    setTimerMode,
    toggleTimer,
    resetTimer,
    vibe,
    setVibe,
    isConsoleOpen,
    setIsConsoleOpen,
    toggleConsole,
  } = useStudio();

  const [activeTab, setActiveTab] = useState<"focus" | "vibe">("focus");
  const containerRef = useRef<HTMLDivElement>(null);

  // Close console on outside click
  useEffect(() => {
    if (!isConsoleOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsConsoleOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [isConsoleOpen, setIsConsoleOpen]);

  const timerProgress = totalSeconds > 0 ? (totalSeconds - secondsLeft) / totalSeconds : 0;
  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - timerProgress);

  const isActive = isPlaying || isTimerRunning;
  const activeSoundMeta = SOUNDSCAPES.find((s) => s.id === activeSound);

  const statusText = isTimerRunning
    ? t("studio_status_focus")
    : isPlaying
    ? t("studio_status_ambient")
    : t("studio_status_standby");

  // Keep clear of the desktop sidebar (270px dashboard / 240px workspace) and mobile/tablet bottom nav (<lg)
  const dockPositionClass = isRTL
    ? isWorkspace
      ? "right-4 lg:right-[260px]"
      : "right-4 lg:right-[290px]"
    : isWorkspace
    ? "left-4 lg:left-[260px]"
    : "left-4 lg:left-[290px]";

  const panelAlignClass = isRTL ? "right-0 origin-bottom-right" : "left-0 origin-bottom-left";

  return (
    <div
      ref={containerRef}
      className={cn(
        "fixed bottom-[5.5rem] lg:bottom-5 z-50 flex flex-col",
        dockPositionClass
      )}
    >
      {/* ── Expanded Studio Console Popover ── */}
      <AnimatePresence>
        {isConsoleOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className={cn(
              "absolute bottom-14 w-[calc(100vw-2rem)] sm:w-[372px] rounded-3xl overflow-hidden",
              "bg-[#0B0D14]/95 text-white backdrop-blur-2xl",
              "border border-white/[0.1] shadow-[0_24px_70px_-12px_rgba(0,0,0,0.72),0_0_0_1px_rgba(245,158,11,0.12)]",
              panelAlignClass
            )}
          >
            {/* Subtle top ambient gold hairline */}
            <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-amber-500/70 to-transparent" />

            {/* Ambient glow orb */}
            <div className="pointer-events-none absolute -top-20 -right-16 w-48 h-48 rounded-full bg-amber-500/12 blur-3xl" />

            {/* Header */}
            <div className="relative px-5 pt-4 pb-3 flex items-center justify-between border-b border-white/[0.06]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
                  <Headphones className="w-4 h-4 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold tracking-tight text-white truncate">
                      {t("studio_title")}
                    </h3>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase tracking-wider border",
                        isActive
                          ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                          : "bg-white/[0.05] text-slate-400 border-white/10"
                      )}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      )}
                      {statusText}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                    <Flame className="w-3 h-3 text-orange-400" />
                    <span>
                      {sessionsToday} {t("studio_sessions_today")}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsConsoleOpen(false)}
                className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.06] flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Close Focus Studio"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Segmented Mode Tabs */}
            <div className="px-5 pt-3">
              <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-white/[0.04] border border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setActiveTab("focus")}
                  className={cn(
                    "flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold transition-all",
                    activeTab === "focus"
                      ? "bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-200 border border-amber-500/30 shadow-sm"
                      : "text-slate-400 hover:text-white border border-transparent"
                  )}
                >
                  <Timer className="w-3.5 h-3.5" />
                  <span>{t("studio_tab_focus")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("vibe")}
                  className={cn(
                    "flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold transition-all",
                    activeTab === "vibe"
                      ? "bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-200 border border-amber-500/30 shadow-sm"
                      : "text-slate-400 hover:text-white border border-transparent"
                  )}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{t("studio_tab_vibe")}</span>
                </button>
              </div>
            </div>

            {activeTab === "focus" ? (
              <div className="p-5 space-y-4">
                {/* ── Deep Work Pomodoro Stage ── */}
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5">
                  {/* Preset selector */}
                  <div className="grid grid-cols-3 gap-1.5 mb-3">
                    {(
                      [
                        { id: "focus", label: t("studio_mode_focus") },
                        { id: "deep", label: t("studio_mode_deep") },
                        { id: "break", label: t("studio_mode_break") },
                      ] as { id: PomodoroMode; label: string }[]
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setTimerMode(m.id)}
                        className={cn(
                          "py-1.5 px-2 rounded-xl text-[11px] font-semibold transition-all border",
                          timerMode === m.id
                            ? "bg-white/[0.09] text-white border-amber-500/35"
                            : "bg-transparent text-slate-400 border-transparent hover:text-slate-200 hover:bg-white/[0.04]"
                        )}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {/* Timer Ring + Controls */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-[86px] h-[86px] shrink-0">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 88 88">
                          <circle
                            cx="44"
                            cy="44"
                            r={ringRadius}
                            fill="none"
                            stroke="rgba(255,255,255,0.08)"
                            strokeWidth="4.5"
                          />
                          <circle
                            cx="44"
                            cy="44"
                            r={ringRadius}
                            fill="none"
                            stroke="url(#focusRingGrad)"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                            strokeDasharray={ringCircumference}
                            strokeDashoffset={ringOffset}
                            className="transition-all duration-700 ease-out"
                          />
                          <defs>
                            <linearGradient id="focusRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#F59E0B" />
                              <stop offset="100%" stopColor="#FF6B4A" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-mono text-lg font-black tracking-tight tabular-nums text-white">
                            {formatTimer(secondsLeft)}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={toggleTimer}
                          className={cn(
                            "flex items-center gap-2 h-9 px-4 rounded-xl text-xs font-black tracking-wide transition-all",
                            isTimerRunning
                              ? "bg-white/[0.1] hover:bg-white/[0.15] text-white border border-white/15"
                              : "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                          )}
                        >
                          {isTimerRunning ? (
                            <>
                              <Pause className="w-3.5 h-3.5 fill-current" />
                              <span>{t("studio_pause")}</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>{t("studio_start")}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={resetTimer}
                      title={t("studio_reset")}
                      className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.07] flex items-center justify-center text-slate-400 hover:text-white transition-colors shrink-0"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* ── 2x2 Ambient Soundscape Cards ── */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {t("studio_soundscapes")}
                    </span>
                    {isPlaying && (
                      <LiveEqualizer active={isPlaying} bars={4} />
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {SOUNDSCAPES.map((sound) => {
                      const Icon = sound.icon;
                      const selected = activeSound === sound.id && isPlaying;
                      return (
                        <button
                          key={sound.id}
                          type="button"
                          onClick={() => selectSoundscape(sound.id)}
                          className={cn(
                            "relative overflow-hidden text-start p-3 rounded-2xl border transition-all duration-200 group",
                            selected
                              ? cn("bg-white/[0.08]", sound.ring)
                              : "bg-white/[0.025] border-white/[0.07] hover:bg-white/[0.05] hover:border-white/[0.15]"
                          )}
                        >
                          <div
                            className={cn(
                              "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300",
                              sound.accent,
                              selected ? "opacity-100" : "group-hover:opacity-60"
                            )}
                          />
                          <div className="relative flex items-start justify-between gap-2">
                            <div
                              className={cn(
                                "w-8 h-8 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105",
                                selected ? sound.glow : "text-slate-300"
                              )}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            {selected && <LiveEqualizer active bars={3} className="h-3" />}
                          </div>
                          <div className="relative mt-2.5">
                            <p className="text-xs font-bold text-white leading-tight truncate">
                              {t(sound.titleKey)}
                            </p>
                            <p className="text-[10px] text-slate-400 mt-0.5 truncate">
                              {t(sound.subKey)}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ── Master Volume Bar ── */}
                <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setVolume(volume > 0 ? 0 : 0.45)}
                    className="text-slate-400 hover:text-amber-400 transition-colors shrink-0"
                    aria-label={t("studio_volume")}
                  >
                    {volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(volume * 100)}
                    onChange={(e) => setVolume(Number(e.target.value) / 100)}
                    aria-label={t("studio_volume")}
                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-white/15 accent-amber-500"
                  />
                  <span className="text-[11px] font-mono text-slate-400 w-8 text-end tabular-nums">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              </div>
            ) : (
              /* ── Atmosphere & Sensory Settings Tab ── */
              <div className="p-5 space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {t("studio_vibe_label")}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {VIBE_PRESETS.map((preset) => {
                      const active = vibe === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setVibe(preset.id)}
                          className={cn(
                            "flex items-center gap-2.5 p-3 rounded-2xl border transition-all text-start",
                            active
                              ? "bg-white/[0.09] border-amber-500/45 shadow-[0_0_20px_rgba(245,158,11,0.14)]"
                              : "bg-white/[0.025] border-white/[0.07] hover:bg-white/[0.05]"
                          )}
                        >
                          <span
                            className={cn(
                              "w-6 h-6 rounded-full bg-gradient-to-br border border-white/20 shrink-0 shadow-inner",
                              preset.swatch
                            )}
                          />
                          <span className="text-xs font-bold text-white truncate">
                            {t(preset.labelKey)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tactile SFX Toggle */}
                <button
                  type="button"
                  onClick={() => setSfxEnabled(!sfxEnabled)}
                  className="w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.07] transition-all text-start"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center border shrink-0",
                        sfxEnabled
                          ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                          : "bg-white/[0.04] border-white/10 text-slate-500"
                      )}
                    >
                      {sfxEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">
                        {t("studio_sfx_label")}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">
                        {t("studio_sfx_desc")}
                      </p>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "w-10 h-5.5 rounded-full p-0.5 transition-colors shrink-0 flex items-center",
                      sfxEnabled ? "bg-amber-500 justify-end" : "bg-white/15 justify-start"
                    )}
                  >
                    <span className="w-4.5 h-4.5 rounded-full bg-white shadow-sm block" />
                  </div>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Collapsed Floating Luxury Capsule ── */}
      <motion.div
        layout
        className={cn(
          "flex items-center gap-1 p-1 rounded-full",
          "bg-[#0B0D14]/92 text-white backdrop-blur-2xl",
          "border transition-all duration-300",
          isActive
            ? "border-amber-500/45 shadow-[0_10px_34px_rgba(0,0,0,0.5),0_0_22px_rgba(245,158,11,0.22)]"
            : "border-white/[0.12] shadow-[0_10px_30px_rgba(0,0,0,0.38)] hover:border-amber-500/35"
        )}
      >
        <button
          type="button"
          onClick={toggleConsole}
          className="flex items-center gap-2.5 h-9 px-3 rounded-full hover:bg-white/[0.06] transition-colors cursor-pointer"
          title={`${t("studio_title")} (Alt+F)`}
        >
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500/25 to-orange-500/15 border border-amber-500/35 flex items-center justify-center shrink-0">
            {isPlaying ? (
              <LiveEqualizer active bars={3} className="h-3" />
            ) : (
              <Headphones className="w-3.5 h-3.5 text-amber-400" />
            )}
          </div>

          <div className="flex items-center gap-2">
            {isTimerRunning ? (
              <span className="font-mono text-xs font-black tracking-tight tabular-nums text-amber-300">
                {formatTimer(secondsLeft)}
              </span>
            ) : (
              <span className="text-xs font-bold tracking-tight text-white whitespace-nowrap hidden sm:inline">
                {activeSoundMeta && isPlaying ? t(activeSoundMeta.titleKey) : t("studio_title")}
              </span>
            )}
          </div>
        </button>

        {/* Quick Play / Pause trigger directly on the capsule */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer",
            isPlaying
              ? "bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.45)]"
              : "bg-white/[0.08] text-slate-200 hover:bg-white/[0.15] hover:text-white"
          )}
          aria-label={isPlaying ? t("studio_pause") : t("studio_start")}
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current translate-x-[0.5px]" />
          )}
        </button>
      </motion.div>
    </div>
  );
}
