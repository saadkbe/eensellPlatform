"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  MessageSquare,
  Mail,
  Users,
  Receipt,
  Key,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Check,
} from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";
import {
  ScraperLiveAnimation,
  WhatsappLiveAnimation,
  EmailDrafterLiveAnimation,
  CrmLiveAnimation,
  InvoicesLiveAnimation,
} from "@/components/landing/workspace-animations";

export function WorkspaceShowcaseSection() {
  const { dir, t, isRTL, language } = useLanguage();

  const scraperHighlights =
    language === "ar"
      ? [
          "بحث في قوائم خرائط جوجل العامة مع أرقام الهاتف المتاحة، التقييمات، والمواقع",
          "تصدير كامل لملف CSV بنقرة واحدة — ملكيتك الكاملة لقائمة عملائك دائماً",
          "إضافة للـ CRM أو فتح محادثة واتساب شخصية 1-لـ-1 بنقرة واحدة (بدون سبام)",
        ]
      : language === "fr"
      ? [
          "Fiches publiques Google Maps : téléphones publiés, notes et sites web par ville",
          "Export CSV en 1 clic — vous gardez 100% de la propriété de vos leads",
          "Ajout au CRM ou ouverture WhatsApp manuelle 1-à-1 (zéro spam de masse)",
        ]
      : [
          "Public Google Maps listings with published phone numbers, ratings & websites",
          "1-click CSV export — you keep 100% ownership of your lead lists anytime",
          "1-click Save to CRM or launch a 1-to-1 WhatsApp message (no bulk spam)",
        ];

  const secondaryCards = [
    {
      step: "02",
      icon: MessageSquare,
      accent: "emerald",
      name: t("ws_tool3_name"),
      tag: t("ws_tool3_step"),
      desc: t("ws_tool3_desc"),
      metric:
        language === "ar"
          ? "تواصل 1-لـ-1 آمن (بدون سبام)"
          : language === "fr"
          ? "1-à-1 Manuel (Zéro Spam)"
          : "1-to-1 Direct Launch (No Spam)",
      preview: <WhatsappLiveAnimation />,
    },
    {
      step: "03",
      icon: Mail,
      accent: "purple",
      name: t("ws_tool4_name"),
      tag: t("ws_tool4_step"),
      desc: t("ws_tool4_desc"),
      metric:
        language === "ar"
          ? "فحص السبام + إرسال Gmail"
          : language === "fr"
          ? "Anti-Spam + Envoi Gmail"
          : "Spam Check + 1-Click Gmail",
      preview: <EmailDrafterLiveAnimation />,
    },
    {
      step: "04",
      icon: Users,
      accent: "indigo",
      name: t("ws_tool2_name"),
      tag: t("ws_tool2_step"),
      desc: t("ws_tool2_desc"),
      metric:
        language === "ar"
          ? "تتبع الصفقات والـ RDV بالدرهم"
          : language === "fr"
          ? "Suivi RDV & Deals en MAD"
          : "Live MAD Pipeline & Bookings",
      preview: <CrmLiveAnimation />,
    },
    {
      step: "05",
      icon: Receipt,
      accent: "teal",
      name: t("ws_tool5_name"),
      tag: t("ws_tool5_step"),
      desc: t("ws_tool5_desc"),
      metric:
        language === "ar"
          ? "Devis + فواتير PDF بالدرهم"
          : language === "fr"
          ? "Devis & Factures PDF (MAD)"
          : "1-Click Moroccan MAD PDF",
      preview: <InvoicesLiveAnimation />,
    },
  ];

  return (
    <section
      id="workspace"
      dir={dir}
      className="relative py-16 sm:py-24 lg:py-28 bg-[#FAFAFB] text-zinc-950 overflow-hidden"
    >
      {/* Subtle porcelain architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.032)_1px,transparent_1px)] bg-[size:56px_56px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 65% at 50% 18%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 65% at 50% 18%, #000 30%, transparent 100%)",
          }}
        />
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.08)_0%,rgba(249,115,22,0.06)_48%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── EDITORIAL HEADER ── */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200/90 shadow-[0_2px_10px_rgba(9,9,11,0.04)] mb-4 text-[11px] sm:text-xs font-extrabold text-zinc-800 tracking-wide uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{t("ws_badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className="text-center text-[1.85rem] sm:text-4xl md:text-[3.1rem] font-black text-zinc-950 tracking-[-0.03em] leading-[1.12] mb-3.5 text-balance"
          >
            {t("ws_title_1")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#D97706]">
              {t("ws_title_2")}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
            className="text-center text-xs sm:text-base text-zinc-600 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            {language === "ar"
              ? "شاهد أدوات Eensell Workspace الحقيقية وهي تشتغل أمامك مباشرة — من استخراج الشركات من خرائط جوجل حتى إرسال الفاتورة بالدرهم."
              : language === "fr"
              ? "Découvrez les 5 vrais outils d'Eensell Workspace en action — de l'extraction Google Maps jusqu'à la facture PDF en MAD."
              : "Watch all 5 real Eensell Workspace tools in live action — from Google Maps lead scraping all the way to Moroccan MAD invoicing."}
          </motion.p>
        </div>

        {/* ── CARD 1 (FEATURED WIDE): GOOGLE MAPS LEAD SCRAPER ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-5 sm:mb-6 rounded-[24px] sm:rounded-[30px] p-[1.5px] bg-gradient-to-b from-emerald-500/45 via-zinc-200/90 to-zinc-200/70 shadow-[0_24px_65px_-22px_rgba(9,9,11,0.14)]"
        >
          <div className="rounded-[22.5px] sm:rounded-[28.5px] bg-white p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center overflow-hidden">
            {/* Left Copy */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4 text-start min-w-0">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 text-white flex items-center justify-center shadow-md shrink-0">
                      <MapPin className="w-4.5 h-4.5 text-emerald-400" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
                      01 • {t("ws_tool1_step")}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-[10px] font-bold text-zinc-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>LIVE UI</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight leading-snug">
                  {t("ws_tool1_name")}
                </h3>

                <p className="text-xs sm:text-[14px] text-zinc-600 leading-relaxed font-medium">
                  {t("ws_tool1_desc")}
                </p>

                <ul className="space-y-2 pt-1">
                  {scraperHighlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-800 font-semibold leading-snug"
                    >
                      <span className="w-4.5 h-4.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>
                    {language === "ar"
                      ? "تصدير CSV + قوائم خرائط جوجل"
                      : language === "fr"
                      ? "Export CSV + Fiches Google Maps"
                      : "CSV Export + Public Maps Data"}
                  </span>
                </span>
                <span className="font-mono text-[11px] font-black text-zinc-300">
                  01 / 05
                </span>
              </div>
            </div>

            {/* Right Live 2D Animated Real Dashboard UI */}
            <div className="lg:col-span-7 min-w-0 w-full">
              <ScraperLiveAnimation />
            </div>
          </div>
        </motion.div>

        {/* ── CARDS 2 TO 5: 2×2 RESPONSIVE BENTO GRID WITH LIVE 2D ANIMATIONS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {secondaryCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                className="group rounded-[24px] sm:rounded-[28px] p-[1.5px] bg-gradient-to-b from-zinc-200/95 via-zinc-200/75 to-zinc-200/50 hover:from-emerald-400/60 hover:via-zinc-200/80 hover:to-zinc-200/60 shadow-[0_14px_40px_-16px_rgba(9,9,11,0.08)] transition-all duration-300"
              >
                <div className="h-full rounded-[22.5px] sm:rounded-[26.5px] bg-white p-4 sm:p-5.5 flex flex-col justify-between gap-4 overflow-hidden">
                  {/* Live 2D Animated UI Stage */}
                  <div className="w-full min-w-0">{card.preview}</div>

                  {/* Concise Feature Copy */}
                  <div className="space-y-2.5 text-start px-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-zinc-950 text-white flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-emerald-400" />
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-zinc-950 tracking-tight leading-snug truncate">
                          {card.name}
                        </h3>
                      </div>
                      <span className="font-mono text-[10.5px] font-black text-zinc-400 shrink-0">
                        {card.step} / 05
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13.5px] text-zinc-600 leading-relaxed font-medium">
                      {card.desc}
                    </p>

                    <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{card.metric}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-zinc-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>
                          {language === "ar"
                            ? "3 أشهر مجاناً"
                            : language === "fr"
                            ? "3 mois offerts"
                            : "3 Mos Free"}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── COMPACT BYOK TRANSPARENCY + CTA STRIP ── */}
        <div className="mt-8 sm:mt-10 rounded-2xl bg-[#09090D] border border-zinc-800 px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-start shadow-xl">
          <div className="flex flex-col sm:flex-row items-center gap-2.5 text-xs text-zinc-200">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-white">{t("ws_byo_title")}: </span>
              <span className="text-zinc-400">{t("ws_byo_subnote")}</span>
            </div>
          </div>

          <Link href="#pricing" className="w-full md:w-auto shrink-0 group">
            <span className="inline-flex w-full md:w-auto items-center justify-center gap-2 h-11 px-6 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs sm:text-[13px] font-black shadow-[0_0_24px_rgba(16,185,129,0.4)] hover:-translate-y-0.5 transition-all">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{t("ws_cta_btn")}</span>
              <ArrowRight
                className={`w-4 h-4 transition-transform ${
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
