import Reveal from "./Reveal";

const stats = [
  { value: "1.1M+", label: "Trades logged" },
  { value: "2.5x", label: "More disciplined trades" },
  { value: "-63%", label: "Reduction in emotional trades" },
  { value: "8.5K+", label: "Active users" },
  { value: "40+", label: "Markets & instruments" },
];

export default function Stats() {
  return (
    <section className="border-y border-white/5 bg-night-900/60">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-10 px-4 py-14 sm:px-6 md:grid-cols-5 lg:px-8">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="text-center">
            <p className="font-heading text-3xl font-bold text-white sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-xs uppercase tracking-wider text-slate-500 sm:text-sm sm:normal-case sm:tracking-normal">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
