"use client";

import { Star, Check, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { type TranslationKey } from "@/lib/translations";

export function SocialProofSection() {
  const { t, dir, isRTL } = useLanguage();

  const testimonials = [
    { nameKey: "social_t1_name", roleKey: "social_t1_role", incomeKey: "social_t1_income", contentKey: "social_t1_content", initials: "AM" },
    { nameKey: "social_t2_name", roleKey: "social_t2_role", incomeKey: "social_t2_income", contentKey: "social_t2_content", initials: "YB" },
    { nameKey: "social_t3_name", roleKey: "social_t3_role", incomeKey: "social_t3_income", contentKey: "social_t3_content", initials: "OT" },
    { nameKey: "social_t4_name", roleKey: "social_t4_role", incomeKey: "social_t4_income", contentKey: "social_t4_content", initials: "SK" },
    { nameKey: "social_t5_name", roleKey: "social_t5_role", incomeKey: "social_t5_income", contentKey: "social_t5_content", initials: "MR" },
    { nameKey: "social_t6_name", roleKey: "social_t6_role", incomeKey: "social_t6_income", contentKey: "social_t6_content", initials: "HL" },
    { nameKey: "social_t7_name", roleKey: "social_t7_role", incomeKey: "social_t7_income", contentKey: "social_t7_content", initials: "KD" },
    { nameKey: "social_t8_name", roleKey: "social_t8_role", incomeKey: "social_t8_income", contentKey: "social_t8_content", initials: "NB" },
  ];

  const avatars = [
    { initial: "A", bg: "from-orange-500 to-amber-600" },
    { initial: "Y", bg: "from-zinc-700 to-zinc-900" },
    { initial: "O", bg: "from-amber-500 to-orange-600" },
    { initial: "S", bg: "from-slate-700 to-slate-900" },
    { initial: "M", bg: "from-orange-600 to-rose-600" },
  ];

  return (
    <section
      dir={dir}
      className="relative py-22 sm:py-32 bg-[#050508] text-white overflow-hidden"
    >
      {/* Glowing dark grid + ember aura matching Hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.08)_1px,transparent_1px)] bg-[size:60px_60px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 65% at 50% 25%, #000 20%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 65% at 50% 25%, #000 20%, transparent 90%)",
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[880px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.16)_0%,rgba(245,158,11,0.05)_50%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10">
        {/* Header */}
        <div className="text-center flex flex-col items-center mb-14 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center mb-5"
          >
            <div dir="ltr" className="flex items-center -space-x-2 mb-3.5">
              {avatars.map((item, i) => (
                <div
                  key={i}
                  className={`w-10 h-10 rounded-full ring-2 ring-[#050508] border border-white/25 bg-gradient-to-br ${item.bg} flex items-center justify-center text-xs font-black text-white shadow-md select-none`}
                >
                  {item.initial}
                </div>
              ))}
              <div className="w-10 h-10 rounded-full ring-2 ring-[#050508] border border-orange-400/40 bg-orange-500/20 text-orange-300 flex items-center justify-center text-[10px] font-black select-none">
                +1.3k
              </div>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/[0.05] px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
              <div className="flex items-center gap-0.5 text-orange-400">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-orange-400 text-orange-400 drop-shadow-[0_0_6px_rgba(249,115,22,0.7)]"
                  />
                ))}
              </div>
              <span dir="ltr" className="font-black text-xs text-white tabular-nums">
                4.9 / 5.0
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-center text-3xl sm:text-4xl md:text-[3.25rem] font-black text-white mb-4 tracking-[-0.03em] leading-[1.1]"
          >
            {t("social_title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-center text-sm sm:text-base md:text-lg text-zinc-400 max-w-2xl font-medium"
          >
            {t("social_sub")}
          </motion.p>
        </div>

        {/* ── FEATURED VIDEO CASE STUDY (Radiant Hero-Matched Bezel) ── */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20">
          {/* Video Player */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-orange-500/25 via-amber-400/10 to-transparent blur-3xl rounded-full"
            />

            <div className="relative z-10 p-[3px] rounded-[26px] bg-gradient-to-b from-[#FF6B4A] via-[#F97316]/55 to-white/[0.08] shadow-[0_-6px_45px_-12px_rgba(249,115,22,0.45),0_30px_80px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-video rounded-[23px] bg-black overflow-hidden">
                <video
                  src="/FEEDBACK1.mp4"
                  poster="/images/confident_thumbnail_cinematic.webp"
                  preload="none"
                  controls
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Featured Quote Text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="lg:col-span-5 flex flex-col justify-center text-start"
          >
            <div className="flex gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-orange-400 text-orange-400 drop-shadow-[0_0_8px_rgba(249,115,22,0.65)]"
                />
              ))}
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white mb-7 leading-[1.3] tracking-tight">
              “{t("social_featured_quote" as TranslationKey)}”
            </h3>

            <div className="flex items-center gap-4 pt-6 border-t border-white/10">
              <div className="relative w-13 h-13 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center font-black text-sm shadow-[0_0_24px_rgba(249,115,22,0.4)] shrink-0 select-none">
                <span>YB</span>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#050508] flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                </span>
              </div>
              <div>
                <p className="font-black text-white text-base flex items-center gap-1.5">
                  <span>{t("social_featured_name" as TranslationKey)}</span>
                  <BadgeCheck className="w-4 h-4 text-orange-400 shrink-0" />
                </p>
                <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mt-0.5">
                  {t("social_featured_badge" as TranslationKey)}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── DARK GLASS GLOWING TESTIMONIAL MARQUEE ── */}
      <div className="relative w-full overflow-hidden pb-6 pt-8 border-t border-white/[0.07]">
        <p className="text-center text-[11px] font-extrabold text-zinc-500 uppercase tracking-[0.18em] mb-8">
          {isRTL ? "المزيد من قصص النجاح في مجتمعنا" : "MORE SUCCESS STORIES FROM OUR COMMUNITY"}
        </p>

        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-[#050508] via-[#050508]/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-[#050508] via-[#050508]/80 to-transparent z-20 pointer-events-none" />

        <div className="[direction:ltr]">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 60 }}
            style={{ willChange: "transform" }}
            className="flex w-max hover:[animation-play-state:paused]"
          >
            {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map(
              (test, idx) => (
                <div
                  key={idx}
                  dir={dir}
                  className="min-w-[335px] max-w-[370px] mx-3.5 p-[1px] rounded-[28px] bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-white/[0.02] hover:from-orange-500/55 hover:via-amber-500/20 hover:to-white/[0.05] shadow-[0_22px_55px_-12px_rgba(0,0,0,0.65)] hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="h-full p-6 sm:p-7 rounded-[27px] bg-gradient-to-b from-[#12121B] via-[#0B0B11] to-[#08080D] flex flex-col relative overflow-hidden text-start">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-14 -right-14 w-32 h-32 rounded-full bg-orange-500/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-white/20 group-hover:via-orange-400/80 to-transparent transition-colors" />

                    <div className="flex items-center justify-between gap-2 mb-5 relative z-10">
                      <span className="text-orange-300 font-bold text-xs bg-orange-500/12 px-3.5 py-1.5 rounded-full w-fit border border-orange-500/30 inline-flex items-center gap-2 shadow-[0_0_20px_-6px_rgba(249,115,22,0.45)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                        {t(test.incomeKey as TranslationKey)}
                      </span>
                      <div className="flex items-center gap-0.5 text-orange-400/90">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3 h-3 fill-orange-400 text-orange-400" />
                        ))}
                      </div>
                    </div>

                    <p className="relative z-10 text-zinc-200 leading-relaxed text-[14.5px] font-medium flex-1 mb-6">
                      “{t(test.contentKey as TranslationKey)}”
                    </p>

                    <div className="relative z-10 flex items-center gap-3.5 mt-auto pt-4 border-t border-white/[0.08]">
                      <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500/20 to-white/[0.04] border border-white/12 flex items-center justify-center shrink-0 select-none shadow-inner">
                        <span className="font-black text-xs tracking-wider text-orange-300">
                          {test.initials}
                        </span>
                        <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0B0B11] flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-white text-sm flex items-center gap-1.5 truncate">
                          <span>{t(test.nameKey as TranslationKey)}</span>
                          <BadgeCheck className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                        </h4>
                        <p className="text-xs text-zinc-400 font-medium mt-0.5 truncate">
                          {t(test.roleKey as TranslationKey)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
