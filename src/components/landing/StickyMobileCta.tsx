"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Lock, ChevronRight, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function StickyMobileCta() {
  const { dir, t, isRTL } = useLanguage();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldShow = latest > 460;
    if (shouldShow !== visible) {
      setVisible(shouldShow);
    }
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          dir={dir}
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 inset-x-0 z-50 md:hidden px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#07070C]/92 backdrop-blur-2xl border-t border-white/[0.12] shadow-[0_-14px_40px_rgba(0,0,0,0.55)]"
        >
          <div className="flex items-center gap-2.5 max-w-md mx-auto">
            {/* Primary Orange Glowing Pill with Minimal Continuous Shimmer */}
            <Link href="/sign-up" className="relative flex-1 block group">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 opacity-55 blur-md animate-pulse [animation-duration:3s]"
              />
              <span className="relative flex items-center justify-center gap-2 h-12 px-4 rounded-full bg-gradient-to-r from-[#FF8A5B] via-[#F97316] to-[#FFB347] text-white text-[13px] font-black tracking-tight border border-white/35 shadow-[0_0_24px_rgba(249,115,22,0.55),inset_0_1px_10px_rgba(255,255,255,0.4)] active:scale-[0.98] transition-transform overflow-hidden">
                {/* Minimal periodic light sheen so user sees it's clickable */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent cta-mobile-shimmer"
                />
                <Lock className="relative z-10 w-3.5 h-3.5 stroke-[2.6] shrink-0" />
                <span className="relative z-10 truncate">{t("hero_cta_top")}</span>
                <ChevronRight
                  className={`relative z-10 w-4 h-4 stroke-[3] shrink-0 ${
                    isRTL ? "rotate-180" : ""
                  }`}
                />
              </span>
            </Link>

            {/* Quick WhatsApp Circle Button */}
            <a
              href="https://wa.me/212666065608?text=Bonjour%20Saad,%20je%20souhaite%20rejoindre%20le%20cercle%20priv%C3%A9%20Eensell%20(499%20MAD)"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Support"
              className="w-12 h-12 rounded-full bg-white/[0.08] active:scale-95 border border-white/15 flex items-center justify-center text-emerald-400 shrink-0 transition-transform"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
