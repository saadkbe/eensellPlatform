"use client";

import { useState, useTransition, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { markLessonComplete, markLessonIncomplete } from "@/actions/user.actions";
import { saveNoteAction } from "@/actions/workspace.actions";
import { toast } from "sonner";
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  PlayCircle,
  Clock,
  ExternalLink,
  Maximize2,
  Minimize2,
  StickyNote,
  Headphones,
  Sparkles,
  Trophy,
  Award,
  ArrowRight,
  X,
  Pause,
  CloudUpload,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { HomeworkUploader } from "./homework-uploader";
import { useStudio } from "@/components/studio/studio-provider";
import { useLanguage } from "@/components/landing/LanguageProvider";

interface LessonViewerProps {
  lesson: {
    id: string;
    title: string;
    description: string | null;
    videoUrl: string | null;
    duration: number | null;
    requiresHomework: boolean;
    resources: { id: string; title: string; type: string; fileUrl: string | null }[];
  };
  moduleLessons: { id: string; title: string; order: number; duration: number | null }[];
  moduleId: string;
  moduleTitle: string;
  prevLesson: { id: string; title: string } | null;
  nextLesson: { id: string; title: string } | null;
  completedLessonIds: string[];
  isCompleted: boolean;
  homework?: { status: string; fileUrl: string; feedback: string | null } | null;
  totalPlatformLessons?: number;
  totalUserCompleted?: number;
}

function getMasteryRankTitle(pct: number): string {
  if (pct >= 100) return "Mastery Certified";
  if (pct >= 75) return "Senior Practitioner";
  if (pct >= 50) return "Advanced Specialist";
  if (pct >= 25) return "Rising Scholar";
  return "Initiate Explorer";
}

function fireLuxuryConfetti(isBigMilestone: boolean) {
  const colors = ["#F59E0B", "#FF6B4A", "#FDE68A", "#FFFFFF", "#FB923C"];
  try {
    confetti({
      particleCount: isBigMilestone ? 75 : 42,
      angle: 60,
      spread: 58,
      origin: { x: 0.12, y: 0.72 },
      colors,
    });
    confetti({
      particleCount: isBigMilestone ? 75 : 42,
      angle: 120,
      spread: 58,
      origin: { x: 0.88, y: 0.72 },
      colors,
    });
    if (isBigMilestone) {
      window.setTimeout(() => {
        confetti({
          particleCount: 90,
          spread: 100,
          origin: { x: 0.5, y: 0.55 },
          colors,
        });
      }, 240);
    }
  } catch {
    // ignore confetti errors
  }
}

export function LessonViewer({
  lesson,
  moduleLessons,
  moduleId,
  moduleTitle,
  prevLesson,
  nextLesson,
  completedLessonIds,
  isCompleted: initialCompleted,
  homework,
  totalPlatformLessons = 0,
  totalUserCompleted = 0,
}: LessonViewerProps) {
  const router = useRouter();
  const { t, dir } = useLanguage();
  const isRTL = dir === "rtl";
  const { playLessonChime, playRankUpChime, toggleConsole, isPlaying } = useStudio();

  const [completed, setCompleted] = useState(initialCompleted);
  const [localCompletedIds, setLocalCompletedIds] = useState<string[]>(completedLessonIds);
  const [isPending, startTransition] = useTransition();

  // Cinema Mode state
  const [cinemaMode, setCinemaMode] = useState(false);

  // Notes Pad state (auto-saved locally per lesson + optional sync to Workspace Notes)
  const [notesOpen, setNotesOpen] = useState(false);
  const [notesText, setNotesText] = useState("");
  const [notesSavedAt, setNotesSavedAt] = useState<string | null>(null);
  const [isSyncingNote, setIsSyncingNote] = useState(false);
  const [syncedToWorkspace, setSyncedToWorkspace] = useState(false);

  // Celebration & Up-Next Momentum Banner state
  const [showCelebration, setShowCelebration] = useState(false);
  const [unlockedRank, setUnlockedRank] = useState<string | null>(null);
  const [moduleJustCompleted, setModuleJustCompleted] = useState(false);
  const [autoAdvanceSec, setAutoAdvanceSec] = useState<number | null>(null);

  const isHomeworkApproved = homework?.status === "APPROVED";
  const canComplete = !lesson.requiresHomework || isHomeworkApproved;

  const noteStorageKey = `eensell_lesson_note_${lesson.id}`;

  // Load saved local note for this lesson
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(noteStorageKey);
      if (saved) setNotesText(saved);
    } catch {
      // ignore
    }
  }, [noteStorageKey]);

  // Auto-save note to localStorage with gentle debounce
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (notesText.trim()) {
          window.localStorage.setItem(noteStorageKey, notesText);
          setNotesSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        } else {
          window.localStorage.removeItem(noteStorageKey);
        }
      } catch {
        // ignore
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [notesText, noteStorageKey]);

  // Keyboard shortcuts: 'c' toggles Cinema Mode, 'Escape' exits Cinema Mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isTyping =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        (e.target as HTMLElement)?.isContentEditable;

      if (e.key === "Escape" && cinemaMode) {
        setCinemaMode(false);
        return;
      }
      if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        setCinemaMode((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cinemaMode]);

  // Cancellable Up-Next auto-advance countdown
  useEffect(() => {
    if (autoAdvanceSec === null || !nextLesson) return;
    if (autoAdvanceSec <= 0) {
      router.push(`/dashboard/modules/${moduleId}/${nextLesson.id}`);
      return;
    }
    const timer = window.setTimeout(() => {
      setAutoAdvanceSec((s) => (s !== null ? s - 1 : null));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [autoAdvanceSec, nextLesson, moduleId, router]);

  const handleSaveToWorkspace = useCallback(async () => {
    if (!notesText.trim() || isSyncingNote) return;
    setIsSyncingNote(true);
    try {
      await saveNoteAction({
        title: `${moduleTitle} — ${lesson.title}`,
        content: notesText.trim(),
        category: "Lesson Notes",
        pinned: false,
      });
      setSyncedToWorkspace(true);
      toast.success(t("cinema_notes_synced"));
      window.setTimeout(() => setSyncedToWorkspace(false), 3000);
    } catch {
      toast.error("Could not sync note to Workspace right now.");
    } finally {
      setIsSyncingNote(false);
    }
  }, [notesText, isSyncingNote, moduleTitle, lesson.title, t]);

  const handleToggleComplete = () => {
    startTransition(async () => {
      try {
        if (completed) {
          await markLessonIncomplete(lesson.id);
          setCompleted(false);
          setLocalCompletedIds((prev) => prev.filter((id) => id !== lesson.id));
          setShowCelebration(false);
          setAutoAdvanceSec(null);
          toast.success("Lesson marked as incomplete");
        } else {
          await markLessonComplete(lesson.id);
          setCompleted(true);

          const nextIds = localCompletedIds.includes(lesson.id)
            ? localCompletedIds
            : [...localCompletedIds, lesson.id];
          setLocalCompletedIds(nextIds);

          // Check module mastery & platform rank-up!
          const moduleNowDone =
            moduleLessons.length > 0 &&
            moduleLessons.every((ml) => nextIds.includes(ml.id));
          setModuleJustCompleted(moduleNowDone);

          let newlyUnlockedRank: string | null = null;
          if (totalPlatformLessons > 0) {
            const beforePct = Math.round((totalUserCompleted / totalPlatformLessons) * 100);
            const afterPct = Math.round(((totalUserCompleted + 1) / totalPlatformLessons) * 100);
            const rankBefore = getMasteryRankTitle(beforePct);
            const rankAfter = getMasteryRankTitle(afterPct);
            if (rankAfter !== rankBefore) {
              newlyUnlockedRank = rankAfter;
            }
          }
          setUnlockedRank(newlyUnlockedRank);

          const isBig = Boolean(newlyUnlockedRank || moduleNowDone);
          fireLuxuryConfetti(isBig);
          if (isBig) {
            playRankUpChime();
          } else {
            playLessonChime();
          }

          setShowCelebration(true);
          if (nextLesson) {
            setAutoAdvanceSec(8);
          }

          toast.success("Lesson completed! +50 XP 🎉");
        }
      } catch {
        toast.error("Something went wrong");
      }
    });
  };

  // Helper to convert standard YouTube/Vimeo/Bunny URLs (or raw iframe HTML) to embed URLs
  const getEmbedUrl = (url: string | null) => {
    if (!url) return null;
    try {
      let cleanUrl = url.trim();
      // If an entire <iframe> HTML snippet was saved, extract the src attribute
      const iframeSrcMatch = cleanUrl.match(/src=["']([^"']+)["']/i);
      if (iframeSrcMatch && iframeSrcMatch[1]) {
        cleanUrl = iframeSrcMatch[1];
      }

      if (cleanUrl.includes("player.mediadelivery.net/embed/")) {
        return cleanUrl;
      }

      const vimeoMatch = cleanUrl.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-zA-Z0-9]+))?/);
      if (vimeoMatch && vimeoMatch[1]) {
        let embedUrl = `https://player.vimeo.com/video/${vimeoMatch[1]}`;
        if (vimeoMatch[2]) {
          embedUrl += `?h=${vimeoMatch[2]}`;
        } else {
          try {
            const urlObj = new URL(cleanUrl.startsWith("http") ? cleanUrl : `https://${cleanUrl}`);
            if (urlObj.searchParams.has("h")) {
              embedUrl += `?h=${urlObj.searchParams.get("h")}`;
            }
          } catch {
            // ignore URL parsing errors
          }
        }
        return embedUrl;
      }

      const ytMatch = cleanUrl.match(
        /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
      );
      if (ytMatch && ytMatch[1]) return `https://www.youtube.com/embed/${ytMatch[1]}`;

      return cleanUrl;
    } catch {
      return url;
    }
  };

  const embedUrl = getEmbedUrl(lesson.videoUrl);
  const completedInModule = moduleLessons.filter((l) => localCompletedIds.includes(l.id)).length;
  const moduleProgressPct =
    moduleLessons.length > 0 ? Math.round((completedInModule / moduleLessons.length) * 100) : 0;

  return (
    <div className="space-y-6 sm:space-y-8 pb-12 relative">
      {/* ── Cinema Mode Ambient Scrim ── */}
      <AnimatePresence>
        {cinemaMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setCinemaMode(false)}
            className="fixed inset-0 z-40 bg-[#05060B]/92 backdrop-blur-xl"
          />
        )}
      </AnimatePresence>

      {/* Breadcrumb + Quick Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground/80 tracking-wide uppercase min-w-0">
          <Link href="/dashboard/modules" className="hover:text-amber-500 transition-colors shrink-0">
            Modules
          </Link>
          <span>/</span>
          <span className="text-muted-foreground truncate">{moduleTitle}</span>
          <span>/</span>
          <span className="text-foreground font-semibold truncate">{lesson.title}</span>
        </div>

        {/* Studio Utility Pills */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setNotesOpen((prev) => !prev)}
            className={cn(
              "inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold border transition-all cursor-pointer",
              notesOpen
                ? "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/40"
                : "bg-card/80 text-muted-foreground hover:text-foreground border-border hover:border-amber-500/30"
            )}
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span>{t("cinema_notes")}</span>
            {notesText.trim().length > 0 && (
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setCinemaMode((prev) => !prev)}
            className={cn(
              "inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-bold border transition-all cursor-pointer",
              cinemaMode
                ? "bg-amber-500 text-slate-950 border-amber-400"
                : "bg-slate-950 text-white hover:bg-black border-amber-500/35 shadow-[0_0_16px_rgba(245,158,11,0.16)]"
            )}
            title="Shortcut: C"
          >
            <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
            <span>{t("cinema_enter")}</span>
          </button>
        </div>
      </div>

      <div
        className={cn(
          "grid gap-8 transition-all duration-300",
          cinemaMode ? "grid-cols-1" : "grid-cols-1 xl:grid-cols-[1fr_360px]"
        )}
      >
        {/* Main Content */}
        <div className="space-y-6 sm:space-y-8 min-w-0">
          {/* ── Cinematic Screening Stage ── */}
          <div
            className={cn(
              "transition-all duration-500",
              cinemaMode && "relative z-50 max-w-5xl mx-auto w-full"
            )}
          >
            {/* Floating Cinema Control Header (visible only in Cinema Mode) */}
            <AnimatePresence>
              {cinemaMode && (
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-3.5 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.06] border border-white/[0.1] backdrop-blur-2xl text-white"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_#F59E0B] shrink-0" />
                    <span className="text-xs font-semibold text-slate-300 truncate">
                      {moduleTitle}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-xs font-bold text-white truncate">
                      {lesson.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={toggleConsole}
                      className={cn(
                        "inline-flex items-center gap-1.5 h-8 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
                        isPlaying
                          ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                          : "bg-white/[0.06] text-slate-200 hover:bg-white/[0.12] border-white/10"
                      )}
                    >
                      <Headphones className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{t("studio_title")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setNotesOpen((prev) => !prev)}
                      className={cn(
                        "inline-flex items-center gap-1.5 h-8 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
                        notesOpen
                          ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                          : "bg-white/[0.06] text-slate-200 hover:bg-white/[0.12] border-white/10"
                      )}
                    >
                      <StickyNote className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{t("cinema_notes")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCinemaMode(false)}
                      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all cursor-pointer"
                    >
                      <Minimize2 className="w-3.5 h-3.5" />
                      <span>{t("cinema_exit")}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Video Player with Atmospheric Cinema Glow */}
            {embedUrl ? (
              <div className="relative group">
                <div
                  className={cn(
                    "absolute -inset-2 rounded-3xl blur-2xl transition-opacity duration-700 pointer-events-none",
                    cinemaMode
                      ? "bg-gradient-to-r from-amber-500/30 via-orange-500/25 to-amber-400/30 opacity-80"
                      : "bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-purple-500/20 opacity-45 group-hover:opacity-70"
                  )}
                />
                <div className="relative w-full rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl aspect-video ring-1 ring-white/10">
                  <iframe
                    src={embedUrl}
                    loading="lazy"
                    className="border-0 absolute inset-0 w-full h-full"
                    allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;fullscreen;"
                    allowFullScreen
                    title={lesson.title}
                  />
                </div>
              </div>
            ) : (
              <div className="w-full rounded-2xl bg-card/60 backdrop-blur-md border border-border aspect-video flex items-center justify-center shadow-lg">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto border border-amber-500/20">
                    <PlayCircle className="w-8 h-8 text-amber-500" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">No video available</p>
                </div>
              </div>
            )}

            {/* Quick Notes Drawer inside Cinema Mode too */}
            <AnimatePresence>
              {notesOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -6 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden mt-4"
                >
                  <div
                    className={cn(
                      "rounded-2xl border p-4 sm:p-5 space-y-3 backdrop-blur-xl transition-colors",
                      cinemaMode
                        ? "bg-[#0F121B]/95 border-white/12 text-white"
                        : "bg-card/85 border-border shadow-sm"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
                          <StickyNote className="w-3.5 h-3.5 text-amber-500" />
                        </div>
                        <span className="text-sm font-bold">{t("cinema_notes")}</span>
                        {notesSavedAt && (
                          <span className="text-[11px] text-muted-foreground font-medium">
                            • {t("cinema_notes_saved")} {notesSavedAt}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={!notesText.trim() || isSyncingNote}
                          onClick={handleSaveToWorkspace}
                          className={cn(
                            "h-8 rounded-xl text-xs font-semibold gap-1.5",
                            cinemaMode && "bg-white/5 border-white/15 text-white hover:bg-white/10"
                          )}
                        >
                          {syncedToWorkspace ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                              <span>{t("cinema_notes_synced")}</span>
                            </>
                          ) : (
                            <>
                              <CloudUpload className="w-3.5 h-3.5 text-amber-500" />
                              <span>
                                {isSyncingNote ? t("cinema_notes_syncing") : t("cinema_notes_sync")}
                              </span>
                            </>
                          )}
                        </Button>
                        <button
                          type="button"
                          onClick={() => setNotesOpen(false)}
                          className="w-7 h-7 rounded-lg hover:bg-muted/60 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                          aria-label="Close Notes"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <textarea
                      value={notesText}
                      onChange={(e) => setNotesText(e.target.value)}
                      placeholder={t("cinema_notes_placeholder")}
                      rows={4}
                      className={cn(
                        "w-full rounded-xl p-3.5 text-sm leading-relaxed resize-y border outline-none transition-all",
                        cinemaMode
                          ? "bg-black/40 border-white/10 text-white placeholder:text-slate-500 focus:border-amber-500/50"
                          : "bg-background/80 border-border text-foreground placeholder:text-muted-foreground focus:border-amber-500/50"
                      )}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Post-Completion Celebration & "Up Next" Momentum Card ── */}
            <AnimatePresence>
              {showCelebration && (
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="mt-5 relative overflow-hidden rounded-3xl p-[1.5px] bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400 shadow-[0_18px_50px_-14px_rgba(245,158,11,0.4)]"
                >
                  <div className="relative rounded-[22px] bg-[#0B0D14] text-white p-5 sm:p-6 overflow-hidden">
                    <div className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full bg-amber-500/18 blur-3xl" />

                    <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
                      <div className="space-y-2.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[11px] font-black uppercase tracking-wider">
                            <Sparkles className="w-3.5 h-3.5" />
                            {t("cinema_xp_earned")}
                          </span>
                          {unlockedRank && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-[11px] font-black uppercase tracking-wider shadow-md">
                              <Award className="w-3.5 h-3.5" />
                              {t("cinema_rank_up")} {unlockedRank}
                            </span>
                          )}
                          {moduleJustCompleted && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-black uppercase tracking-wider">
                              <Trophy className="w-3.5 h-3.5" />
                              {t("cinema_module_complete")}
                            </span>
                          )}
                        </div>

                        <div>
                          <p className="text-base sm:text-lg font-black tracking-tight text-white">
                            {moduleJustCompleted
                              ? `${moduleTitle} — 100%`
                              : nextLesson
                              ? `${t("cinema_up_next")}: ${nextLesson.title}`
                              : lesson.title}
                          </p>
                          <div className="mt-2 flex items-center gap-3">
                            <div className="h-2 w-40 sm:w-52 rounded-full bg-white/10 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${moduleProgressPct}%` }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
                              />
                            </div>
                            <span className="text-xs font-mono font-bold text-amber-300">
                              {completedInModule}/{moduleLessons.length} ({moduleProgressPct}%)
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        {nextLesson ? (
                          <>
                            {autoAdvanceSec !== null && (
                              <button
                                type="button"
                                onClick={() => setAutoAdvanceSec(null)}
                                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-300 cursor-pointer"
                              >
                                <Pause className="w-3.5 h-3.5" />
                                <span className="font-mono tabular-nums">{autoAdvanceSec}s</span>
                              </button>
                            )}
                            <Link href={`/dashboard/modules/${moduleId}/${nextLesson.id}`}>
                              <Button className="h-10 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs border-0 shadow-[0_0_24px_rgba(245,158,11,0.35)] gap-2">
                                <span>{t("cinema_continue_next")}</span>
                                <ArrowRight className={cn("w-4 h-4", isRTL && "rotate-180")} />
                              </Button>
                            </Link>
                          </>
                        ) : (
                          <Link href="/dashboard/modules">
                            <Button className="h-10 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs border-0 gap-2">
                              <Trophy className="w-4 h-4" />
                              <span>{t("nav_modules")}</span>
                            </Button>
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setShowCelebration(false);
                            setAutoAdvanceSec(null);
                          }}
                          className="w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                          aria-label="Dismiss"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Lesson Info + Actions */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight leading-tight">
                {lesson.title}
              </h1>
              {lesson.duration && (
                <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground font-medium">
                  <Clock className="w-4 h-4 text-amber-500" />
                  {Math.round(lesson.duration / 60)} minutes
                </div>
              )}
            </div>

            <motion.button
              whileHover={canComplete ? { scale: 1.02 } : {}}
              whileTap={canComplete ? { scale: 0.98 } : {}}
              onClick={() => {
                if (!canComplete) {
                  toast.error(
                    homework?.status === "PENDING"
                      ? "Waiting for homework approval."
                      : "You must complete the homework first."
                  );
                  return;
                }
                handleToggleComplete();
              }}
              disabled={isPending}
              className={cn(
                "relative shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 shadow-lg border cursor-pointer",
                completed
                  ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20 shadow-emerald-500/10"
                  : canComplete
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 border-transparent shadow-amber-500/25"
                  : "bg-muted text-muted-foreground border-border/50 cursor-not-allowed opacity-80"
              )}
            >
              <AnimatePresence mode="wait">
                {completed ? (
                  <motion.div
                    key="completed"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Completed</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="incomplete"
                    initial={{ scale: 0, rotate: 180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: -180 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-2"
                  >
                    <Circle className="w-5 h-5" />
                    <span>Mark Complete</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {lesson.description && (
            <div className="p-6 rounded-2xl bg-card/70 backdrop-blur-xl border border-border shadow-sm text-base text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {lesson.description}
            </div>
          )}

          {/* Homework Section */}
          {lesson.requiresHomework && (
            <HomeworkUploader
              lessonId={lesson.id}
              initialStatus={homework?.status as any}
              initialFileUrl={homework?.fileUrl}
              initialFeedback={homework?.feedback}
            />
          )}

          {/* Resources */}
          {lesson.resources.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Download className="w-5 h-5 text-amber-500" /> Downloadable Resources
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {lesson.resources.map((r) => {
                  const isLink = r.type === "link";
                  return (
                    <a
                      key={r.id}
                      href={r.fileUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex items-center gap-4 p-4 rounded-2xl bg-card/70 backdrop-blur-xl border border-border hover:border-amber-500/40 transition-all duration-300 overflow-hidden shadow-sm"
                    >
                      <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0 border border-amber-500/20 group-hover:scale-105 transition-transform duration-300">
                        {isLink ? (
                          <ExternalLink className="w-5 h-5 text-amber-500" />
                        ) : (
                          <FileText className="w-5 h-5 text-amber-500" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-foreground group-hover:text-amber-500 transition-colors truncate">
                          {r.title}
                        </p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1 font-medium">
                          {r.type}
                        </p>
                      </div>

                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity duration-300 group-hover:bg-amber-500/15 shrink-0">
                        {isLink ? (
                          <ExternalLink className="w-4 h-4 text-amber-500" />
                        ) : (
                          <Download className="w-4 h-4 text-amber-500" />
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-6 mt-8 border-t border-border">
            {prevLesson ? (
              <Link href={`/dashboard/modules/${moduleId}/${prevLesson.id}`}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-border text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl"
                >
                  <ChevronLeft className={cn("w-5 h-5 me-2", isRTL && "rotate-180")} />
                  Previous Lesson
                </Button>
              </Link>
            ) : (
              <div />
            )}
            {nextLesson ? (
              <Link href={`/dashboard/modules/${moduleId}/${nextLesson.id}`}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold border-0 rounded-xl shadow-lg shadow-amber-500/20"
                >
                  Next Lesson
                  <ChevronRight className={cn("w-5 h-5 ms-2", isRTL && "rotate-180")} />
                </Button>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>

        {/* Sidebar — Lesson List (hidden while in Cinema Mode to keep focus pure) */}
        {!cinemaMode && (
          <div className="h-fit sticky top-24">
            <div className="p-6 rounded-2xl bg-card/80 backdrop-blur-xl border border-border shadow-md">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-base font-bold text-foreground flex items-center gap-2 min-w-0">
                  <span className="w-1.5 h-5 rounded-full bg-gradient-to-b from-amber-400 to-orange-500 shrink-0" />
                  <span className="truncate">{moduleTitle}</span>
                </h3>
                <span className="text-xs font-mono font-bold text-amber-500 shrink-0">
                  {moduleProgressPct}%
                </span>
              </div>

              {/* Module mini progress bar */}
              <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden mb-4">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
                  style={{ width: `${moduleProgressPct}%` }}
                />
              </div>

              <div className="space-y-1.5">
                {moduleLessons.map((l, i) => {
                  const isCurrent = l.id === lesson.id;
                  const isDone = localCompletedIds.includes(l.id);
                  return (
                    <Link
                      key={l.id}
                      href={`/dashboard/modules/${moduleId}/${l.id}`}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all relative overflow-hidden group",
                        isCurrent
                          ? "text-primary-foreground shadow-md"
                          : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                      )}
                    >
                      {isCurrent && (
                        <motion.div
                          layoutId="activeLesson"
                          className="absolute inset-0 bg-primary -z-10"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}

                      {isDone ? (
                        <CheckCircle2
                          className={cn(
                            "w-5 h-5 shrink-0 transition-colors",
                            isCurrent ? "text-primary-foreground" : "text-emerald-500"
                          )}
                        />
                      ) : isCurrent ? (
                        <PlayCircle className="w-5 h-5 text-primary-foreground shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-muted-foreground/50 shrink-0 group-hover:text-muted-foreground" />
                      )}

                      <span className="truncate">
                        {i + 1}. {l.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
