"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { type Language } from "@/lib/translations";

const LANGUAGES: { code: Language; label: string; short: string }[] = [
  { code: "ar", label: "العربية", short: "AR" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "en", label: "English", short: "EN" },
];

export function Navbar({ hideLinks: _hideLinks }: { hideLinks?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const { t, dir, language, setLanguage } = useLanguage();
  const pathname = usePathname();

  const isDarkHeroTop = pathname === "/" && !scrolled;

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isNowScrolled = latest > 24;
    if (isNowScrolled !== scrolled) {
      setScrolled(isNowScrolled);
    }
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      dir={dir}
      className="fixed top-0 inset-x-0 z-50 pointer-events-none"
    >
      <div
        className={`mx-auto transition-all duration-300 ease-out pointer-events-auto ${
          scrolled
            ? "max-w-5xl px-4 sm:px-6 pt-3"
            : "max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-300 ease-out ${
            scrolled
              ? "h-14 px-4 sm:px-5 rounded-full bg-white/88 backdrop-blur-2xl border border-zinc-200/85 shadow-[0_8px_30px_rgba(9,9,11,0.08)]"
              : isDarkHeroTop
              ? "h-14 sm:h-16 px-3 sm:px-4 rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/[0.08]"
              : "h-14 sm:h-16 px-2 sm:px-3 rounded-full bg-transparent border border-transparent"
          }`}
        >
          {/* Minimalist Brand Logo */}
          <Link
            href="/"
            aria-label="Eensell University Home"
            className="flex items-center shrink-0 transition-opacity duration-200 hover:opacity-80"
          >
            <Image
              src="/logo2-cropped-black.webp"
              alt="Eensell University"
              width={376}
              height={106}
              priority
              className={`h-7 sm:h-8 w-auto object-contain transition-all duration-300 ${
                isDarkHeroTop ? "brightness-0 invert" : ""
              }`}
            />
          </Link>

          {/* Right Controls: Language Toggle + Login + Sign Up */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Compact Language Toggle */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-label="Change Language"
                aria-expanded={langOpen}
                className={`inline-flex items-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                  isDarkHeroTop
                    ? "border-white/15 bg-white/[0.05] text-zinc-200 hover:bg-white/10 hover:text-white"
                    : "border-zinc-200/90 bg-zinc-50/80 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                <Globe className="w-3.5 h-3.5 opacity-80" />
                <span>{language}</span>
                <ChevronDown
                  className={`w-3 h-3 opacity-70 transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute top-full mt-2 ltr:right-0 rtl:left-0 w-32 rounded-2xl p-1.5 border shadow-2xl backdrop-blur-2xl z-50 flex flex-col gap-0.5 ${
                      isDarkHeroTop
                        ? "bg-zinc-950/95 border-white/15 text-white"
                        : "bg-white/95 border-zinc-200/90 text-zinc-900"
                    }`}
                  >
                    {LANGUAGES.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLanguage(item.code);
                          setLangOpen(false);
                        }}
                        className={`flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          language === item.code
                            ? "bg-orange-500/15 text-orange-500 font-bold"
                            : isDarkHeroTop
                            ? "text-zinc-300 hover:bg-white/10 hover:text-white"
                            : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-[10px] font-mono opacity-60">{item.short}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Login Button */}
            <Link
              href="/sign-in"
              className={`inline-flex items-center justify-center h-9 sm:h-10 px-3 sm:px-4 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap ${
                isDarkHeroTop
                  ? "text-zinc-300 hover:text-white hover:bg-white/[0.08]"
                  : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-950/[0.04]"
              }`}
            >
              {t("nav_signIn")}
            </Link>

            {/* Sign Up Button — Orange Glowing Pill */}
            <div className="relative group">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 opacity-55 blur-md group-hover:opacity-90 transition-opacity duration-300"
              />
              <Link
                href="/sign-up"
                className="relative inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-4 sm:px-5 rounded-full text-xs sm:text-[13px] font-bold text-white bg-gradient-to-r from-[#FF8A5B] via-[#F97316] to-[#FFB347] border border-white/35 shadow-[0_0_24px_rgba(249,115,22,0.55),inset_0_1px_10px_rgba(255,255,255,0.4)] hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 whitespace-nowrap overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <span className="relative z-10 drop-shadow-xs">{t("nav_signUp")}</span>
                <ArrowRight className="relative z-10 w-3.5 h-3.5 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
