"use client";

import Link from "next/link";
import {
  X,
  Check,
  Sparkles,
  Search,
  MessageSquare,
  Wallet,
  FileText,
  Users,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function TransformationSection() {
  const { dir, language, isRTL } = useLanguage();

  const quickShifts =
    language === "ar"
      ? [
          { from: "4 ساعات/يوم", to: "3 دقائق", label: "استخراج 200+ شركة" },
          { from: "تجاهل تام", to: "+84%", label: "نسبة التجاوب بالدارجة" },
          { from: "تعمل وحدك", to: "2× أسبوعياً", label: "مواكبة مباشرة ومجتمع" },
        ]
      : language === "fr"
      ? [
          { from: "4h / jour", to: "3 min", label: "200+ entreprises qualifiées" },
          { from: "Ignoré", to: "84%+", label: "Taux de réponse Darija & IA" },
          { from: "Isolé", to: "2× / sem.", label: "Appels live & Cercle Privé" },
        ]
      : [
          { from: "4h / day", to: "3 min", label: "200+ qualified businesses" },
          { from: "Ignored", to: "84%+", label: "Darija & AI reply rate" },
          { from: "Alone", to: "2× / wk", label: "Live calls & Private Circle" },
        ];

  const rows =
    language === "ar"
      ? [
          {
            icon: Search,
            topic: "البحث عن العملاء",
            before: "نسخ ولصق يدوي من جوجل لـ 4 ساعات",
            after: "200+ شركة بأرقام واتساب في 3 دقائق",
          },
          {
            icon: MessageSquare,
            topic: "التواصل والإقناع",
            before: "رسائل عشوائية يتجاهلها الزبائن",
            after: "رسائل ذكية وصوتيات بالدارجة (+84% رد)",
          },
          {
            icon: Wallet,
            topic: "العروض والأسعار",
            before: "مشاريع صغيرة وبأثمنة ضعيفة",
            after: "عقود شهرية بين 4,000 و 10,000 درهم",
          },
          {
            icon: FileText,
            topic: "الفواتير والعقود",
            before: "بدون عقود وملاحقة للزبائن",
            after: "Devis قانوني + 50% تسبيق بنقرة واحدة",
          },
          {
            icon: Users,
            topic: "المواكبة والدعم",
            before: "عزلة وتخبط بدون أي موجه",
            after: "لقاءان مباشران أسبوعياً + دائرة خاصة",
          },
        ]
      : language === "fr"
      ? [
          {
            icon: Search,
            topic: "Prospection",
            before: "4h/jour de copier-coller sur Excel",
            after: "200+ entreprises WhatsApp en 3 min",
          },
          {
            icon: MessageSquare,
            topic: "Messages",
            before: "Messages froids ignorés en spam",
            after: "Vocaux Darija & emails IA (84%+ réponses)",
          },
          {
            icon: Wallet,
            topic: "Revenus",
            before: "Petits projets ponctuels mal payés",
            after: "Contrats de 4 000 à 10 000 MAD/mois",
          },
          {
            icon: FileText,
            topic: "Devis & Paiement",
            before: "Aucun contrat, relances sans fin",
            after: "Devis PDF marocain + 50% d'acompte en 1 clic",
          },
          {
            icon: Users,
            topic: "Accompagnement",
            before: "Seul face aux blocages clients",
            after: "2 lives Zoom/semaine + Cercle Privé",
          },
        ]
      : [
          {
            icon: Search,
            topic: "Lead Finding",
            before: "4h/day manual copy-paste into Excel",
            after: "200+ business WhatsApps in 3 minutes",
          },
          {
            icon: MessageSquare,
            topic: "Outreach",
            before: "Cold messages ignored as spam",
            after: "Darija voice & AI emails (84%+ replies)",
          },
          {
            icon: Wallet,
            topic: "Pricing",
            before: "Low-paid one-off freelance gigs",
            after: "4,000 – 10,000 MAD monthly retainers",
          },
          {
            icon: FileText,
            topic: "Devis & Billing",
            before: "No contracts, chasing payments",
            after: "1-click MAD Devis PDF + 50% upfront",
          },
          {
            icon: Users,
            topic: "Support",
            before: "Working alone & getting stuck",
            after: "2× weekly live calls + Private Circle",
          },
        ];

  return (
    <section
      id="how-it-works"
      dir={dir}
      className="relative py-20 sm:py-28 bg-[#050508] text-white overflow-hidden"
    >
      {/* Subtle dark grid & ember aura */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.07)_1px,transparent_1px)] bg-[size:60px_60px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 65% at 50% 50%, #000 20%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 65% at 50% 50%, #000 20%, transparent 90%)",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.14)_0%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-orange-500/30 mb-4 text-[11px] font-bold text-orange-300 tracking-wide uppercase backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>
              {language === "ar"
                ? "الفرق في 5 ثواني"
                : language === "fr"
                ? "La Différence en 5 Secondes"
                : "The Difference in 5 Seconds"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-[3rem] font-black text-white tracking-[-0.03em] leading-[1.1] mb-3">
            {language === "ar" ? (
              <>
                الطريقة التقليدية{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                  مقابل نظام إينسيل
                </span>
              </>
            ) : language === "fr" ? (
              <>
                Méthode Classique{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                  vs Système Eensell
                </span>
              </>
            ) : (
              <>
                The Old Way{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                  vs The Eensell System
                </span>
              </>
            )}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-zinc-400 font-medium">
            {language === "ar"
              ? "نظرة سريعة على ما يتغير في يومك منذ الأسبوع الأول."
              : language === "fr"
              ? "Ce qui change concrètement dans votre quotidien dès la 1re semaine."
              : "A quick look at what changes in your workflow from week one."}
          </p>
        </div>

        {/* ── TOP 3 INSTANT SHIFT PILLS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-7 sm:mb-8">
          {quickShifts.map((shift, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              className="rounded-2xl p-[1px] bg-gradient-to-b from-white/[0.12] to-white/[0.03]"
            >
              <div className="h-full rounded-[15px] bg-gradient-to-b from-[#12121B] to-[#09090F] px-5 py-4 flex flex-col items-center text-center">
                <div className="flex items-center justify-center gap-2.5 mb-1.5">
                  <span className="text-xs sm:text-sm font-bold text-rose-400/80 line-through">
                    {shift.from}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 text-zinc-500 shrink-0 ${
                      isRTL ? "rotate-180" : ""
                    }`}
                  />
                  <span className="text-lg sm:text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400 tabular-nums">
                    {shift.to}
                  </span>
                </div>
                <span className="text-[11.5px] font-semibold text-zinc-400">
                  {shift.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── ULTRA-CLEAN 5-ROW WHITE COMPARISON MATRIX ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[28px] p-[2px] bg-gradient-to-b from-[#FF6B4A] via-orange-400/50 to-white/20 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.9)]"
        >
          <div className="rounded-[26px] bg-white text-zinc-950 overflow-hidden">
            {/* Desktop Column Header */}
            <div className="hidden md:grid grid-cols-12 items-center px-6 py-4 bg-zinc-50 border-b border-zinc-200/85 text-[11px] font-extrabold uppercase tracking-wider">
              <div className="col-span-3 text-zinc-500 text-start">
                {language === "ar" ? "المجال" : language === "fr" ? "Étape" : "Area"}
              </div>
              <div className="col-span-4 text-rose-600 flex items-center gap-1.5">
                <X className="w-3.5 h-3.5" />
                <span>
                  {language === "ar"
                    ? "بدون إينسيل"
                    : language === "fr"
                    ? "Sans Eensell"
                    : "Without Eensell"}
                </span>
              </div>
              <div className="col-span-5 text-orange-600 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-orange-500 stroke-[2.8]" />
                <span>
                  {language === "ar"
                    ? "مع نظام إينسيل"
                    : language === "fr"
                    ? "Avec Eensell"
                    : "With Eensell"}
                </span>
              </div>
            </div>

            {/* 5 Scannable Rows */}
            <div className="divide-y divide-zinc-100">
              {rows.map((row, idx) => {
                const Icon = row.icon;
                return (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-12 items-center gap-3 md:gap-4 px-5 sm:px-6 py-4 sm:py-4.5 hover:bg-zinc-50/70 transition-colors"
                  >
                    {/* Topic */}
                    <div className="md:col-span-3 flex items-center gap-2.5 text-start">
                      <div className="w-8.5 h-8.5 rounded-xl bg-orange-50 border border-orange-200/80 flex items-center justify-center text-orange-600 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-[13.5px] font-black text-zinc-950">
                        {row.topic}
                      </span>
                    </div>

                    {/* Before (Muted Rose) */}
                    <div className="md:col-span-4 flex items-center gap-2.5 rounded-xl bg-rose-50/70 border border-rose-200/70 px-3.5 py-2.5 text-start">
                      <span className="w-4.5 h-4.5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                        <X className="w-3 h-3 stroke-[2.8]" />
                      </span>
                      <span className="text-xs sm:text-[13px] text-zinc-600 font-medium leading-snug">
                        {row.before}
                      </span>
                    </div>

                    {/* After (Crisp Orange Highlight) */}
                    <div className="md:col-span-5 flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-orange-50 via-amber-50/70 to-orange-50/40 border border-orange-200/90 px-3.5 py-2.5 text-start shadow-[0_2px_10px_-4px_rgba(249,115,22,0.16)]">
                      <span className="w-4.5 h-4.5 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(249,115,22,0.45)]">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span className="text-xs sm:text-[13px] text-zinc-950 font-bold leading-snug">
                        {row.after}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Summary Strip */}
            <div className="px-5 sm:px-6 py-4 bg-zinc-50 border-t border-zinc-200/85 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold text-zinc-900 text-center sm:text-start">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shrink-0" />
                <span>
                  {language === "ar"
                    ? "النتيجة: نظام جاهز يوصلك لعقود 4,000 – 10,000 درهم/شهر."
                    : language === "fr"
                    ? "Résultat : un système prêt pour signer 4 000 – 10 000 MAD/mois."
                    : "Result: a complete system built for 4,000 – 10,000 MAD/month retainers."}
                </span>
              </div>

              <Link href="/sign-up" className="shrink-0 group">
                <span className="inline-flex items-center gap-1.5 h-9 px-4.5 rounded-full bg-gradient-to-r from-[#FF8A5B] via-[#F97316] to-[#FFB347] text-white text-xs font-black shadow-[0_6px_20px_-4px_rgba(249,115,22,0.55)] hover:brightness-110 hover:-translate-y-0.5 transition-all">
                  <span>
                    {language === "ar"
                      ? "انضم للمجتمع الخاص"
                      : language === "fr"
                      ? "Rejoindre le Cercle"
                      : "Join Private Circle"}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      isRTL
                        ? "rotate-180 group-hover:-translate-x-0.5"
                        : "group-hover:translate-x-0.5"
                    }`}
                  />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
