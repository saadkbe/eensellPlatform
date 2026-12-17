"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  MapPin,
  MessageSquare,
  Users,
  Receipt,
  Key,
  Clock,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  X,
  Zap,
  Check,
  ShieldCheck,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/landing/LanguageProvider";
import confetti from "canvas-confetti";
import { completeWorkspaceTourAction } from "@/actions/workspace.actions";

interface WorkspaceDashboardWalkthroughProps {
  hasSeenTourInitial?: boolean;
  canAutoOpen?: boolean;
  onOpenProModal?: () => void;
}

interface TourStep {
  id: number;
  badge: { ar: string; fr: string; en: string };
  title: { ar: string; fr: string; en: string };
  desc: { ar: string; fr: string; en: string };
  tip: { ar: string; fr: string; en: string };
  icon: any;
  color: string;
  actionText: { ar: string; fr: string; en: string };
  actionHref?: string;
  isProTrigger?: boolean;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 1,
    badge: { ar: "المحطة 1 • مركز القيادة", fr: "Étape 1 • Command Center", en: "Step 1 • Command Center" },
    title: {
      ar: "لوحة التحكم والإيرادات الشهرية (MRR)",
      fr: "Vue d'ensemble & Revenus Récurrents (MRR)",
      en: "Executive Overview & Monthly MRR",
    },
    desc: {
      ar: "هنا كتشوف نبض وكالتك المباشر: الإيرادات المحصلة (MRR)، الصفقات قيد التفاوض، أولوياتك اليومية، وملخص سريع لأداء حملاتك.",
      fr: "Visualisez en direct les métriques financières de votre agence : MRR encaissé, deals en négociation, priorités du jour et vélocité d'outreach.",
      en: "Monitor your agency vitals in real time: active monthly retainers (MRR), pending negotiations, daily founder priorities, and outreach stats.",
    },
    tip: {
      ar: "💡 نصيحة سعد: ركز كل صباح على إتمام الأولويات اليومية قبل البدء في التنقيب.",
      fr: "💡 Conseil de Saad : Traitez vos priorités quotidiennes chaque matin avant d'outreacher.",
      en: "💡 Saad's Tip: Knock out your daily top priorities every morning before launching outreach.",
    },
    icon: Compass,
    color: "from-amber-500 to-orange-500",
    actionText: { ar: "فهمت، واصل الجولة ←", fr: "Suivant →", en: "Next →" },
  },
  {
    id: 2,
    badge: { ar: "المحطة 2 • استخراج الشركات", fr: "Étape 2 • Google Maps Scraper", en: "Step 2 • Lead Scraper" },
    title: {
      ar: "مستخرج بيانات خرائط جوجل (Google Maps Scraper)",
      fr: "Scraper Google Maps Local B2B",
      en: "Localized Google Maps B2B Scraper",
    },
    desc: {
      ar: "استخرج مئات الشركات والعيادات في كازا، الرباط، مراكش، أو طنجة مع أرقام الواتساب المباشرة، التقييمات، والعناوين الفعلية في ثوانٍ.",
      fr: "Extrayez des centaines d'entreprises locales à Casablanca, Rabat et Marrakech avec numéros WhatsApp vérifiés et coordonnées directes en quelques clics.",
      en: "Extract hundreds of qualified clinics and businesses across Casablanca, Rabat, and Marrakech with verified WhatsApp numbers in seconds.",
    },
    tip: {
      ar: "💡 عيادات الأسنان ومكاتب العقار بالمغرب هي الأكثر طلباً واستعداداً للدفع شهرياً.",
      fr: "💡 Les cliniques dentaires et agences immobilières sont les plus rentables au Maroc.",
      en: "💡 Dental clinics and real estate agencies in Morocco yield the fastest paid deals.",
    },
    icon: MapPin,
    color: "from-orange-500 to-amber-500",
    actionText: { ar: "جرب المستخرج الآن 📍", fr: "Ouvrir le Scraper 📍", en: "Explore Scraper 📍" },
    actionHref: "/workspace/scraper",
  },
  {
    id: 3,
    badge: { ar: "المحطة 3 • إدارة الصفقات", fr: "Étape 3 • CRM & Pipeline", en: "Step 3 • CRM Pipeline" },
    title: {
      ar: "نظام الـ CRM ومتابعة الصفقات بالدرهم",
      fr: "CRM B2B Marocain & Pipeline de Deals",
      en: "Moroccan B2B CRM & Deal Tracking",
    },
    desc: {
      ar: "نظم كل عميل حسب مرحلته الفعلية: مهتم، قيد النقاش، تم حجز مكالمة، أو تم الإغلاق، مع حساب تلقائي لإجمالي الأرباح المتوقعة بالدرهم.",
      fr: "Classez chaque prospect selon son étape : Chaud, En discussion, RDV confirmé, Signé ou Facturé, avec calcul en temps réel de votre pipeline en MAD.",
      en: "Organize prospects through clear stages: Hot, Discussion, Meeting Booked, or Closed, with instant calculation of pipeline value in MAD.",
    },
    tip: {
      ar: "💡 أكثر من 70% من الصفقات كتسد في المتابعة الثانية أو الثالثة (Follow-up).",
      fr: "💡 70% des contrats se signent lors de la 2ème ou 3ème relance ciblée.",
      en: "💡 70% of deals close on the second or third strategic follow-up.",
    },
    icon: Users,
    color: "from-amber-500 to-yellow-500",
    actionText: { ar: "تصفح الـ CRM 💼", fr: "Voir le CRM 💼", en: "Open CRM 💼" },
    actionHref: "/workspace/crm",
  },
  {
    id: 4,
    badge: { ar: "المحطة 4 • التواصل الذكي", fr: "Étape 4 • Studio WhatsApp", en: "Step 4 • WhatsApp Studio" },
    title: {
      ar: "استوديو رسائل وتسجيلات الواتساب بالدارجة",
      fr: "Studio WhatsApp Darija & Voix IA",
      en: "Darija WhatsApp & Voice Note Studio",
    },
    desc: {
      ar: "جهّز رسائل وتسجيلات صوتية واقعية بالدارجة والفرنسية بنماذج مجربة تحقق أكثر من 84% نسبة استجابة، وافتح محادثة واتساب بضغطة زر.",
      fr: "Rédigez des scripts et notes vocales sur-mesure en Darija et Français avec un taux de réponse moyen de 84.6%, et lancez WhatsApp en 1 clic.",
      en: "Craft realistic Darija & French audio pitches and text scripts boasting 84%+ response rates, with instant 1-click WhatsApp launch.",
    },
    tip: {
      ar: "💡 الرسائل الصوتية بالدارجة كتخترق سكرتارية الشركات وتوصل مباشرة لصاحب القرار.",
      fr: "💡 Les vocaux en Darija contournent les secrétaires et atteignent directement le patron.",
      en: "💡 Darija voice notes bypass gatekeepers and directly engage business owners.",
    },
    icon: MessageSquare,
    color: "from-emerald-500 to-teal-500",
    actionText: { ar: "افتح استوديو الواتساب 💬", fr: "Studio WhatsApp 💬", en: "WhatsApp Studio 💬" },
    actionHref: "/workspace/whatsapp",
  },
  {
    id: 5,
    badge: { ar: "المحطة 5 • الفواتير والعقود", fr: "Étape 5 • Devis & Factures", en: "Step 5 • Invoices & Quotes" },
    title: {
      ar: "نظام إنشاء الـ Devis والفواتير بالدرهم",
      fr: "Générateur de Devis & Factures en MAD",
      en: "Moroccan Devis (Quotes) & Factures",
    },
    desc: {
      ar: "أنشئ عروض أسعار (Devis) وفواتير احترافية مطابقة للسوق المغربي مع حساب المبالغ بالدرهم، بنود الدفعة الأولى (50%)، والتصدير المباشر كـ PDF.",
      fr: "Générez des devis légaux et factures professionnelles pour vos clients marocains avec acompte de 50%, totaux en MAD et export PDF instantané.",
      en: "Generate compliant Moroccan business quotes (Devis) and invoices with 50% deposit terms, totals in MAD, and instant PDF download.",
    },
    tip: {
      ar: "💡 عمرك تبدا الخدمة بلا ما تاخد تسبيق (Acompte 50%) وعقد مكتوب بالدرهم.",
      fr: "💡 Ne commencez jamais un projet sans acompte de 50% et devis validé.",
      en: "💡 Never start onboarding a client without collecting a 50% upfront deposit.",
    },
    icon: Receipt,
    color: "from-orange-500 to-rose-500",
    actionText: { ar: "أنشئ أول Devis 📄", fr: "Créer un Devis 📄", en: "Create Quote 📄" },
    actionHref: "/workspace/invoices",
  },
  {
    id: 6,
    badge: { ar: "المحطة 6 • الشفافية والمفاتيح", fr: "Étape 6 • Clés API (BYOK)", en: "Step 6 • API Keys (BYOK)" },
    title: {
      ar: "اربط مفاتيحك الخاصة (BYOK) بتكلفة رمزية",
      fr: "Connectez Vos Clés API au Tarif Brut",
      en: "Bring Your Own API Keys (BYOK)",
    },
    desc: {
      ar: "اربط مفاتيح OpenAI الخاصة بك مباشرة. أنت تدفع فقط تكلفة الاستهلاك الخام التي لا تتجاوز 10 إلى 20 درهم في الشهر لاستخراج مئات الشركات!",
      fr: "Liez directement vos clés OpenAI. Vous payez uniquement le coût brut réel qui ne dépasse pas 10 à 20 MAD par mois pour qualifier des centaines de leads !",
      en: "Connect your OpenAI keys directly. You only pay raw provider cost which rarely exceeds 10 to 20 MAD per month to qualify hundreds of leads!",
    },
    tip: {
      ar: "💡 لا توجد أي عمولات أو نقاط مخفية: الشفافية المطلقة هي مبدأنا الأساسي.",
      fr: "💡 Zéro commission, zéro marge cachée : une transparence totale.",
      en: "💡 Zero markups or hidden credits: total cost transparency is guaranteed.",
    },
    icon: Key,
    color: "from-amber-500 to-orange-500",
    actionText: { ar: "إعداد المفاتيح في الإعدادات 🔑", fr: "Paramètres API 🔑", en: "API Settings 🔑" },
    actionHref: "/workspace/settings",
  },
  {
    id: 7,
    badge: { ar: "المحطة 7 • 3 أشهر مجانية والترقية", fr: "Étape 7 • 3 Mois Offerts & Pass", en: "Step 7 • 3 Months Free & Plans" },
    title: {
      ar: "وصولك المجاني لـ 3 أشهر (الشهر 3 هدية) والترقية",
      fr: "Vos 3 Mois Premium Offerts (3e Mois Bonus) & Forfaits",
      en: "Your 3 Months Premium Access (Month 3 Bonus) & Plans",
    },
    desc: {
      ar: "شهران لتحدي الـ 60 يوماً + الشهر الثالث هدية مجانية لتتفرغ فقط لإغلاق الصفقات! بعد 3 أشهر تبقى جميع بياناتك وعملاءك محفوظة 100% في حسابك ويمكنك الترقية في أي وقت (3 أشهر، 6 أشهر، أو سنة).",
      fr: "2 mois pour le Challenge 60 Jours + 3e mois bonus pour vous concentrer 100% sur le closing ! Après 3 mois, toutes vos données restent 100% sauvegardées jusqu'à votre renouvellement (3 mois, 6 mois ou 1 an).",
      en: "2 months for the 60-Day Challenge + Month 3 free bonus to focus purely on closing! After 3 months, all your leads & CRM data remain 100% safely saved until you choose to upgrade (3m, 6m, or 1y).",
    },
    tip: {
      ar: "🔥 باقة 6 أشهر توفر لك 200 درهم، وباقة السنة تمنحك جلسة استراتيجية خاصة مع سعد!",
      fr: "🔥 Le pass 6 mois économise 200 MAD, et le pass 1 an inclut une session privée avec Saad !",
      en: "🔥 The 6-month pack saves 200 MAD, and the 1-year pass includes a private strategy call with Saad!",
    },
    icon: Zap,
    color: "from-amber-500 via-orange-500 to-amber-600",
    actionText: { ar: "اكتشف باقات الترقية (3M / 6M / 1Y) 👑", fr: "Voir les 3 Forfaits 👑", en: "View the 3 Plans 👑" },
    isProTrigger: true,
  },
];

