"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const monthlyFeatures = [
  "Unlimited trade logging",
  "Performance analytics dashboard",
  "Custom tagging system",
  "Emotion & psychology tracking",
  "CSV import & export",
  "Web, tablet & mobile access",
];

const annualFeatures = [
  "Everything in Monthly",
  "AI weekly review summaries",
  "Advanced risk management alerts",
  "Priority support",
  "Exclusive: strategy backtest reports",
  "Exclusive: early access to new features",
];

function FeatureItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5 text-sm text-slate-300">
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
      {children}
    </li>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeader
        label="Pricing"
        title={
          <>
            Simple pricing, <span className="text-accent-light">serious value</span>
          </>
        }
        subtitle="Start journaling today. One winning habit pays for a year of TradeLens many times over."
      />

      <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
        {/* Monthly */}
        <Reveal>
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="flex h-full flex-col rounded-2xl border border-white/10 bg-night-800/60 p-8"
          >
            <h3 className="font-heading text-lg font-bold text-white">Monthly</h3>
            <p className="mt-1 text-sm text-slate-500">Flexible. Cancel anytime.</p>
            <p className="mt-6">
              <span className="font-heading text-5xl font-bold text-white">$12</span>
              <span className="text-slate-500">/month</span>
            </p>
            <ul className="mt-8 flex-1 space-y-3">
              {monthlyFeatures.map((f) => (
                <FeatureItem key={f}>{f}</FeatureItem>
              ))}
            </ul>
            <a
              href="#pricing"
              className="mt-8 block rounded-full border border-accent/50 px-6 py-3.5 text-center text-sm font-semibold text-accent-light transition hover:bg-accent/10"
            >
              Start Monthly
            </a>
          </motion.div>
        </Reveal>

        {/* Annual — highlighted */}
        <Reveal delay={0.15}>
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="relative flex h-full flex-col rounded-2xl border-2 border-accent bg-night-800 p-8 shadow-glow"
          >
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ember px-4 py-1 text-xs font-bold uppercase tracking-wider text-night-950">
              Limited Period Offer
            </span>
            <h3 className="font-heading text-lg font-bold text-white">Annual</h3>
            <p className="mt-1 text-sm text-slate-500">Best value for committed traders.</p>
            <p className="mt-6">
              <span className="font-heading text-5xl font-bold text-white">$99</span>
              <span className="text-slate-500">/year</span>
            </p>
            <p className="mt-2 text-sm text-slate-500">
              <s className="text-slate-600">$144/year</s>{" "}
              <span className="font-semibold text-emerald-400">You save $45</span>
            </p>
            <ul className="mt-8 flex-1 space-y-3">
              {annualFeatures.map((f) => (
                <FeatureItem key={f}>{f}</FeatureItem>
              ))}
            </ul>
            <motion.a
              href="#pricing"
              whileTap={{ scale: 0.98 }}
              className="mt-8 block rounded-full bg-ember px-6 py-3.5 text-center text-sm font-bold text-night-950 shadow-glow-amber transition hover:bg-ember-light"
            >
              Save 31% Annually
            </motion.a>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
