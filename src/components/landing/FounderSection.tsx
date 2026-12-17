"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { type TranslationKey } from "@/lib/translations";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="ig-founder-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-founder-grad)" />
      <rect x="6.5" y="6.5" width="11" height="11" rx="3.4" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="2.7" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="15.7" cy="8.3" r="0.95" fill="#FFFFFF" />
    </svg>
  );
}

function BlueVerifiedBadge({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" aria-hidden="true">
      <path
        d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z"
        fill="#0095F6"
      />
      <path
        d="M9.7 12.2l1.6 1.6 3.5-3.8"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FounderSection() {
  const { dir, t, isRTL, language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const attemptPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    const p = video.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }
  };

  // Enforce iOS Safari inline/muted attributes immediately on mount
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
  }, []);

  // Preload when approaching viewport, and play/pause cleanly as user scrolls into/out of section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setIsInView(visible);
        if (visible) {
          setShouldLoadVideo(true);
          attemptPlay();
        } else if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
      },
      { threshold: 0.15 }
    );

    preloadObserver.observe(el);
    visibilityObserver.observe(el);
    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  // Trigger play whenever video loads or enters view, plus mobile touch/scroll fallback (iOS Safari)
  useEffect(() => {
    if (!shouldLoadVideo || !isInView) return;
    attemptPlay();

    const unlockPlayback = () => {
      if (videoRef.current?.paused) {
        attemptPlay();
      }
    };

    window.addEventListener("touchstart", unlockPlayback, { passive: true });
    window.addEventListener("scroll", unlockPlayback, { passive: true });
    return () => {
      window.removeEventListener("touchstart", unlockPlayback);
      window.removeEventListener("scroll", unlockPlayback);
    };
  }, [shouldLoadVideo, isInView]);

  const ctaLabel =
    language === "ar"
      ? "انضم إلى مجتمع سعد الآن"
      : language === "fr"
      ? "Rejoindre la Communauté de Saad"
      : "Join Saad's Community Now";

  const stats = [
    {
      val: t("founder_stat1_val" as TranslationKey),
      label: t("founder_stat1_label" as TranslationKey),
      accent: false,
    },
    {
      val: t("founder_stat2_val" as TranslationKey),
      label: t("founder_stat2_label" as TranslationKey),
      accent: true,
    },
    {
      val: t("founder_stat3_val" as TranslationKey),
      label: t("founder_stat3_label" as TranslationKey),
      accent: false,
    },
    {
      val: t("founder_stat4_val" as TranslationKey),
      label: t("founder_stat4_label" as TranslationKey),
      accent: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="founder"
      dir={dir}
      className="relative py-16 sm:py-24 lg:py-28 bg-[#FAFAFB] text-zinc-950 overflow-hidden"
    >
      {/* Subtle porcelain grid + soft warm aura */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 70% at 25% 50%, #000 20%, transparent 95%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 25% 50%, #000 20%, transparent 95%)",
          }}
        />
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.09)_0%,rgba(251,191,36,0.04)_45%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ── LEFT COLUMN: RADIANT OBSIDIAN PORTRAIT FRAME ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-orange-500/20 via-amber-400/12 to-transparent blur-2xl"
            />

            {/* Signature Radiant Top-Rim Obsidian 9:16 Video Bezel */}
            <div className="relative max-w-[360px] sm:max-w-[390px] mx-auto rounded-[28px] p-[2.5px] bg-gradient-to-b from-[#FF6B4A] via-[#F97316]/50 to-zinc-900 shadow-[0_32px_80px_-20px_rgba(9,9,11,0.32)] group">
              <div className="relative aspect-[9/16] w-full rounded-[25.5px] overflow-hidden bg-[#09090D]">
                <video
                  ref={videoRef}
                  src={shouldLoadVideo ? "/selfvid.mp4" : undefined}
                  poster="/herovideobackground_frame0.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload={shouldLoadVideo ? "auto" : "none"}
                  onLoadedData={attemptPlay}
                  onCanPlay={attemptPlay}
                  aria-label="Saad Kaabouche - Founder of Eensell"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {/* Editorial vignette for clean HUD readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-[#09090D]/15 to-transparent pointer-events-none" />

                {/* Contained Top Instagram Followers Pill */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 border border-white/15 backdrop-blur-md text-white shadow-lg">
                    <InstagramIcon className="w-4 h-4" />
                    <span dir="ltr" className="text-xs font-black tabular-nums">
                      {t("founder_stat1_val" as TranslationKey)}
                    </span>
                    <span className="text-[10.5px] font-semibold text-zinc-200 tracking-wide">
                      {t("founder_badge_community" as TranslationKey)}
                    </span>
                    <BlueVerifiedBadge className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Contained Bottom Founder Credential Dock */}
                <div className="absolute bottom-4 inset-x-4 z-10 rounded-2xl bg-black/75 border border-white/15 backdrop-blur-xl px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-xs shrink-0 shadow-[0_0_20px_rgba(249,115,22,0.45)]">
                      SK
                    </div>
                    <div className="text-start min-w-0">
                      <p className="text-xs sm:text-sm font-black text-white leading-tight truncate">
                        {t("founder_name" as TranslationKey)}
                      </p>
                      <p className="text-[11px] text-orange-300 font-medium truncate">
                        {t("founder_role" as TranslationKey)}
                      </p>
                    </div>
                  </div>
                  <BlueVerifiedBadge className="w-5 h-5" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN: EDITORIAL MANIFESTO ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6 text-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/90 text-zinc-800 font-bold text-[11px] sm:text-xs uppercase tracking-wider w-fit shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>{t("founder_eyebrow" as TranslationKey)}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-black text-zinc-950 tracking-[-0.03em] leading-[1.12]">
              {t("founder_title_1" as TranslationKey)}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#D97706]">
                {t("founder_title_2" as TranslationKey)}
              </span>
            </h2>

            <div className="space-y-4 text-zinc-600 text-sm sm:text-base leading-relaxed font-medium">
              <p>{t("founder_p1" as TranslationKey)}</p>
              <p>{t("founder_p2" as TranslationKey)}</p>
            </div>

            {/* Editorial High-Contrast Obsidian Quote Card */}
            <div className="relative rounded-[24px] p-[1.5px] bg-gradient-to-br from-orange-500/50 via-zinc-800 to-zinc-900 shadow-[0_24px_60px_-16px_rgba(9,9,11,0.32)]">
              <div className="relative rounded-[22.5px] p-6 sm:p-7 bg-gradient-to-br from-[#111118] via-[#0A0A0F] to-[#08080C] text-white overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 ltr:-right-16 rtl:-left-16 w-44 h-44 rounded-full bg-orange-500/20 blur-3xl"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-y-4 ltr:left-0 rtl:right-0 w-1 rounded-full bg-gradient-to-b from-orange-400 via-amber-400 to-orange-600"
                />
                <p className="relative z-10 text-sm sm:text-[15.5px] font-semibold text-zinc-100 italic leading-relaxed">
                  “{t("founder_quote" as TranslationKey)}”
                </p>
                <div className="relative z-10 mt-5 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-black text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    <span>{t("founder_name" as TranslationKey)}</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-[10.5px] font-bold text-orange-300">
                    {t("founder_badge_serial" as TranslationKey)}
                  </span>
                </div>
              </div>
            </div>

            {/* Modern 4-Stat Tactile Milestone Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((st, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-2xl bg-white border border-zinc-200/85 hover:border-orange-300/70 p-4 text-center shadow-[0_4px_18px_-6px_rgba(9,9,11,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] hover:shadow-[0_14px_30px_-10px_rgba(249,115,22,0.16)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 inset-x-4 h-[2px] rounded-full transition-opacity ${
                      st.accent
                        ? "bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-80"
                        : "bg-gradient-to-r from-transparent via-zinc-300 to-transparent opacity-50 group-hover:via-orange-400"
                    }`}
                  />
                  <div className="inline-flex items-center justify-center gap-1.5">
                    {idx === 0 && <InstagramIcon className="w-4 h-4" />}
                    <p
                      dir="ltr"
                      className={`text-xl sm:text-2xl font-black tabular-nums tracking-tight ${
                        st.accent
                          ? "text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500"
                          : "text-zinc-950"
                      }`}
                    >
                      {st.val}
                    </p>
                    {idx === 0 && <BlueVerifiedBadge className="w-4 h-4" />}
                  </div>
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mt-1.5 leading-tight">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Localized CTA Button */}
            <div className="pt-1">
              <Link href="#pricing" className="inline-block group">
                <span className="inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs sm:text-sm font-bold shadow-[0_12px_30px_-10px_rgba(9,9,11,0.35)] hover:-translate-y-0.5 transition-all duration-200">
                  <span>{ctaLabel}</span>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isRTL
                        ? "rotate-180 group-hover:-translate-x-0.5"
                        : "group-hover:translate-x-0.5"
                    }`}
                  />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
