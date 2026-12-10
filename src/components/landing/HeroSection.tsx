"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Check,
  Star,
  ChevronRight,
  ShieldCheck,
  Volume2,
  ArrowRight,
  Lock,
} from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { StackLogoMarquee } from "@/components/landing/StackLogoMarquee";

const MEMBER_AVATARS = [
  { initial: "Y", bg: "from-orange-500 to-amber-600" },
  { initial: "A", bg: "from-zinc-700 to-zinc-900" },
  { initial: "S", bg: "from-amber-500 to-orange-600" },
  { initial: "O", bg: "from-slate-700 to-slate-900" },
  { initial: "M", bg: "from-orange-600 to-rose-600" },
];

const LEFT_DISCORD_WINS = [
  {
    name: "yassine.ai",
    color: "text-orange-400",
    time: "Yesterday at 9:47 PM",
    text: "Closed a dental clinic in Casa — 12,000 MAD retainer",
    reactions: ["🔥 22", "🚀 14"],
    avatarBg: "bg-orange-500/80",
    initial: "Y",
  },
  {
    name: "salma_builds",
    color: "text-amber-300",
    time: "Yesterday at 9:24 PM",
    text: "First WhatsApp AI bot live! Client paid 8,500 MAD upfront",
    reactions: ["💯 18", "⚡ 9"],
    avatarBg: "bg-amber-500/80",
    initial: "S",
  },
  {
    name: "amine.agency",
    color: "text-emerald-400",
    time: "Yesterday at 4:04 PM",
    text: "15,000 MAD signed today using the Darija voice script",
    reactions: ["🔥 31", "👑 12"],
    avatarBg: "bg-emerald-500/80",
    initial: "A",
  },
];

const RIGHT_DISCORD_WINS = [
  {
    name: "omar.agency",
    color: "text-orange-400",
    time: "Yesterday at 8:20 PM",
    text: "In total made 28,000 MAD this month with 2 local clients",
    reactions: ["🚀 25", "🔥 19"],
    avatarBg: "bg-orange-600/80",
    initial: "O",
  },
  {
    name: "karim.auto",
    color: "text-amber-300",
    time: "Yesterday at 8:05 PM",
    text: "Make.com blueprint took 2 hours to deploy — 10,000 MAD",
    reactions: ["💯 21", "👏 15"],
    avatarBg: "bg-amber-600/80",
    initial: "K",
  },
  {
    name: "mehdi_ai",
    color: "text-rose-400",
    time: "Yesterday at 7:42 PM",
    text: "Workspace scraper pulled 140 Rabat leads, 4 booked calls",
    reactions: ["🔥 17", "⚡ 11"],
    avatarBg: "bg-rose-500/80",
    initial: "M",
  },
];

