"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, MessageCircle, Sparkles, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";
import { Button } from "@/components/ui/button";

export function FaqSection() {
  const { t, dir, isRTL, language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: language === "ar"
        ? "واش كنحتاج راس مال أو خبرة في البرمجة؟"
        : t("faq_q1"),
      a: language === "ar"
        ? "لا، المنصة مصممة للمبتدئين 100%. كنخدمو بأدوات بدون برمجة (No-Code) وقوالب جاهزة للنسخ واللصق، ومفاتيح الـ API كتخدم بتكلفة رمزية جداً (حوالي 10 إلى 20 درهم في الشهر)."
        : t("faq_a1"),
    },
    {
      q: language === "ar"
        ? "كيفاش كيتفعل الحساب ديالي من بعد الدفع؟"
        : t("faq_q2"),
      a: language === "ar"
        ? "بمجرد إرسال التحويل البنكي (CIH أو Attijari) ورفع وصل الدفع في صفحة الترقية، كيتفعل حسابك الكامل في الجامعة و Eensell Workspace في أقل من ساعة."
        : t("faq_a2"),
    },
    {
      q: language === "ar"
        ? "واش نقدر نخدم من التليفون ولا خاصني حاسوب (PC)؟"
        : t("faq_q3"),
      a: language === "ar"
        ? "تقدر تفرج في الدروس من التليفون، ولكن باش تطبق الأتمتة على Make.com وتخدم بـ Eensell Workspace بشكل مريح، ضروري يكون عندك حاسوب (Laptop أو PC)."
        : t("faq_a3"),
    },
    {
      q: language === "ar"
        ? "شنو كنستافد بالضبط مقابل 499 درهم؟"
        : t("faq_q4"),
      a: language === "ar"
        ? "كتاخد وصول كامل لتحدي الـ 60 يوماً مع 9 وحدات تطبيقية، قوالب Make.com الجاهزة، وشهر كامل مجاناً في نظام Eensell Workspace OS لاستخراج العملاء وإدارة الصفقات. هاد 499 درهم مخصصة لتحدي الـ 60 يوماً، وملي كيسالي كيبدا إصدار جديد. وبالنسبة لمساحة العمل Workspace كتقدر تجددها باختيارك بين 3 أشهر (499 درهم)، 6 أشهر (799 درهم)، أو سنة كاملة (1,299 درهم)."
        : t("faq_a4"),
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      dir={dir}
      className="relative py-24 sm:py-32 bg-slate-950 text-white overflow-hidden border-t border-white/10"
    >
      {/* ── AMBIENT LUMINOUS GLOW ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-gradient-to-tr from-orange-500/10 via-amber-500/5 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="container max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* ── SECTION HEADER ── */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-orange-500/30 text-xs font-bold text-orange-400 tracking-wide uppercase mb-4 shadow-lg backdrop-blur-md"
          >
            <HelpCircle className="w-3.5 h-3.5 text-orange-400" />
            <span>
              {language === "ar"
                ? "الأسئلة الشائعة"
                : language === "fr"
                ? "Questions Fréquentes"
                : "Frequently Asked Questions"}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4"
          >
            {language === "ar" ? (
              <>
                كل ما تحتاج معرفته{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">
                  قبل الانضمام لـ V2
                </span>
              </>
            ) : language === "fr" ? (
              <>
                Tout ce que vous devez savoir{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">
                  avant de rejoindre V2
                </span>
              </>
            ) : (
              <>
                Everything you need to know{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">
                  before joining V2
                </span>
              </>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-sm sm:text-base text-slate-400 font-medium max-w-xl mx-auto leading-relaxed"
          >
            {language === "ar"
              ? "إجابات واضحة وشفافة على الأسئلة الأكثر شيوعاً لتنطلق وأنت مرتاح البال 100%."
              : language === "fr"
              ? "Des réponses claires et directes aux questions les plus posées avant de se lancer."
              : "Direct, transparent answers to the most common questions before getting started."}
          </motion.p>
        </div>

        {/* ── INTERACTIVE 4-QUESTION ACCORDION ── */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-slate-900/95 border-orange-500/40 shadow-[0_10px_35px_-10px_rgba(249,115,22,0.2)] ring-1 ring-orange-500/25"
                    : "bg-slate-900/50 border-white/10 hover:border-white/20 hover:bg-slate-900/80"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-start flex items-center justify-between gap-4 cursor-pointer select-none group"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 flex-1">
                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl font-mono text-xs sm:text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                          : "bg-slate-800 text-slate-400 group-hover:text-white group-hover:bg-slate-700"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-sm sm:text-base md:text-lg font-bold transition-colors ${
                        isOpen ? "text-orange-400" : "text-white group-hover:text-slate-200"
                      }`}
                    >
                      {faq.q}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-orange-500/20 border-orange-500/40 text-orange-400 rotate-180"
                        : "bg-slate-800/80 border-white/10 text-slate-400 group-hover:text-white group-hover:border-white/20"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 transition-transform duration-300" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 sm:pt-2 border-t border-white/5">
                        <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed font-normal">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* ── STILL HAVE QUESTIONS MINI HELPER ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 sm:mt-12 p-6 rounded-3xl bg-slate-900/60 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                {language === "ar"
                  ? "ما زال عندك سؤال ما لقيتيهش هنا؟"
                  : language === "fr"
                  ? "Vous avez encore une question ?"
                  : "Still have a question?"}
              </p>
              <p className="text-xs text-slate-400 font-medium">
                {language === "ar"
                  ? "تواصل معنا مباشرة عبر الواتساب وسنجيبك في أقرب وقت."
                  : language === "fr"
                  ? "Écrivez-nous directement sur WhatsApp pour une réponse rapide."
                  : "Chat directly with us on WhatsApp for a quick answer."}
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/212666065608?text=Bonjour%20Saad,%20j'ai%20une%20question%20avant%20de%20rejoindre%20Eensell%20University"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              size="sm"
              variant="outline"
              className="w-full sm:w-auto h-10 px-5 text-xs font-bold bg-white/5 hover:bg-white/10 text-white border-white/15 hover:border-white/30 rounded-xl cursor-pointer transition-all inline-flex items-center justify-center gap-2"
            >
              <span>{language === "ar" ? "تواصل على الواتساب" : "Chat on WhatsApp"}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
