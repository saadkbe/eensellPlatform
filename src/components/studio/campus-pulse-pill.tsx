"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  BookOpen,
  Sparkles,
  Flame,
  Play,
  Compass,
  MessageSquare,
  Target,
  Briefcase,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { TranslationKey } from "@/lib/translations";
import {
  getCampusPulseData,
  CampusPulseData,
  CampusZone,
} from "@/actions/campus.actions";
import { useStudio } from "./studio-provider";

const ZONE_META: Record<
  CampusZone,
  { key: TranslationKey; icon: typeof BookOpen; color: string }
> = {
  lessons: {
    key: "campus_zone_lessons",
    icon: BookOpen,
    color: "text-amber-400",
  },
  workspace: {
    key: "campus_zone_workspace",
    icon: Briefcase,
    color: "text-orange-400",
  },
  challenge: {
    key: "campus_zone_challenge",
    icon: Target,
    color: "text-emerald-400",
  },
  community: {
    key: "campus_zone_community",
    icon: MessageSquare,
    color: "text-sky-400",
  },
  dashboard: {
    key: "campus_zone_dashboard",
    icon: Compass,
    color: "text-slate-400",
  },
};

export function CampusPulsePill() {
  const { t, dir } = useLanguage();
  const isRTL = dir === "rtl";
  const { startDeepWorkSession } = useStudio();

  const [data, setData] = useState<CampusPulseData | null>(null);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await getCampusPulseData();
        if (active) setData(res);
      } catch {
        // non-critical background fetch
      }
    };
    load();
    const timer = window.setInterval(load, 45000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [open]);

  if (!data) return null;

  const liveCount = data.activeNow.length;
  const showLive = liveCount > 0;
  const displayCount = showLive ? liveCount : data.activeTodayCount;
  const displayLabel = showLive ? t("campus_live_now") : t("campus_active_today");
  const avatarBuilders = data.activeNow.slice(0, 3);

  return (
    <div ref={ref} className="relative hidden lg:block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex items-center gap-2.5 h-10 sm:h-11 px-3.5 rounded-full border transition-all duration-200 cursor-pointer",
          open
            ? "bg-card border-emerald-500/45 shadow-[0_0_18px_rgba(16,185,129,0.18)]"
            : "bg-muted/50 hover:bg-muted border-border shadow-sm"
        )}
      >
        {/* Pulsing live emerald beacon */}
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>

        {/* Overlapping mini avatars */}
        {avatarBuilders.length > 0 && (
          <div className="flex items-center -space-x-2 rtl:space-x-reverse">
            {avatarBuilders.map((b) => (
              <div
                key={b.id}
                className="w-6 h-6 rounded-full ring-2 ring-background bg-slate-900 text-white text-[9px] font-bold flex items-center justify-center overflow-hidden shrink-0"
              >
                {b.imageUrl ? (
                  <img
                    src={b.imageUrl}
                    alt={b.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  b.initials
                )}
              </div>
            ))}
          </div>
        )}

        <span className="text-xs font-bold text-foreground whitespace-nowrap tabular-nums">
          {displayCount}{" "}
          <span className="font-medium text-muted-foreground">{displayLabel}</span>
        </span>
      </button>

      {/* ── Live Campus Pulse Popover ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className={cn(
              "absolute top-full mt-2.5 w-80 rounded-3xl overflow-hidden z-50",
              "bg-[#0B0D14]/96 text-white backdrop-blur-2xl",
              "border border-white/[0.1] shadow-[0_24px_60px_-10px_rgba(0,0,0,0.65)]",
              isRTL ? "left-0" : "right-0"
            )}
          >
            <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />

            {/* Header */}
            <div className="px-4 py-3.5 border-b border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <h4 className="text-xs font-black uppercase tracking-wider text-white">
                  {t("campus_pulse_title")}
                </h4>
              </div>
              <span className="text-[11px] font-mono font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                {displayCount} {displayLabel}
              </span>
            </div>

            {/* Today's Cohort Momentum Stat */}
            <div className="px-4 py-3 bg-white/[0.025] border-b border-white/[0.06] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>{t("campus_lessons_today")}</span>
              </div>
              <span className="font-mono font-black text-amber-300 text-sm">
                {data.lessonsCompletedToday}
              </span>
            </div>

            {/* Active Builders List */}
            <div className="p-3 max-h-56 overflow-y-auto space-y-1.5">
              {data.activeNow.length > 0 ? (
                data.activeNow.slice(0, 6).map((builder) => {
                  const zone = ZONE_META[builder.zone];
                  const ZoneIcon = zone.icon;
                  return (
                    <div
                      key={builder.id}
                      className="flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.05]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative shrink-0">
                          <div className="w-7 h-7 rounded-full bg-slate-800 border border-white/15 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden">
                            {builder.imageUrl ? (
                              <img
                                src={builder.imageUrl}
                                alt={builder.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              builder.initials
                            )}
                          </div>
                          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0B0D14]" />
                        </div>
                        <span className="text-xs font-bold text-white truncate">
                          {builder.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-[10px] font-medium text-slate-400 shrink-0">
                        <ZoneIcon className={cn("w-3 h-3", zone.color)} />
                        <span>{t(zone.key)}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-5 text-center space-y-1.5">
                  <Users className="w-5 h-5 text-slate-500 mx-auto" />
                  <p className="text-xs text-slate-400">
                    {data.activeTodayCount} {t("campus_active_today")}
                  </p>
                </div>
              )}
            </div>

            {/* Co-Working Deep Work CTA */}
            <div className="p-3 border-t border-white/[0.06] bg-white/[0.02]">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  startDeepWorkSession(true);
                }}
                className="w-full h-10 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.28)] transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{t("campus_join_deep_work")}</span>
                <Sparkles className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
