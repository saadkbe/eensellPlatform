"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Search,
  MapPin,
  Phone,
  Check,
  Plus,
  Send,
  Sparkles,
  CheckCheck,
  Play,
  Volume2,
  ShieldCheck,
  Clock,
  Building2,
  Flame,
  CheckCircle2,
  Printer,
  FileCheck2,
  Mail,
  Loader2,
  Landmark,
} from "lucide-react";
import {
  TargetRadarSticker,
  GlowingPulseSticker,
  RealWhatsAppLogo,
  RealGmailLogo,
  VerifiedCheckBadge,
  ShieldSecureSticker,
} from "@/components/workspace/workspace-stickers";

/**
 * Shared cyclic timer hook that pauses automatically when scrolled out of view
 * so mobile browsers (especially Instagram in-app WebView) stay silky 60fps.
 */
function useAnimationStep(
  ref: React.RefObject<HTMLElement | null>,
  durationsMs: number[]
) {
  const isInView = useInView(ref, { amount: 0.2 });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timeout = window.setTimeout(() => {
      setStep((prev) => (prev + 1) % durationsMs.length);
    }, durationsMs[step] ?? 1800);

    return () => window.clearTimeout(timeout);
  }, [isInView, step, durationsMs]);

  return { step, isInView };
}

/* ============================================================================
   1. GOOGLE MAPS LEAD SCRAPER — Exact match to workspace-scraper-client + live-map
   ============================================================================ */
const SCRAPER_PINS = [
  {
    id: "p1",
    short: "Dr. Alami",
    name: "Cabinet Dentaire Dr. Alami",
    niche: "Dental Clinics",
    city: "Casablanca",
    rating: "4.8",
    reviews: 86,
    phone: "+212 5 22 20 14 55",
    address: "14 Rue Jean Jaurès, Gauthier",
    score: "HOT" as const,
    x: "26%",
    y: "34%",
  },
  {
    id: "p2",
    short: "Atlas Prestige",
    name: "Atlas Prestige Immobilier",
    niche: "Real Estate",
    city: "Casablanca",
    rating: "4.9",
    reviews: 142,
    phone: "+212 5 22 45 88 12",
    address: "Bd d'Anfa, Maarif",
    score: "HOT" as const,
    x: "68%",
    y: "26%",
  },
  {
    id: "p3",
    short: "Clinique Racine",
    name: "Clinique Esthétique Racine",
    niche: "Aesthetic Clinics",
    city: "Casablanca",
    rating: "4.7",
    reviews: 94,
    phone: "+212 5 22 39 10 20",
    address: "Rue Ahmed Charci, Racine",
    score: "WARM" as const,
    x: "46%",
    y: "66%",
  },
  {
    id: "p4",
    short: "Benjelloun Law",
    name: "Cabinet Benjelloun & Partners",
    niche: "Legal & Law",
    city: "Casablanca",
    rating: "4.6",
    reviews: 51,
    phone: "+212 5 22 22 90 40",
    address: "Triangle d'Or, Casa",
    score: "WARM" as const,
    x: "76%",
    y: "62%",
  },
];

const SCRAPER_DURATIONS = [1600, 1700, 2000, 2200];

