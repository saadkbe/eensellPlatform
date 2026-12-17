"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Sparkles,
  Crown,
  MapPin,
  MessageSquare,
  Mail,
  Users,
  Receipt,
  ShieldCheck,
  Clock,
  Lock,
  Landmark,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Database,
} from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { startWorkspaceThreeMonthAccessAction } from "@/actions/workspace.actions";
import { toast } from "sonner";

const RIB_NUMBER = "230825354630321100590031";
const RIB_DISPLAY = "2308 2535 4630 3211 0059 0031";
const BENEFICIARY = "MONSIEUR SAAD KAABOUCHE";
const WHATSAPP_NUMBER = "212666065608";

type UpgradePlan = "3months" | "6months" | "1year";

interface WorkspaceAccessGateProps {
  mode: "start" | "expired";
  studentName?: string;
  savedCounts?: {
    leads: number;
    retainers: number;
    invoices: number;
  };
}

export function WorkspaceAccessGate({
  mode,
  studentName = "Founder",
  savedCounts = { leads: 0, retainers: 0, invoices: 0 },
}: WorkspaceAccessGateProps) {
  const { language, dir, isRTL } = useLanguage();
  const router = useRouter();

  const [isStarting, setIsStarting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<UpgradePlan>("6months");
  const [copiedRib, setCopiedRib] = useState(false);

  const isAr = language === "ar";
  const isFr = language === "fr";

  if (unlocked) return null;

  const handleStartThreeMonths = async () => {
    setIsStarting(true);
    try {
      const res = await startWorkspaceThreeMonthAccessAction();
      if (res.success) {
        try {
          confetti({
            particleCount: 75,
            spread: 65,
            origin: { y: 0.6 },
            colors: ["#10B981", "#34D399", "#F59E0B", "#FFFFFF"],
          });
        } catch {
          // ignore confetti errors in restricted webviews
        }

        window.dispatchEvent(
          new CustomEvent("workspace-trial-updated", { detail: res })
        );

        toast.success(
          isAr
            ? "تم تفعيل 3 أشهر مجانية من Eensell Workspace Premium! العد التنازلي بدأ الآن."
            : isFr
            ? "Vos 3 mois d'accès Premium sont activés ! Le compte à rebours a commencé."
            : "Your 3 Months Premium Access is now active! Your 90-day countdown has started."
        );

        setUnlocked(true);
        router.refresh();
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Could not activate Workspace access";
      toast.error(message);
    } finally {
      setIsStarting(false);
    }
  };

  const handleCopyRib = async () => {
    try {
      await navigator.clipboard.writeText(RIB_NUMBER);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = RIB_NUMBER;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedRib(true);
    toast.success(
      isAr ? "تم نسخ رقم الـ RIB بنجاح!" : isFr ? "RIB copié !" : "RIB copied!"
    );
    window.setTimeout(() => setCopiedRib(false), 2200);
  };

  /* ──────────────────────────────────────────────────────────────────────────
     MODE A: FIRST-TIME POPUP — "START YOUR 3 MONTHS PREMIUM ACCESS"
     ────────────────────────────────────────────────────────────────────────── */
  if (mode === "start") {
    const includedTools = [
      {
        icon: MapPin,
        label: isAr
          ? "مستخرج عملاء خرائط جوجل + CSV"
          : isFr
          ? "Google Maps Scraper + CSV"
          : "Google Maps Scraper + CSV",
      },
      {
        icon: MessageSquare,
        label: isAr
          ? "استوديو واتساب بالدارجة (1-لـ-1)"
          : isFr
          ? "Studio WhatsApp Darija (1-à-1)"
          : "Darija WhatsApp Studio (1-to-1)",
      },
      {
        icon: Mail,
        label: isAr
          ? "كاتب الإيميلات (GPT-4o) + Gmail"
          : isFr
          ? "Cold Email AI (GPT-4o) + Gmail"
          : "Cold Email AI (GPT-4o) + Gmail",
      },
      {
        icon: Users,
        label: isAr
          ? "نظام CRM + الفواتير والـ Devis بالدرهم"
          : isFr
          ? "Pipeline CRM + Devis & Factures MAD"
          : "Pipeline CRM + MAD Invoices",
      },
    ];

    return (
      <div
        dir={dir}
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg rounded-[26px] p-[2px] bg-gradient-to-b from-emerald-400 via-emerald-500/50 to-white/10 shadow-[0_32px_90px_rgba(0,0,0,0.85)] my-auto"
        >
          <div className="relative rounded-[24px] bg-[#080C0B] text-white p-5 sm:p-8 overflow-hidden">
            {/* Ambient Emerald Top Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[200px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.32),transparent_72%)] blur-2xl"
            />

            <div className="relative z-10 text-center space-y-4">
              {/* Top Emerald Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
                <Crown className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  {isAr
                    ? "هدية مشمولة مع تسجيلك • 90 يوماً مجاناً"
                    : isFr
                    ? "INCLUS DANS VOTRE ACCÈS • 90 JOURS OFFERTS"
                    : "INCLUDED WITH YOUR ACCOUNT • 90 DAYS FREE"}
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-[1.85rem] font-black tracking-tight leading-tight text-white">
                  {isAr ? (
                    <>
                      مرحباً {studentName}! ابدأ{" "}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300">
                        3 أشهر مجانية (Premium)
                      </span>
                    </>
                  ) : isFr ? (
                    <>
                      Bienvenue {studentName} ! Lancez vos{" "}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300">
                        3 Mois d&apos;Accès Premium
                      </span>
                    </>
                  ) : (
                    <>
                      Welcome {studentName}! Start Your{" "}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300">
                        3 Months Premium Access
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-md mx-auto">
                  {isAr
                    ? "شهران يغطيان تحدي الـ 60 يوماً كاملاً + الشهر الثالث هدية مجانية لتتفرغ 100% لإغلاق الصفقات."
                    : isFr
                    ? "2 mois pour couvrir 100% du Challenge 60 Jours + un 3e mois bonus offert pour vous concentrer uniquement sur le closing."
                    : "2 months covering the entire 60-Day Challenge + Month 3 as a free bonus month so you can focus purely on closing deals."}
                </p>
              </div>

              {/* 4 Included Tools Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-start pt-1">
                {includedTools.map((tool, idx) => {
                  const Icon = tool.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]"
                    >
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[11.5px] font-bold text-zinc-100 leading-snug">
                        {tool.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Countdown + Data Saved Assurance */}
              <div className="rounded-2xl bg-emerald-500/[0.08] border border-emerald-400/25 p-3.5 text-start flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-[11.5px] text-zinc-300 leading-relaxed">
                  {isAr
                    ? "يبدأ العد التنازلي لـ 3 أشهر (90 يوماً) فور الضغط على الزر أسفله. وبعد انتهاء الـ 3 أشهر تبقى جميع بياناتك وعملاءك محفوظة 100% في حسابك، ولن تحتاج للترقية إلا إذا أردت الاستمرار."
                    : isFr
                    ? "Le compte à rebours de 3 mois (90 jours) démarre dès que vous cliquez ci-dessous. Après 3 mois, toutes vos données et leads restent 100% sauvegardés — vous pourrez renouveler pour continuer."
                    : "Your 3-month (90-day) countdown begins the moment you click below. After 3 months, all your leads, CRM deals & invoices remain 100% safely saved — simply upgrade whenever you're ready to continue."}
                </p>
              </div>

              {/* Primary Emerald Start Button */}
              <div className="pt-1 space-y-2.5">
                <button
                  type="button"
                  onClick={() => void handleStartThreeMonths()}
                  disabled={isStarting}
                  className="w-full h-13 px-6 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 hover:brightness-105 active:scale-[0.98] disabled:opacity-60 text-zinc-950 font-black text-sm shadow-[0_0_32px_rgba(16,185,129,0.5)] border border-emerald-200/60 transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  {isStarting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>
                        {isAr
                          ? "جاري تفعيل 3 أشهر..."
                          : isFr
                          ? "Activation des 3 mois..."
                          : "Activating 3 Months Access..."}
                      </span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr
                          ? "ابدأ الـ 3 أشهر المجانية (Premium Access)"
                          : isFr
                          ? "Démarrer mes 3 Mois d'Accès Premium"
                          : "Start 3 Months Premium Access"}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 stroke-[2.8] shrink-0 ${
                          isRTL ? "rotate-180" : ""
                        }`}
                      />
                    </>
                  )}
                </button>

                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors py-1"
                >
                  <ArrowLeft
                    className={`w-3.5 h-3.5 ${isRTL ? "rotate-180" : ""}`}
                  />
                  <span>
                    {isAr
                      ? "العودة إلى لوحة الأكاديمية"
                      : isFr
                      ? "Retour au tableau de bord Académie"
                      : "Back to Academy Dashboard"}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ──────────────────────────────────────────────────────────────────────────
     MODE B: AFTER 3 MONTHS EXPIRED — DATA 100% SAVED, UPGRADE REQUIRED
     ────────────────────────────────────────────────────────────────────────── */
  const plans = {
    "3months": {
      price: 499,
      label: isAr ? "3 أشهر" : isFr ? "3 Mois" : "3 Months",
      monthly: isAr ? "166 درهم/شهر" : isFr ? "166 MAD/mois" : "166 MAD/mo",
      waText: isAr
        ? "Salam Saad! انتهت فترة الـ 3 أشهر المجانية في Eensell Workspace وأريد ترقية حسابي لباقة 3 أشهر (499 درهم) لاسترجاع العمل على بياناتي المحفوظة."
        : isFr
        ? "Salam Saad! Mes 3 mois gratuits sur Eensell Workspace sont terminés et je souhaite passer au pass 3 Mois (499 MAD) pour continuer avec mes données sauvegardées."
        : "Salam Saad! My 3 months free access on Eensell Workspace has ended and I want to upgrade to the 3 Months pass (499 MAD) to continue with my saved data.",
    },
    "6months": {
      price: 799,
      label: isAr ? "6 أشهر" : isFr ? "6 Mois" : "6 Months",
      monthly: isAr ? "133 درهم/شهر" : isFr ? "133 MAD/mois" : "133 MAD/mo",
      waText: isAr
        ? "Salam Saad! انتهت فترة الـ 3 أشهر المجانية في Eensell Workspace وأريد ترقية حسابي لباقة 6 أشهر (799 درهم)."
        : isFr
        ? "Salam Saad! Mes 3 mois gratuits sur Eensell Workspace sont terminés et je souhaite passer au pass 6 Mois (799 MAD)."
        : "Salam Saad! My 3 months free access on Eensell Workspace has ended and I want to upgrade to the 6 Months pass (799 MAD).",
    },
    "1year": {
      price: 1299,
      label: isAr ? "سنة كاملة" : isFr ? "1 An" : "1 Year",
      monthly: isAr ? "108 درهم/شهر" : isFr ? "108 MAD/mois" : "108 MAD/mo",
      waText: isAr
        ? "Salam Saad! انتهت فترة الـ 3 أشهر المجانية في Eensell Workspace وأريد ترقية حسابي لباقة سنة كاملة (1,299 درهم)."
        : isFr
        ? "Salam Saad! Mes 3 mois gratuits sur Eensell Workspace sont terminés et je souhaite passer au pass 1 An (1 299 MAD)."
        : "Salam Saad! My 3 months free access on Eensell Workspace has ended and I want to upgrade to the 1 Year pass (1,299 MAD).",
    },
  };

  const activePlan = plans[selectedPlan];
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    activePlan.waText
  )}`;

  const totalSavedItems =
    savedCounts.leads + savedCounts.retainers + savedCounts.invoices;

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-xl rounded-[26px] p-[2px] bg-gradient-to-b from-emerald-400 via-emerald-500/50 to-white/10 shadow-[0_32px_95px_rgba(0,0,0,0.9)] my-auto"
      >
        <div className="relative rounded-[24px] bg-[#080C0B] text-white p-5 sm:p-7 overflow-hidden space-y-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[440px] h-[200px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.28),transparent_72%)] blur-2xl"
          />

          {/* Header */}
          <div className="relative z-10 text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-[10.5px] font-extrabold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? "انتهت فترة الـ 3 أشهر المجانية"
                  : isFr
                  ? "VOS 3 MOIS GRATUITS SONT TERMINÉS"
                  : "YOUR 3 MONTHS FREE ACCESS HAS ENDED"}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
              {isAr
                ? "قم بالترقية لفتح مساحة العمل ومتابعة الإغلاق"
                : isFr
                ? "Passez en Pro pour débloquer votre Workspace"
                : "Upgrade to Unlock Your Workspace"}
            </h2>
          </div>

          {/* 100% Data Preserved Guarantee Box */}
          <div className="relative z-10 rounded-2xl bg-emerald-500/12 border border-emerald-400/35 p-3.5 sm:p-4 text-start space-y-2">
            <div className="flex items-center gap-2 text-xs sm:text-[13px] font-black text-emerald-300">
              <Database className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {isAr
                  ? "جميع بياناتك وعملاءك محفوظة 100% بأمان!"
                  : isFr
                  ? "Toutes vos données sont sauvegardées à 100% en sécurité !"
                  : "All your workspace data is 100% safely saved!"}
              </span>
            </div>
            <p className="text-[11.5px] text-zinc-300 leading-relaxed">
              {isAr
                ? "لم يتم حذف أي شيء. بمجرد الترقية ستعود مباشرة لجميع عملاء الـ CRM، الفواتير، والملاحظات الخاصة بك كما تركتها."
                : isFr
                ? "Rien n'a été supprimé. Dès votre renouvellement, vous retrouvez instantanément tous vos leads CRM, factures et notes exactement comme vous les avez laissés."
                : "Nothing has been deleted. The moment you upgrade, all your CRM leads, retainers, invoices, and notes unlock instantly right where you left off."}
            </p>
            {totalSavedItems > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[10.5px] font-mono font-bold text-emerald-200">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/40 border border-emerald-400/25">
                  <Users className="w-3 h-3 text-emerald-400" />
                  <span>{savedCounts.leads} CRM Leads</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/40 border border-emerald-400/25">
                  <Crown className="w-3 h-3 text-emerald-400" />
                  <span>{savedCounts.retainers} Retainers</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/40 border border-emerald-400/25">
                  <Receipt className="w-3 h-3 text-emerald-400" />
                  <span>{savedCounts.invoices} Invoices</span>
                </span>
              </div>
            )}
          </div>

          {/* 3-Plan Selector */}
          <div className="relative z-10 grid grid-cols-3 gap-2">
            {(["3months", "6months", "1year"] as UpgradePlan[]).map((planKey) => {
              const plan = plans[planKey];
              const isSelected = selectedPlan === planKey;
              return (
                <button
                  key={planKey}
                  type="button"
                  onClick={() => setSelectedPlan(planKey)}
                  className={`relative p-2.5 sm:p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    isSelected
                      ? "bg-emerald-500/20 border-emerald-400 ring-1 ring-emerald-400/50 shadow-[0_0_24px_rgba(16,185,129,0.25)]"
                      : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]"
                  }`}
                >
                  {planKey === "6months" && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-emerald-400 text-zinc-950 text-[8.5px] font-black uppercase whitespace-nowrap">
                      {isAr ? "الأكثر طلباً" : isFr ? "Populaire" : "Popular"}
                    </span>
                  )}
                  <div className="text-[10.5px] font-bold text-zinc-300 mt-0.5">
                    {plan.label}
                  </div>
                  <div className="text-base sm:text-lg font-black font-mono text-white mt-0.5">
                    {plan.price.toLocaleString()}{" "}
                    <span className="text-[10px] text-emerald-400">MAD</span>
                  </div>
                  <div className="text-[9px] text-emerald-300/90 font-semibold mt-0.5">
                    {plan.monthly}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Copyable Any-Bank RIB Box */}
          <div className="relative z-10 rounded-xl bg-black/50 border border-emerald-400/30 p-3 flex items-center justify-between gap-2.5 text-start">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-300">
                <Landmark className="w-3 h-3 shrink-0" />
                <span>
                  {isAr
                    ? `من أي بنك مغربي عبر الـ RIB (${BENEFICIARY})`
                    : isFr
                    ? `Depuis toute banque marocaine via ce RIB (${BENEFICIARY})`
                    : `Pay from ANY Moroccan bank via RIB (${BENEFICIARY})`}
                </span>
              </div>
              <p
                dir="ltr"
                className="text-xs sm:text-[13px] font-mono font-black text-white tracking-wider mt-0.5 select-all break-all"
              >
                {RIB_DISPLAY}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyRib()}
              className={`shrink-0 h-8 px-2.5 rounded-lg text-[10.5px] font-black inline-flex items-center gap-1 transition-all cursor-pointer ${
                copiedRib
                  ? "bg-emerald-500 text-zinc-950"
                  : "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/35"
              }`}
            >
              {copiedRib ? (
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>
                {copiedRib
                  ? isAr
                    ? "تم"
                    : "Copied"
                  : isAr
                  ? "نسخ"
                  : "Copy"}
              </span>
            </button>
          </div>

          {/* Upgrade CTA + Return to Academy */}
          <div className="relative z-10 space-y-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <span className="w-full h-12 px-5 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 hover:brightness-105 text-zinc-950 font-black text-xs sm:text-sm shadow-[0_0_28px_rgba(16,185,129,0.45)] flex items-center justify-center gap-2 transition-all">
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>
                  {isAr
                    ? `ترقية باقة ${activePlan.label} (${activePlan.price} درهم عبر واتساب)`
                    : isFr
                    ? `Débloquer le pass ${activePlan.label} (${activePlan.price} MAD sur WhatsApp)`
                    : `Upgrade ${activePlan.label} Pass (${activePlan.price} MAD on WhatsApp)`}
                </span>
              </span>
            </a>

            <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-zinc-400">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1 hover:text-white font-semibold transition-colors"
              >
                <ArrowLeft
                  className={`w-3.5 h-3.5 ${isRTL ? "rotate-180" : ""}`}
                />
                <span>
                  {isAr
                    ? "العودة للأكاديمية"
                    : isFr
                    ? "Retour à l'Académie"
                    : "Back to Academy"}
                </span>
              </Link>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isAr ? "تفعيل فوري" : isFr ? "Activation immédiate" : "Instant unlock"}
                </span>
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
