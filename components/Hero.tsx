"use client";

import { motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const equityCurve = [
  { month: "Jan", equity: 10000 },
  { month: "Feb", equity: 10420 },
  { month: "Mar", equity: 10180 },
  { month: "Apr", equity: 11250 },
  { month: "May", equity: 11900 },
  { month: "Jun", equity: 11640 },
  { month: "Jul", equity: 12800 },
  { month: "Aug", equity: 13950 },
  { month: "Sep", equity: 14620 },
];

const miniStats = [
  { label: "Win Rate", value: "68%", color: "text-emerald-400" },
  { label: "P&L Today", value: "+$1,240", color: "text-accent-light" },
  { label: "Trades", value: "342", color: "text-ember-light" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      {/* Background textures */}
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
            Trade Smarter, Not Harder
          </span>
          <h1 className="mt-6 font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            The journal that turns your trades into{" "}
            <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
              an edge.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            Log every trade in seconds, tag your setups and emotions, and let AI surface the
            patterns behind your wins and losses — so you repeat what works and cut what
            doesn&apos;t.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              href="#pricing"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-accent-light"
            >
              Get Started
            </motion.a>
            <motion.a
              href="#features"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-accent/50 hover:text-accent-light"
            >
              Explore Features
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 10h12m-5-5 5 5-5 5" />
              </svg>
            </motion.a>
          </div>
        </motion.div>

        {/* Right: mock dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="rounded-2xl border border-white/10 bg-night-800/80 p-5 shadow-glow backdrop-blur-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">Equity Curve</p>
                <p className="font-heading text-lg font-bold text-white">$14,620</p>
              </div>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.4 }}
                className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-400"
              >
                +18.4%
              </motion.span>
            </div>

            <div className="h-52 sm:h-60" role="img" aria-label="Sample equity curve chart trending upward 18.4 percent">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={equityCurve} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
                  <defs>
                    <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6C5CE7" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#6C5CE7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 11 }}
                  />
                  <YAxis hide domain={["dataMin - 400", "dataMax + 400"]} />
                  <Tooltip
                    cursor={{ stroke: "rgba(255,255,255,0.15)" }}
                    contentStyle={{
                      background: "#12121C",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "0.75rem",
                      color: "#fff",
                      fontSize: 12,
                    }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, "Equity"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="equity"
                    stroke="#8B7CF7"
                    strokeWidth={2.5}
                    fill="url(#equityFill)"
                    animationDuration={1600}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {miniStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.15, duration: 0.4 }}
                  className="rounded-xl border border-white/10 bg-night-700/60 p-3 text-center"
                >
                  <p className={`font-heading text-lg font-bold sm:text-xl ${stat.color}`}>
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