export function ScraperLiveAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  // 0: Scraping radar, 1: Pins drop in, 2: Select Dr. Alami InfoWindow, 3: Saved to CRM ✓
  const { step } = useAnimationStep(containerRef, SCRAPER_DURATIONS);

  const isScanning = step === 0;
  const showPins = step >= 1;
  const showInfoWindow = step >= 2;
  const isSavedToCrm = step >= 3;

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="w-full rounded-2xl border border-slate-200/90 bg-[#F7F6F3] overflow-hidden shadow-[0_20px_50px_-20px_rgba(9,9,11,0.18)] text-left select-none"
    >
      {/* Real Scraper Dark Gradient Header Banner */}
      <div className="px-3.5 sm:px-4 py-3 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
            <TargetRadarSticker className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-1.5 py-0.5 rounded-full text-[8.5px] font-extrabold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/40">
                STEP 1
              </span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8.5px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                <GlowingPulseSticker className="w-2 h-2" color="#10B981" />
                <span>Live Maps API</span>
              </span>
            </div>
            <p className="text-xs sm:text-[13px] font-black text-white truncate mt-0.5">
              Google Maps Lead Scraper
            </p>
          </div>
        </div>

        <span className="px-2 py-1 rounded-lg bg-white/10 border border-white/15 text-[10px] font-mono font-bold text-emerald-300 shrink-0 tabular-nums">
          {isScanning ? "Scanning..." : "142 leads"}
        </span>
      </div>

      {/* Real Search Controls Bar */}
      <div className="p-2.5 sm:p-3 bg-white border-b border-slate-200/80 grid grid-cols-12 gap-1.5 sm:gap-2 items-center">
        <div className="col-span-5 px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[10.5px] font-semibold text-slate-800 truncate flex items-center gap-1">
          <span className="text-[10px] shrink-0">🏷️</span>
          <span className="truncate">Dental Clinics</span>
        </div>
        <div className="col-span-4 px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[10.5px] font-semibold text-slate-800 truncate flex items-center gap-1">
          <span className="text-[10px] shrink-0">📍</span>
          <span className="truncate">Casablanca</span>
        </div>
        <motion.div
          animate={isScanning ? { scale: [1, 0.96, 1] } : { scale: 1 }}
          transition={{ duration: 0.4 }}
          className="col-span-3 h-7 rounded-lg bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center gap-1 shadow-xs"
        >
          {isScanning ? (
            <Loader2 className="w-3 h-3 animate-spin text-emerald-400 shrink-0" />
          ) : (
            <Search className="w-3 h-3 shrink-0" />
          )}
          <span className="truncate">{isScanning ? "Live..." : "Search"}</span>
        </motion.div>
      </div>

      {/* 2D Vector Google Streets Map Viewport */}
      <div className="relative h-[220px] sm:h-[245px] w-full bg-[#ECEAE4] overflow-hidden">
        {/* Stylized 2D City Map SVG (Casablanca Streets, Parks & Coastline) */}
        <svg
          viewBox="0 0 600 280"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {/* Base land */}
          <rect width="600" height="280" fill="#EAECEF" />
          {/* Atlantic Ocean corner */}
          <path d="M0 0 L210 0 Q140 55 0 78 Z" fill="#C7E0F4" />
          {/* Green parks */}
          <rect x="245" y="135" width="76" height="48" rx="10" fill="#CBE7C9" />
          <rect x="465" y="32" width="68" height="42" rx="8" fill="#CBE7C9" />
          <rect x="65" y="180" width="84" height="52" rx="10" fill="#D4ECD2" />
          {/* City blocks */}
          <rect x="130" y="75" width="90" height="44" rx="4" fill="#E1E4E8" />
          <rect x="345" y="95" width="95" height="55" rx="4" fill="#E1E4E8" />
          <rect x="355" y="175" width="110" height="60" rx="4" fill="#E1E4E8" />
          {/* Secondary streets */}
          <g stroke="#FFFFFF" strokeWidth="4" fill="none">
            <path d="M0 120 L600 105" />
            <path d="M0 205 L600 192" />
            <path d="M120 40 L155 280" />
            <path d="M235 0 L220 280" />
            <path d="M335 0 L355 280" />
            <path d="M460 0 L440 280" />
          </g>
          {/* Main boulevards (warm Google Maps amber roads) */}
          <g stroke="#FCD38D" strokeWidth="7" fill="none" strokeLinecap="round">
            <path d="M-10 158 Q220 135 610 150" />
            <path d="M290 -10 Q305 140 280 290" />
          </g>
          <g stroke="#FBBF24" strokeWidth="2" fill="none" opacity="0.55">
            <path d="M-10 158 Q220 135 610 150" />
            <path d="M290 -10 Q305 140 280 290" />
          </g>
          {/* Subtle district labels */}
          <text x="150" y="98" fill="#64748B" fontSize="9" fontWeight="700" fontFamily="sans-serif">
            GAUTHIER
          </text>
          <text x="368" y="126" fill="#64748B" fontSize="9" fontWeight="700" fontFamily="sans-serif">
            MAARIF
          </text>
          <text x="82" y="210" fill="#64748B" fontSize="9" fontWeight="700" fontFamily="sans-serif">
            ANFA
          </text>
        </svg>

        {/* Top Map HUD Pill (Matching workspace-live-map.tsx) */}
        <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between gap-2 pointer-events-none">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/90 text-white text-[9.5px] font-bold shadow-md backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Casablanca • Google Streets</span>
          </div>
          <div className="hidden xs:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-black shadow-sm">
            <span>🔥 HOT LEADS</span>
          </div>
        </div>

        {/* Radar Scanning Overlay (Phase 0) */}
        <AnimatePresence>
          {isScanning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/35 backdrop-blur-[1px]"
            >
              <div className="relative flex items-center justify-center">
                <motion.span
                  initial={{ scale: 0.4, opacity: 0.9 }}
                  animate={{ scale: 2.6, opacity: 0 }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                  className="absolute w-16 h-16 rounded-full border-2 border-emerald-400 bg-emerald-500/15"
                />
                <div className="w-12 h-12 rounded-full bg-slate-950/90 border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.5)]">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Custom Pill Pins (Exact replica of workspace-live-map.tsx markerHtml) */}
        {showPins &&
          SCRAPER_PINS.map((pin, idx) => {
            const isSelected = showInfoWindow && idx === 0;
            const isHot = pin.score === "HOT";
            return (
              <motion.div
                key={pin.id}
                initial={{ scale: 0, y: -12, opacity: 0 }}
                animate={{
                  scale: isSelected ? 1.08 : 1,
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 22,
                  delay: idx * 0.1,
                }}
                style={{ left: pin.x, top: pin.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <div
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-extrabold text-white whitespace-nowrap shadow-lg border-2 transition-colors ${
                    isSelected
                      ? "bg-slate-950 border-emerald-400"
                      : isHot
                      ? "bg-[#e11d48] border-white"
                      : "bg-[#0284c7] border-white"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected && isSavedToCrm
                        ? "bg-emerald-400"
                        : isHot
                        ? "bg-yellow-300"
                        : "bg-sky-300"
                    }`}
                  />
                  <span>{pin.short}</span>
                  <span className="text-yellow-300 font-mono">★{pin.rating}</span>
                </div>
              </motion.div>
            );
          })}

        {/* Floating Dark Glass InfoWindow Card (Exact match to workspace-live-map.tsx) */}
        <AnimatePresence>
          {showInfoWindow && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-2.5 right-2.5 left-2.5 sm:left-auto sm:w-[245px] z-30 rounded-xl bg-slate-950/95 text-white border border-white/20 p-3 shadow-2xl backdrop-blur-xl space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded text-[8.5px] font-black font-mono bg-rose-500/25 text-rose-300 border border-rose-500/40">
                      HOT LEAD
                    </span>
                    <span className="text-[9.5px] text-amber-400 font-bold">
                      ★ 4.8 <span className="text-slate-400 font-normal">(86)</span>
                    </span>
                  </div>
                  <p className="text-[11.5px] font-black text-white truncate mt-1">
                    Cabinet Dentaire Dr. Alami
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-300 font-mono border-t border-white/10 pt-1.5">
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>+212 5 22 20 14 55</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                <motion.div
                  animate={isSavedToCrm ? { scale: [1, 1.05, 1] } : {}}
                  className={`h-7 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition-colors ${
                    isSavedToCrm
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-white text-slate-950"
                  }`}
                >
                  {isSavedToCrm ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400 stroke-[2.8]" />
                      <span>In CRM ✓</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3 h-3 stroke-[2.5]" />
                      <span>Save to CRM</span>
                    </>
                  )}
                </motion.div>

                <div className="h-7 rounded-lg bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center gap-1">
                  <Send className="w-2.5 h-2.5" />
                  <span>WhatsApp</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mini Extracted Directory Row (Exact Notion-clean table from workspace-scraper-client.tsx) */}
      <div className="px-3 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between gap-2 text-[10.5px]">
        <div className="min-w-0">
          <p className="font-bold text-[#37352F] truncate">
            Cabinet Dentaire Dr. Alami
          </p>
          <p className="text-[9.5px] font-mono text-[#787774] truncate">
            +212 5 22 20 14 55 • Gauthier, Casablanca
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`px-2 py-1 rounded text-[10px] font-bold transition-colors ${
              isSavedToCrm
                ? "bg-[#DEFBE6] text-[#0F7B34]"
                : "bg-[#F7F6F3] text-[#37352F] border border-[#EDEDEB]"
            }`}
          >
            {isSavedToCrm ? "In CRM ✓" : "+ CRM"}
          </span>
          <span className="px-2 py-1 rounded text-[10px] font-bold bg-emerald-600 text-white">
            WhatsApp
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. WHATSAPP OUTREACH STUDIO — Exact match to workspace-whatsapp-client.tsx
   ============================================================================ */
const WA_DURATIONS = [1400, 1800, 1700, 2100];

export function WhatsappLiveAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  // 0: AI Personalize Darija, 1: Outbound bubble sent, 2: ElevenLabs voice note plays, 3: Client replies
  const { step } = useAnimationStep(containerRef, WA_DURATIONS);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="w-full rounded-2xl border border-slate-200/90 bg-[#F7F6F3] overflow-hidden shadow-[0_20px_50px_-20px_rgba(9,9,11,0.18)] text-left select-none"
    >
      {/* Real WhatsApp Dark Emerald Header Banner */}
      <div className="px-3.5 py-2.5 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
            <RealWhatsAppLogo className="w-4.5 h-4.5" />
          </div>
          <div className="min-w-0">
            <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-emerald-300 block">
              STEP 2 • WHATSAPP STUDIO
            </span>
            <p className="text-xs font-black text-white truncate">
              Darija & Voice Outreach
            </p>
          </div>
        </div>
        <span className="px-2 py-1 rounded-lg bg-[#25D366] text-white text-[9.5px] font-black shrink-0">
          1-Click Launch
        </span>
      </div>

      {/* Compact Targeting Bar (Darija / FR / AI Personalize) */}
      <div className="px-3 py-2 bg-white border-b border-slate-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white text-[9.5px] font-bold">
            🇲🇦 Darija
          </span>
          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[9.5px] font-semibold">
            🇫🇷 FR
          </span>
        </div>
        <motion.div
          animate={step === 0 ? { scale: [1, 1.05, 1] } : { scale: 1 }}
          transition={{ duration: 0.6, repeat: step === 0 ? Infinity : 0 }}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[9.5px] font-bold transition-colors ${
            step === 0
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-slate-900 text-white"
          }`}
        >
          <Sparkles className={`w-3 h-3 ${step === 0 ? "animate-spin" : "text-emerald-400"}`} />
          <span>{step === 0 ? "GPT-4o..." : "AI Personalize"}</span>
        </motion.div>
      </div>

      {/* Authentic Mini iPhone WhatsApp Frame */}
      <div className="p-3 bg-[#F3F4F6] flex justify-center">
        <div className="w-full max-w-[320px] rounded-[26px] p-[5px] bg-gradient-to-b from-[#3A3C42] to-[#17181C] shadow-xl">
          <div className="rounded-[21px] overflow-hidden bg-[#0B141A] border border-black flex flex-col">
            {/* iOS Status + Dynamic Island */}
            <div className="px-3.5 pt-2 pb-1 bg-[#1F2C34] flex items-center justify-between text-[9px] font-semibold text-white/90">
              <span>09:41</span>
              <div className="w-16 h-3.5 rounded-full bg-black" />
              <span>5G</span>
            </div>

            {/* WhatsApp Chat Nav Header */}
            <div className="px-3 py-2 bg-[#1F2C34] border-b border-white/5 flex items-center justify-between gap-2 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-full bg-emerald-500/25 border border-emerald-400/40 flex items-center justify-center text-[10px] font-black text-emerald-300 shrink-0">
                  AP
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold leading-tight truncate">
                    M. le Directeur
                  </p>
                  <p className="text-[9px] text-emerald-300 flex items-center gap-1 truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span className="truncate">Atlas Prime • en ligne</span>
                  </p>
                </div>
              </div>
              <Volume2 className="w-3.5 h-3.5 text-white/70 shrink-0" />
            </div>

            {/* WhatsApp Chat Viewport */}
            <div className="p-2.5 space-y-2 min-h-[192px] bg-[#0B141A] flex flex-col justify-end">
              {/* Outbound Darija Bubble */}
              <AnimatePresence>
                {step >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="self-end max-w-[90%] rounded-xl rounded-tr-xs bg-[#005C4B] text-[#E9EDEF] px-2.5 py-2 text-[10px] leading-relaxed shadow-sm"
                  >
                    <p>
                      Salam M. le Directeur 👋 Chft Atlas Prime f Casa — sawbna
                      assistant WhatsApp IA li kayjawb f 3 sec 24h/24.
                    </p>
                    <div className="flex items-center justify-end gap-1 text-[8.5px] text-emerald-200/80 font-mono mt-1">
                      <span>09:41</span>
                      <CheckCheck className="w-3 h-3 text-[#53bdeb]" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ElevenLabs Voice Note Bubble */}
              <AnimatePresence>
                {step >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="self-end w-[84%] rounded-xl rounded-tr-xs bg-[#005C4B] px-2.5 py-2 flex items-center gap-2 shadow-sm"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#25D366] text-[#07150C] flex items-center justify-center shrink-0">
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-[2px] h-4">
                        {[35, 70, 50, 95, 65, 85, 40, 90, 60, 75, 45, 80, 55, 40].map(
                          (h, i) => (
                            <motion.span
                              key={i}
                              animate={
                                step === 2
                                  ? { opacity: [0.4, 1, 0.5] }
                                  : { opacity: 1 }
                              }
                              transition={{
                                duration: 0.6,
                                delay: i * 0.04,
                                repeat: step === 2 ? Infinity : 0,
                              }}
                              style={{ height: `${h}%` }}
                              className="flex-1 rounded-full bg-[#25D366]"
                            />
                          )
                        )}
                      </div>
                      <div className="flex justify-between text-[8px] text-emerald-100/80 font-mono mt-0.5">
                        <span>Vocal Darija</span>
                        <span>0:25</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Prospect Positive Reply Bubble */}
              <AnimatePresence>
                {step >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: -10, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="self-start max-w-[85%] rounded-xl rounded-tl-xs bg-[#1F2C34] border border-emerald-500/30 text-white px-2.5 py-2 text-[10px] leading-snug shadow-sm"
                  >
                    <p className="font-semibold">
                      Salam! Intéressant bzaf 🔥 Dispo jeudi 15h pour la démo?
                    </p>
                    <span className="block text-[8px] text-emerald-400 font-bold mt-0.5">
                      • Lead replied in 2 min
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Subtle Typing Indicator in step 0 */}
              {step === 0 && (
                <div className="self-end rounded-xl bg-[#005C4B]/70 px-3 py-2 text-[10px] text-emerald-100 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-emerald-300 animate-pulse" />
                  <span>Writing Darija hook for Atlas Prime...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. COLD EMAIL AI DRAFTER — Exact match to workspace-drafter-client.tsx
   ============================================================================ */
const EMAIL_DURATIONS = [1400, 1700, 1900, 1900];

export function EmailDrafterLiveAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  // 0: Generating GPT-4o, 1: Subject & Body filled, 2: Score jumps to 98/100 + Clean Spam, 3: Opened in Gmail ✓
  const { step } = useAnimationStep(containerRef, EMAIL_DURATIONS);

  const score = step >= 2 ? 98 : step === 1 ? 86 : 72;

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="w-full rounded-2xl border border-slate-200/90 bg-[#F7F6F3] overflow-hidden shadow-[0_20px_50px_-20px_rgba(9,9,11,0.18)] text-left select-none"
    >
      {/* Real Drafter Purple Dark Header Banner */}
      <div className="px-3.5 py-2.5 bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
            <RealGmailLogo className="w-4.5 h-4.5" />
          </div>
          <div className="min-w-0">
            <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-purple-300 block">
              STEP 3 • GMAIL AI STUDIO
            </span>
            <p className="text-xs font-black text-white truncate">
              Cold Email GPT-4o Drafter
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[9px] font-bold shrink-0">
          <GlowingPulseSticker className="w-2 h-2" color="#10B981" />
          <span>GPT-4o</span>
        </span>
      </div>

      {/* Real Quality & Deliverability Inspector Bar */}
      <div className="p-2.5 grid grid-cols-3 gap-1.5 bg-[#FAF9F7] border-b border-slate-200">
        <div className="p-2 rounded-lg bg-white border border-slate-200/80">
          <span className="text-[8px] font-bold uppercase text-slate-400 block">
            Email Score
          </span>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-xs font-black text-slate-900 tabular-nums">
              {score}/100
            </span>
            {step >= 2 && (
              <span className="px-1 py-0.2 rounded bg-emerald-50 text-emerald-600 text-[8px] font-bold">
                High
              </span>
            )}
          </div>
        </div>

        <div className="p-2 rounded-lg bg-white border border-slate-200/80">
          <span className="text-[8px] font-bold uppercase text-slate-400 block">
            Read Time
          </span>
          <div className="flex items-center gap-1 mt-0.5 text-xs font-black text-slate-900">
            <Clock className="w-3 h-3 text-amber-500 shrink-0" />
            <span>~24s</span>
          </div>
        </div>

        <div className="p-2 rounded-lg bg-white border border-slate-200/80">
          <span className="text-[8px] font-bold uppercase text-slate-400 block">
            Spam Check
          </span>
          <div className="flex items-center gap-1 mt-0.5 text-[10px] font-black text-emerald-600">
            <ShieldCheck className="w-3 h-3 shrink-0" />
            <span className="truncate">Inbox Ready</span>
          </div>
        </div>
      </div>

      {/* Live Email Composer Preview */}
      <div className="p-3 bg-white space-y-2.5 min-h-[195px] flex flex-col justify-between">
        <div className="space-y-2">
          <div className="pb-1.5 border-b border-slate-100 flex items-center gap-1.5 text-[10px]">
            <span className="font-bold text-slate-400 shrink-0">Objet:</span>
            <span className="font-bold text-slate-900 truncate">
              {step === 0
                ? "Rédaction personnalisée avec GPT-4o..."
                : "Vos prospects WhatsApp à Casablanca — Dr. Alami"}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {step === 0 ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-2 py-2"
              >
                <div className="h-2.5 w-3/4 rounded-full bg-purple-100 animate-pulse" />
                <div className="h-2.5 w-full rounded-full bg-slate-100 animate-pulse" />
                <div className="h-2.5 w-5/6 rounded-full bg-slate-100 animate-pulse" />
              </motion.div>
            ) : (
              <motion.div
                key="body"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="text-[10.5px] text-slate-700 leading-relaxed space-y-1.5"
              >
                <p className="font-semibold text-slate-900">Bonjour Dr. Alami,</p>
                <p>
                  Une clinique à Casablanca perd en moyenne{" "}
                  <span className="font-bold text-slate-950">35% de patients</span>{" "}
                  faute de réponse WhatsApp rapide après 19h.
                </p>
                <p>
                  Notre assistant IA qualifie et réserve vos RDV 24h/24. Dispo 7
                  min ce jeudi pour une démo live ?
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom 1-Click Gmail Sync Action Bar */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <span className="text-[9.5px] font-mono text-slate-400">
            84 words • FR/Darija
          </span>
          <motion.div
            animate={step === 3 ? { scale: [1, 1.05, 1] } : {}}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-colors ${
              step === 3
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-slate-900 text-white"
            }`}
          >
            {step === 3 ? (
              <>
                <Check className="w-3 h-3 stroke-[2.8]" />
                <span>Sent via Gmail ✓</span>
              </>
            ) : (
              <>
                <Mail className="w-3 h-3" />
                <span>Open in Gmail</span>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. CLIENT PIPELINE & CRM — Exact match to workspace-crm-client.tsx
   ============================================================================ */
const CRM_DURATIONS = [1600, 1800, 2300];

export function CrmLiveAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  // 0: EMAIL ENVOYÉ, 1: RÉPONSE REÇUE + note, 2: RDV CONFIRMÉ + Meetings KPI increments
  const { step } = useAnimationStep(containerRef, CRM_DURATIONS);

  const repliesCount = step >= 1 ? 15 : 14;
  const meetingsCount = step >= 2 ? 7 : 6;

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="w-full rounded-2xl border border-slate-200/90 bg-[#F7F6F3] overflow-hidden shadow-[0_20px_50px_-20px_rgba(9,9,11,0.18)] text-left select-none"
    >
      {/* Real CRM Indigo Dark Header Banner */}
      <div className="px-3.5 py-2.5 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
            <VerifiedCheckBadge className="w-4.5 h-4.5" />
          </div>
          <div className="min-w-0">
            <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-violet-300 block">
              STEP 4 • PIPELINE & CRM
            </span>
            <p className="text-xs font-black text-white truncate">
              Client Pipeline Tracker
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[9px] font-bold shrink-0">
          <GlowingPulseSticker className="w-2 h-2" color="#10B981" />
          <span>Live Sync</span>
        </span>
      </div>

      {/* Real 4-Stage KPI Breakdown */}
      <div className="p-2.5 grid grid-cols-4 gap-1.5 bg-[#FAF9F7] border-b border-slate-200">
        <div className="p-2 rounded-xl bg-slate-900 text-white">
          <span className="text-[7.5px] font-bold uppercase opacity-75 block truncate">
            Prospects
          </span>
          <span className="text-sm font-black tabular-nums">48</span>
        </div>
        <div className="p-2 rounded-xl bg-white border border-slate-200">
          <span className="text-[7.5px] font-bold uppercase text-slate-400 block truncate">
            Sent
          </span>
          <span className="text-sm font-black text-slate-900 tabular-nums">36</span>
        </div>
        <motion.div
          animate={step === 1 ? { scale: [1, 1.06, 1] } : {}}
          className={`p-2 rounded-xl border transition-colors ${
            step === 1
              ? "bg-emerald-600 text-white border-transparent shadow-sm"
              : "bg-white border-slate-200 text-slate-900"
          }`}
        >
          <span
            className={`text-[7.5px] font-bold uppercase block truncate ${
              step === 1 ? "text-emerald-100" : "text-slate-400"
            }`}
          >
            Replies
          </span>
          <span className="text-sm font-black tabular-nums">{repliesCount}</span>
        </motion.div>
        <motion.div
          animate={step === 2 ? { scale: [1, 1.08, 1] } : {}}
          className={`p-2 rounded-xl border transition-colors ${
            step === 2
              ? "bg-purple-600 text-white border-transparent shadow-sm"
              : "bg-white border-slate-200 text-slate-900"
          }`}
        >
          <span
            className={`text-[7.5px] font-bold uppercase block truncate ${
              step === 2 ? "text-purple-100" : "text-slate-400"
            }`}
          >
            Booked
          </span>
          <span className="text-sm font-black tabular-nums">{meetingsCount}</span>
        </motion.div>
      </div>

      {/* Real Leads Table Rows */}
      <div className="bg-white divide-y divide-slate-100">
        {/* Animated Active Lead Row */}
        <div className="px-3 py-2.5 flex items-center justify-between gap-2 bg-amber-50/35">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-amber-500 shrink-0">
              <Building2 className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-900 truncate">
                Cabinet Dr. Alami
              </p>
              <p className="text-[9px] text-slate-500 truncate">
                {step >= 1
                  ? '"Envoyez-moi le devis SVP"'
                  : "Casablanca • Dental Clinic"}
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.span
              key={step}
              initial={{ opacity: 0, y: -4, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              className={`px-2 py-1 rounded-full text-[8.5px] font-mono font-black inline-flex items-center gap-1 shrink-0 ${
                step === 2
                  ? "bg-amber-500 text-slate-950 shadow-xs"
                  : step === 1
                  ? "bg-emerald-500/15 text-emerald-700 border border-emerald-500/35"
                  : "bg-blue-500/15 text-blue-700 border border-blue-500/30"
              }`}
            >
              {step === 2 && <Flame className="w-2.5 h-2.5" />}
              {step === 1 && <CheckCircle2 className="w-2.5 h-2.5" />}
              <span>
                {step === 2
                  ? "RDV CONFIRMÉ"
                  : step === 1
                  ? "RÉPONSE REÇUE"
                  : "EMAIL ENVOYÉ"}
              </span>
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Static Realistic Row 2 */}
        <div className="px-3 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
              <Building2 className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-900 truncate">
                Atlas Prestige Immo
              </p>
              <p className="text-[9px] text-slate-500 truncate">
                Casablanca • 8,500 MAD/mo
              </p>
            </div>
          </div>
          <span className="px-2 py-1 rounded-full text-[8.5px] font-mono font-black bg-amber-500 text-slate-950 inline-flex items-center gap-1 shrink-0">
            <Flame className="w-2.5 h-2.5" />
            <span>RDV CONFIRMÉ</span>
          </span>
        </div>

        {/* Static Realistic Row 3 */}
        <div className="px-3 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
              <Building2 className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-900 truncate">
                Clinique Esthétique Racine
              </p>
              <p className="text-[9px] text-slate-500 truncate">
                Rabat • WhatsApp Bot
              </p>
            </div>
          </div>
          <span className="px-2 py-1 rounded-full text-[8.5px] font-mono font-bold bg-emerald-500/15 text-emerald-700 border border-emerald-500/35 inline-flex items-center gap-1 shrink-0">
            <CheckCircle2 className="w-2.5 h-2.5" />
            <span>RÉPONSE REÇUE</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. AGENCY INVOICES & MAD DEVIS — Exact match to workspace-invoices-client.tsx
   ============================================================================ */
const INVOICE_DURATIONS = [1300, 1400, 1600, 2200];

export function InvoicesLiveAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  // 0: Line 1 added, 1: Line 2 added, 2: Total rolls up to 6,500 MAD, 3: PDF Ready ✓
  const { step } = useAnimationStep(containerRef, INVOICE_DURATIONS);

  const totalAmount = step >= 1 ? "6,500" : "5,000";

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="w-full rounded-2xl border border-slate-200/90 bg-[#F7F6F3] overflow-hidden shadow-[0_20px_50px_-20px_rgba(9,9,11,0.18)] text-left select-none"
    >
      {/* Real Invoices Teal Dark Header Banner */}
      <div className="px-3.5 py-2.5 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
            <ShieldSecureSticker className="w-4.5 h-4.5" />
          </div>
          <div className="min-w-0">
            <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-teal-300 block">
              STEP 5 • BILLING & DEVIS
            </span>
            <p className="text-xs font-black text-white truncate">
              Moroccan MAD Invoices
            </p>
          </div>
        </div>
        <motion.span
          animate={step === 3 ? { scale: [1, 1.07, 1] } : {}}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[9.5px] font-bold shrink-0 transition-colors ${
            step === 3
              ? "bg-emerald-500 text-white"
              : "bg-white text-slate-950"
          }`}
        >
          {step === 3 ? (
            <>
              <FileCheck2 className="w-3 h-3" />
              <span>PDF Ready ✓</span>
            </>
          ) : (
            <>
              <Printer className="w-3 h-3" />
              <span>Print / PDF</span>
            </>
          )}
        </motion.span>
      </div>

      {/* Real Printable White Invoice Sheet */}
      <div className="p-3 bg-[#F3F4F6]">
        <div className="rounded-xl bg-white border border-slate-200 p-3.5 shadow-sm space-y-2.5 text-slate-900">
          {/* Top Invoice Header */}
          <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
            <div>
              <p className="text-xs font-black text-slate-950 leading-tight">
                My AI Agency
              </p>
              <p className="text-[9px] text-slate-500">Casablanca, Morocco</p>
            </div>
            <div className="text-right">
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 text-[8px] font-black uppercase tracking-wider">
                OFFICIAL INVOICE
              </span>
              <p className="text-[10.5px] font-mono font-black text-slate-900 mt-0.5">
                INV-2026-004
              </p>
            </div>
          </div>

          {/* Billed To */}
          <div className="flex items-center justify-between text-[9.5px]">
            <div>
              <span className="text-[8px] font-bold uppercase text-slate-400 block">
                BILLED TO
              </span>
              <span className="font-bold text-slate-900">
                Cabinet Dentaire Dr. Alami
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono text-[9px] font-bold">
              MAD
            </span>
          </div>

          {/* Animated Line Items */}
          <div className="space-y-1.5 pt-1 border-t border-slate-100 text-[10px]">
            <motion.div
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between gap-2 py-1"
            >
              <span className="font-medium text-slate-700 truncate">
                WhatsApp AI Qualification Bot
              </span>
              <span className="font-mono font-bold text-slate-950 shrink-0">
                5,000 MAD
              </span>
            </motion.div>

            <AnimatePresence>
              {step >= 1 && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -4 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center justify-between gap-2 py-1 border-t border-dashed border-slate-100"
                >
                  <span className="font-medium text-slate-700 truncate">
                    Monthly Hosting & 24/7 Support
                  </span>
                  <span className="font-mono font-bold text-slate-950 shrink-0">
                    1,500 MAD
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bank RIB Box + Total Due */}
          <div className="pt-2 border-t border-slate-200 flex items-end justify-between gap-2">
            <div className="px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-[8.5px] text-slate-500 min-w-0">
              <div className="flex items-center gap-1 font-bold text-slate-700">
                <Landmark className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                <span>Virement RIB</span>
              </div>
              <span className="font-mono text-[8px] truncate block">
                50% Deposit • 0% TVA
              </span>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[8.5px] font-bold uppercase text-slate-400 block">
                Total Due
              </span>
              <motion.span
                key={totalAmount}
                initial={{ scale: 0.9, color: "#059669" }}
                animate={{ scale: 1, color: step >= 2 ? "#059669" : "#0f172a" }}
                className="text-sm font-black font-mono tabular-nums"
              >
                {totalAmount} MAD
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
