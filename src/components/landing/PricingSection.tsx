"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  MessageCircle,
  Clock,
  Key,
  CheckCircle2,
  UserPlus,
  Landmark,
  ArrowRight,
  Copy,
  Award,
  BadgeCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { FounderVoiceNote } from "@/components/landing/FounderVoiceNote";

const RIB_NUMBER = "230825354630321100590031";
const RIB_DISPLAY = "2308 2535 4630 3211 0059 0031";
const BENEFICIARY_NAME = "MONSIEUR SAAD KAABOUCHE";

export function PricingSection() {
  const { dir, t, isRTL, language } = useLanguage();
  const [copiedField, setCopiedField] = useState<"rib" | "name" | null>(null);

  const handleCopy = async (value: string, field: "rib" | "name") => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback for older / Instagram in-app webviews
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  const includedHighlights =
    language === "ar"
      ? [
          {
            title: "تحدي الـ 60 يوماً العملي",
            sub: "خطة يومية واضحة من الصفر حتى توقيع أول عميل بالدرهم.",
          },
          {
            title: "7 وحدات تطبيقية + إضافات كل أسبوع",
            sub: "قوالب Make.com الجاهزة + روبوتات واتساب + نصوص بالدارجة.",
          },
          {
            title: "3 أشهر مجانية كاملة في Eensell Workspace OS",
            sub: "شهران يغطيان التحدي كاملاً + الشهر الثالث هدية لتتفرغ فقط لإغلاق الصفقات (مع تصدير CSV في أي وقت).",
          },
          {
            title: "المجتمع الخاص + لقاءات أسبوعية مباشرة",
            sub: "جلسات مراجعة الصفقات مع سعد وأرشيف التسجيلات 24/7.",
          },
          {
            title: "عقود و Devis مغربي جاهز",
            sub: "نماذج عروض عمل قانونية بالدرهم + سكريبتات المكالمات.",
          },
          {
            title: "شهادة نجاح معتمدة (Eensell Verified)",
            sub: "شهادة رسمية قابلة للتحقق عند إتمام التحدي.",
          },
        ]
      : language === "fr"
      ? [
          {
            title: "Challenge Pratique 60 Jours",
            sub: "Plan d'action jour par jour pour signer vos premiers clients.",
          },
          {
            title: "7 Modules Complets + Ajouts Hebdo",
            sub: "Blueprints Make.com, bots WhatsApp IA & scripts Darija/FR.",
          },
          {
            title: "3 Mois Complets Offerts sur Workspace OS",
            sub: "2 mois pour tout le challenge + 3e mois bonus pour vous concentrer uniquement sur le closing (export CSV inclus).",
          },
          {
            title: "Cercle Privé + 2 Lives Zoom / Semaine",
            sub: "Revue de vos offres en direct avec Saad + replays 24h/24.",
          },
          {
            title: "Contrats & Devis Marocains Prêts",
            sub: "Templates d'offres B2B en MAD + scripts d'appels de vente.",
          },
          {
            title: "Certificat Officiel Vérifié",
            sub: "Attestation vérifiable Eensell à la fin du challenge.",
          },
        ]
      : [
          {
            title: "Full 60-Day Implementation Challenge",
            sub: "Daily step-by-step roadmap to sign your first paying clients.",
          },
          {
            title: "7 Core Modules + Weekly New Drops",
            sub: "Plug-and-play Make.com blueprints, WhatsApp AI bots & scripts.",
          },
          {
            title: "3 Full Months Free Eensell Workspace OS",
            sub: "2 months for the full challenge + Month 3 free bonus so you focus purely on closing (1-click CSV export anytime).",
          },
          {
            title: "Private Circle + Weekly Live Calls",
            sub: "Live deal reviews with Saad plus full 24/7 replay vault.",
          },
          {
            title: "Moroccan Devis, Contracts & Pitch Scripts",
            sub: "Ready-to-send MAD proposals and proven Darija closing scripts.",
          },
          {
            title: "Verified Eensell Certificate Included",
            sub: "Official verifiable credential upon completing the challenge.",
          },
        ];

  return (
    <section
      id="pricing"
      dir={dir}
      className="relative py-16 sm:py-24 lg:py-28 bg-white text-zinc-950 overflow-hidden"
    >
      {/* Clean Architectural Grid + Fresh Emerald Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.03)_1px,transparent_1px)] bg-[size:56px_56px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 45%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 70% at 50% 45%, #000 30%, transparent 100%)",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.12)_0%,rgba(52,211,153,0.04)_48%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── SECTION HEADER ── */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/90 shadow-2xs mb-4 text-[11px] sm:text-xs font-extrabold text-emerald-800 tracking-wide uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{t("pricing_v2_badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className="text-center text-[1.9rem] sm:text-4xl md:text-[3.15rem] font-black text-zinc-950 tracking-[-0.03em] leading-[1.1] mb-3.5 text-balance"
          >
            {language === "ar" ? (
              <>
                عرض واحد واضح.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500">
                  بدون تعقيد.
                </span>
              </>
            ) : language === "fr" ? (
              <>
                Une Seule Offre Claire.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500">
                  Tout Est Inclus.
                </span>
              </>
            ) : (
              <>
                One Simple Price.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500">
                  Everything Included.
                </span>
              </>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
            className="text-center text-xs sm:text-base text-zinc-600 font-medium leading-relaxed"
          >
            {t("pricing_v2_sub")}
          </motion.p>
        </div>

        {/* ── CRYSTAL-CLEAR EMERALD-ACCENTED PRICING CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[26px] sm:rounded-[34px] p-[2.5px] bg-gradient-to-b from-emerald-400 via-emerald-500/60 to-zinc-200 shadow-[0_32px_90px_-22px_rgba(16,185,129,0.24)]"
        >
          <div className="rounded-[23.5px] sm:rounded-[31.5px] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* ── LEFT COLUMN: PRICE + VOICE NOTE + GREEN PRIMARY CTA ── */}
            <div className="lg:col-span-5 relative bg-[#070B0A] text-white p-5 sm:p-8 lg:p-9 flex flex-col justify-between overflow-hidden text-start">
              {/* Soft Emerald Top Spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 inset-x-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.32),transparent_72%)] blur-2xl"
              />

              <div className="relative z-10">
                {/* Top Status & Savings Pills */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>
                      {language === "ar"
                        ? "التسجيل مفتوح • V2"
                        : language === "fr"
                        ? "OUVERT • V2"
                        : "ENROLLMENT OPEN • V2"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-500 text-zinc-950 shadow-[0_0_18px_rgba(16,185,129,0.45)]">
                    <span>-50% OFF</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug mb-1.5">
                  {language === "ar"
                    ? "جامعة إينسيل V2 + Workspace"
                    : "Eensell University V2 + Workspace"}
                </h3>
                <p className="text-xs text-zinc-400 font-medium leading-relaxed mb-5">
                  {language === "ar"
                    ? "تحدي 60 يوماً + 3 أشهر مجانية في Workspace OS (الشهر 3 هدية لتتفرغ للإغلاق)"
                    : language === "fr"
                    ? "Challenge 60 Jours + 3 mois Workspace OS offerts (3e mois bonus closing)"
                    : "60-Day Challenge + 3 months Workspace OS free (Month 3 closing bonus)"}
                </p>

                {/* Ultra-Clear Price Box with Emerald Glow */}
                <div className="mb-5 p-4 sm:p-5 rounded-2xl bg-emerald-500/[0.07] border border-emerald-400/30">
                  <div
                    dir="ltr"
                    className="flex items-baseline gap-2 rtl:justify-end flex-wrap"
                  >
                    <span className="text-5xl sm:text-[3.4rem] font-black text-white font-mono tracking-tight tabular-nums leading-none">
                      {t("pricing_v2_price")}
                    </span>
                    <span className="text-xl font-black text-emerald-400">
                      {t("pricing_v2_currency")}
                    </span>
                    <span className="text-sm font-bold text-zinc-500 line-through ml-1">
                      {t("pricing_v2_old_price")}
                    </span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/10 space-y-1.5">
                    <p className="text-[11.5px] text-emerald-300 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>
                        {language === "ar"
                          ? "لا يوجد اقتطاع شهري تلقائي — ادفع مرة واحدة فقط"
                          : language === "fr"
                          ? "Zéro prélèvement automatique — paiement unique"
                          : "No auto-billing — one-time payment only"}
                      </span>
                    </p>
                    <p className="text-[11px] text-emerald-200 font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>
                        {language === "ar"
                          ? "شهران للتحدي + الشهر الثالث هدية مجانية للتركيز على الإغلاق"
                          : language === "fr"
                          ? "2 mois challenge + 3e mois offert pour focus 100% closing"
                          : "2 months challenge + Month 3 bonus to focus purely on closing"}
                      </span>
                    </p>
                    <p className="text-[11px] text-zinc-300 font-medium flex items-center gap-1.5">
                      <Landmark className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>
                        {language === "ar"
                          ? "مقبول من جميع البنوك المغربية عبر الـ RIB"
                          : language === "fr"
                          ? "Accepté depuis n'importe quelle banque via le RIB"
                          : "Pay from ANY bank account using the RIB below"}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Founder WhatsApp Voice Note */}
                <div className="mb-5">
                  <FounderVoiceNote />
                </div>
              </div>

              {/* Primary Emerald CTA + Secondary WhatsApp */}
              <div className="relative z-10 space-y-2.5">
                <div className="relative group">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 opacity-55 blur-lg group-hover:opacity-90 transition-opacity"
                  />
                  <Link href="/sign-up" className="relative block w-full">
                    <span className="relative w-full h-13 px-5 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 text-zinc-950 text-xs sm:text-sm font-black tracking-tight border border-emerald-200/60 shadow-[0_0_28px_rgba(16,185,129,0.5),inset_0_1px_10px_rgba(255,255,255,0.45)] hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                      <span>{t("pricing_v2_cta")}</span>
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
                  href="https://wa.me/212666065608?text=Salam%20Saad,%20je%20souhaite%20rejoindre%20Eensell%20University%20V2%20(499%20MAD)%20via%20virement%20bancaire%20sur%20le%20RIB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <span className="w-full h-11 px-5 rounded-full text-xs font-bold bg-white/[0.06] hover:bg-white/[0.12] text-zinc-100 border border-white/12 transition-colors flex items-center justify-center gap-2">
                    <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      {language === "ar"
                        ? "أرسل وصل التحويل على واتساب"
                        : language === "fr"
                        ? "Envoyer le reçu sur WhatsApp"
                        : "Send Transfer Receipt on WhatsApp"}
                    </span>
                  </span>
                </a>

                <div className="pt-1.5 flex items-center justify-center gap-1.5 text-[11px] text-zinc-400 font-medium text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{t("pricing_v2_guarantee")}</span>
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN: SCANNABLE 6-ITEM CHECKLIST + SIMPLE TRANSPARENCY ── */}
            <div className="lg:col-span-7 p-5 sm:p-8 lg:p-9 flex flex-col justify-between bg-white text-start">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-zinc-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      {language === "ar"
                        ? "شنو كتاخد بالضبط بـ 499 درهم:"
                        : language === "fr"
                        ? "Tout ce que vous recevez pour 499 MAD :"
                        : "Exactly what you get for 499 MAD:"}
                    </span>
                  </h4>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-extrabold text-emerald-700">
                    <Award className="w-3 h-3" />
                    <span>ALL-IN-ONE</span>
                  </span>
                </div>

                {/* 6 Scannable 2-Line Rows */}
                <ul className="space-y-3">
                  {includedHighlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-2.5 rounded-xl bg-zinc-50/75 border border-zinc-100 hover:border-emerald-200/80 transition-colors"
                    >
                      <div className="w-5.5 h-5.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-emerald-600">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-[13.5px] font-black text-zinc-950 leading-snug">
                          {item.title}
                        </p>
                        <p className="text-[11.5px] text-zinc-500 font-medium leading-snug mt-0.5">
                          {item.sub}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Super-Simple 2-Box Transparency Strip */}
              <div className="mt-6 pt-5 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Workspace 3 Months Included + Optional Renewal */}
                <div className="rounded-2xl p-3.5 bg-emerald-50/60 border border-emerald-200/80 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-black text-emerald-950">
                    <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {language === "ar"
                        ? "3 أشهر مجاناً + تجديد اختياري 100%"
                        : language === "fr"
                        ? "3 Mois Offerts + Renouvellement Optionnel"
                        : "3 Months Included + Optional Renewal"}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-600 leading-relaxed">
                    {language === "ar"
                      ? "تغطي التحدي كاملاً + شهر 3 هدية للإغلاق. صدّر عملاءك CSV دائماً، وجدّد بعدها فقط إذا أردت:"
                      : language === "fr"
                      ? "Couvre tout le challenge + 3e mois bonus closing. Export CSV libre. Ensuite au choix :"
                      : "Covers the full 60-day challenge + Month 3 bonus. Export leads to CSV anytime. Optional after Day 90:"}
                  </p>
                  <div
                    dir="ltr"
                    className="flex flex-wrap gap-1 pt-0.5 text-[10px] font-mono font-bold text-emerald-800"
                  >
                    <span className="px-1.5 py-0.5 rounded bg-white border border-emerald-200">
                      3m: 499
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-white border border-emerald-200">
                      6m: 799
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-white border border-emerald-200">
                      1y: 1,299 MAD
                    </span>
                  </div>
                </div>

                {/* BYOK Zero Markup Benefit */}
                <div className="rounded-2xl p-3.5 bg-zinc-50 border border-zinc-200/80 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-black text-zinc-950">
                    <Key className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {language === "ar"
                        ? "بدون عمولات SaaS (BYOK)"
                        : language === "fr"
                        ? "Zéro Marge SaaS (BYOK)"
                        : "Zero SaaS Markup (BYOK)"}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-600 leading-relaxed">
                    {language === "ar"
                      ? "الـ CRM والفواتير وقوالب واتساب تعمل بـ 0 درهم API. فقط للتوليد المباشر تربط مفتاحك الخام (~10 إلى 20 درهم/شهر) بدون أي عمولة علينا."
                      : language === "fr"
                      ? "CRM, Devis et scripts WhatsApp fonctionnent à 0 MAD d'API. Pour l'IA live, vos propres clés reviennent à ~10–20 MAD/mois au prix coûtant."
                      : "CRM, MAD Invoices & outreach templates need 0 MAD in API keys. For live AI/scraping, use your own keys at wholesale cost (~10–20 MAD/mo)."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── CRYSTAL-CLEAR ANY-BANK RIB PAYMENT BOX + 3 STEPS ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-6 sm:mt-8 rounded-[24px] sm:rounded-[28px] p-[1.5px] bg-gradient-to-b from-emerald-400/70 via-emerald-200/80 to-zinc-200/70 shadow-[0_22px_60px_-20px_rgba(16,185,129,0.16)]"
        >
          <div className="rounded-[22.5px] sm:rounded-[26.5px] bg-white overflow-hidden">
            {/* TOP: BOLD ANY-BANK + COPYABLE RIB PANEL */}
            <div className="p-5 sm:p-7 bg-gradient-to-br from-[#07110E] via-[#090F0D] to-[#08090C] text-white relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-[180px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.24),transparent_70%)] blur-2xl"
              />

              {/* Unmistakable Any-Bank RIB Banner */}
              <div className="relative z-10 rounded-2xl bg-emerald-500/12 border border-emerald-400/35 p-4 sm:p-5 mb-5 text-start">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
                  <div className="flex items-start gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500 text-zinc-950 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(16,185,129,0.45)]">
                      <Landmark className="w-4.5 h-4.5 stroke-[2.4]" />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-300">
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>
                          {language === "ar"
                            ? "مهم • الدفع من أي بنك في المغرب"
                            : language === "fr"
                            ? "IMPORTANT • PAIEMENT DEPUIS TOUTE BANQUE"
                            : "IMPORTANT • PAY FROM ANY BANK ACCOUNT"}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-black text-white leading-snug mt-0.5">
                        {language === "ar"
                          ? "يمكنك الدفع من أي حساب بنكي (CIH، التجاري، الشعبي، BMCE، البريد...) ما دمت تستعمل الـ RIB أسفله"
                          : language === "fr"
                          ? "Payez depuis n'importe quel compte bancaire (CIH, Attijari, BP, BMCE, Barid...) tant que vous utilisez le RIB ci-dessous"
                          : "You can pay from ANY bank account (CIH, Attijariwafa, BP, BMCE, Al Barid, CFG...) as long as you use the RIB provided below"}
                      </h4>
                    </div>
                  </div>
                </div>

                {/* Copyable RIB & Beneficiary Grid (Ultra Mobile Friendly) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
                  {/* RIB Box */}
                  <div className="md:col-span-7 rounded-xl bg-black/50 border border-emerald-400/30 px-3.5 py-3 flex items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-300/90">
                        {language === "ar"
                          ? "رقم الـ RIB (24 رقم • CIH Bank)"
                          : language === "fr"
                          ? "RIB (24 chiffres • CIH Bank)"
                          : "Official RIB (24 Digits • CIH Bank)"}
                      </span>
                      <p
                        dir="ltr"
                        className="text-xs sm:text-sm md:text-[15px] font-mono font-black text-white tracking-wider select-all break-all mt-0.5"
                      >
                        {RIB_DISPLAY}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopy(RIB_NUMBER, "rib")}
                      className={`shrink-0 h-9 px-3 rounded-lg text-[11px] font-black inline-flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                        copiedField === "rib"
                          ? "bg-emerald-500 text-zinc-950"
                          : "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/35"
                      }`}
                    >
                      {copiedField === "rib" ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>
                            {language === "ar"
                              ? "تم النسخ"
                              : language === "fr"
                              ? "Copié"
                              : "Copied"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>
                            {language === "ar"
                              ? "نسخ RIB"
                              : language === "fr"
                              ? "Copier"
                              : "Copy RIB"}
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Beneficiary Box */}
                  <div className="md:col-span-5 rounded-xl bg-black/50 border border-white/12 px-3.5 py-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                        {language === "ar"
                          ? "الاسم (المستفيد)"
                          : language === "fr"
                          ? "Bénéficiaire"
                          : "Account Holder"}
                      </span>
                      <p
                        dir="ltr"
                        className="text-xs sm:text-[13px] font-extrabold text-white truncate mt-0.5"
                      >
                        {BENEFICIARY_NAME}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopy(BENEFICIARY_NAME, "name")}
                      aria-label="Copy beneficiary name"
                      className={`shrink-0 h-9 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer active:scale-95 ${
                        copiedField === "name"
                          ? "bg-emerald-500 text-zinc-950"
                          : "bg-white/10 hover:bg-white/15 text-zinc-200 border border-white/15"
                      }`}
                    >
                      {copiedField === "name" ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* 3 Compact Horizontal Enrollment Steps */}
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    num: "01",
                    icon: UserPlus,
                    title:
                      language === "ar"
                        ? "إنشاء حسابك"
                        : language === "fr"
                        ? "Créer votre compte"
                        : "Create Your Account",
                    desc:
                      language === "ar"
                        ? "سجّل في المنصة في 30 ثانية."
                        : language === "fr"
                        ? "Inscription rapide en 30 secondes."
                        : "Quick 30-second sign up.",
                  },
                  {
                    num: "02",
                    icon: Landmark,
                    title:
                      language === "ar"
                        ? "حوّل 499 درهم على الـ RIB"
                        : language === "fr"
                        ? "Virement 499 MAD sur le RIB"
                        : "Transfer 499 MAD to the RIB",
                    desc:
                      language === "ar"
                        ? "من تطبيق أي بنك مغربي أو وكالة (Wafacash / Cash Plus)."
                        : language === "fr"
                        ? "Depuis n'importe quelle banque marocaine ou agence."
                        : "From ANY bank app or branch using the RIB above.",
                  },
                  {
                    num: "03",
                    icon: MessageCircle,
                    title:
                      language === "ar"
                        ? "أرسل الوصل وادخل فوراً"
                        : language === "fr"
                        ? "Envoyez le reçu sur WhatsApp"
                        : "Send Receipt & Instant Access",
                    desc:
                      language === "ar"
                        ? "تفعيل حسابك في الجامعة و Workspace في أقل من ساعة."
                        : language === "fr"
                        ? "Activation complète en moins d'1 heure."
                        : "Full account activated in under 1 hour.",
                  },
                ].map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.num}
                      className="rounded-xl p-3.5 sm:p-4 bg-white/[0.04] border border-white/[0.08] text-start flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <span className="text-[10px] font-mono font-black text-emerald-400 tracking-widest">
                            STEP {step.num}
                          </span>
                          {idx < 2 && (
                            <ArrowRight
                              className={`hidden md:block w-3.5 h-3.5 text-zinc-600 ${
                                isRTL ? "rotate-180" : ""
                              }`}
                            />
                          )}
                        </div>
                        <h5 className="text-xs sm:text-[13px] font-black text-white leading-snug">
                          {step.title}
                        </h5>
                        <p className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BOTTOM: ALL MOROCCAN BANKS ACCEPTED GRID */}
            <div className="px-4 sm:px-7 py-5 bg-[#FAFAFB] border-t border-zinc-200/80">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-1.5 mb-3.5 text-center sm:text-start">
                <span className="text-xs font-extrabold text-zinc-900">
                  {language === "ar"
                    ? "جميع البنوك ووكالات التحويل المغربية مقبولة عبر نفس الـ RIB:"
                    : language === "fr"
                    ? "Toutes les banques et agences marocaines acceptées avec ce RIB :"
                    : "All Moroccan banks & cash agencies accepted using the RIB above:"}
                </span>
                <span className="text-[11px] font-bold text-emerald-700">
                  {language === "ar"
                    ? "بدون بطاقة دولية"
                    : language === "fr"
                    ? "Sans carte internationale"
                    : "No international card needed"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {/* CIH Bank */}
                <div className="flex items-center justify-center gap-2 h-12 px-3 rounded-xl bg-white border border-zinc-200/90 shadow-2xs">
                  <Image
                    src="/Cih-bank.png"
                    alt="CIH Bank"
                    width={96}
                    height={30}
                    className="h-6 w-auto object-contain"
                  />
                  <span className="text-[11.5px] font-extrabold text-zinc-900 whitespace-nowrap">
                    CIH Bank
                  </span>
                </div>

                {/* Moroccan Banks */}
                {[
                  { name: "Attijariwafa", abbr: "AWB", bg: "bg-gradient-to-br from-[#F59E0B] to-[#DC2626]" },
                  { name: "Banque Populaire", abbr: "BP", bg: "bg-gradient-to-br from-[#EA580C] to-[#B45309]" },
                  { name: "Bank of Africa", abbr: "BMCE", bg: "bg-gradient-to-br from-[#1D4ED8] to-[#0F172A]" },
                  { name: "CFG Bank", abbr: "CFG", bg: "bg-gradient-to-br from-[#0F172A] to-[#334155]" },
                  { name: "Société Générale", abbr: "SG", bg: "bg-gradient-to-br from-[#DC2626] to-[#18181B]" },
                  { name: "Crédit Agricole", abbr: "CAM", bg: "bg-gradient-to-br from-[#059669] to-[#065F46]" },
                  { name: "Al Barid Bank", abbr: "ABB", bg: "bg-gradient-to-br from-[#CA8A04] to-[#78350F]" },
                ].map((bank) => (
                  <div
                    key={bank.name}
                    className="flex items-center justify-center gap-2 h-12 px-2.5 rounded-xl bg-white border border-zinc-200/90 shadow-2xs"
                  >
                    <span
                      className={`px-1.5 py-0.5 rounded-md ${bank.bg} text-white text-[10px] font-black tracking-tight font-mono shrink-0`}
                    >
                      {bank.abbr}
                    </span>
                    <span className="text-[11.5px] font-extrabold text-zinc-900 truncate">
                      {bank.name}
                    </span>
                  </div>
                ))}

                {/* Wafacash */}
                <div className="flex items-center justify-center h-12 px-3 rounded-xl bg-white border border-zinc-200/90 shadow-2xs">
                  <Image
                    src="/wafacash-logo-png_seeklogo-251985.png"
                    alt="Wafacash"
                    width={110}
                    height={32}
                    className="h-6 w-auto object-contain"
                  />
                </div>

                {/* Cash Plus */}
                <div className="flex items-center justify-center h-12 px-3 rounded-xl bg-white border border-zinc-200/90 shadow-2xs">
                  <Image
                    src="/cashplus-logo-png_seeklogo-384674.png"
                    alt="Cash Plus"
                    width={110}
                    height={32}
                    className="h-6 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
