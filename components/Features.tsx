"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

type Feature = {
  title: string;
  description: string;
  bullets: string[];
  color: string;
  icon: React.ReactNode;
};

const iconProps = {
  className: "h-5 w-5",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

const features: Feature[] = [
  {
    title: "Advanced Analytics",
    description: "See your performance from every angle with dashboards built for traders.",
    bullets: ["Equity curve & drawdown charts", "Setup-level win rate breakdown", "R-multiple distribution"],
    color: "text-accent-light bg-accent/10",
    icon: (
      <svg {...iconProps}>
        <path d="M4 20V10M10 20V4M16 20v-8M21 20H3" />
      </svg>
    ),
  },
  {
    title: "AI Summariser",
    description: "Weekly AI reviews that read your journal so you don't have to.",
    bullets: ["Plain-English pattern summaries", "Highlights repeated mistakes", "Suggests focus areas"],
    color: "text-fuchsia-400 bg-fuchsia-400/10",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8L12 3zM19 14l.9 2.3L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.7L19 14z" />
      </svg>
    ),
  },
  {
    title: "Fast Trade Entry",
    description: "Log a complete trade in under ten seconds, even mid-session.",
    bullets: ["Keyboard-first quick entry", "CSV & screenshot import", "Templates for repeat setups"],
    color: "text-ember-light bg-ember/10",
    icon: (
      <svg {...iconProps}>
        <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
      </svg>
    ),
  },
  {
    title: "Performance Analytics",
    description: "Know exactly which conditions make you money — and which don't.",
    bullets: ["Time-of-day & day-of-week stats", "Instrument & strategy filters", "Expectancy tracking"],
    color: "text-emerald-400 bg-emerald-400/10",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3a9 9 0 109 9M12 3v9l6.4-6.4M12 3a9 9 0 016.4 2.6" />
      </svg>
    ),
  },
  {
    title: "Custom Tagging System",
    description: "Organise trades your way with unlimited flexible tags.",
    bullets: ["Setup, mistake & market tags", "Combine tags in any report", "Auto-tag rules"],
    color: "text-sky-400 bg-sky-400/10",
    icon: (
      <svg {...iconProps}>
        <path d="M20.6 13.4L11 3.8A2 2 0 009.6 3H5a2 2 0 00-2 2v4.6c0 .5.2 1 .6 1.4l9.6 9.6a2 2 0 002.8 0l4.6-4.6a2 2 0 000-2.6z" />
        <circle cx="7.5" cy="7.5" r="1" />
      </svg>
    ),
  },
  {
    title: "Psychology Tracking",
    description: "Track emotions per trade and see how your state of mind hits your P&L.",
    bullets: ["Mood & confidence ratings", "Revenge-trade detection", "Discipline score over time"],
    color: "text-rose-400 bg-rose-400/10",
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s-7-4.6-9.3-9A5.3 5.3 0 0112 6.3 5.3 5.3 0 0121.3 12c-2.3 4.4-9.3 9-9.3 9z" />
      </svg>
    ),
  },
  {
    title: "Multi-Market Support",
    description: "One journal for every market you trade, in any currency.",
    bullets: ["Stocks, options & futures", "Forex and crypto", "Multi-currency P&L"],
    color: "text-violet-400 bg-violet-400/10",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z" />
      </svg>
    ),
  },
  {
    title: "Data Security",
    description: "Your trading data stays private, encrypted, and fully yours.",
    bullets: ["Encryption at rest & in transit", "Two-factor authentication", "Export or delete anytime"],
    color: "text-teal-400 bg-teal-400/10",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Access Anywhere",
    description: "Journal from your desk or on the move — everything stays in sync.",
    bullets: ["Web, tablet & mobile ready", "Real-time cloud sync", "Offline entry support"],
    color: "text-indigo-400 bg-indigo-400/10",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="13" height="10" rx="1.5" />
        <path d="M7 19h5M9.5 15v4" />
        <rect x="17" y="9" width="4.5" height="8" rx="1" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeader
        label="Features"
        title={
          <>
            Everything you need to{" "}
            <span className="text-accent-light">trade with discipline</span>
          </>
        }
        subtitle="A complete toolkit that captures every trade, decodes your behaviour, and turns raw history into an actionable playbook."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <Reveal key={feature.title} delay={(i % 3) * 0.1}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group h-full rounded-2xl border border-white/10 bg-night-800/60 p-6 transition-shadow duration-300 hover:border-accent/40 hover:shadow-glow-sm"
            >
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{feature.description}</p>
              <ul className="mt-4 space-y-2">
                {feature.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm text-slate-300">
                    <svg
                      viewBox="0 0 20 20"
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 10.5l4 4 8-9" />
                    </svg>
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
