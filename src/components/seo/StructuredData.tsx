export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": "https://www.eensell.com/#organization",
        "name": "Eensell University",
        "url": "https://www.eensell.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.eensell.com/icon-512.png",
          "width": 512,
          "height": 512,
        },
        "description":
          "Moroccan AI agency training community and operating system teaching beginners how to build and sell No-Code AI automation services to local businesses.",
        "sameAs": [
          "https://www.instagram.com/eensell",
          "https://www.youtube.com/@eensell",
        ],
      },
      {
        "@type": "Course",
        "@id": "https://www.eensell.com/#course",
        "name": "Eensell University V2 — 60-Day AI Agency Challenge",
        "description":
          "One-time 499 MAD 60-day implementation program including 7+ weekly-updated Darija modules, twice-weekly live coaching calls with Saad Kaabouche, plug-and-play Make.com client workflows, Moroccan Devis/contract templates, private founders community, and 3 full months free of Eensell Workspace OS (2 months for the full challenge plus Month 3 as a free closing bonus).",
        "provider": {
          "@id": "https://www.eensell.com/#organization",
        },
        "inLanguage": ["ar", "fr", "en"],
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "online",
          "courseWorkload": "PT60D",
        },
        "offers": {
          "@type": "Offer",
          "category": "Paid",
          "price": "499",
          "priceCurrency": "MAD",
          "availability": "https://schema.org/InStock",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.eensell.com/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What exactly is included in the 499 MAD Eensell University V2 offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The 499 MAD one-time enrollment covers the complete 60-Day AI Agency Challenge: 7 core practical modules plus weekly new drops, twice-weekly live coaching and deal-review calls with Saad Kaabouche, ready-to-deploy Make.com client workflows, Moroccan B2B Devis and contract templates, private community access, a verified certificate, and 3 full months free on Eensell Workspace OS (2 months covering the entire 60-day challenge plus Month 3 as a free bonus month so members can focus purely on closing deals). All leads can be exported to CSV in 1 click at any time, and renewing Workspace after Month 3 is 100% optional.",
            },
          },
          {
            "@type": "Question",
            "name": "Do I have to pay extra for AI API keys (BYOK) in Eensell Workspace?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Core tools including the Moroccan CRM, MAD Devis & Invoice generator, and built-in WhatsApp Darija/French and Cold Email templates work at 0 MAD with no API key required. Bring Your Own API Keys (BYOK) only applies when running live AI generation or live public Google Maps queries, letting members pay direct wholesale provider costs (typically 10 to 20 MAD per month) with zero SaaS credit markups.",
            },
          },
          {
            "@type": "Question",
            "name": "Does the WhatsApp Outreach Studio send bulk spam messages?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "No. Eensell Workspace's WhatsApp Studio is built strictly for personalized 1-to-1 conversations and Darija/French voice notes opened manually via direct launch — never automated bulk spam blasts — keeping your WhatsApp number safe.",
            },
          },
          {
            "@type": "Question",
            "name": "Which Moroccan banks are accepted for payment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "You can pay from any Moroccan bank account (CIH Bank, Attijariwafa Bank, Banque Populaire, Bank of Africa / BMCE, CFG Bank, Société Générale, Crédit Agricole, Al Barid Bank) or via Wafacash and Cash Plus, as long as you transfer 499 MAD to the official RIB provided and send your receipt on WhatsApp for activation in under 1 hour.",
            },
          },
          {
            "@type": "Question",
            "name": "Is Eensell University suitable for beginners and students with no coding skills?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes. The program is 100% No-Code, explained in Moroccan Darija, and self-paced with all weekly live calls recorded so university students and 9-to-5 employees can follow along in 1 to 2 hours per day.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
