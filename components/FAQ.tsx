"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const faqs = [
  {
    q: "How is TradeLens different from a spreadsheet?",
    a: "A spreadsheet stores numbers; TradeLens understands them. It automatically calculates your win rate, expectancy, and drawdowns, links every trade to your tags and emotional state, and its AI reviews surface patterns you'd never spot scrolling through rows of cells.",
  },
  {
    q: "Which markets and instruments are supported?",
    a: "TradeLens supports stocks, options, futures, forex, and crypto across 40+ markets, with multi-currency P&L. You can journal any instrument that has an entry, an exit, and a size.",
  },
  {
    q: "How does the AI analysis actually work?",
    a: "Each week, the AI reads your logged trades, tags, and emotion ratings, then produces a plain-English summary: which setups made money, which habits cost you, and one or two specific things to focus on next week. It analyses only your data and never shares it.",
  },
  {
    q: "Can I import my existing trade history?",
    a: "Yes. Upload a CSV export from any platform and map the columns once — TradeLens remembers the mapping for future imports. You can also bulk-add tags to imported trades so your historical data joins your analytics immediately.",
  },
  {
    q: "Is my trading data private and secure?",
    a: "Your data is encrypted in transit and at rest, protected by two-factor authentication, and never sold or shared. You can export everything or permanently delete your account and data at any time.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Absolutely. Monthly plans can be cancelled in one click from settings and remain active until the end of the billing period. Annual plans come with a 14-day money-back guarantee, no questions asked.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-y border-white/5 bg-night-900/60 py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="FAQ"
          title={
            <>
              Questions? <span className="text-accent-light">Answered.</span>
            </>
          }
          subtitle="Everything you need to know before you start journaling."
        />

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen ? "border-accent/40 bg-night-800" : "border-white/10 bg-night-800/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-button-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-heading text-base font-bold text-white sm:text-lg">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-lg leading-none ${
                      isOpen
                        ? "border-accent/50 text-accent-light"
                        : "border-white/15 text-slate-400"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-slate-400">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
