"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  MessageSquare,
  Mail,
  FileText,
  Layers,
  Key,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BookmarkCheck,
} from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function WorkspaceShowcaseSection() {
  const { dir, t, isRTL, language } = useLanguage();
  const [activeTool, setActiveTool] = useState(0);

  const workspaceTools = [
    {
      icon: MapPin,
      name: t("ws_tool1_name"),
      tag: t("ws_tool1_step"),
      desc: t("ws_tool1_desc"),
      metric: language === "ar" ? "+200 عميل / 3 دقائق" : "200+ Leads / 3 Min",
    },
    {
      icon: Layers,
      name: t("ws_tool2_name"),
      tag: t("ws_tool2_step"),
      desc: t("ws_tool2_desc"),
      metric: language === "ar" ? "تتبع فوري بالدرهم" : "Live MAD Pipeline",
    },
    {
      icon: MessageSquare,
      name: t("ws_tool3_name"),
      tag: t("ws_tool3_step"),
      desc: t("ws_tool3_desc"),
      metric: language === "ar" ? "84.6% نسبة تجاوب" : "84.6% Reply Rate",
    },
    {
      icon: Mail,
      name: t("ws_tool4_name"),
      tag: t("ws_tool4_step"),
      desc: t("ws_tool4_desc"),
      metric: language === "ar" ? "GPT-4o + إرسال مباشر" : "GPT-4o + 1-Click Send",
    },
    {
      icon: FileText,
      name: t("ws_tool5_name"),
      tag: t("ws_tool5_step"),
      desc: t("ws_tool5_desc"),
      metric: language === "ar" ? "Devis + PDF بالدرهم" : "Moroccan MAD PDF",
    },
    {
      icon: BookmarkCheck,
      name: t("ws_tool6_name"),
      tag: t("ws_tool6_step"),
      desc: t("ws_tool6_desc"),
      metric: language === "ar" ? "حفظ سحابي تلقائي" : "Auto Cloud Sync",
    },
  ];

  return (
    <section
      id="workspace"
      dir={dir}
      className="relative py-22 sm:py-32 bg-[#FAFAFB] text-zinc-950 overflow-hidden"
    >
      {/* Subtle porcelain architectural grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.035)_1px,transparent_1px)] bg-[size:64px_64px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 65% at 50% 15%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 65% at 50% 15%, #000 30%, transparent 100%)",
          }}
        />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.09)_0%,rgba(251,191,36,0.04)_45%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── EDITORIAL HEADER ── */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/90 shadow-[0_2px_10px_rgba(9,9,11,0.04)] mb-5 text-[11px] sm:text-xs font-bold text-zinc-800 tracking-wide uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span>{t("ws_badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-center text-3xl sm:text-4xl md:text-[3.25rem] font-black text-zinc-950 tracking-[-0.03em] leading-[1.1] mb-4"
          >
            {t("ws_title_1")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#D97706]">
              {t("ws_title_2")}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-center text-sm sm:text-base text-zinc-500 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            {t("ws_sub")}
          </motion.p>
        </div>

        {/* ── SIGNATURE OBSIDIAN RADIANT-RIM DASHBOARD STAGE ── */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-5xl mx-auto mb-12 sm:mb-16"
        >
          {/* Ambient glow behind dark chassis */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-b from-orange-500/20 via-amber-400/10 to-zinc-950/15 blur-2xl opacity-75"
          />

          {/* Signature Radiant Top-Border Obsidian Bezel (Echoing Hero VSL) */}
          <div className="relative rounded-[24px] sm:rounded-[32px] p-[2.5px] sm:p-[3px] bg-gradient-to-b from-[#FF6B4A] via-[#F97316]/50 to-zinc-800 shadow-[0_35px_95px_-22px_rgba(9,9,11,0.34)]">
            <div className="relative rounded-[21.5px] sm:rounded-[29px] bg-[#09090D] overflow-hidden">
              {/* Sleek Dark Browser Bar */}
              <div className="px-4 sm:px-6 h-11 sm:h-12 bg-[#0D0D12] border-b border-white/[0.08] flex items-center justify-between gap-4">
                <div dir="ltr" className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500/80" />
                </div>

                <div
                  dir="ltr"
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-mono text-zinc-300"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span className="truncate">workspace.eensell.agency</span>
                </div>

                <div className="inline-flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-semibold text-zinc-300 hidden sm:inline">
                    {language === "ar"
                      ? "نسخة سحابية مباشرة"
                      : language === "fr"
                      ? "Cloud Direct"
                      : "Live Cloud OS"}
                  </span>
                </div>
              </div>

              {/* Real Dashboard Screenshot */}
              <div className="relative bg-zinc-950">
                <Image
                  src="/images/eensell-workspace.webp"
                  alt="Eensell Workspace Full Dashboard"
                  width={1657}
                  height={980}
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Integrated Dark Bottom Telemetry Strip (BYOK Transparency) */}
              <div className="px-4 sm:px-7 py-3.5 bg-[#09090D] border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-zinc-200 text-center sm:text-start">
                  <Key className="w-4 h-4 text-orange-400 shrink-0" />
                  <span className="font-bold text-white">{t("ws_byo_title")}:</span>
                  <span className="text-zinc-400 hidden md:inline">{t("ws_byo_desc")}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-[11px] font-bold text-emerald-300 shrink-0">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>{t("ws_byo_subnote")}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── INTERACTIVE 6-STEP PIPELINE BENTO GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {workspaceTools.map((tool, idx) => {
            const Icon = tool.icon;
            const isActive = activeTool === idx;
            return (
              <motion.button
                key={idx}
                type="button"
                onClick={() => setActiveTool(idx)}
                onMouseEnter={() => setActiveTool(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className={`group relative rounded-[26px] p-[1.5px] text-start transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-b from-[#FF6B4A] via-orange-500/50 to-zinc-800 shadow-[0_24px_60px_-15px_rgba(249,115,22,0.28),0_18px_40px_-12px_rgba(9,9,11,0.3)] -translate-y-1.5"
                    : "bg-gradient-to-b from-zinc-200/95 via-zinc-200/70 to-zinc-200/50 hover:from-orange-300/80 hover:via-zinc-200/80 hover:to-zinc-200/60 shadow-[0_6px_24px_-8px_rgba(9,9,11,0.06)] hover:-translate-y-0.5"
                }`}
              >
                <div
                  className={`relative h-full rounded-[24.5px] p-6 sm:p-6.5 flex flex-col justify-between overflow-hidden transition-colors duration-300 ${
                    isActive
                      ? "bg-gradient-to-b from-[#14141E] via-[#0B0B11] to-[#08080D] text-white"
                      : "bg-white text-zinc-950"
                  }`}
                >
                  {/* Ambient radial glow when active */}
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-orange-500/20 blur-3xl"
                    />
                  )}

                  {/* Top specular line */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 inset-x-8 h-px transition-opacity duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-transparent via-orange-300/80 to-transparent opacity-100"
                        : "bg-gradient-to-r from-transparent via-white to-transparent opacity-80"
                    }`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-br from-[#FF7A45] via-orange-500 to-amber-500 text-white shadow-[0_8px_24px_-4px_rgba(249,115,22,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] scale-105"
                            : "bg-zinc-50 border border-zinc-200/90 text-zinc-800 shadow-[inset_0_1px_0_rgba(255,255,255,1)] group-hover:border-orange-200 group-hover:bg-orange-50/50 group-hover:text-orange-600"
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider font-mono transition-colors ${
                          isActive
                            ? "bg-orange-500/15 text-orange-300 border border-orange-500/30"
                            : "bg-zinc-100/90 text-zinc-600 border border-zinc-200/80"
                        }`}
                      >
                        {tool.tag}
                      </span>
                    </div>

                    <h3
                      className={`text-base sm:text-[17px] font-black mb-2 leading-snug tracking-tight transition-colors ${
                        isActive ? "text-white" : "text-zinc-950"
                      }`}
                    >
                      {tool.name}
                    </h3>

                    <p
                      className={`text-xs sm:text-[13.5px] leading-relaxed transition-colors ${
                        isActive ? "text-zinc-300" : "text-zinc-500"
                      }`}
                    >
                      {tool.desc}
                    </p>
                  </div>

                  <div
                    className={`relative z-10 mt-6 pt-4 border-t flex items-center justify-between gap-2 text-[11px] font-bold transition-colors ${
                      isActive
                        ? "border-white/10 text-orange-300"
                        : "border-zinc-100 text-zinc-700"
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-colors ${
                        isActive
                          ? "bg-orange-500/12 border border-orange-500/25 text-orange-200"
                          : "bg-emerald-50/80 border border-emerald-200/70 text-emerald-700"
                      }`}
                    >
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? "text-orange-400" : "text-emerald-600"
                        }`}
                      />
                      <span>{tool.metric}</span>
                    </span>
                    <span
                      className={`text-[11px] font-mono font-black ${
                        isActive ? "text-orange-400/80" : "text-zinc-300"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* ── CTA BAR ── */}
        <div className="mt-12 sm:mt-14 text-center">
          <Link href="/sign-up" className="inline-block group">
            <span className="inline-flex items-center justify-center gap-2.5 h-13 px-8 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs sm:text-sm font-bold shadow-[0_14px_35px_-10px_rgba(9,9,11,0.38)] hover:-translate-y-0.5 transition-all duration-200">
              <span>{t("ws_cta_btn")}</span>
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
      </div>
    </section>
  );
}
