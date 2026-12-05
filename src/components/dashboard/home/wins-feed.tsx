"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame,
  Trophy,
  BookOpen,
  CheckCircle2,
  MessageSquare,
  ArrowRight,
  Users,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { CampusPulseData, CampusWinItem } from "@/actions/campus.actions";
import { useStudio } from "@/components/studio/studio-provider";

const CHEER_STORAGE_KEY = "eensell_campus_cheers_v1";

function formatRelativeTime(iso: string, lang: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) {
    if (lang === "ar") return `منذ ${mins} د`;
    if (lang === "fr") return `il y a ${mins} min`;
    return `${mins}m ago`;
  }
  const hours = Math.floor(mins / 60);
  if (hours < 24) {
    if (lang === "ar") return `منذ ${hours} س`;
    if (lang === "fr") return `il y a ${hours} h`;
    return `${hours}h ago`;
  }
  const days = Math.floor(hours / 24);
  if (lang === "ar") return `منذ ${days} ي`;
  if (lang === "fr") return `il y a ${days} j`;
  return `${days}d ago`;
}

function getWinBadgeStyle(type: CampusWinItem["type"]) {
  switch (type) {
    case "homework":
      return {
        icon: CheckCircle2,
        label: "HOMEWORK APPROVED",
        pill: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
      };
    case "community":
      return {
        icon: MessageSquare,
        label: "COMMUNITY WIN",
        pill: "bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/25",
      };
    default:
      return {
        icon: BookOpen,
        label: "LESSON MASTERED",
        pill: "bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/25",
      };
  }
}

interface WinsFeedProps {
  campusPulse?: CampusPulseData;
}

export function WinsFeed({ campusPulse }: WinsFeedProps) {
  const { t, language, dir } = useLanguage();
  const isRTL = dir === "rtl";
  const { playCheerSound, startDeepWorkSession } = useStudio();

  const [cheeredIds, setCheeredIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = window.localStorage.getItem(CHEER_STORAGE_KEY);
      if (saved) setCheeredIds(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const handleCheer = (winId: string) => {
    playCheerSound();
    setCheeredIds((prev) => {
      const next = prev.includes(winId)
        ? prev.filter((id) => id !== winId)
        : [...prev, winId];
      try {
        window.localStorage.setItem(CHEER_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const wins = campusPulse?.wins ?? [];
  const activeNow = campusPulse?.activeNow ?? [];
  const liveCount = activeNow.length;
  const activeTodayCount = campusPulse?.activeTodayCount ?? 0;
  const lessonsCompletedToday = campusPulse?.lessonsCompletedToday ?? 0;

  if (wins.length === 0 && activeTodayCount === 0) {
    return null;
  }

  return (
    <div className="relative rounded-3xl overflow-hidden bg-card/85 backdrop-blur-2xl border border-border/80 shadow-md">
      {/* Subtle amber hairline accent */}
      <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <div className="p-5 sm:p-6 space-y-4">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 shadow-inner">
              <Trophy className="w-5 h-5 text-amber-500" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-foreground tracking-tight">
                  {t("campus_momentum_title")}
                </h2>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {liveCount > 0
                    ? `${liveCount} ${t("campus_live_now")}`
                    : `${activeTodayCount} ${t("campus_active_today")}`}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                {t("campus_momentum_subtitle")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {lessonsCompletedToday > 0 && (
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-xs font-bold text-amber-600 dark:text-amber-300">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                <span className="font-mono">{lessonsCompletedToday}</span>
                <span className="font-medium text-muted-foreground">
                  {t("campus_lessons_today")}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => startDeepWorkSession(true)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-slate-950 hover:bg-black text-white border border-amber-500/35 text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>25m Focus</span>
            </button>

            <Link
              href="/dashboard/community"
              className="inline-flex items-center gap-1 h-9 px-3.5 rounded-full bg-muted/60 hover:bg-muted border border-border text-xs font-bold text-foreground transition-colors"
            >
              <span>{t("campus_view_community")}</span>
              <ArrowRight className={cn("w-3.5 h-3.5", isRTL && "rotate-180")} />
            </Link>
          </div>
        </div>

        {/* Real Wins Momentum Grid */}
        {wins.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
            {wins.slice(0, 4).map((win) => {
              const badge = getWinBadgeStyle(win.type);
              const BadgeIcon = badge.icon;
              const cheered = cheeredIds.includes(win.id);

              return (
                <div
                  key={win.id}
                  className="group relative flex flex-col justify-between gap-3 p-3.5 rounded-2xl bg-muted/35 hover:bg-muted/60 border border-border/70 hover:border-amber-500/35 transition-all duration-200"
                >
                  {/* Top: Student + Time */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-slate-900 border border-border flex items-center justify-center text-[11px] font-bold text-white shrink-0 overflow-hidden">
                        {win.imageUrl ? (
                          <img
                            src={win.imageUrl}
                            alt={win.studentName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          win.initials
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground truncate">
                          {win.studentName}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {mounted ? formatRelativeTime(win.timestamp, language) : ""}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider border shrink-0",
                        badge.pill
                      )}
                    >
                      <BadgeIcon className="w-2.5 h-2.5" />
                      <span className="hidden sm:inline">
                        {win.type === "lesson"
                          ? "XP +50"
                          : win.type === "homework"
                          ? "APPROVED"
                          : "POST"}
                      </span>
                    </span>
                  </div>

                  {/* Middle: Milestone Headline */}
                  <Link href={win.href} className="block min-w-0">
                    <p className="text-xs font-bold text-foreground group-hover:text-amber-500 transition-colors line-clamp-1">
                      {win.headline}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                      {win.sublabel}
                    </p>
                  </Link>

                  {/* Bottom: Tactile Cheer Button */}
                  <div className="flex items-center justify-between pt-1 border-t border-border/50">
                    <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                      {badge.label}
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.88 }}
                      onClick={() => handleCheer(win.id)}
                      className={cn(
                        "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer",
                        cheered
                          ? "bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/40 shadow-sm"
                          : "bg-background/70 text-muted-foreground hover:text-foreground border-border hover:border-amber-500/35"
                      )}
                    >
                      <span>🔥</span>
                      <span>{cheered ? "+1" : t("campus_cheer")}</span>
                    </motion.button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 py-4 text-xs text-muted-foreground">
            <Users className="w-4 h-4 text-amber-500" />
            <span>
              {activeTodayCount} {t("campus_active_today")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
