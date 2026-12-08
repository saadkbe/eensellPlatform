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
      image: "/modules/mod13_video.webp",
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
    {
      code: "M8",
      title: t("uni_m8_title"),
      desc: t("uni_m8_desc"),
      image: "/modules/mod15_money.webp",
      lessons: t("uni_m8_lessons"),
      tag: t("uni_m8_tag"),
    },
    {
      code: "M9",
      title: t("uni_m9_title"),
      desc: t("uni_m9_desc"),
      image: "/modules/mod18_prompt.webp",
      lessons: t("uni_m9_lessons"),
      tag: t("uni_m9_tag"),
    },
  ];

  const displayCourses = [...courses, ...courses];

  const renderCourseCards = (trackPrefix: string) => (
    <div className="flex shrink-0 items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6">
      {displayCourses.map((course, idx) => (
        <div
          key={`${trackPrefix}-${idx}`}
          dir={dir}
          className="w-[280px] sm:w-[320px] md:w-[340px] shrink-0 rounded-3xl bg-[#0B0B10] border border-white/[0.09] hover:border-orange-500/45 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_24px_60px_-10px_rgba(249,115,22,0.22)] transition-all duration-300 flex flex-col justify-between overflow-hidden group select-none cursor-pointer relative"
        >
          {/* Radiant top edge accent on hover */}
          <span
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
          />

          <div>
            {/* 1:1 Uncropped Artwork Showcase */}
            <div className="relative aspect-square w-full overflow-hidden bg-[#060609] border-b border-white/[0.07]">
              <Image
                src={course.image}
                alt={course.title}
                fill
                sizes="(max-width: 640px) 280px, 340px"
                className="object-contain p-2.5 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B10] via-transparent to-black/20 pointer-events-none" />

              {/* Top Badges */}
              <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none z-10">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-orange-500/90 text-white font-mono shadow-[0_0_16px_rgba(249,115,22,0.5)]">
                  {course.code}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/75 backdrop-blur-md text-zinc-200 border border-white/15">
                  {course.tag}
                </span>
              </div>

              {/* Bottom Duration Pill */}
              <div className="absolute bottom-3 ltr:left-3 rtl:right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-zinc-200 text-[11px] font-semibold border border-white/10 z-10 pointer-events-none">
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
          <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-orange-400 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{language === "ar" ? "وصول كامل" : "Full Access"}</span>
            </span>
            <span className="text-[11px] text-zinc-500 group-hover:text-zinc-200 transition-colors font-mono">
              V2.0
            </span>
          </div>
        </div>
      ))}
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
          ? "خطة عمل يومية محددة تأخذك خطوة بخطوة من الصفر حتى توقيع أول عقد B2B مدفوع في المغرب خلال 60 يوماً."
          : "A daily execution roadmap taking you from zero to landing your first paid Moroccan B2B retainer within 60 days.",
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
      className="relative py-22 sm:py-32 bg-[#050508] text-white overflow-hidden"
    >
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
                ? "تصفح المكتبة بالكامل • مرر الفأرة للإيقاف المؤقت"
                : language === "fr"
                ? "Bibliothèque complète • Survolez une formation pour mettre en pause"
                : "Continuous AI Library • Hover over any course to pause"}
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

      {/* ── UNIFIED 3-PILLAR ARCHITECTURAL DARK DOCK ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-white/[0.03] border border-white/[0.09] backdrop-blur-md overflow-hidden mb-12 sm:mb-14">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:rtl:divide-x-reverse divide-white/[0.08]">
            {universityPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 sm:p-7 flex flex-col justify-between text-start hover:bg-white/[0.03] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/[0.06] text-zinc-300 border border-white/10 font-mono">
                        {pillar.badge}
                      </span>
                    </div>

                    <h4 className="text-base font-black text-white mb-2 leading-snug">
                      {pillar.title}
                    </h4>

                    <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-white/[0.07] flex items-center gap-1.5 text-[11px] font-bold text-orange-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>
                      {language === "ar"
                        ? "مشمول في برنامج V2"
                        : language === "fr"
                        ? "Inclus dans le programme V2"
                        : "Included with V2 Program"}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Luminous Glowing CTA Pill (Echoing Hero) */}
        <div className="text-center">
          <div className="relative inline-block group">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 opacity-50 blur-xl group-hover:opacity-85 transition-opacity duration-300"
            />
            <Link href="/sign-up" className="relative block">
              <span className="relative inline-flex items-center justify-center gap-2 h-13 px-8 sm:px-10 rounded-full bg-gradient-to-r from-[#FF8A5B] via-[#F97316] to-[#FFB347] text-white text-xs sm:text-sm font-black tracking-tight border border-white/35 shadow-[0_0_30px_rgba(249,115,22,0.55),inset_0_1px_12px_rgba(255,255,255,0.4)] hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200">
                <span>
                  {language === "ar"
                    ? "افتح جميع الوحدات الـ 9 مع Eensell V2 — 499 درهم"
                    : language === "fr"
                    ? "Débloquer les 9 Modules avec Eensell V2 — 499 MAD"
                    : "Unlock All 9 Modules with Eensell V2 — 499 MAD"}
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
