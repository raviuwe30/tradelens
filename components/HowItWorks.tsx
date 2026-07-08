import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const steps = [
  {
    title: "Log Your Trade",
    description:
      "Add entries in seconds with quick-entry forms, CSV import, or screenshots. Every fill, stop, and target captured.",
  },
  {
    title: "Tag & Rate",
    description:
      "Attach setups, mistakes, and emotion ratings to each trade so your journal knows the story behind the numbers.",
  },
  {
    title: "Review & Improve",
    description:
      "AI-powered weekly reviews surface your best setups and costliest habits, with clear actions for the week ahead.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-white/5 bg-night-900/60 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Process"
          title={
            <>
              Three steps to a <span className="text-accent-light">better trading routine</span>
            </>
          }
          subtitle="No spreadsheets, no friction. Build the review habit that separates consistent traders from the rest."
        />

        <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
          {/* Connecting line (desktop) */}
          <div
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent md:block"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.15}>
              <li className="relative text-center md:px-4">
                <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-accent/50 bg-night-800 font-heading text-xl font-bold text-accent-light shadow-glow-sm">
                  {i + 1}
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-white">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed">{step.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
