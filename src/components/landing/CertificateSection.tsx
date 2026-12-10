"use client";

import Image from "next/image";
import { Award, CheckCircle2, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { type TranslationKey } from "@/lib/translations";

export function CertificateSection() {
  const { t, dir } = useLanguage();

  const features = ["cert_feat_1", "cert_feat_2", "cert_feat_3"];

  return (
    <section
      dir={dir}
      className="relative py-22 sm:py-32 bg-[#050508] text-white overflow-hidden"
    >
      {/* Subtle museum spotlight + grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.07)_1px,transparent_1px)] bg-[size:60px_60px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 65% at 70% 50%, #000 15%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 70% 50%, #000 15%, transparent 90%)",
          }}
        />
        <div className="absolute top-1/2 ltr:right-1/4 rtl:left-1/4 -translate-y-1/2 w-[600px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.22)_0%,rgba(245,158,11,0.08)_45%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col text-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-orange-500/30 text-orange-300 font-bold text-[11px] sm:text-xs uppercase tracking-wider w-fit mb-6 backdrop-blur-md">
              <Award className="w-3.5 h-3.5 text-orange-400" />
              <span>EENSELL VERIFIED CREDENTIAL</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-black text-white mb-5 tracking-[-0.03em] leading-[1.12]">
              {t("cert_title")}
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-zinc-400 mb-9 leading-relaxed font-medium">
              {t("cert_sub")}
            </p>

            <ul className="space-y-3.5">
              {features.map((featKey, idx) => (
                <li
                  key={idx}
                  className="group relative rounded-2xl p-[1px] bg-gradient-to-r from-white/[0.12] via-white/[0.05] to-transparent hover:from-orange-500/50 hover:via-amber-500/20 transition-all duration-300"
                >
                  <div className="flex items-center gap-3.5 p-4 rounded-[15px] bg-gradient-to-r from-[#12121A] to-[#0A0A0F] relative overflow-hidden">
                    <div className="w-9 h-9 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center shrink-0 text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-[0_0_20px_-6px_rgba(249,115,22,0.45)]">
                      <CheckCircle2 className="w-4.5 h-4.5" />
                    </div>
                    <span className="flex-1 text-zinc-100 text-xs sm:text-sm font-semibold leading-relaxed">
                      {t(featKey as TranslationKey)}
                    </span>
                    <span className="font-mono text-[10px] font-black text-zinc-600 group-hover:text-orange-400/80 transition-colors shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Museum Pedestal Certificate Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="lg:col-span-6 relative group"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-tr from-orange-500/25 via-amber-400/15 to-transparent blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
            />

            <div className="relative rounded-[26px] p-[2.5px] bg-gradient-to-b from-[#FF6B4A] via-[#F97316]/50 to-white/10 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.9)]">
              <div className="relative rounded-[23.5px] bg-[#0B0B10] p-3 sm:p-4 overflow-hidden">
                <div className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden bg-zinc-950 ring-1 ring-white/10">
                  <Image
                    src="/certificate.webp"
                    alt="Certificate of Success"
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Minimalist Verified Credential Footer Strip */}
                <div className="mt-3 px-2 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-orange-300 font-bold">
                    <BadgeCheck className="w-3.5 h-3.5 text-orange-400" />
                    <span>VERIFIED BY EENSELL.COM/VERIFY</span>
                  </span>
                  <span className="text-zinc-500">ID • 2026</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
