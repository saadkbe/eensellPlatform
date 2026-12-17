"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, MessageCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function FaqSection() {
  const { t, dir, isRTL, language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q:
        language === "ar"
          ? "واش كنحتاج راس مال أو خبرة في البرمجة؟"
          : t("faq_q1"),
      a:
        language === "ar"
          ? "لا، المنصة مصممة للمبتدئين 100%. كنخدمو بأدوات بدون برمجة (No-Code) وقوالب جاهزة للنسخ واللصق، ومفاتيح الـ API كتخدم بتكلفة رمزية جداً (حوالي 10 إلى 20 درهم في الشهر)."
          : t("faq_a1"),
    },
    {
      q:
        language === "ar"
          ? "كيفاش كيتفعل الحساب ديالي من بعد الدفع؟"
          : t("faq_q2"),
      a:
        language === "ar"
          ? "يمكنك الدفع من أي حساب بنكي في المغرب (CIH، التجاري، الشعبي، BMCE، البريد بنك، CFG...) أو عبر Wafacash / Cash Plus ما دمت تحوّل المبلغ إلى الـ RIB الموجود في صفحة التسعير. بعد إرسال وصل الدفع على الواتساب، يتم تفعيل حسابك الكامل في الجامعة و Eensell Workspace في أقل من ساعة."
          : language === "fr"
          ? "Vous pouvez payer depuis n'importe quel compte bancaire marocain (CIH, Attijariwafa, Banque Populaire, BMCE, Al Barid, CFG...) ou via Wafacash / Cash Plus tant que vous utilisez le RIB fourni. Envoyez simplement votre reçu sur WhatsApp et votre accès complet est activé en moins d'1 heure."
          : "You can pay from any Moroccan bank account (CIH, Attijariwafa, Banque Populaire, BMCE, Al Barid, CFG...) or via Wafacash / Cash Plus as long as you transfer to the RIB provided. Once you send your receipt on WhatsApp, your full University + Workspace access is activated in under 1 hour.",
    },
    {
      q:
        language === "ar"
          ? "واش نقدر نخدم من التليفون ولا خاصني حاسوب (PC)؟"
          : t("faq_q3"),
      a:
        language === "ar"
          ? "تقدر تفرج في الدروس من التليفون، ولكن باش تطبق الأتمتة على Make.com وتخدم بـ Eensell Workspace بشكل مريح، ضروري يكون عندك حاسوب (Laptop أو PC)."
          : t("faq_a3"),
    },
    {
      q:
        language === "ar"
          ? "شنو كنستافد بالضبط مقابل 499 درهم؟"
          : t("faq_q4"),
      a:
        language === "ar"
          ? "مقابل 499 درهم (مرة واحدة) كتاخد منظومة بناء وكالة الذكاء الاصطناعي كاملة: تحدي 60 يوماً العملي، 7 وحدات تطبيقية + إضافات كل أسبوع، قوالب Make.com الجاهزة للبيع، لقاءين مباشرين أسبوعياً مع سعد، ومجتمع المؤسسين — بالإضافة إلى 3 أشهر مجانية كاملة في Eensell Workspace OS (شهران يغطيان التحدي كاملاً + الشهر الثالث هدية باش تركز فقط على إغلاق الصفقات). كتقدر تصدّر جميع عملاءك لملف CSV في أي وقت بدون أي احتكار، والتجديد بعد 3 أشهر اختياري 100% (3 أشهر: 499 درهم، 6 أشهر: 799 درهم، أو سنة: 1,299 درهم)."
          : t("faq_a4"),
    },
    {
      q:
        language === "ar"
          ? "واش خاصني نخلص على API Keys ولا كاين خطر البان في واتساب؟"
          : language === "fr"
          ? "Faut-il payer des clés API ? Y a-t-il un risque de blocage WhatsApp ?"
          : "Do I have to pay for API keys, and is there any WhatsApp spam/ban risk?",
      a:
        language === "ar"
          ? "أدوات الـ CRM، إنشاء الـ Devis والفواتير بالدرهم، وقوالب رسائل الواتساب والإيميلات كتخدم بـ 0 درهم بدون أي API key. فقط إذا بغيتي البحث المباشر في خرائط جوجل أو التوليد بـ GPT-4o كتربط مفتاحك الخاص بالتكلفة الخام (~10 إلى 20 درهم شهرياً بدون أي عمولة علينا). وبالنسبة للواتساب، الاستوديو مصمم للتواصل الشخصي 1-لـ-1 والرسائل الصوتية بالدارجة بفتح يدوي مباشر — ماشي إرسال عشوائي جماعي (Spam)، وبالتالي رقمك كيبقى آمن 100%."
          : language === "fr"
          ? "Le CRM, les Devis/Factures MAD et les scripts WhatsApp/Email fonctionnent gratuitement sans aucune clé API. Vos clés personnelles ne servent que pour la génération IA live ou le scraping en direct au prix coûtant brut (~10–20 MAD/mois, zéro marge). Côté WhatsApp, le studio lance des conversations manuelles 1-à-1 et notes vocales en Darija — aucun envoi de masse ni spam, votre numéro reste totalement protégé."
          : "The CRM, Moroccan MAD Invoices, and built-in WhatsApp/Email templates work at 0 MAD with no API key required. You only plug in your own keys if you want live AI generation or live Google Maps scraping at raw wholesale cost (~10–20 MAD/month, zero SaaS markup). For WhatsApp, the studio launches personalized 1-to-1 chats and Darija voice notes manually — never bulk spam blasts — keeping your number safe.",
    },
    {
      q:
        language === "ar"
          ? "أنا خدام أو كنقرا في الجامعة — شحال ديال الوقت كنحتاج يومياً؟"
          : language === "fr"
          ? "J'ai les études ou un emploi 9h–17h — combien de temps par jour faut-il ?"
          : "I have university or a 9–5 job — how much time per day do I need?",
      a:
        language === "ar"
          ? "ساعة إلى ساعتين يومياً كافية تماماً. جميع الدروس مسجلة ومقسمة لخطوات قصيرة وتطبيقية، وحتى اللقاءات الأسبوعية المباشرة كتبقى مسجلة في الأرشيف باش تقدر تتفرج فيها في أي وقت يناسبك."
          : language === "fr"
          ? "1 à 2 heures par jour suffisent largement. Toutes les leçons sont enregistrées en modules courts et actionnables, et chaque session live hebdomadaire est disponible en replay 24h/24."
          : "1 to 2 hours per day is more than enough. All lessons are bite-sized and on-demand, and every weekly live call is recorded and added to the replay vault so you never miss anything.",
    },
    {
      q:
        language === "ar"
          ? "واش ضروري نكون كنهضر بالفرنسية أو الإنجليزية بطلاقة؟"
          : language === "fr"
          ? "Faut-il parler parfaitement français ou anglais ?"
          : "Do I need to be fluent in French or English?",
      a:
        language === "ar"
          ? "لا أبداً. التكوين كامل مشروح بالدارجة المغربية وبأسلوب بسيط، والرسائل الصوتية للزبائن بالدارجة. وبالنسبة للإيميلات والعروض الرسمية بالفرنسية أو الإنجليزية، أدوات الذكاء الاصطناعي داخل Workspace كتكتبها ليك باحترافية في ثواني."
          : language === "fr"
          ? "Pas du tout. La formation est expliquée clairement en Darija, les scripts vocaux WhatsApp sont prêts en Darija, et l'IA intégrée dans le Workspace rédige tous vos emails et devis professionnels en français ou en anglais en quelques secondes."
          : "Not at all. The training is explained simply in Darija, the WhatsApp outreach scripts are ready in Darija, and the built-in AI inside Workspace writes professional French or English emails and proposals for you in seconds.",
    },
    {
      q:
        language === "ar"
          ? "واش خاصني تكون عندي شركة (SARL أو المقاول الذاتي) باش نبدا؟"
          : language === "fr"
          ? "Faut-il déjà avoir une entreprise (Auto-Entrepreneur ou SARL) pour commencer ?"
          : "Do I need a registered company (Auto-Entrepreneur / SARL) to start?",
      a:
        language === "ar"
          ? "لا، ما تحتاجش شركة باش تبدا تتعلم أو تجيب أول زبون. تقدر تبدا دابا، وبمجرد ما تبدأ توقع أول عقودك تقدر تصاوب بطاقة المقاول الذاتي (Auto-Entrepreneur) فالمغرب بسهولة وبشكل مجاني."
          : language === "fr"
          ? "Non, vous n'avez besoin d'aucun statut juridique pour démarrer et décrocher vos premiers clients. Dès vos premiers contrats, vous pourrez obtenir le statut Auto-Entrepreneur au Maroc très simplement et gratuitement."
          : "No — you don't need a registered company to start learning or sign your first client. Once your first deals come in, you can easily register as an Auto-Entrepreneur in Morocco for free.",
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      dir={dir}
      className="relative py-22 sm:py-32 bg-[#050508] text-white overflow-hidden"
    >
      {/* Subtle Glowing Obsidian Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.07)_1px,transparent_1px)] bg-[size:60px_60px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 40%, #000 15%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 40%, #000 15%, transparent 90%)",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.12)_0%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* ── SECTION HEADER ── */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-orange-500/30 text-[11px] sm:text-xs font-bold text-orange-300 tracking-wide uppercase mb-5 backdrop-blur-md"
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
            transition={{ delay: 0.08 }}
            className="text-center text-3xl sm:text-4xl md:text-[3rem] font-black text-white tracking-[-0.03em] leading-[1.12] mb-4 text-balance"
          >
            {language === "ar" ? (
              <>
                كل ما تحتاج معرفته{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                  قبل الانضمام لـ V2
                </span>
              </>
            ) : language === "fr" ? (
              <>
                Tout ce que vous devez savoir{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                  avant de rejoindre V2
                </span>
              </>
            ) : (
              <>
                Everything you need to know{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                  before joining V2
                </span>
              </>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-center text-sm sm:text-base text-zinc-400 font-medium max-w-xl mx-auto leading-relaxed"
          >
            {language === "ar"
              ? "إجابات واضحة وشفافة على الأسئلة الأكثر شيوعاً لتنطلق وأنت مرتاح البال 100%."
              : language === "fr"
              ? "Des réponses claires et directes aux questions les plus posées avant de se lancer."
              : "Direct, transparent answers to the most common questions before getting started."}
          </motion.p>
        </div>

        {/* ── PRECISION DARK GLASS ACCORDION ── */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className={`relative rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#0C0C12] border-orange-500/45 shadow-[0_14px_45px_-12px_rgba(249,115,22,0.25)]"
                    : "bg-white/[0.025] border-white/[0.08] hover:border-white/[0.18] hover:bg-white/[0.04]"
                }`}
              >
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent"
                  />
                )}

                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-start flex items-center justify-between gap-4 cursor-pointer select-none group"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 flex-1">
                    <span
                      className={`w-8 h-8 rounded-xl font-mono text-xs font-black flex items-center justify-center shrink-0 transition-all ${
                        isOpen
                          ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-[0_0_18px_rgba(249,115,22,0.45)]"
                          : "bg-white/[0.06] text-zinc-400 border border-white/[0.08] group-hover:text-white"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-sm sm:text-base md:text-[17px] font-bold transition-colors ${
                        isOpen ? "text-white" : "text-zinc-200 group-hover:text-white"
                      }`}
                    >
                      {faq.q}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-orange-500/15 border-orange-500/40 text-orange-400 rotate-180"
                        : "bg-white/[0.04] border-white/10 text-zinc-400 group-hover:text-white"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-white/[0.06]">
                        <p className="text-xs sm:text-sm md:text-[15px] text-zinc-300 leading-relaxed font-normal">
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

        {/* ── WHATSAPP CONCIERGE CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 relative rounded-[26px] p-[1px] bg-gradient-to-r from-orange-500/45 via-white/[0.12] to-white/[0.06] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]"
        >
          <div className="relative p-6 sm:p-7 rounded-[25px] bg-gradient-to-r from-[#13111A] via-[#0B0B11] to-[#09090E] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -left-12 w-36 h-36 rounded-full bg-orange-500/18 blur-3xl"
            />
            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500/25 to-amber-500/10 border border-orange-500/35 flex items-center justify-center text-orange-400 shrink-0 shadow-[0_8px_24px_-6px_rgba(249,115,22,0.4)]">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-black text-white tracking-tight">
                  {language === "ar"
                    ? "ما زال عندك سؤال ما لقيتيهش هنا؟"
                    : language === "fr"
                    ? "Vous avez encore une question ?"
                    : "Still have a question?"}
                </p>
                <p className="text-xs sm:text-[13px] text-zinc-400 font-medium mt-0.5">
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
              className="relative z-10 w-full sm:w-auto group"
            >
              <span className="w-full sm:w-auto h-11 px-6 text-xs font-bold bg-white hover:bg-zinc-100 text-zinc-950 rounded-full shadow-[0_8px_24px_-8px_rgba(255,255,255,0.3)] hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2">
                <span>{language === "ar" ? "تواصل على الواتساب" : "Chat on WhatsApp"}</span>
                <ArrowRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    isRTL
                      ? "rotate-180 group-hover:-translate-x-0.5"
                      : "group-hover:translate-x-0.5"
                  }`}
                />
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
