import dynamic from "next/dynamic";
import { HeroSection } from "@/components/landing/HeroSection";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

// Dynamically import below-the-fold sections
const SocialProofSection = dynamic(() =>
  import("@/components/landing/SocialProofSection").then(
    (mod) => mod.SocialProofSection
  )
);
const WorkspaceShowcaseSection = dynamic(() =>
  import("@/components/landing/WorkspaceShowcaseSection").then(
    (mod) => mod.WorkspaceShowcaseSection
  )
);
const UniversitySection = dynamic(() =>
  import("@/components/landing/UniversitySection").then(
    (mod) => mod.UniversitySection
  )
);
const FounderSection = dynamic(() =>
  import("@/components/landing/FounderSection").then(
    (mod) => mod.FounderSection
  )
);
const PricingSection = dynamic(() =>
  import("@/components/landing/PricingSection").then(
    (mod) => mod.PricingSection
  )
);
const FaqSection = dynamic(() =>
  import("@/components/landing/FaqSection").then((mod) => mod.FaqSection)
);
const FinalCtaSection = dynamic(() =>
  import("@/components/landing/FinalCtaSection").then(
    (mod) => mod.FinalCtaSection
  )
);
const StickyMobileCta = dynamic(() =>
  import("@/components/landing/StickyMobileCta").then(
    (mod) => mod.StickyMobileCta
  )
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050508] text-slate-900 relative overflow-x-hidden rtl-content selection:bg-emerald-500 selection:text-white">
      <Navbar />

      <main>
        {/* 1. HOOK & VSL */}
        <HeroSection />

        {/* 2. IMMEDIATE SOCIAL PROOF (Validates Hero right away) */}
        <div id="testimonials" className="border-t border-white/[0.07]">
          <SocialProofSection />
        </div>

        {/* 3. LIVE 2D ANIMATED EENSELL WORKSPACE OS (Show, don't tell) */}
        <div id="workspace">
          <WorkspaceShowcaseSection />
        </div>

        {/* 4. UNIVERSITY CURRICULUM & 60-DAY CHALLENGE */}
        <div id="university">
          <UniversitySection />
        </div>

        {/* 5. FOUNDER CREDIBILITY (Builds personal trust before checkout) */}
        <div id="founder">
          <FounderSection />
        </div>

        {/* 6. CRYSTAL-CLEAR OFFER & ANY-BANK RIB PAYMENT */}
        <div id="pricing">
          <PricingSection />
        </div>

        {/* 7. OBJECTION-CRUSHING FAQ & FINAL CTA */}
        <div id="faq">
          <FaqSection />
        </div>
        <FinalCtaSection />
      </main>

      <Footer />
      <StickyMobileCta />
    </div>
  );
}
