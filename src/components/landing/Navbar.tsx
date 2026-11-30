"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Menu,
  X,
  Sparkles,
  LogIn,
  Globe,
  Laptop,
  GraduationCap,
  MessageSquareQuote,
  HelpCircle,
  Mail,
  ChevronDown,
} from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { Language } from "@/lib/translations";

export function Navbar({ hideLinks = false }: { hideLinks?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const { t, language, setLanguage, dir, isRTL } = useLanguage();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
    // Auto close open menus on scroll
    if (latest > 50 && mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  });

  // Close menus on Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setLangMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Compute anchor href: if on home page, use hash; if on other page, prefix with "/"
  const getHref = (hash: string) => (pathname === "/" ? hash : `/${hash}`);

  const priceText = language === "ar" ? "499 درهم" : "499 MAD";
  const lifetimeText =
    language === "ar"
      ? "وصول دائم"
      : language === "fr"
      ? "Accès à vie"
      : "Lifetime";

  const navLinks = [
    {
      href: getHref("#workspace"),
      label: t("nav_workspace_os"),
      icon: Laptop,
    },
    {
      href: getHref("#university"),
      label: t("nav_university"),
      icon: GraduationCap,
    },
    {
      href: getHref("#testimonials"),
      label: t("nav_testimonials"),
      icon: MessageSquareQuote,
    },
    {
      href: getHref("#faq"),
      label: t("nav_faq"),
      icon: HelpCircle,
    },
    {
      href: "/contact",
      label: t("nav_contact"),
      icon: Mail,
    },
  ];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: "ar", label: "العربية", flag: "🇲🇦" },
    { code: "fr", label: "Français", flag: "🇫🇷" },
    { code: "en", label: "English", flag: "🇺🇸" },
  ];

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      dir={dir}
      className="fixed top-0 left-0 right-0 z-50 w-full pointer-events-none px-3 sm:px-6 pt-3 sm:pt-4"
    >
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* ── Sleek Floating Pill Container ── */}
        <nav
          className={`relative rounded-full transition-all duration-300 border flex items-center justify-between px-3.5 sm:px-5 h-14 sm:h-16 ${
            scrolled
              ? "bg-white/85 dark:bg-[#0B0C10]/85 backdrop-blur-2xl border-slate-200/80 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] ring-1 ring-slate-900/5 text-slate-900 dark:text-white"
              : "bg-slate-950/65 backdrop-blur-2xl border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.4)] ring-1 ring-white/10 text-white"
          }`}
        >
          {/* ── 1. The Logo (Size strictly preserved) ── */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              href="/"
              className="flex items-center group transition-transform duration-200 hover:scale-[1.02]"
            >
              <Image
                src="/logo2-cropped-black.webp"
                alt="Eensell University"
                width={376}
                height={106}
                priority
                className={`h-9 sm:h-11 w-auto object-contain transition-all duration-300 ${
                  scrolled ? "" : "brightness-0 invert"
                }`}
              />
            </Link>
          </div>

          {/* ── 2. Desktop Navigation Center Links ── */}
          {!hideLinks && (
            <div className="hidden lg:flex items-center gap-1 xl:gap-1.5 px-3 py-1 rounded-full">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] font-semibold px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    scrolled
                      ? "text-slate-600 hover:text-slate-950 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10"
                      : "text-slate-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          {/* ── 3. Action Controls (Right side in LTR / Left side in RTL) ── */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* Language Switcher Pill (Desktop) */}
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border cursor-pointer ${
                  scrolled
                    ? "border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10"
                    : "border-white/15 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
                aria-label="Change Language"
              >
                <Globe className="w-3.5 h-3.5" />
                <span className="uppercase text-[11px] font-mono font-black">
                  {language}
                </span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-200 ${
                    langMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full mt-2 ltr:right-0 rtl:left-0 w-32 rounded-2xl p-1.5 bg-slate-950/95 border border-white/15 shadow-2xl backdrop-blur-2xl text-white z-50 flex flex-col gap-0.5"
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          setLanguage(l.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          language === l.code
                            ? "bg-orange-500/20 text-orange-400 font-bold"
                            : "hover:bg-white/10 text-slate-300"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{l.flag}</span>
                          <span>{l.label}</span>
                        </span>
                        {language === l.code && (
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Price & Access Pill */}
            <Link
              href={getHref("#pricing")}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold tracking-tight transition-all duration-200 border cursor-pointer ${
                scrolled
                  ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25 hover:bg-amber-500/15 shadow-2xs"
                  : "bg-white/10 text-amber-300 border-white/15 hover:bg-white/15 hover:border-amber-400/40 shadow-2xs"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="font-mono font-black text-xs sm:text-[13px]">
                {priceText}
              </span>
              <span
                className={`hidden sm:inline-block text-[10px] font-bold px-1.5 py-0.5 rounded-md leading-none ${
                  scrolled
                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    : "bg-white/15 text-white/90"
                }`}
              >
                {lifetimeText}
              </span>
            </Link>

            {/* Student Portal / Sign In Link */}
            <Link
              href="/sign-in"
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                scrolled
                  ? "text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10"
                  : "text-slate-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <LogIn className="w-3.5 h-3.5 rtl:rotate-180" />
              <span>{t("nav_signIn")}</span>
            </Link>

            {/* Primary CTA Button */}
            <Link href={getHref("#pricing")}>
              <Button
                size="sm"
                className="rounded-full px-3.5 sm:px-5 h-9 sm:h-10 text-xs sm:text-sm font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white shadow-md hover:shadow-orange-500/25 active:scale-[0.98] transition-all duration-200 cursor-pointer border border-orange-400/30 flex items-center gap-1.5 group"
              >
                <span>{t("nav_cta")}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
              </Button>
            </Link>

            {/* Mobile Hamburger Toggle Button */}
            {!hideLinks && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
                  scrolled
                    ? "text-slate-700 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10"
                    : "text-slate-200 hover:text-white hover:bg-white/10"
                }`}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 transition-transform duration-200 rotate-90" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            )}
          </div>
        </nav>

        {/* ── 4. Modern Mobile Dropdown Glass Menu ── */}
        <AnimatePresence>
          {mobileMenuOpen && !hideLinks && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={`mt-2 rounded-3xl p-5 border shadow-2xl backdrop-blur-2xl lg:hidden flex flex-col gap-4 overflow-hidden ${
                scrolled
                  ? "bg-white/95 dark:bg-[#0B0C10]/95 border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white shadow-slate-900/10"
                  : "bg-slate-950/95 border-white/15 text-white shadow-black/50"
              }`}
            >
              {/* Navigation Links with Icons */}
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-colors cursor-pointer ${
                        scrolled
                          ? "hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200"
                          : "hover:bg-white/10 text-slate-200 hover:text-white"
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="flex-1">{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/60 rtl:rotate-180" />
                    </Link>
                  );
                })}
              </div>

              <div
                className={`h-px w-full ${
                  scrolled ? "bg-slate-200 dark:bg-white/10" : "bg-white/10"
                }`}
              />

              {/* Mobile Student Sign-In & Language Selector */}
              <div className="flex items-center justify-between gap-2">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-colors cursor-pointer ${
                    scrolled
                      ? "border-slate-200 hover:bg-slate-100 text-slate-800 dark:border-white/10 dark:text-slate-200"
                      : "border-white/15 hover:bg-white/10 text-slate-200"
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5 rtl:rotate-180" />
                  <span>{t("nav_signIn")}</span>
                </Link>

                {/* Inline 3 Languages */}
                <div
                  className={`flex items-center p-1 rounded-2xl border ${
                    scrolled
                      ? "bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10"
                      : "bg-white/5 border-white/10"
                  }`}
                >
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLanguage(l.code)}
                      className={`px-2 py-1 rounded-xl text-[11px] font-black uppercase transition-all cursor-pointer ${
                        language === l.code
                          ? "bg-orange-500 text-white shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {l.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Full CTA Button */}
              <Link
                href={getHref("#pricing")}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Button className="w-full rounded-2xl h-11 text-sm font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white shadow-lg shadow-orange-500/25 border border-orange-400/30 flex items-center justify-center gap-2 cursor-pointer">
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {t("nav_cta")} — {priceText}
                  </span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
