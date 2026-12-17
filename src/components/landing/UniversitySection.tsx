"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Calendar,
  Layers,
  Video,
  CheckCircle2,
  Play,
  Sparkles,
  ChevronRight,
  Clock,
  Award,
} from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function UniversitySection() {
  const { dir, t, isRTL, language } = useLanguage();

  const courses = [
    {
      code: "M1",
      title: t("uni_m1_title"),
      desc: t("uni_m1_desc"),
      image: "/modules/mod1_foundations.webp",
      lessons: t("uni_m1_lessons"),
      tag: t("uni_m1_tag"),
    },
    {
      code: "M2",
      title: t("uni_m2_title"),
      desc: t("uni_m2_desc"),
      image: "/modules/mod2_tools.webp",
      lessons: t("uni_m2_lessons"),
      tag: t("uni_m2_tag"),
    },
    {
      code: "M3",
      title: t("uni_m3_title"),
      desc: t("uni_m3_desc"),
      image: "/modules/mod16_website.webp",
      lessons: t("uni_m3_lessons"),
      tag: t("uni_m3_tag"),
    },
    {
      code: "M4",
      title: t("uni_m4_title"),
      desc: t("uni_m4_desc"),
      image: "/modules/mod6_automation.webp",
      lessons: t("uni_m4_lessons"),
      tag: t("uni_m4_tag"),
    },
    {
      code: "M5",
      title: t("uni_m5_title"),
      desc: t("uni_m5_desc"),
      image: "/modules/mod3_content.webp",
      lessons: t("uni_m5_lessons"),
      tag: t("uni_m5_tag"),
    },
    {
      code: "M6",
      title: t("uni_m6_title"),
      desc: t("uni_m6_desc"),
      image: "/modules/mod8_business.webp",
      lessons: t("uni_m6_lessons"),
      tag: t("uni_m6_tag"),
    },
    {
      code: "M7",
      title: t("uni_m7_title"),
      desc: t("uni_m7_desc"),
      image: "/modules/mod9_client.webp",
      lessons: t("uni_m7_lessons"),
      tag: t("uni_m7_tag"),
    },
  ];

  const renderCourseCards = (trackPrefix: string) => (
    <div className="flex shrink-0 items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6">
      {courses.map((course, idx) => (
        <div
          key={`${trackPrefix}-${idx}`}
          dir={dir}
          className="w-[285px] sm:w-[325px] md:w-[345px] shrink-0 rounded-[28px] bg-gradient-to-b from-[#13131C] via-[#0C0C12] to-[#08080D] border border-white/[0.09] hover:border-orange-500/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_22px_55px_-12px_rgba(0,0,0,0.75)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_65px_-12px_rgba(249,115,22,0.22)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group select-none cursor-pointer relative"
        >
          {/* Radiant top edge accent on hover */}
          <span
            aria-hidden="true"
            className="absolute top-0 inset-x-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-300 z-20"
          />
          {/* Subtle internal corner glow on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-orange-500/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          />

          <div>
            {/* 1:1 Uncropped Artwork Showcase */}
            <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-b from-[#0A0A10] to-[#06060A] border-b border-white/[0.07]">
              <Image
                src={course.image}
                alt={course.title}
                fill
                sizes="(max-width: 640px) 285px, 345px"
                className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C12] via-transparent to-black/25 pointer-events-none" />

              {/* Top Badges */}
              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between pointer-events-none z-10">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-gradient-to-r from-orange-500 to-amber-500 text-white font-mono shadow-[0_4px_16px_rgba(249,115,22,0.45)] border border-white/20">
                  {course.code}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/70 backdrop-blur-xl text-zinc-200 border border-white/15">
                  {course.tag}
                </span>
              </div>

              {/* Bottom Duration Pill */}
              <div className="absolute bottom-3.5 ltr:left-3.5 rtl:right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-xl text-zinc-100 text-[11px] font-semibold border border-white/12 z-10 pointer-events-none shadow-lg">
                <Play className="w-3 h-3 fill-orange-400 text-orange-400" />
                <span>{course.lessons}</span>
              </div>
            </div>

            {/* Course Content */}
            <div className="p-5 sm:p-6 text-start">
              <h3 className="text-base sm:text-[17px] font-black text-white mb-2 leading-snug group-hover:text-orange-300 transition-colors line-clamp-2">
                {course.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed line-clamp-3">
                {course.desc}
              </p>
            </div>
          </div>

          {/* Bottom Card Footer */}
          <div className="mx-5 sm:mx-6 mb-5 pt-3.5 border-t border-white/[0.07] flex items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-300 font-bold text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>{language === "ar" ? "وصول كامل" : "Full Access"}</span>
            </span>
            <span className="text-[11px] text-zinc-500 group-hover:text-zinc-200 transition-colors font-mono px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06]">
              V2.0
            </span>
          </div>
        </div>
      ))}

      {/* Upcoming Weekly Modules Card */}
      <div
        key={`${trackPrefix}-upcoming`}
        dir={dir}
        className="w-[285px] sm:w-[325px] md:w-[345px] shrink-0 rounded-[28px] bg-gradient-to-b from-[#171210] via-[#0E0B0A] to-[#08080D] border border-dashed border-orange-500/35 hover:border-orange-400/70 shadow-[inset_0_1px_0_rgba(249,115,22,0.14),0_22px_55px_-12px_rgba(0,0,0,0.75)] hover:shadow-[inset_0_1px_0_rgba(249,115,22,0.22),0_28px_65px_-12px_rgba(249,115,22,0.25)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group select-none cursor-pointer relative"
      >
        <span
          aria-hidden="true"
          className="absolute top-0 inset-x-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300 z-20"
        />

        <div>
          {/* 1:1 Upcoming Visual Showcase */}
          <div className="relative aspect-square w-full overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.18)_0%,rgba(12,10,14,0.95)_68%,#06060A_100%)] border-b border-white/[0.07] flex flex-col items-center justify-center p-6 text-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.07)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"
            />

            {/* Top Badges */}
            <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between pointer-events-none z-10">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-gradient-to-r from-orange-500 to-amber-500 text-white font-mono shadow-[0_4px_16px_rgba(249,115,22,0.45)] border border-white/20">
                M8+
              </span>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-orange-500/15 backdrop-blur-xl text-orange-300 border border-orange-500/30">
                {language === "ar"
                  ? "كل أسبوع"
                  : language === "fr"
                  ? "Chaque Semaine"
                  : "Weekly Drops"}
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/25 via-amber-500/15 to-transparent border border-orange-400/40 flex items-center justify-center text-orange-400 shadow-[0_0_40px_rgba(249,115,22,0.3)] group-hover:scale-110 transition-transform duration-500 mb-5">
                <Sparkles className="w-8 h-8" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-orange-400/90 font-bold mb-2">
                {language === "ar"
                  ? "تحديثات مستمرة"
                  : language === "fr"
                  ? "AJOUTS CONTINUS"
                  : "ALWAYS EXPANDING"}
              </span>
              <p className="text-2xl sm:text-[26px] font-black tracking-tight text-white leading-tight">
                {language === "ar" ? (
                  <>
                    وحدات جديدة
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                      كل أسبوع
                    </span>
                  </>
                ) : language === "fr" ? (
                  <>
                    NOUVEAUX MODULES
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                      CHAQUE SEMAINE
                    </span>
                  </>
                ) : (
                  <>
                    NEW MODULES
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                      EVERY WEEK
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* Bottom Pill */}
            <div className="absolute bottom-3.5 ltr:left-3.5 rtl:right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-xl text-orange-200 text-[11px] font-semibold border border-orange-500/25 z-10 pointer-events-none shadow-lg">
              <Clock className="w-3 h-3 text-orange-400" />
              <span>
                {language === "ar"
                  ? "إصدارات أسبوعية"
                  : language === "fr"
                  ? "Sorties hebdomadaires"
                  : "Dropping Weekly"}
              </span>
            </div>
          </div>

          {/* Course Content */}
          <div className="p-5 sm:p-6 text-start">
            <h3 className="text-base sm:text-[17px] font-black text-white mb-2 leading-snug group-hover:text-orange-300 transition-colors line-clamp-2">
              {language === "ar"
                ? "وحدات وتدريبات جديدة كل أسبوع"
                : language === "fr"
                ? "Modules & Playbooks Ajoutés Chaque Semaine"
                : "Upcoming Modules Dropping Every Week"}
            </h3>
            <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed line-clamp-3">
              {language === "ar"
                ? "المكتبة لا تتوقف عند 7 وحدات — نضيف كل أسبوع وحدات، قوالب أتمتة، واستراتيجيات ذكاء اصطناعي جديدة مجاناً لجميع الأعضاء."
                : language === "fr"
                ? "La bibliothèque ne s'arrête pas à 7 modules : de nouveaux modules, workflows IA et playbooks clients sont ajoutés chaque semaine sans frais supplémentaires."
                : "The library doesn't stop at 7 modules — fresh AI playbooks, workflows, and new deep-dive modules drop every single week at no extra cost."}
            </p>
          </div>
        </div>

        {/* Bottom Card Footer */}
        <div className="mx-5 sm:mx-6 mb-5 pt-3.5 border-t border-white/[0.07] flex items-center justify-between text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 font-bold text-[11px]">
            <Sparkles className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <span>
              {language === "ar"
                ? "مشمول مجاناً"
                : language === "fr"
                ? "Inclus Gratuitement"
                : "Included Free"}
            </span>
          </span>
          <span className="text-[11px] text-orange-300/80 font-mono px-2 py-0.5 rounded-md bg-orange-500/10 border border-orange-500/20">
            +WEEKLY
          </span>
        </div>
      </div>
    </div>
  );

  const universityPillars = [
    {
      icon: Calendar,
      title:
        language === "ar"
          ? "تحدي الـ 60 يوماً العملي"
          : language === "fr"
          ? "Challenge d'Implémentation 60 Jours"
          : "60-Day Implementation Challenge",
      desc:
        language === "ar"
          ? "خطة عمل يومية محددة تأخذك خطوة بخطوة من الصفر حتى توقيع أول عقد مدفوع مع شركة في المغرب خلال 60 يوماً."
          : "A daily execution roadmap taking you from zero to landing your first paid Moroccan business client within 60 days.",
      badge: language === "ar" ? "التحدي العملي" : "CHALLENGE",
    },
    {
      icon: Layers,
      title:
        language === "ar"
          ? "لوحة تحكم الطالب وتتبع التقدم"
          : language === "fr"
          ? "Tableau de Bord & Suivi LMS"
          : "Student Dashboard & LMS Tracking",
      desc:
        language === "ar"
          ? "تتبع نسبة إنجاز الدروس، محطات التقييم، وتحميل النماذج والعقود الحصرية للوكالات بنقرة واحدة."
          : "Track lesson completion percentages, quiz checkpoints, and download proprietary agency resources.",
      badge: language === "ar" ? "بوابة الطالب" : "STUDENT PORTAL",
    },
    {
      icon: Video,
      title:
        language === "ar"
          ? "المجتمع واللقاءات الأسبوعية المباشرة"
          : language === "fr"
          ? "Communauté & Sessions Live Hebdomadaires"
          : "Community & Weekly Live Sessions",
      desc:
        language === "ar"
          ? "جلسات استراتيجية أسبوعية مباشرة مع سعد لمراجعة العروض، بالإضافة إلى أرشيف كامل لتحليلات الصفقات السابقة."
          : "Weekly live strategy rooms with Saad, plus an on-demand archive of past student deal breakdowns.",
      badge: language === "ar" ? "أرشيف التسجيلات" : "REPLAY VAULT",
    },
  ];

  return (
    <section
      id="university"
      dir={dir}
      className="relative py-16 sm:py-24 lg:py-28 bg-[#050508] text-white overflow-hidden border-t border-white/[0.07]"
    >
      {/* Subtle radiant top hairline separator from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 max-w-2xl h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"
      />
      {/* Glowing Grid + Radiant Top Ambient */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.09)_1px,transparent_1px)] bg-[size:60px_60px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 55% at 50% 15%, #000 20%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 55% at 50% 15%, #000 20%, transparent 90%)",
          }}
        />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[850px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.18)_0%,rgba(245,158,11,0.06)_48%,transparent_75%)] blur-3xl" />
      </div>

      {/* ── SECTION HEADER ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-orange-500/30 mb-5 text-[11px] sm:text-xs font-bold text-orange-300 tracking-wide uppercase backdrop-blur-md"
          >
            <GraduationCap className="w-3.5 h-3.5 text-orange-400" />
            <span>{t("uni_badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-center text-3xl sm:text-4xl md:text-[3.25rem] font-black text-white tracking-[-0.03em] leading-[1.1] mb-4"
          >
            {t("uni_title_1")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
              {t("uni_title_2")}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-center text-sm sm:text-base text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            {t("uni_sub")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-[11px] font-semibold text-zinc-400"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
            <span>
              {isRTL
                ? "7 وحدات أساسية + وحدات جديدة كل أسبوع • مرر الفأرة للإيقاف المؤقت"
                : language === "fr"
                ? "7 Modules + Nouveaux chaque semaine • Survolez une formation pour mettre en pause"
                : "7 Core Modules + New Drops Every Week • Hover over any course to pause"}
            </span>
          </motion.div>
        </div>
      </div>

      {/* ── CONTINUOUS INFINITE DARK VAULT MARQUEE ── */}
      <div className="relative w-full overflow-hidden mb-16 sm:mb-20 py-2 [direction:ltr]">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-r from-[#050508] via-[#050508]/85 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-l from-[#050508] via-[#050508]/85 to-transparent z-20 pointer-events-none" />

        <div className="flex w-max courses-marquee-track hover:[animation-play-state:paused]">
          {renderCourseCards("track1")}
          {renderCourseCards("track2")}
        </div>
      </div>

      {/* ── MODERN 3-PILLAR GLASS BENTO CARDS ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12 sm:mb-14">
          {universityPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group relative rounded-[26px] p-[1px] bg-gradient-to-b from-white/[0.14] via-white/[0.05] to-white/[0.02] hover:from-orange-500/60 hover:via-amber-500/20 hover:to-white/[0.04] transition-all duration-300 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)] hover:-translate-y-1"
              >
                <div className="relative h-full rounded-[25px] bg-gradient-to-b from-[#111119] via-[#0B0B11] to-[#08080D] p-6 sm:p-7 flex flex-col justify-between text-start overflow-hidden">
                  {/* Ambient corner glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-14 -right-14 w-36 h-36 rounded-full bg-orange-500/15 blur-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  {/* Specular top rim */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-white/25 group-hover:via-orange-400/70 to-transparent transition-colors duration-300"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500/25 via-amber-500/10 to-transparent border border-orange-500/35 flex items-center justify-center text-orange-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_25px_-8px_rgba(249,115,22,0.4)] group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/[0.06] text-zinc-200 border border-white/10 font-mono group-hover:border-orange-500/35 group-hover:text-orange-200 transition-colors">
                          {pillar.badge}
                        </span>
                      </div>
                    </div>

                    <h4 className="text-lg font-black text-white mb-2.5 leading-snug tracking-tight group-hover:text-orange-100 transition-colors">
                      {pillar.title}
                    </h4>

                    <p className="text-xs sm:text-[13.5px] text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="inline-flex items-center gap-1.5 text-orange-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span>
                        {language === "ar"
                          ? "مشمول في برنامج V2"
                          : language === "fr"
                          ? "Inclus dans le programme V2"
                          : "Included with V2 Program"}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] font-black text-zinc-600 group-hover:text-orange-400/80 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Compact Verified Certificate Bonus Strip (Replaces standalone section) */}
        <div className="mb-10 sm:mb-12 rounded-2xl bg-white/[0.03] border border-emerald-500/25 px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 shrink-0">
              <Award className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-black text-white">
                {language === "ar"
                  ? "شهادة نجاح معتمدة مشمولة عند إتمام تحدي الـ 60 يوماً"
                  : language === "fr"
                  ? "Certificat Officiel Vérifié inclus à la fin du Challenge 60 Jours"
                  : "Verified Eensell Certificate included upon completing the 60-Day Challenge"}
              </p>
              <p className="text-[11px] text-zinc-400 font-medium">
                {language === "ar"
                  ? "قابلة للتحقق رسمياً عبر eensell.com/verify لتعزيز مصداقيتك أمام الشركات المغربية."
                  : language === "fr"
                  ? "Vérifiable en ligne sur eensell.com/verify pour renforcer votre crédibilité B2B."
                  : "Publicly verifiable on eensell.com/verify to boost your B2B agency credibility."}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-mono font-bold text-emerald-300 shrink-0">
            VERIFIED • 2026
          </span>
        </div>

        {/* Luminous Glowing CTA Pill (Echoing Hero) */}
        <div className="text-center">
          <div className="relative inline-block w-full sm:w-auto group">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 opacity-50 blur-xl group-hover:opacity-85 transition-opacity duration-300"
            />
            <Link href="/sign-up" className="relative block w-full sm:w-auto">
              <span className="relative inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-13 py-3 px-6 sm:px-10 rounded-full bg-gradient-to-r from-[#FF8A5B] via-[#F97316] to-[#FFB347] text-white text-xs sm:text-sm font-black tracking-tight border border-white/35 shadow-[0_0_30px_rgba(249,115,22,0.55),inset_0_1px_12px_rgba(255,255,255,0.4)] hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 text-center">
                <span>
                  {language === "ar"
                    ? "افتح الوحدات الـ 7 + التحديثات الأسبوعية مع Eensell V2 — 499 درهم"
                    : language === "fr"
                    ? "Débloquer les 7 Modules + Ajouts Hebdo avec Eensell V2 — 499 MAD"
                    : "Unlock All 7 Modules + Weekly Drops with Eensell V2 — 499 MAD"}
                </span>
                <ChevronRight
                  className={`w-4 h-4 stroke-[3] transition-transform duration-200 ${
                    isRTL
                      ? "rotate-180 group-hover:-translate-x-0.5"
                      : "group-hover:translate-x-0.5"
                  }`}
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
