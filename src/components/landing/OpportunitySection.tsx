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
              className="relative rounded-[24px] p-[1.5px] bg-gradient-to-br from-orange-500/55 via-zinc-800 to-zinc-900 shadow-[0_24px_60px_-16px_rgba(9,9,11,0.32)]"
            >
              <div className="relative rounded-[22.5px] p-5.5 sm:p-6.5 bg-gradient-to-br from-[#12121A] via-[#0A0A0F] to-[#08080C] text-white overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 -right-14 w-40 h-40 rounded-full bg-orange-500/20 blur-3xl"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-orange-400/70 to-transparent"
                />
                <div className="relative z-10 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-[10.5px] font-extrabold uppercase tracking-wider text-orange-300 mb-3">
                  <Sparkles className="w-3 h-3 text-orange-400" />
                  <span>{t("opp_v2_badge")}</span>
                </div>
                <p className="relative z-10 text-xs sm:text-[14px] text-zinc-200 leading-relaxed font-medium">
                  {t("opp_v2_p2")}
                </p>
              </div>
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
                className={`group relative rounded-[26px] p-[1.5px] transition-all duration-300 hover:-translate-y-1 ${
                  stat.featured
                    ? "bg-gradient-to-b from-[#FF6B4A] via-orange-500/50 to-zinc-800 shadow-[0_26px_65px_-16px_rgba(249,115,22,0.34)]"
                    : "bg-gradient-to-b from-zinc-200/95 via-zinc-200/70 to-zinc-200/50 hover:from-orange-300/80 hover:via-zinc-200/80 hover:to-zinc-200/60 shadow-[0_6px_24px_-8px_rgba(9,9,11,0.06)] hover:shadow-[0_18px_40px_-14px_rgba(9,9,11,0.12)]"
                }`}
              >
                <div
                  className={`relative h-full rounded-[24.5px] p-6 text-start flex flex-col justify-between overflow-hidden ${
                    stat.featured
                      ? "bg-gradient-to-b from-[#14141F] via-[#0B0B11] to-[#08080D] text-white"
                      : "bg-white text-zinc-950"
                  }`}
                >
                  {stat.featured ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-orange-300/80 to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-orange-500/25 blur-3xl"
                      />
                    </>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-orange-500/[0.06] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      {stat.featured ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/35 text-[10px] font-extrabold text-orange-300 tracking-wider">
                          <Flame className="w-3 h-3 fill-orange-400 text-orange-400" />
                          <span>HIGH TICKET</span>
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-zinc-100/90 border border-zinc-200/80 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                          0{idx + 1} / DATA
                        </span>
                      )}
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          stat.featured
                            ? "bg-white/[0.07] text-orange-400 border border-white/10"
                            : "bg-zinc-100 text-zinc-500 group-hover:bg-orange-50 group-hover:text-orange-600"
                        }`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div
                      dir="ltr"
                      className={`text-2xl sm:text-[2rem] font-black tracking-tight tabular-nums leading-none mb-3.5 rtl:text-right ${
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
                        className="w-full h-2 rounded-full bg-zinc-100 border border-zinc-200/70 overflow-hidden mb-3.5 p-[1px]"
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "84.6%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-400"
                        />
                      </div>
                    )}

                    <h4
                      className={`text-sm font-black mb-1.5 tracking-tight ${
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
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
