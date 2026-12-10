import dynamic from "next/dynamic";
import { HeroSection } from "@/components/landing/HeroSection";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

// Dynamically import below-the-fold sections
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
const OpportunitySection = dynamic(() =>
  import("@/components/landing/OpportunitySection").then(
    (mod) => mod.OpportunitySection
  )
);
const TransformationSection = dynamic(() =>
  import("@/components/landing/TransformationSection").then(
    (mod) => mod.TransformationSection
  )
);
const FounderSection = dynamic(() =>
  import("@/components/landing/FounderSection").then((mod) => mod.FounderSection)
);
const PricingSection = dynamic(() =>
  import("@/components/landing/PricingSection").then((mod) => mod.PricingSection)
);
const SocialProofSection = dynamic(() =>
  import("@/components/landing/SocialProofSection").then(
    (mod) => mod.SocialProofSection
  )
);
const CertificateSection = dynamic(() =>
  import("@/components/landing/CertificateSection").then(
    (mod) => mod.CertificateSection
  )
);
const MotivationSection = dynamic(() =>
  import("@/components/landing/MotivationSection").then(
    (mod) => mod.MotivationSection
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

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050508] text-slate-900 relative overflow-x-hidden rtl-content selection:bg-orange-500 selection:text-white">
      <Navbar />

      <main>
        <HeroSection />
        {/* ── 1. COMMUNITY DETAILS ── */}
        <div id="university">
          <UniversitySection />
        </div>
        <div id="founder">
          <FounderSection />
        </div>
        <div id="testimonials">
          <SocialProofSection />
        </div>

        {/* ── 2. EENSELL WORKSPACE DETAILS ── */}
        <div id="workspace">
          <WorkspaceShowcaseSection />
        </div>
        <div id="how-it-works">
          <TransformationSection />
        </div>

        {/* ── 3. MARKET OPPORTUNITY, CREDENTIAL & OFFER ── */}
        <OpportunitySection />
        <div id="certificate">
          <CertificateSection />
        </div>
        <div id="pricing">
          <PricingSection />
        </div>
        <div id="faq">
          <FaqSection />
        </div>
        <MotivationSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
