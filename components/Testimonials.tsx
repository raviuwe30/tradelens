"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const testimonials = [
  {
    quote:
      "The AI weekly review caught a pattern I'd missed for months — I kept oversizing after two green days. Fixing that alone paid for the subscription.",
    name: "Arjun M.",
    role: "Equity Trader",
  },
  {
    quote:
      "I've tried spreadsheets, notebooks, everything. This is the first journal I've actually stuck with because logging a trade takes seconds, not minutes.",
    name: "Sarah K.",
    role: "Swing Trader",
  },
  {
    quote:
      "The emotion tracking felt gimmicky at first. Then I saw my win rate on 'anxious' trades was 31% vs 64% when calm. Eye-opening.",
    name: "David R.",
    role: "Options Trader",
  },
  {
    quote:
      "Tagging setups and filtering by them changed how I trade. I dropped two losing strategies and doubled down on the one that actually works.",
    name: "Priya S.",
    role: "Futures Trader",
  },
  {
    quote:
      "As a part-time trader, the mobile entry is everything. I log fills between meetings and do my full review on the weekend.",
    name: "Tom W.",
    role: "Part-Time Trader",
  },
  {
    quote:
      "My drawdowns are shallower and my discipline score keeps climbing. It's like having a trading coach that never sleeps.",
    name: "Elena V.",
    role: "Forex Trader",
  },
];

function Stars() {
  return (
    <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-ember-light" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeader
        label="Testimonials"
        title={
          <>
            Loved by traders who <span className="text-accent-light">take it seriously</span>
          </>
        }
        subtitle="From first-year swing traders to full-time professionals — here's what disciplined journaling looks like."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={(i % 3) * 0.1}>
            <motion.figure
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-night-800/60 p-6 transition-shadow duration-300 hover:border-accent/40 hover:shadow-glow-sm"
            >
              <Stars />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 font-heading text-sm font-bold text-accent-light">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
