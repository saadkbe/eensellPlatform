"use client";

import { XCircle, CheckCircle2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/landing/LanguageProvider";

export function TransformationSection() {
  const { dir, language } = useLanguage();

  const beforeItems =
    language === "ar"
      ? [
          "إهدار أكثر من 4 ساعات يومياً في نسخ ولصق الأرقام يدوياً من خرائط جوجل في ملفات إكسل مبعثرة.",
          "إرسال رسائل عشوائية مملة يتجاهلها أصحاب الشركات في المغرب فوراً أو يعتبرونها رسائل مزعجة (Spam).",
          "انعدام الثقة عند تقديم العروض: عدم معرفة ما هي خدمة الذكاء الاصطناعي المناسبة أو كم تطلب بالدرهم.",
          "صعوبة كتابة عروض أسعار (Devis) قانونية مغربية، وملاحقة العملاء للدفع بدون أي عقود تحميك.",
          "العمل بمفردك في عزلة وتخبط بدون موجه خبير يراجع معك رسائلك أو يساعدك في الرد على اعتراضات الزبائن.",
        ]
      : language === "fr"
      ? [
          "Perdre 4h+ par jour à copier-coller manuellement des numéros depuis Google dans des fichiers Excel désordonnés.",
          "Envoyer des messages génériques froids que les patrons marocains ignorent immédiatement ou signalent comme spam.",
          "Manque total de confiance pour pitcher : ne pas savoir quel service IA vendre ni quel tarif facturer en MAD.",
          "Difficulté à rédiger des devis professionnels, courir après les paiements sans aucun contrat de prestation en place.",
          "Travailler isolé et submergé sans mentor pour relire vos propositions ou vous aider à lever les objections clients.",
        ]
      : [
          "Wasting 4+ hours every day manually copy-pasting numbers from Google search into messy spreadsheets.",
          "Sending generic, boring cold messages that Moroccan business owners immediately ignore or mark as spam.",
          "Zero confidence when pitching: not knowing what AI service to offer or how much to charge in MAD.",
          "Struggling to write legal Moroccan devis, chasing clients for payment, and having zero contracts in place.",
          "Isolated and overwhelmed with no experienced mentor to review pitches or troubleshoot client objections.",
        ];

  const afterItems =
    language === "ar"
      ? [
          "استخراج أكثر من 200 شركة وعيادة مؤهلة مع أرقام واتساب أصحاب القرار المباشرة في 3 دقائق فقط.",
          "إرسال تسجيلات صوتية بالدارجة ورسائل فرنسية ذكية تحقق نسبة تجاوب استثنائية تتجاوز 84%.",
          "تقديم خدمات روبوتات واتساب جاهزة وحلول أتمتة مربحة بعقود شهرية تتراوح بين 10,000 و 30,000 درهم.",
          "إنشاء عروض أسعار (Devis) وفواتير مغربية قانونية مع شرط دفعة مقدمة 50% بنقرة زر واحدة كـ PDF.",
          "حضور جلستين مباشرتين أسبوعياً عبر Zoom مع سعد لمراجعة عروضك ومرافقتك خطوة بخطوة وسط مجتمع طموح.",
        ]
      : language === "fr"
      ? [
          "Extraire 200+ entreprises et cliniques qualifiées avec numéros WhatsApp vérifiés des décideurs en 3 minutes.",
          "Déployer des notes vocales en Darija et des emails IA en français obtenant un taux de réponse exceptionnel de 84%+.",
          "Proposer des bots WhatsApp et automatisations à forte valeur ajoutée facturés entre 10 000 et 30 000 MAD.",
          "Générer des devis et factures conformes aux pratiques marocaines avec 50% d'acompte en un seul clic.",
          "Participer à 2 sessions Zoom hebdomadaires en direct avec Saad pour optimiser vos offres et closer vos deals.",
        ]
      : [
          "Scraping 200+ qualified clinics, firms & agencies with verified decision-maker WhatsApp numbers in 3 minutes.",
          "Deploying proven Darija voice notes & French AI emails that achieve an exceptional 84%+ response rate.",
          "Offering high-margin, plug-and-play AI bots (WhatsApp booking, voice agents, CRM reactivations) for 10K–30K MAD.",
          "Generating professional Moroccan devis with 50% upfront deposit terms and legally compliant invoices in 1 click.",
          "Attending 2 live weekly Zoom sessions with Saad to refine proposals, review live deals, and scale with a community.",
        ];

  return (
    <section
      id="how-it-works"
      dir={dir}
      className="relative py-22 sm:py-32 bg-[#050508] text-white overflow-hidden"
    >
      {/* Glowing dark grid + split aura */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.08)_1px,transparent_1px)] bg-[size:60px_60px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 65% at 50% 50%, #000 20%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 65% at 50% 50%, #000 20%, transparent 90%)",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.16)_0%,rgba(234,88,12,0.05)_50%,transparent_75%)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-orange-500/30 mb-5 text-[11px] sm:text-xs font-bold text-orange-300 tracking-wide uppercase backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>
              {language === "ar"
                ? "المقارنة الحقيقية"
                : language === "fr"
                ? "La Réalité du Marché"
                : "The Reality Check"}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-center text-3xl sm:text-4xl md:text-[3.25rem] font-black text-white tracking-[-0.03em] leading-[1.1] mb-5"
          >
            {language === "ar" ? (
              <>
                توقف عن التخبط اليدوي.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                  وانتقل إلى أتمتة الأرباح.
                </span>
              </>
            ) : language === "fr" ? (
              <>
                Arrêtez le Bricolage Manuel.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                  Passez à la Croissance Prédictible.
                </span>
              </>
            ) : (
              <>
                Stop The Manual Churn.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-400">
                  Switch to Predictable Growth.
                </span>
              </>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-center text-sm sm:text-base text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            {language === "ar"
              ? "إليك الفرق الجوهري بين المستقل الذي يعاني للحصول على مشاريع بسيطة، ورائد أعمال وكالة الذكاء الاصطناعي الذي يبرم عقوداً شهرية بين 15,000 و 30,000 درهم."
              : language === "fr"
              ? "Voici ce qui sépare les freelances épuisés des fondateurs d'agences IA automatisées qui génèrent 15 000 à 30 000 MAD chaque mois au Maroc."
              : "Here is what separates struggling freelancers from automated Moroccan agency founders generating 15,000 to 30,000 MAD every single month."}
          </motion.p>
        </div>

        {/* ── THE VS ARENA ── */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Center Floating VS Orb (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-16 h-16 rounded-full bg-[#050508] p-1.5 shadow-[0_0_45px_rgba(249,115,22,0.45)]"
          >
            <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1A1A26] to-[#09090D] border border-orange-500/50 flex items-center justify-center text-xs font-black tracking-widest text-orange-400 font-mono shadow-inner">
              VS
            </div>
          </div>

          {/* ── BEFORE CARD (Refined Smoked Obsidian Glass) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-[30px] p-[1px] bg-gradient-to-b from-rose-500/25 via-white/[0.08] to-white/[0.03] shadow-[0_24px_65px_-15px_rgba(0,0,0,0.75)]"
          >
            <div className="relative h-full rounded-[29px] bg-gradient-to-b from-[#110D11] via-[#0A0A0F] to-[#08080C] p-6 sm:p-9 flex flex-col justify-between text-start overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -left-20 w-52 h-52 rounded-full bg-rose-500/10 blur-3xl"
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/12 border border-rose-500/25 text-rose-300 font-extrabold text-[11px] uppercase tracking-wider mb-6">
                  <XCircle className="w-3.5 h-3.5 text-rose-400" />
                  <span>
                    {language === "ar"
                      ? "قبل الانضمام: كابوس العمل التقليدي"
                      : language === "fr"
                      ? "Avant : Le Freelance Traditionnel"
                      : "The Traditional Freelance Nightmare"}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-zinc-100 mb-6 tracking-tight">
                  {language === "ar"
                    ? "تشتت، عمل يدوي مجهد، ونتائج غير مضمونة"
                    : language === "fr"
                    ? "Dispersé, Manuel & Imprévisible"
                    : "Scattered, Manual & Unpredictable"}
                </h3>

                <ul className="space-y-3">
                  {beforeItems.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.05] text-xs sm:text-[13.5px] text-zinc-400 font-medium leading-relaxed"
                    >
                      <div className="w-6 h-6 rounded-xl bg-rose-500/12 border border-rose-500/25 flex items-center justify-center shrink-0 mt-0.5 text-rose-400">
                        <XCircle className="w-3.5 h-3.5" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-7 p-4 rounded-2xl bg-rose-500/[0.07] border border-rose-500/20 text-xs font-semibold text-rose-200/90 flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0" />
                <span>
                  {language === "ar"
                    ? "النتيجة: إرهاق مستمر، عقود ضعيفة، وتخبط مالي دائم."
                    : language === "fr"
                    ? "Résultat : Épuisement, petits forfaits et instabilité financière."
                    : "Result: Exhaustion, low retainers, constant feast or famine cycle."}
                </span>
              </div>
            </div>
          </motion.div>

          {/* ── AFTER CARD (Signature Radiant Top-Rim Eensell Chassis) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-[30px] p-[2px] bg-gradient-to-b from-[#FF6B4A] via-[#F97316]/55 to-white/[0.1] shadow-[0_-8px_50px_-12px_rgba(249,115,22,0.45),0_32px_85px_rgba(0,0,0,0.85)]"
          >
            <div className="relative h-full rounded-[28px] bg-gradient-to-b from-[#141118] via-[#0B0B11] to-[#08080D] p-6 sm:p-9 flex flex-col justify-between text-start overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 inset-x-0 h-52 bg-gradient-to-b from-orange-500/18 to-transparent blur-3xl"
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/35 text-orange-300 font-extrabold text-[11px] uppercase tracking-wider mb-6 shadow-[0_0_20px_-6px_rgba(249,115,22,0.5)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-orange-400" />
                  <span>
                    {language === "ar"
                      ? "بعد الانضمام: محرك إينسيل الذكي المؤتمت"
                      : language === "fr"
                      ? "Après : Le Moteur Autonome Eensell"
                      : "The Eensell Autonomous Engine"}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white mb-6 tracking-tight">
                  {language === "ar"
                    ? "نظام منظم، أتمتة كاملة، وعقود شهرية مجزية"
                    : language === "fr"
                    ? "Fluide, Automatisé & Rémunérateur"
                    : "Streamlined, Automated & Lucrative"}
                </h3>

                <ul className="space-y-3">
                  {afterItems.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.035] border border-orange-500/15 hover:border-orange-500/35 hover:bg-white/[0.05] transition-colors text-xs sm:text-[13.5px] text-zinc-100 font-medium leading-relaxed"
                    >
                      <div className="w-6 h-6 rounded-xl bg-gradient-to-br from-orange-500/25 to-amber-500/10 border border-orange-500/40 flex items-center justify-center shrink-0 mt-0.5 text-orange-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-7 p-4 rounded-2xl bg-gradient-to-r from-orange-500/15 via-amber-500/10 to-transparent border border-orange-500/30 text-xs font-bold text-orange-200 flex items-center gap-2.5">
                <span className="flex h-2 w-2 rounded-full bg-orange-400 animate-pulse shrink-0" />
                <span>
                  {language === "ar"
                    ? "النتيجة: عقود شهرية بين 15,000 و 30,000 درهم، عملاء من الطراز الرفيع، وعمل منظم."
                    : language === "fr"
                    ? "Résultat : Contrats de 15 000 à 30 000 MAD/mois, clients prestigieux et sérénité."
                    : "Result: 15K–30K MAD monthly retainers, high-status clients, automated workflow."}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