function DiscordWinCard({
  item,
}: {
  item: (typeof LEFT_DISCORD_WINS)[number];
}) {
  return (
    <div
      dir="ltr"
      className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5 backdrop-blur-[2px] text-left max-w-[285px]"
    >
      <div
        className={`w-7 h-7 rounded-full ${item.avatarBg} text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5`}
      >
        {item.initial}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className={`text-[11px] font-bold ${item.color} truncate`}>
            {item.name}
          </span>
          <span className="text-[9px] text-zinc-500 shrink-0">{item.time}</span>
        </div>
        <p className="text-[11px] text-zinc-300/90 leading-snug mt-0.5">
          {item.text}
        </p>
        <div className="flex items-center gap-1.5 mt-1.5">
          {item.reactions.map((rx) => (
            <span
              key={rx}
              className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] text-[9px] font-semibold text-zinc-300"
            >
              {rx}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const { dir, t, isRTL } = useLanguage();
  const [hasStarted, setHasStarted] = useState(false);

  const handlePlayVsl = () => {
    setHasStarted(true);
  };

  const vslChecks = [
    t("hero_check_1"),
    t("hero_check_2"),
    t("hero_check_3"),
    t("hero_check_4"),
  ];

  return (
    <section
      dir={dir}
      className="relative w-full overflow-hidden bg-[#050508] text-white pt-26 sm:pt-30 md:pt-32 pb-16 sm:pb-24"
    >
      {/* ── ATMOSPHERIC 3D PERSPECTIVE GRID & RADIANT GLOWS ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Flat glowing back-wall grid */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.12)_1px,transparent_1px)] bg-[size:56px_56px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 42%, #000 25%, transparent 92%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 70% at 50% 42%, #000 25%, transparent 92%)",
          }}
        />

        {/* 3D Perspective floor grid near lower half */}
        <div
          className="absolute inset-x-0 bottom-0 h-[55%] opacity-45"
          style={{
            perspective: "520px",
          }}
        >
          <div
            className="w-full h-full bg-[linear-gradient(to_right,rgba(249,115,22,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.22)_1px,transparent_1px)] bg-[size:64px_64px]"
            style={{
              transform: "rotateX(58deg) scale(1.4)",
              transformOrigin: "50% 0%",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 45%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 45%, transparent 100%)",
            }}
          />
        </div>

        {/* Deep central radial ember aura behind headline & CTA */}
        <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[780px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.2)_0%,rgba(234,88,12,0.08)_45%,transparent_75%)] blur-3xl" />

        {/* Intense luminous stage spotlight right behind the top of the VSL frame */}
        <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,74,0.28)_0%,rgba(245,158,11,0.1)_48%,transparent_75%)] blur-3xl" />

        {/* Subtle outer vignette for crisp depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,5,8,0.88)_100%)]" />
      </div>

      {/* ── TILTED FLOATING DISCORD COMMUNITY WINS (Background Left & Right Flanks) ── */}
      <div
        aria-hidden="true"
        className="hidden xl:block pointer-events-none select-none absolute -top-2 -left-10 z-[5] -rotate-[20deg] space-y-2.5 opacity-55"
        style={{
          maskImage:
            "linear-gradient(125deg, rgba(0,0,0,0.95) 25%, rgba(0,0,0,0.4) 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(125deg, rgba(0,0,0,0.95) 25%, rgba(0,0,0,0.4) 70%, transparent 100%)",
        }}
      >
        {LEFT_DISCORD_WINS.map((item) => (
          <DiscordWinCard key={item.name} item={item} />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="hidden xl:block pointer-events-none select-none absolute top-[26%] -right-10 z-[5] rotate-[18deg] space-y-2.5 opacity-55"
        style={{
          maskImage:
            "linear-gradient(235deg, rgba(0,0,0,0.95) 25%, rgba(0,0,0,0.4) 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(235deg, rgba(0,0,0,0.95) 25%, rgba(0,0,0,0.4) 70%, transparent 100%)",
        }}
      >
        {RIGHT_DISCORD_WINS.map((item) => (
          <DiscordWinCard key={item.name} item={item} />
        ))}
      </div>

      {/* ── CENTERED HIGH-CONVERTING HERO STACK ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* 1. Bold Pre-Hook Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center text-[11px] sm:text-xs md:text-[13px] font-extrabold uppercase tracking-[0.14em] text-zinc-200 mb-3 sm:mb-4"
        >
          {t("hero_eyebrow_pill")}
        </motion.p>

        {/* 2. MASSIVE, PUNCHY 2-LINE DISPLAY HOOK */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="text-center text-[2.25rem] sm:text-5xl md:text-[3.65rem] lg:text-[4.35rem] font-black tracking-[-0.03em] leading-[1.06] text-white max-w-4xl text-balance drop-shadow-[0_10px_35px_rgba(0,0,0,0.75)] mb-4"
        >
          <span className="block">{t("hero_hook_short_1")}</span>
          <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
            {t("hero_hook_short_2")}
          </span>
        </motion.h1>

        {/* 3. Crisp 2-Line Supporting Sub-Hook */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="text-center text-xs sm:text-sm md:text-[15.5px] text-zinc-300/90 max-w-xl mx-auto leading-relaxed font-medium text-balance mb-6 sm:mb-7"
        >
          {t("hero_sub_short")}
        </motion.p>

        {/* 4. Luminous Glowing Pill CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="relative group mb-5 sm:mb-6"
        >
          {/* Radiant glowing outer halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 opacity-65 blur-xl group-hover:opacity-95 transition-opacity duration-300"
          />

          <Link href="/sign-up" className="relative block">
            <span className="relative inline-flex items-center justify-center gap-2.5 h-12 sm:h-[54px] px-7 sm:px-10 rounded-full bg-gradient-to-r from-[#FF8A5B] via-[#F97316] to-[#FFB347] text-white text-sm sm:text-[15px] font-black tracking-tight border border-white/40 shadow-[0_0_32px_rgba(249,115,22,0.65),inset_0_1px_14px_rgba(255,255,255,0.45)] hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <Lock className="relative z-10 w-3.5 h-3.5 stroke-[2.6] opacity-95 shrink-0" />
              <span className="relative z-10 drop-shadow-xs">{t("hero_cta_top")}</span>
              <ChevronRight
                className={`relative z-10 w-4 h-4 stroke-[3] transition-transform duration-200 ${
                  isRTL
                    ? "rotate-180 group-hover:-translate-x-0.5"
                    : "group-hover:translate-x-0.5"
                }`}
              />
            </span>
          </Link>
        </motion.div>

        {/* 5. Iconic Curved Arrows + Member Avatars + 5-Star Rating Trust Widget */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center mb-7 sm:mb-8"
        >
          <div dir="ltr" className="flex items-center justify-center gap-4 sm:gap-6">
            {/* Left Curved Hand-Drawn Arrow Pointing Down Toward VSL */}
            <svg
              viewBox="0 0 56 36"
              fill="none"
              className="w-10 h-7 sm:w-12 sm:h-8 text-white/90 translate-y-2 shrink-0"
              aria-hidden="true"
            >
              <path
                d="M52 5C34 3 18 11 13 30"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M6 21L12.5 31.5L22 24"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Overlapping Circular Member Avatars */}
            <div className="flex items-center -space-x-2">
              {MEMBER_AVATARS.map((m) => (
                <span
                  key={m.initial}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br ${m.bg} ring-2 ring-[#050508] border border-white/25 flex items-center justify-center text-xs font-black text-white shadow-md select-none`}
                >
                  {m.initial}
                </span>
              ))}
            </div>

            {/* Right Curved Hand-Drawn Arrow Pointing Down Toward VSL */}
            <svg
              viewBox="0 0 56 36"
              fill="none"
              className="w-10 h-7 sm:w-12 sm:h-8 text-white/90 translate-y-2 shrink-0"
              aria-hidden="true"
            >
              <path
                d="M4 5C22 3 38 11 43 30"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M50 21L43.5 31.5L34 24"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* 5 Glowing Stars + Rating Text */}
          <div className="mt-2.5 flex items-center justify-center gap-2">
            <div className="flex items-center gap-0.5 text-orange-400">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="w-3.5 h-3.5 fill-orange-400 text-orange-400 drop-shadow-[0_0_8px_rgba(249,115,22,0.75)]"
                />
              ))}
            </div>
            <span className="text-xs font-bold text-zinc-200 tracking-wide">
              {t("hero_rating_text")}
            </span>
          </div>
        </motion.div>

        {/* 6. MASSIVE RADIANT TOP-BORDERED VSL PLAYER + BOTTOM 4-CHECKMARK BAR */}
        <motion.div
          id="vsl-player"
          initial={{ opacity: 0, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl scroll-mt-24"
        >
          {/* Radiant Top-Edge Glow Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 inset-x-10 h-16 rounded-full bg-gradient-to-r from-orange-500/40 via-amber-400/50 to-orange-500/40 blur-2xl"
          />

          {/* Signature Vibrant Gradient Rim Frame (Top Bright -> Bottom Subtle) */}
          <div className="relative rounded-[24px] sm:rounded-[32px] p-[3px] sm:p-[4px] bg-gradient-to-b from-[#FF6B4A] via-[#F97316]/60 to-white/[0.1] shadow-[0_-8px_50px_-10px_rgba(249,115,22,0.5),0_35px_90px_-15px_rgba(0,0,0,0.95)]">
            <div className="relative rounded-[21px] sm:rounded-[28px] overflow-hidden bg-[#09090D]">
              {/* 16:9 VSL Viewport */}
              <div className="relative aspect-video w-full bg-black overflow-hidden group">
                {hasStarted && (
                  <iframe
                    src="https://player.mediadelivery.net/embed/832295/7090dbde-2043-44b7-993f-c6ea5c13594e?autoplay=true&loop=false&muted=false&preload=true&responsive=true"
                    loading="lazy"
                    title="Saad Kaabouche — Eensell University VSL"
                    className="border-0 absolute inset-0 w-full h-full"
                    allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;fullscreen;"
                    allowFullScreen
                  />
                )}

                {/* Clean Editorial Poster Overlay */}
                <AnimatePresence>
                  {!hasStarted && (
                    <motion.div
                      role="button"
                      tabIndex={0}
                      onClick={handlePlayVsl}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handlePlayVsl();
                        }
                      }}
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                      aria-label={t("hero_vsl_watch_cta")}
                      className="absolute inset-0 w-full h-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-400"
                    >
                      <Image
                        src="/VSLTHUMB.jpeg"
                        alt="Saad Kaabouche — Eensell University VSL"
                        fill
                        priority
                        quality={80}
                        sizes="(max-width: 1024px) 100vw, 896px"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />

                      {/* Subtle cinema dark fade at bottom for clean transition into trust strip */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-black/20 to-black/15 transition-opacity duration-300 group-hover:opacity-90" />

                      {/* Minimal Top-Corner Sound Pill */}
                      <div className="absolute top-3.5 sm:top-5 inset-x-3.5 sm:inset-x-5 flex items-center justify-between gap-2 z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 border border-white/15 backdrop-blur-md text-[11px] font-semibold text-white/90">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                          <span>{t("hero_vsl_duration_label")}</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 border border-white/15 backdrop-blur-md text-[11px] font-semibold text-white/90">
                          <Volume2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                          <span>{t("hero_vsl_sound_on")}</span>
                        </div>
                      </div>

                      {/* Centered Translucent Glass Play Circle (Matching Reference) */}
                      <div className="absolute inset-0 flex items-center justify-center z-10">
                        <div className="relative flex items-center justify-center">
                          <span className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-orange-500/25 animate-ping [animation-duration:2.6s]" />
                          <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-white/25 backdrop-blur-md border-2 border-white/70 flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-500/90 group-hover:border-orange-300">
                            <Play className="w-7 h-7 sm:w-9 sm:h-9 text-white fill-white translate-x-[2px] rtl:-translate-x-[2px] rtl:rotate-180" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Integrated 4-Checkmark Trust Strip Along Bottom of VSL (Matching Reference) */}
              <div className="relative z-10 bg-[#09090D]/95 border-t border-white/[0.08] px-4 sm:px-7 py-3.5 sm:py-4">
                <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-5 gap-y-2.5">
                  {vslChecks.map((label) => (
                    <div
                      key={label}
                      className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold text-zinc-100"
                    >
                      <Check className="w-4 h-4 text-orange-400 stroke-[3] shrink-0 drop-shadow-[0_0_8px_rgba(249,115,22,0.75)]" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 7. Private-Circle CTA Button Under the VSL */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10 flex flex-col items-center text-center w-full"
        >
          <div className="relative group w-full sm:w-auto">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-orange-500/40 via-amber-400/30 to-orange-500/40 opacity-60 blur-xl group-hover:opacity-95 transition-opacity duration-300"
            />
            <Link href="/sign-up" className="relative block w-full sm:w-auto">
              <span className="relative inline-flex w-full sm:w-auto items-center justify-center gap-3 h-13 sm:h-14 px-7 sm:px-9 rounded-full bg-white hover:bg-zinc-100 text-zinc-950 text-sm sm:text-[15px] font-black tracking-tight shadow-[0_14px_45px_-10px_rgba(255,255,255,0.25),0_0_0_1px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
                <Lock className="w-3.5 h-3.5 text-orange-600 stroke-[2.6] shrink-0" />
                <span>{t("hero_cta_short")}</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-black tabular-nums shadow-xs">
                  {t("hero_cta_price")}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </Link>
          </div>

          <p className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-zinc-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>{t("vsl_guarantee_pill")}</span>
          </p>
        </motion.div>
      </div>

      {/* 8. Infinite Horizontal Stack Logos Marquee Below Hero CTA */}
      <div className="relative z-10 w-full">
        <StackLogoMarquee />
      </div>
    </section>
  );
}