export function WorkspaceDashboardWalkthrough({
  hasSeenTourInitial = false,
  canAutoOpen = true,
  onOpenProModal,
}: WorkspaceDashboardWalkthroughProps) {
  const { language, dir, isRTL } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const isAr = language === "ar";
  const isFr = language === "fr";

  // Check initial state from props and localStorage (only auto-open once 3-month access is started)
  useEffect(() => {
    if (!canAutoOpen) return;
    const localDismissed = localStorage.getItem("eensell-workspace-tour-seen");
    if (!hasSeenTourInitial && localDismissed !== "true") {
      // Auto open tour after small delay on first visit
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [hasSeenTourInitial, canAutoOpen]);

  // Listen to global tour trigger event from topbar
  useEffect(() => {
    const handleStartTour = () => {
      setCurrentStepIndex(0);
      setIsOpen(true);
    };
    window.addEventListener("start-workspace-tour", handleStartTour);
    return () => window.removeEventListener("start-workspace-tour", handleStartTour);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("eensell-workspace-tour-seen", "true");
    completeWorkspaceTourAction().catch(console.error);
  };

  const handleNext = () => {
    if (currentStepIndex < TOUR_STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      // Finished all steps
      triggerConfetti();
      handleClose();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // Ignore if confetti not supported
    }
  };

  const currentStep = TOUR_STEPS[currentStepIndex];
  const StepIcon = currentStep.icon;
  const progressPercent = Math.round(((currentStepIndex + 1) / TOUR_STEPS.length) * 100);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div
            dir={dir}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          >
            {/* Ambient Background Glow behind Card */}
            <div className="absolute w-[600px] h-[400px] bg-gradient-to-tr from-amber-500/15 via-orange-500/10 to-transparent rounded-full blur-[120px] pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-xl bg-slate-950 text-white rounded-3xl border border-white/15 shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden"
            >
              {/* Top Accent Gradient Line */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600" />

              {/* Close Button */}
              <button
                type="button"
                onClick={handleClose}
                className="absolute top-4 ltr:right-4 rtl:left-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                title={isAr ? "إغلاق الجولة" : "Fermer la visite"}
              >
                <X className="w-4 h-4" />
              </button>

              {/* Card Body */}
              <div className="p-6 sm:p-8">
                {/* Step Counter & Category Badge */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wide uppercase">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{currentStep.badge[language] || currentStep.badge.ar}</span>
                  </div>

                  <span className="font-mono text-xs font-bold text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                    {currentStepIndex + 1} / {TOUR_STEPS.length}
                  </span>
                </div>

                {/* Animated Step Icon Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${currentStep.color} flex items-center justify-center text-slate-950 shadow-lg shrink-0`}>
                    <StepIcon className="w-7 h-7 stroke-[2.2]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                      {currentStep.title[language] || currentStep.title.ar}
                    </h3>
                  </div>
                </div>

                {/* Description Text */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal mb-5">
                  {currentStep.desc[language] || currentStep.desc.ar}
                </p>

                {/* Pro-Tip Box */}
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs font-medium text-amber-200/90 leading-relaxed mb-6">
                  {currentStep.tip[language] || currentStep.tip.ar}
                </div>

                {/* Direct Action Link if provided */}
                {currentStep.actionHref && (
                  <div className="mb-6">
                    <Link
                      href={currentStep.actionHref}
                      onClick={handleClose}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/15 transition-all hover:scale-[1.02]"
                    >
                      <span>{currentStep.actionText[language] || currentStep.actionText.ar}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </Link>
                  </div>
                )}

                {/* Direct Pro Modal Trigger for final step */}
                {currentStep.isProTrigger && onOpenProModal && (
                  <div className="mb-6">
                    <Button
                      type="button"
                      onClick={() => {
                        handleClose();
                        onOpenProModal();
                      }}
                      className="w-full h-11 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm shadow-md cursor-pointer transition-transform hover:scale-[1.01]"
                    >
                      <span>{currentStep.actionText[language] || currentStep.actionText.ar}</span>
                    </Button>
                  </div>
                )}

                {/* Progress Bar */}
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mb-6">
                  <motion.div
                    className="h-full bg-gradient-to-r from-amber-400 to-orange-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Bottom Navigation Controls */}
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {isAr ? "تخطي الجولة" : isFr ? "Passer le tour" : "Skip tour"}
                  </button>

                  <div className="flex items-center gap-2">
                    {currentStepIndex > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handlePrev}
                        className="h-9 px-3.5 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-bold cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180 ltr:mr-1 rtl:ml-1" />
                        <span>{isAr ? "السابق" : isFr ? "Précédent" : "Back"}</span>
                      </Button>
                    )}

                    <Button
                      type="button"
                      size="sm"
                      onClick={handleNext}
                      className="h-9 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black text-xs cursor-pointer shadow-sm"
                    >
                      <span>
                        {currentStepIndex === TOUR_STEPS.length - 1
                          ? isAr ? "إتمام الجولة 🎉" : isFr ? "Terminer 🎉" : "Complete 🎉"
                          : isAr ? "التالي ←" : isFr ? "Suivant →" : "Next →"}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
