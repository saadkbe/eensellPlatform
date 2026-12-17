"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function Footer() {
  const { dir, t, language, setLanguage } = useLanguage();

  const languages = [
    { code: "ar" as const, label: "العربية" },
    { code: "fr" as const, label: "Français" },
    { code: "en" as const, label: "English" },
  ];

  return (
    <footer
      dir={dir}
      className="relative pt-14 pb-24 sm:py-20 bg-[#050508] border-t border-white/[0.08] text-zinc-400"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/[0.07]">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <Link href="/" className="flex items-center hover:opacity-85 transition-opacity">
              <Image
                src="/logo2-cropped-black.webp"
                alt="Eensell University"
                width={376}
                height={106}
                loading="lazy"
                className="h-8 sm:h-9 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-xs sm:text-sm text-zinc-500 max-w-sm text-center md:text-start leading-relaxed">
              {t("footer_tagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-xs sm:text-sm font-semibold text-zinc-400">
            <a href="#vsl-player" className="hover:text-white transition-colors">
              {t("nav_vsl")}
            </a>
            <a href="#university" className="hover:text-white transition-colors">
              {t("nav_university")}
            </a>
            <a href="#workspace" className="hover:text-white transition-colors">
              {t("nav_workspace_os")}
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              {t("nav_pricing")}
            </a>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/refund" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              {t("nav_contact")}
            </Link>
          </div>
        </div>

        {/* Bottom copyright, language & contact */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-medium">
          <p dir="ltr">
            © {new Date().getFullYear()} Eensell University. Orders processed via Paddle (Merchant of Record).
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {/* Dark Glass Footer Language Toggle */}
            <div className="flex items-center gap-1 bg-white/[0.04] rounded-full p-0.5 border border-white/10">
              {languages.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLanguage(l.code)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    language === l.code
                      ? "bg-orange-500 text-white shadow-xs"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <span>
              {t("footer_support")}{" "}
              <a
                href="mailto:contact@eensell.com"
                className="font-semibold text-zinc-300 hover:text-white transition-colors"
              >
                contact@eensell.com
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
