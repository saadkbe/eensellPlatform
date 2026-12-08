"use client";

import Link from "next/link";
import {
  ShieldCheck,
  MessageCircle,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function FinalCtaSection() {
  const { dir, t, isRTL } = useLanguage();

  return (
    <section
      dir={dir}
      className="relative py-20 sm:py-28 bg-[#050508] text-white overflow-hidden"
    >
      {/* ── ECHOES HERO'S 3D PERSPECTIVE GLOWING ORANGE GRID ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.12)_1px,transparent_1px)] bg-[size:56px_56px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 90%)",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[880px] h-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.24)_0%,rgba(245,158,11,0.08)_48%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Signature Radiant Top-Bordered Monolith Portal (Echoing Hero VSL Bezel) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[28px] sm:rounded-[36px] p-[3px] bg-gradient-to-b from-[#FF6B4A] via-[#F97316]/55 to-white/[0.08] shadow-[0_-10px_55px_-12px_rgba(249,115,22,0.45),0_35px_90px_rgba(0,0,0,0.9)]"
        >
          <div className="relative rounded-[25px] sm:rounded-[33px] px-6 sm:px-14 lg:px-16 py-12 sm:py-16 bg-[#09090D] flex flex-col items-center text-center overflow-hidden">
            {/* Internal soft spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[680px] h-[280px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.22),transparent_72%)] blur-3xl"
            />

            {/* Live Cohort Pill */}
            <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-orange-500/30 text-[11px] sm:text-xs font-bold text-orange-300 tracking-wide uppercase mb-6">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
              </span>
              <span>{t("fcta_badge")}</span>
            </div>

            {/* Monumental Headline */}
            <h2 className="relative z-10 text-center text-3xl sm:text-5xl lg:text-[3.75rem] font-black text-white tracking-[-0.03em] leading-[1.08] mb-5 max-w-3xl text-balance">
              {t("fcta_title_1")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                {t("fcta_title_2")}
              </span>
            </h2>

            {/* Subtitle */}
            <p className="relative z-10 text-center text-sm sm:text-base md:text-lg text-zinc-400 font-medium max-w-2xl mx-auto mb-9 leading-relaxed text-balance">
              {t("fcta_sub")}
            </p>

            {/* Glowing Hero-Matched CTA Row */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-2xl mx-auto mb-10">
              <div className="relative group w-full sm:w-auto">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 opacity-65 blur-xl group-hover:opacity-95 transition-opacity"
                />
                <Link href="/sign-up" className="relative block w-full sm:w-auto">
                  <span className="relative inline-flex w-full sm:w-auto items-center justify-center gap-2 h-13 sm:h-14 px-8 sm:px-10 rounded-full bg-gradient-to-r from-[#FF8A5B] via-[#F97316] to-[#FFB347] text-white text-sm sm:text-[15px] font-black tracking-tight border border-white/40 shadow-[0_0_32px_rgba(249,115,22,0.6),inset_0_1px_14px_rgba(255,255,255,0.45)] hover:brightness-110 hover:-translate-y-0.5 transition-all">
                    <span>{t("fcta_cta_primary")}</span>
                    <ChevronRight
                      className={`w-4 h-4 stroke-[3] transition-transform ${
                        isRTL
                          ? "rotate-180 group-hover:-translate-x-0.5"
                          : "group-hover:translate-x-0.5"
                      }`}
                    />
                  </span>
                </Link>
              </div>

              <a
                href="https://wa.me/212666065608?text=Bonjour%20Saad,%20j'aimerais%20en%20savoir%20plus%20sur%20Eensell%20University"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <span className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-13 sm:h-14 px-7 rounded-full bg-white/[0.05] hover:bg-white/[0.11] text-zinc-200 text-sm font-bold border border-white/15 transition-all hover:-translate-y-0.5">
                  <MessageCircle className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>{t("fcta_cta_secondary")}</span>
                </span>
              </a>
            </div>

            {/* Trust points */}
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-semibold text-zinc-400 pt-6 border-t border-white/[0.08] w-full">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-orange-400" />
                <span>{t("fcta_trust_1")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-orange-400" />
                <span>{t("fcta_trust_2")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-orange-400" />
                <span>{t("fcta_trust_3")}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
