import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const rows = [
  { feature: "Performance Analytics", tradelens: true, manual: false },
  { feature: "AI Trade Analysis", tradelens: true, manual: false },
  { feature: "Automated Trade Import", tradelens: true, manual: false },
  { feature: "Emotion & Psychology Tracking", tradelens: true, manual: false },
  { feature: "Risk Management Alerts", tradelens: true, manual: false },
  { feature: "Custom Tags & Smart Filters", tradelens: true, manual: false },
  { feature: "Multi-Device Sync", tradelens: true, manual: false },
  { feature: "Hours of Manual Data Entry", tradelens: false, manual: true },
];

function Check() {
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15">
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 10.5l4 4 8-9" />
      </svg>
      <span className="sr-only">Yes</span>
    </span>
  );
}

function Cross() {
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-400/10">
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-rose-400/80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <path d="M5 5l10 10M15 5L5 15" />
      </svg>
      <span className="sr-only">No</span>
    </span>
  );
}

export default function ComparisonTable() {
  return (
    <section className="border-y border-white/5 bg-night-900/60 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Comparison"
          title={
            <>
              TradeLens vs. <span className="text-accent-light">manual tracking</span>
            </>
          }
          subtitle="Spreadsheets and paper notes capture numbers. TradeLens captures the story behind them — automatically."
        />

        <Reveal>
          <div className="overflow-x-auto rounded-2xl border border-white/10 shadow-glow-sm">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="sr-only">
                Feature comparison between TradeLens and manual or paper-based trade tracking
              </caption>
              <thead>
                <tr className="border-b border-white/10 bg-night-800">
                  <th scope="col" className="px-6 py-4 font-heading text-sm font-bold text-white">
                    Feature
                  </th>
                  <th scope="col" className="px-6 py-4 text-center font-heading text-sm font-bold text-accent-light">
                    TradeLens
                  </th>
                  <th scope="col" className="px-6 py-4 text-center font-heading text-sm font-bold text-slate-400">
                    Manual / Paper
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i % 2 === 0 ? "bg-night-900/40" : "bg-night-800/60"}
                  >
                    <th scope="row" className="px-6 py-4 font-medium text-slate-200">
                      {row.feature}
                    </th>
                    <td className="px-6 py-4 text-center">{row.tradelens ? <Check /> : <Cross />}</td>
                    <td className="px-6 py-4 text-center">{row.manual ? <Check /> : <Cross />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
