"use client";

import Link from "next/link";
import {
  Check,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  MessageCircle,
  Clock,
  Key,
  Flame,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function PricingSection() {
  const { dir, t, isRTL, language } = useLanguage();

  const includedItems = [
    t("pricing_v2_inc_1"),
    t("pricing_v2_inc_2"),
    t("pricing_v2_inc_3"),
    t("pricing_v2_inc_4"),
    t("pricing_v2_inc_5"),
    t("pricing_v2_inc_6"),
    t("pricing_v2_inc_7"),
  ];

  return (
    <section
      id="pricing"
      dir={dir}
      className="relative py-22 sm:py-32 bg-white text-zinc-950 overflow-hidden"
    >
      {/* Porcelain architectural grid + subtle warm wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.032)_1px,transparent_1px)] bg-[size:64px_64px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 45%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 70% at 50% 45%, #000 30%, transparent 100%)",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.1)_0%,rgba(251,191,36,0.04)_45%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-50 border border-zinc-200/90 shadow-2xs mb-5 text-[11px] sm:text-xs font-bold text-zinc-800 tracking-wide uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>{t("pricing_v2_badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-center text-3xl sm:text-4xl md:text-[3.25rem] font-black text-zinc-950 tracking-[-0.03em] leading-[1.1] mb-4"
          >
            {t("pricing_v2_title_1")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#D97706]">
              {t("pricing_v2_title_2")}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-center text-sm sm:text-base text-zinc-500 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            {t("pricing_v2_sub")}
          </motion.p>
        </div>

        {/* ── DUAL-TONE OBSIDIAN BLACK-CARD + PORCELAIN OFFER FRAME ── */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[28px] sm:rounded-[34px] p-[2.5px] bg-gradient-to-b from-[#FF6B4A] via-[#F97316]/50 to-zinc-200 shadow-[0_32px_95px_-22px_rgba(9,9,11,0.22)]"
        >
          <div className="rounded-[25.5px] sm:rounded-[31.5px] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* ── LEFT: OBSIDIAN VIP PRICING VAULT ── */}
            <div className="lg:col-span-5 relative bg-[#07070B] text-white p-7 sm:p-10 flex flex-col justify-between overflow-hidden text-start">
              {/* Ambient Ember Glow inside Black Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 inset-x-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.28),transparent_72%)] blur-2xl"
              />

              <div className="relative z-10">
                {/* Live Cohort Pill */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-7">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-extrabold uppercase tracking-wider text-zinc-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                    <span>
                      {language === "ar"
                        ? "النسخة V2 • مفتوح"
                        : language === "fr"
                        ? "V2 • OUVERT"
                        : "V2 • OPEN"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-orange-500/20 text-orange-300 border border-orange-500/35">
                    <Flame className="w-3 h-3 fill-orange-400 text-orange-400" />
                    <span>50% OFF</span>
                  </span>
                </div>

                <h3 className="text-2xl sm:text-[1.75rem] font-black text-white tracking-tight leading-snug mb-2">
                  {language === "ar" ? "جامعة إينسيل V2" : t("pricing_v2_card_title")}
                </h3>
                <p className="text-xs text-zinc-400 font-medium leading-relaxed mb-7">
                  {language === "ar"
                    ? "تحدي الـ 60 يوماً • شهر مجاني فـ Workspace OS"
                    : language === "fr"
                    ? "Challenge 60 Jours • 1 Mois Offert Workspace OS"
                    : "60-Day Challenge • 1 Month Free Workspace OS"}
                </p>

                {/* Monumental Price Box */}
                <div className="mb-7 p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                  <div dir="ltr" className="flex items-baseline gap-2 rtl:justify-end">
                    <span className="text-5xl font-black text-white font-mono tracking-tight tabular-nums">
                      {t("pricing_v2_price")}
                    </span>
                    <span className="text-xl font-black text-orange-400">
                      {t("pricing_v2_currency")}
                    </span>
                    <span className="text-sm font-bold text-zinc-500 line-through ml-1">
                      {t("pricing_v2_old_price")}
                    </span>
                  </div>
                  <p className="text-[11px] text-orange-300 font-bold flex items-center gap-1.5 mt-3">
                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>{t("pricing_v2_frequency")}</span>
                  </p>
                </div>
              </div>

              {/* Luminous CTAs */}
              <div className="relative z-10 space-y-3">
                <div className="relative group">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 opacity-55 blur-lg group-hover:opacity-90 transition-opacity"
                  />
                  <Link href="/sign-up" className="relative block w-full">
                    <span className="relative w-full h-13 px-6 rounded-full bg-gradient-to-r from-[#FF8A5B] via-[#F97316] to-[#FFB347] text-white text-xs sm:text-sm font-black tracking-tight border border-white/35 shadow-[0_0_28px_rgba(249,115,22,0.55),inset_0_1px_10px_rgba(255,255,255,0.4)] hover:brightness-110 transition-all flex items-center justify-center gap-2">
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
                  href="https://wa.me/212666065608?text=Bonjour%20Saad,%20je%20souhaite%20rejoindre%20Eensell%20University%20V2%20(499%20MAD)%20via%20virement%20bancaire%20(CIH)"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <span className="w-full h-11 px-5 rounded-full text-xs font-bold bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 border border-white/10 transition-colors flex items-center justify-center gap-2">
                    <MessageCircle className="w-4 h-4 text-orange-400 shrink-0" />
                    <span>
                      {language === "ar"
                        ? "تحويل بنكي (CIH / التجاري) أو واتساب"
                        : "CIH Bank / WhatsApp"}
                    </span>
                  </span>
                </a>

                <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-zinc-400 font-medium text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{t("pricing_v2_guarantee")}</span>
                </div>
              </div>
            </div>

            {/* ── RIGHT: CRISP TRANSPARENT CHECKLIST & CLARITY ── */}
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between bg-white text-start">
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-zinc-900 mb-6 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  <span>{t("pricing_v2_inc_heading")}</span>
                </h4>

                <ul className="space-y-3.5">
                  {includedItems.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-xs sm:text-[13.5px] text-zinc-700 font-medium leading-relaxed"
                    >
                      <div className="w-5 h-5 rounded-full bg-orange-500/12 border border-orange-500/25 flex items-center justify-center shrink-0 mt-0.5 text-orange-600">
                        <Check className="w-3 h-3 stroke-[2.8]" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-3.5">
                {/* BYOK Clarity Card */}
                <div className="relative rounded-2xl p-4 sm:p-4.5 bg-gradient-to-br from-[#FAFAFB] to-white border border-zinc-200/85 shadow-[0_4px_16px_-6px_rgba(9,9,11,0.05),inset_0_1px_0_rgba(255,255,255,1)] overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-3 ltr:left-0 rtl:right-0 w-1 rounded-full bg-gradient-to-b from-zinc-400 to-zinc-300"
                  />
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-white border border-zinc-200/90 shadow-2xs flex items-center justify-center text-orange-500 shrink-0 mt-0.5">
                      <Key className="w-3.5 h-3.5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-extrabold text-zinc-950 tracking-tight">
                        {t("ws_byo_title")}
                      </div>
                      <p className="text-[11.5px] text-zinc-500 leading-relaxed">
                        {t("pricing_v2_byo_note")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Workspace OS Renewal Clarity Card */}
                <div className="relative rounded-2xl p-4 sm:p-4.5 bg-gradient-to-br from-orange-50/75 via-amber-50/40 to-white border border-orange-200/75 shadow-[0_6px_20px_-8px_rgba(249,115,22,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-3 ltr:left-0 rtl:right-0 w-1 rounded-full bg-gradient-to-b from-orange-500 to-amber-400"
                  />
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-[0_4px_14px_-4px_rgba(249,115,22,0.5)] flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-extrabold text-zinc-950 tracking-tight">
                        {language === "ar"
                          ? "مساحة العمل Eensell Workspace وباقات التجديد"
                          : language === "fr"
                          ? "Eensell Workspace OS & Options de Renouvellement"
                          : "Eensell Workspace OS & Renewal Options"}
                      </div>
                      <p className="text-[11.5px] text-zinc-600 leading-relaxed">
                        {language === "ar"
                          ? "عرض الـ 499 درهم خاص بتحدي الـ 60 يوماً الكامل ويتضمن شهراً مجانياً في نظام مساحة العمل (Workspace OS). بعد انتهاء الشهر، يمكنك تجديد مساحة العمل باختيارك بين 3 أشهر (499 درهم)، 6 أشهر (799 درهم)، أو سنة كاملة (1,299 درهم). وعند نهاية تحدي الـ 60 يوماً يتم إطلاق نسخة جديدة."
                          : language === "fr"
                          ? "L'offre à 499 MAD est dédiée au Challenge 60 Jours et inclut 1 mois gratuit sur Workspace OS. Après ce mois, vous pouvez renouveler : 3 mois (499 MAD), 6 mois (799 MAD) ou 1 an (1 299 MAD). À la fin du challenge, une nouvelle version sera lancée."
                          : "The 499 MAD enrollment is for the full 60-Day Challenge and includes 1 month free on Workspace OS. Afterward, renew via: 3 months (499 MAD), 6 months (799 MAD), or 1 year (1,299 MAD). When the 60-day challenge ends, a new version launches."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
