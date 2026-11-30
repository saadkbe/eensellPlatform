"use client";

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
  Lock,
  Cpu,
  BookmarkCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function WorkspaceShowcaseSection() {
  const { dir, t, isRTL, language } = useLanguage();

  const workspaceTools = [
    {
      icon: MapPin,
      name: t("ws_tool1_name"),
      tag: t("ws_tool1_step"),
      desc: t("ws_tool1_desc"),
      color: "orange",
    },
    {
      icon: Layers,
      name: t("ws_tool2_name"),
      tag: t("ws_tool2_step"),
      desc: t("ws_tool2_desc"),
      color: "amber",
    },
    {
      icon: MessageSquare,
      name: t("ws_tool3_name"),
      tag: t("ws_tool3_step"),
      desc: t("ws_tool3_desc"),
      color: "orange",
    },
    {
      icon: Mail,
      name: t("ws_tool4_name"),
      tag: t("ws_tool4_step"),
      desc: t("ws_tool4_desc"),
      color: "amber",
    },
    {
      icon: FileText,
      name: t("ws_tool5_name"),
      tag: t("ws_tool5_step"),
      desc: t("ws_tool5_desc"),
      color: "orange",
    },
    {
      icon: BookmarkCheck,
      name: t("ws_tool6_name"),
      tag: t("ws_tool6_step"),
      desc: t("ws_tool6_desc"),
      color: "amber",
    },
  ];

  return (
    <section
      id="workspace"
      dir={dir}
      className="relative py-20 sm:py-32 bg-[#FAFBFE] text-slate-900 overflow-hidden border-t border-slate-200/70"
    >
      {/* Background ambient lighting - Orange to Orangish-Yellow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-tr from-orange-100/30 via-amber-50/20 to-orange-50/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs mb-4 text-xs font-bold text-slate-800 tracking-wide uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>{t("ws_badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight mb-4"
          >
            {t("ws_title_1")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-500 to-orange-700">
              {t("ws_title_2")}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-sm sm:text-base text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed mb-6"
          >
            {t("ws_sub")}
          </motion.p>

          {/* BYO Keys Callout Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex flex-col items-center justify-center gap-2 p-4 sm:px-6 sm:py-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm max-w-2xl mx-auto"
          >
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-700">
              <Key className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="font-bold text-slate-950">{t("ws_byo_title")}:</span>
              <span className="text-slate-600">{t("ws_byo_desc")}</span>
            </div>
            {/* Reassuring sub-note for beginners */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-bold text-emerald-800">
              <Sparkles className="w-3 h-3 text-emerald-600 shrink-0" />
              <span>{t("ws_byo_subnote")}</span>
            </div>
          </motion.div>
        </div>

        {/* ── EXCEPTIONAL WORKSPACE DASHBOARD SHOWCASE ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-5xl mx-auto mb-16"
        >
          {/* Subtle gradient glow behind frame - Orange to Orangish-Yellow */}
          <div className="absolute -inset-3 bg-gradient-to-r from-orange-200/30 via-amber-100/30 to-orange-100/20 rounded-[3rem] blur-2xl opacity-70 pointer-events-none" />

          <div className="relative rounded-[2rem] sm:rounded-[2.5rem] p-2.5 sm:p-3.5 bg-white border border-slate-200/90 shadow-[0_25px_80px_-20px_rgba(15,23,42,0.14)]">
            {/* macOS Browser Header */}
            <div className="px-4 py-3 bg-slate-50/95 border-b border-slate-200/70 rounded-t-[1.6rem] sm:rounded-t-[2.1rem] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-orange-400" />
              </div>

              <div className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200/80 text-[11px] font-mono text-slate-600 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
                <span>workspace.eensell.agency/overview</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-bold text-slate-700 hidden sm:inline">
                  {language === "ar" ? "نسخة سحابية مباشرة" : language === "fr" ? "Instance Cloud Directe" : "Live Cloud Instance"}
                </span>
              </div>
            </div>

            {/* Dashboard Real Picture */}
            <div className="relative overflow-hidden rounded-b-[1.5rem] sm:rounded-b-[2rem] bg-slate-900 border border-slate-200/60 shadow-inner">
              <Image
                src="/images/eensell-workspace.webp"
                alt="Eensell Workspace Full Dashboard"
                width={1657}
                height={980}
                sizes="(max-width: 1024px) 100vw, 1024px"
                quality={82}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Floating Live Badge Top Left / Right */}
            <div className="hidden md:flex absolute -top-5 ltr:-left-4 rtl:-right-4 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 border border-slate-200 shadow-xl backdrop-blur-md">
              <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="text-left rtl:text-right">
                <p className="text-[11px] font-black text-slate-900">
                  {language === "ar" ? "مستخرج عملاء الدار البيضاء" : "Casablanca Scraper"}
                </p>
                <p className="text-[10px] text-slate-500 font-medium">
                  {language === "ar" ? "+184 عيادة أسنان مؤهلة" : "+184 Dental Clinics Qualified"}
                </p>
              </div>
            </div>

            {/* Floating Live Badge Bottom Right / Left */}
            <div className="hidden md:flex absolute -bottom-5 ltr:-right-4 rtl:-left-4 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 border border-slate-200 shadow-xl backdrop-blur-md">
              <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div className="text-left rtl:text-right">
                <p className="text-[11px] font-black text-slate-900">
                  {language === "ar" ? "استوديو واتساب بالدارجة" : "WhatsApp Darija Pitch"}
                </p>
                <p className="text-[10px] text-orange-600 font-bold">
                  {language === "ar" ? "✓✓ تم حجز موعد مع العميل" : "✓✓ Client Meeting Booked"}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── 6 TOOLS BENTO CARDS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {workspaceTools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-lg hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-900 group-hover:scale-110 group-hover:border-orange-500/30 group-hover:text-orange-600 transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200 font-mono">
                      {tool.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-950 mb-2 leading-snug group-hover:text-orange-600 transition-colors">
                    {tool.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-slate-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>{language === "ar" ? "مدمج داخل النظام" : language === "fr" ? "Intégré dans le système" : "Integrated with system"}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Bar */}
        <div className="mt-12 text-center">
          <Link href="/sign-up">
            <Button
              size="lg"
              className="h-12 px-8 rounded-2xl text-xs sm:text-sm font-bold bg-slate-950 hover:bg-slate-900 text-white shadow-xl cursor-pointer transition-all hover:scale-[1.02] inline-flex items-center justify-center gap-2"
            >
              <span>{t("ws_cta_btn")}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
