"use client";

import { useLanguage } from "@/components/landing/LanguageProvider";

function OpenAIIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-white shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.0993 3.8558L12.5973 8.3829 14.6174 7.2144a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.4022-.6813zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  );
}

function ClaudeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#D97757] shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M12 1.75c.69 0 1.25.56 1.25 1.25v5.19l3.67-3.67a1.25 1.25 0 1 1 1.77 1.77l-3.67 3.67H20.2a1.25 1.25 0 1 1 0 2.5h-5.19l3.67 3.67a1.25 1.25 0 0 1-1.77 1.77l-3.67-3.67v5.19a1.25 1.25 0 1 1-2.5 0v-5.19l-3.67 3.67a1.25 1.25 0 0 1-1.77-1.77l3.67-3.67H3.8a1.25 1.25 0 1 1 0-2.5h5.19L5.32 6.29a1.25 1.25 0 1 1 1.77-1.77l3.67 3.67V3c0-.69.56-1.25 1.25-1.25Z" />
    </svg>
  );
}

function MakeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
      <rect x="2.2" y="5" width="4.4" height="14" rx="1.4" transform="rotate(14 4.4 12)" fill="#9D4EDD" />
      <rect x="9.6" y="4.5" width="4.4" height="15" rx="1.4" transform="rotate(14 11.8 12)" fill="#C77DFF" />
      <rect x="17" y="5" width="4.4" height="14" rx="1.4" fill="#6D00CC" />
    </svg>
  );
}

function N8nIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
      <path d="M5.5 12h4.2c1.2 0 2-.9 2.3-2.1l.4-1.8c.3-1.2 1.1-2.1 2.3-2.1H17" stroke="#EA4B71" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M9.7 12c1.2 0 2 .9 2.3 2.1l.4 1.8c.3 1.2 1.1 2.1 2.3 2.1H17" stroke="#EA4B71" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="4.5" cy="12" r="2.6" fill="#EA4B71" />
      <circle cx="18.8" cy="6" r="2.5" fill="#EA4B71" />
      <circle cx="18.8" cy="18" r="2.5" fill="#EA4B71" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#25D366] shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.97.57 3.81 1.56 5.36L2 22l4.8-1.53A9.93 9.93 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2Zm5.84 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.36-5.15-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.51.23.58.35.08.13.08.73-.17 1.43Z" />
    </svg>
  );
}

function GeminiIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gemini-stack-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="52%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z"
        fill="url(#gemini-stack-grad)"
      />
    </svg>
  );
}

function ElevenLabsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-white shrink-0" fill="currentColor" aria-hidden="true">
      <rect x="6.5" y="4" width="3.8" height="16" rx="1.2" />
      <rect x="13.7" y="4" width="3.8" height="16" rx="1.2" />
    </svg>
  );
}

function VoiceflowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M4 5.5h4.2l3.8 9.2 3.8-9.2H20L13.8 19.5h-3.6L4 5.5Z"
        fill="#3D82E2"
      />
    </svg>
  );
}

function GoogleMapsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M12 2.2c-4.1 0-7.4 3.3-7.4 7.4 0 5.3 7.4 12.2 7.4 12.2s7.4-6.9 7.4-12.2c0-4.1-3.3-7.4-7.4-7.4Z"
        fill="#34A853"
      />
      <path
        d="M12 2.2c-4.1 0-7.4 3.3-7.4 7.4 0 1.9.7 3.7 1.9 5.3L12 9.6V2.2Z"
        fill="#EA4335"
      />
      <path
        d="M12 2.2v7.4l5.5 5.3c1.2-1.6 1.9-3.4 1.9-5.3 0-4.1-3.3-7.4-7.4-7.4Z"
        fill="#4285F4"
      />
      <circle cx="12" cy="9.6" r="2.7" fill="#FBBC05" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#5865F2] shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.26a18.27 18.27 0 0 0-5.48 0c-.17-.4-.41-.88-.62-1.26a.08.08 0 0 0-.08-.04c-1.73.3-3.37.82-4.89 1.52a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.9a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.83 19.83 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z" />
    </svg>
  );
}

const STACK_LOGOS = [
  { name: "OpenAI", Icon: OpenAIIcon },
  { name: "Claude", Icon: ClaudeIcon },
  { name: "Make.com", Icon: MakeIcon },
  { name: "n8n", Icon: N8nIcon },
  { name: "WhatsApp API", Icon: WhatsAppIcon },
  { name: "Google Gemini", Icon: GeminiIcon },
  { name: "ElevenLabs", Icon: ElevenLabsIcon },
  { name: "Voiceflow", Icon: VoiceflowIcon },
  { name: "Google Maps", Icon: GoogleMapsIcon },
  { name: "Discord", Icon: DiscordIcon },
];

export function StackLogoMarquee() {
  const { language } = useLanguage();

  const label =
    language === "ar"
      ? "الأدوات والمنصات التي نشتغل بها داخل المجتمع"
      : language === "fr"
      ? "LA STACK IA & AUTOMATISATION QUE NOUS UTILISONS"
      : "THE AI & AUTOMATION STACK WE MASTER INSIDE";

  const renderTrack = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-3.5 sm:gap-4 pr-3.5 sm:pr-4">
      {STACK_LOGOS.map(({ name, Icon }) => (
        <div
          key={`${prefix}-${name}`}
          className="group inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-white/[0.035] hover:bg-white/[0.075] border border-white/[0.08] hover:border-orange-500/35 backdrop-blur-md transition-all duration-300 select-none shrink-0"
        >
          <Icon />
          <span className="text-xs sm:text-[13px] font-bold tracking-tight text-zinc-200 group-hover:text-white transition-colors whitespace-nowrap">
            {name}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full mt-12 sm:mt-14 pt-8 border-t border-white/[0.07]">
      <p className="text-center text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-zinc-500 mb-5 px-4">
        {label}
      </p>

      <div className="relative w-full overflow-hidden py-1 [direction:ltr]">
        {/* Edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 md:w-36 bg-gradient-to-r from-[#050508] via-[#050508]/85 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 md:w-36 bg-gradient-to-l from-[#050508] via-[#050508]/85 to-transparent z-10"
        />

        <div className="stack-marquee-track">
          {renderTrack("a")}
          {renderTrack("b")}
        </div>
      </div>
    </div>
  );
}
