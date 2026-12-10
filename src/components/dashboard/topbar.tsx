"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Search, Calendar, ChevronRight, HelpCircle, MessageSquare, ChevronDown, Crown } from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { Language, TranslationKey } from "@/lib/translations";
import { NotificationBell } from "./notification-bell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import { WorkspaceProModal } from "@/components/workspace/workspace-pro-modal";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import { CommandMenu } from "./command-menu";
import { CampusPulsePill } from "@/components/studio/campus-pulse-pill";

const languages: { code: Language; label: string; flagUrl: string }[] = [
  { code: "ar", label: "العربية", flagUrl: "https://flagcdn.com/sa.svg" },
  { code: "fr", label: "Français", flagUrl: "https://flagcdn.com/fr.svg" },
  { code: "en", label: "English", flagUrl: "https://flagcdn.com/us.svg" },
];

const ROUTE_NAME_MAP: Record<string, TranslationKey> = {
  dashboard: "nav_dashboard",
  challenge: "nav_challenge",
  modules: "nav_modules",
  resources: "nav_resources",
  "live-calls": "nav_live_calls",
  community: "nav_community",
  referrals: "nav_referrals",
  settings: "nav_settings",
  documentation: "nav_documentation",
  tools: "nav_tools",
};

export function TopBar({ isPro = false }: { isPro?: boolean }) {
  const pathname = usePathname();
  const [currentDate, setCurrentDate] = useState("");
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { user } = useUser();

  const effectivePro = Boolean(
    isPro ||
    (user?.publicMetadata?.isPro as boolean) ||
    (user?.publicMetadata?.tier === "PRO") ||
    (user?.publicMetadata?.role === "ADMIN")
  );

  // Render date client-side only to avoid hydration mismatch
  useEffect(() => {
    const locale = language === "ar" ? "ar-MA" : language === "fr" ? "fr-FR" : "en-US";
    setCurrentDate(
      new Date().toLocaleDateString(locale, {
        weekday: "long",
        month: "short",
        day: "numeric",
      })
    );
  }, [language]);
  
  // Breadcrumbs with dynamic translation support
  const paths = pathname.split('/').filter(Boolean).filter(p => !p.match(/^[a-z0-9]{20,}$/i));
  const breadcrumbs = paths.map((path, index) => {
    const isLast = index === paths.length - 1;
    const title = ROUTE_NAME_MAP[path]
      ? t(ROUTE_NAME_MAP[path])
      : path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' ');

    return (
      <div key={path} className="inline-flex items-center text-sm whitespace-nowrap shrink-0">
        {index > 0 && <ChevronRight className="w-3.5 h-3.5 mx-1.5 text-muted-foreground/70 shrink-0 rtl:rotate-180" />}
        <span className={isLast ? "text-foreground font-semibold" : "text-muted-foreground font-medium"}>
          {title}
        </span>
      </div>
    );
  });

  return (
    <div className="sticky top-0 z-40 w-full flex items-center justify-between px-3.5 sm:px-6 lg:px-8 py-3 bg-card/90 backdrop-blur-xl border-b border-border transition-all duration-300 shadow-sm">
      <WorkspaceProModal
        isOpen={proModalOpen}
        onClose={() => setProModalOpen(false)}
      />

      <div className="flex items-center gap-3 min-w-0 shrink-0">
        <Link href="/dashboard" className="flex lg:hidden items-center shrink-0">
          <img
            src="/logo2-cropped-black.webp"
            alt="Eensell"
            className="h-6 sm:h-7 w-auto object-contain dark:brightness-0 dark:invert"
          />
        </Link>
        <div className="hidden sm:flex items-center min-w-0">
          {breadcrumbs.length > 0 ? (
            <nav aria-label="Breadcrumb" className="flex items-center">
              {breadcrumbs}
            </nav>
          ) : (
            <span className="text-foreground font-bold text-base sm:text-lg tracking-tight whitespace-nowrap">
              {t("topbar_home")}
            </span>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Live Campus Pulse Pill */}
        <CampusPulsePill />

        {/* Eensell Workspace Luxury Black Pill Button */}
        {effectivePro ? (
          <Link href="/workspace" className="group shrink-0">
            <div className="flex items-center gap-2 sm:gap-2.5 h-10 sm:h-11 px-3 sm:px-5 rounded-full bg-slate-950 hover:bg-black text-white border border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.2)] hover:shadow-[0_0_22px_rgba(245,158,11,0.4)] transition-all font-bold text-xs sm:text-sm cursor-pointer">
              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-amber-500" />
              </span>
              <span className="tracking-wide whitespace-nowrap">{t("nav_workspace")}</span>
              <span className="hidden sm:inline-flex text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold tracking-wider">
                {t("ws_topbar_live_os")}
              </span>
            </div>
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setProModalOpen(true)}
            className="group shrink-0 text-left"
          >
            <div className="flex items-center gap-2 sm:gap-2.5 h-10 sm:h-11 px-3 sm:px-5 rounded-full bg-slate-950 hover:bg-black text-white border border-amber-500/50 shadow-[0_0_18px_rgba(245,158,11,0.3)] hover:shadow-[0_0_26px_rgba(245,158,11,0.5)] transition-all font-bold text-xs sm:text-sm cursor-pointer">
              <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
              <span className="tracking-wide whitespace-nowrap">{t("nav_workspace")}</span>
              <span className="inline-flex text-[9px] sm:text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 font-black tracking-wider">
                PRO
              </span>
            </div>
          </button>
        )}

        {/* Language Toggle - Desktop / Tablet only */}
        <div className="relative hidden sm:block">
          <button
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="flex items-center justify-center gap-2.5 h-11 px-4 rounded-full bg-muted/50 hover:bg-muted border border-border transition-colors text-muted-foreground hover:text-foreground shadow-sm"
          >
            <img src={languages.find((l) => l.code === language)?.flagUrl} alt={language} className="w-4.5 h-auto rounded-[2px] shadow-sm" />
            <span className="font-semibold text-sm hidden sm:block">{language.toUpperCase()}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isLangOpen ? "rotate-180" : ""}`} />
          </button>

          {isLangOpen && (
            <div className="absolute top-full mt-2 right-0 bg-popover shadow-md border border-border rounded-xl py-1.5 w-36 flex flex-col z-50">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setIsLangOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 hover:bg-muted transition-colors w-full text-left ${
                    language === lang.code ? "bg-muted font-bold text-foreground" : "font-semibold text-muted-foreground text-sm"
                  }`}
                >
                  <img src={lang.flagUrl} alt={lang.code} className="w-4 h-auto rounded-[2px] shadow-sm border border-border/50" />
                  <span className="text-xs">{lang.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div id="tour-topbar-search" className="hidden md:flex items-center relative">
          <CommandMenu />
        </div>
        
        {currentDate && (
          <div className="hidden 2xl:flex items-center gap-2 text-xs font-medium text-muted-foreground bg-muted/50 px-3.5 h-10 rounded-full border border-border shadow-sm whitespace-nowrap shrink-0">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>{currentDate}</span>
          </div>
        )}

        <Link href="/dashboard/community" className="hidden xl:flex items-center justify-center text-muted-foreground hover:text-foreground h-10 w-10 rounded-full bg-muted/50 border border-border transition-colors shadow-sm shrink-0">
          <MessageSquare className="w-4.5 h-4.5" />
        </Link>

        <div id="tour-topbar-notifications" className="hidden sm:block shrink-0">
          <NotificationBell />
        </div>
      </div>
    </div>
  );
}
