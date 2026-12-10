"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { Hourglass, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export function MotivationSection() {
  const { dir, language, isRTL } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.97, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.7, 1]);

  return (
    <section
      ref={containerRef}
      dir={dir}
      className="relative py-22 sm:py-32 bg-[#FAFAFB] text-zinc-950 overflow-hidden"
    >
      {/* Subtle porcelain architectural grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 65% at 50% 50%, #000 20%, transparent 95%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 65% at 50% 50%, #000 20%, transparent 95%)",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.09)_0%,rgba(251,191,36,0.04)_45%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Minimalist Hourglass Emblem */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-14 h-14 rounded-2xl bg-[#09090D] border border-orange-500/35 flex items-center justify-center mb-6 shadow-[0_14px_35px_-10px_rgba(249,115,22,0.35)]"
          >
            <Hourglass className="w-6 h-6 text-orange-400" />
          </motion.div>

          {/* Section Sub-badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/90 text-[11px] sm:text-xs font-bold text-zinc-800 tracking-wide uppercase mb-5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>
              {language === "ar"
                ? "فرصة 2026 الذهبية بالمغرب"
                : language === "fr"
                ? "L'Opportunité Clé 2026 au Maroc"
                : "The 2026 Window of Opportunity"}
            </span>
          </div>

          {/* Monumental Display Headline */}
          <motion.h2
            style={{ scale, opacity }}
            className="text-center text-3xl sm:text-5xl md:text-[3.5rem] font-black text-zinc-950 tracking-[-0.035em] leading-[1.1] mb-10 max-w-4xl text-balance"
          >
            {language === "ar" ? (
              <>
                ثورة الذكاء الاصطناعي بالمغرب تحدث الآن.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#D97706]">
                  هل ستكتفي بالمشاهدة أم ستبني مشروعك؟
                </span>
              </>
            ) : language === "fr" ? (
              <>
                La Vague IA au Maroc Se Joue Maintenant.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#D97706]">
                  Allez-Vous Regarder ou Bâtir ?
                </span>
              </>
            ) : (
              <>
                The Moroccan AI Goldrush Is Happening Right Now.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#D97706]">
                  Will You Watch Or Will You Build?
                </span>
              </>
            )}
          </motion.h2>

          {/* Editorial Manifesto Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="relative w-full max-w-3xl rounded-[30px] p-[1.5px] bg-gradient-to-b from-orange-300/60 via-zinc-200/80 to-zinc-200/50 shadow-[0_28px_80px_-20px_rgba(9,9,11,0.12)]"
          >
            <div className="relative rounded-[28.5px] bg-white p-7 sm:p-11 text-start space-y-6 overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-orange-400/70 to-transparent"
              />
              <p className="text-sm sm:text-base md:text-[17px] text-zinc-600 font-medium leading-relaxed">
                {language === "ar"
                  ? "كل تحول تكنولوجي كبير يفتح نافذة زمنية مدتها 18 شهراً تتساوى فيها الفرص للجميع. الشركات التي تتردد ستتراجع، بينما الشباب الذين يسبقون بتعلم الأتمتة يسيطرون على السوق المحلي بالكامل."
                  : language === "fr"
                  ? "Chaque tournant technologique ouvre une fenêtre de 18 mois où les cartes sont redistribuées. Les entreprises hésitantes perdent du terrain, tandis que les fondateurs qui maîtrisent l'automatisation s'emparent du marché local."
                  : "Every major shift in business creates a brief 18-month window where the playing field is completely leveled. The businesses that hesitate get left behind, while those who adopt automation early capture the entire local market."}
              </p>

              {/* High-Contrast Dark Obsidian Pull-Quote Card */}
              <div className="relative rounded-[22px] p-[1.5px] bg-gradient-to-br from-orange-500/55 via-zinc-800 to-zinc-900 shadow-[0_20px_50px_-15px_rgba(9,9,11,0.3)]">
                <div className="relative p-5.5 sm:p-6.5 rounded-[20.5px] bg-gradient-to-br from-[#13131D] via-[#0A0A10] to-[#08080D] text-white font-bold text-sm sm:text-[15.5px] leading-relaxed overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-orange-500/20 blur-3xl"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-4 ltr:left-0 rtl:right-0 w-1 rounded-full bg-gradient-to-b from-orange-400 via-amber-400 to-orange-600"
                  />
                  <span className="relative z-10">
                    {language === "ar"
                      ? "«في المغرب حالياً، الأطباء والمحامون وشركات العقار وكراء السيارات يملكون ميزانيات جاهزة — لكن ليس لديهم أي وقت للرد على مئات الرسائل. نظام واتساب ذكي واحد يحل أكبر مشكلة تؤرقهم.»"
                      : language === "fr"
                      ? "« Au Maroc aujourd'hui, les médecins, avocats, agences et commerces ont du budget — mais zéro temps pour traiter les leads. Un seul système WhatsApp autonome résout leur plus gros point de douleur. »"
                      : "“In Morocco right now, doctors, lawyers, auto dealers, and real estate developers have budget — but zero time to answer leads. A single automated WhatsApp and Email system solves their #1 pain point.”"}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-zinc-600 font-medium leading-relaxed">
                {language === "ar"
                  ? "لست بحاجة لأن تكون مبرمجاً، ولست بحاجة لرأس مال كبير. تحتاج فقط إلى الأدوات الصحيحة الموحدة، نصوص التواصل المجربة بالدارجة، والانضباط لتنفيذ خطة الـ 60 يوماً."
                  : language === "fr"
                  ? "Vous n'avez pas besoin de savoir coder ni de lever des fonds. Vous avez simplement besoin des bons outils intégrés, de scripts prouvés en Darija et de la discipline d'exécuter pendant 60 jours."
                  : "You do not need to be a programmer. You do not need to raise venture capital. You simply need the proven workspace tools, the localized Darija scripts, and the discipline to execute for 60 days."}
              </p>

              <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-100">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-50 border border-zinc-200/80 text-xs font-semibold text-zinc-600">
                  <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                  <span>
                    {language === "ar"
                      ? "+1,370 مؤسس ورائد أعمال مغربي في مجتمعنا"
                      : language === "fr"
                      ? "1 370+ fondateurs marocains dans notre réseau"
                      : "1,370+ Moroccan founders in our network"}
                  </span>
                </div>

                <Link href="/sign-up" className="group">
                  <span className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold shadow-[0_10px_25px_-8px_rgba(9,9,11,0.4)] hover:-translate-y-0.5 transition-all">
                    <span>
                      {language === "ar"
                        ? "ابدأ رحلة وكالتك الآن"
                        : language === "fr"
                        ? "Démarrer Votre Agence"
                        : "Start Your Agency Journey"}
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
      </div>
    </section>
  );
}
