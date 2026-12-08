"use client";

import { Sparkles, TrendingUp, ArrowUpRight, Flame } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function OpportunitySection() {
  const { dir, t } = useLanguage();

  const stats = [
    {
      value: t("opp_v2_stat1_val"),
      label: t("opp_v2_stat1_label"),
      sub: t("opp_v2_stat1_sub"),
      featured: false,
      bar: false,
    },
    {
      value: t("opp_v2_stat2_val"),
      label: t("opp_v2_stat2_label"),
      sub: t("opp_v2_stat2_sub"),
      featured: true,
      bar: false,
    },
    {
      value: t("opp_v2_stat3_val"),
      label: t("opp_v2_stat3_label"),
      sub: t("opp_v2_stat3_sub"),
      featured: false,
      bar: true,
    },
    {
      value: t("opp_v2_stat4_val"),
      label: t("opp_v2_stat4_label"),
      sub: t("opp_v2_stat4_sub"),
      featured: false,
      bar: false,
    },
  ];

  return (
    <section
      dir={dir}
      className="relative py-22 sm:py-32 bg-white text-zinc-950 overflow-hidden"
    >
      {/* Subtle architectural grid & warm editorial wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 70% at 70% 50%, #000 20%, transparent 95%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 70% 50%, #000 20%, transparent 95%)",
          }}
        />
        <div className="absolute top-1/3 right-1/4 w-[620px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.09)_0%,rgba(251,191,36,0.04)_45%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6 space-y-6 text-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-50 border border-zinc-200/90 shadow-2xs text-[11px] sm:text-xs font-bold text-zinc-800 tracking-wide uppercase"
            >
              <TrendingUp className="w-3.5 h-3.5 text-orange-500" />
              <span>{t("opp_v2_badge")}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-3xl sm:text-4xl md:text-[3.1rem] font-black text-zinc-950 tracking-[-0.03em] leading-[1.12]"
            >
              {t("opp_v2_title_1")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#D97706]">
                {t("opp_v2_title_2")}
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.14 }}
              className="text-base sm:text-[17px] text-zinc-600 font-medium leading-relaxed"
            >
              {t("opp_v2_p1")}
            </motion.p>

            {/* High-Contrast Dark Obsidian Thesis Callout */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative rounded-2xl p-5 sm:p-6 bg-[#09090D] text-white border border-zinc-800 shadow-[0_20px_50px_-15px_rgba(9,9,11,0.28)] overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-orange-500 via-amber-400 to-transparent"
              />
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-orange-400 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t("opp_v2_badge")}</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-medium">
                {t("opp_v2_p2")}
              </p>
            </motion.div>
          </div>

          {/* Right Creative Asymmetric Data Bento */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className={`relative rounded-3xl p-6 text-start flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                  stat.featured
                    ? "bg-[#09090D] text-white border border-orange-500/40 shadow-[0_24px_60px_-15px_rgba(249,115,22,0.28)]"
                    : "bg-[#FAFAFB] text-zinc-950 border border-zinc-200/90 shadow-[0_4px_20px_rgba(9,9,11,0.03)] hover:border-zinc-300 hover:bg-white"
                }`}
              >
                {stat.featured && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#FF6B4A] via-amber-400 to-[#F97316]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-orange-500/20 blur-2xl"
                    />
                  </>
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    {stat.featured ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-[10px] font-bold text-orange-300">
                        <Flame className="w-3 h-3" />
                        <span>HIGH TICKET</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                        0{idx + 1} / DATA
                      </span>
                    )}
                    <ArrowUpRight
                      className={`w-4 h-4 ${
                        stat.featured ? "text-orange-400" : "text-zinc-400"
                      }`}
                    />
                  </div>

                  <div
                    dir="ltr"
                    className={`text-2xl sm:text-[1.95rem] font-black tracking-tight tabular-nums leading-none mb-3 rtl:text-right ${
                      stat.featured
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400"
                        : "text-zinc-950"
                    }`}
                  >
                    {stat.value}
                  </div>

                  {stat.bar && (
                    <div
                      dir="ltr"
                      className="w-full h-1.5 rounded-full bg-zinc-200 overflow-hidden mb-3"
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "84.6%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                      />
                    </div>
                  )}

                  <h4
                    className={`text-sm font-bold mb-1 ${
                      stat.featured ? "text-white" : "text-zinc-900"
                    }`}
                  >
                    {stat.label}
                  </h4>
                  <p
                    className={`text-xs leading-relaxed ${
                      stat.featured ? "text-zinc-400" : "text-zinc-500"
                    }`}
                  >
                    {stat.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
