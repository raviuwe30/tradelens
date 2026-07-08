import Logo from "./Logo";

const columns = [
  {
    heading: "Company",
    links: ["About", "Careers", "Blog", "Contact"],
  },
  {
    heading: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Security", "Cookie Policy"],
  },
  {
    heading: "Resources",
    links: ["Help Center", "API Docs", "Changelog", "Community"],
  },
  {
    heading: "For Traders",
    links: ["Trading Guides", "Journal Templates", "Market Glossary", "Webinars"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-night-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5" aria-label="TradeLens home">
              <Logo className="h-9 w-9" />
              <span className="font-heading text-xl font-bold text-white">TradeLens</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              The AI-powered trading journal that turns every trade into a lesson — and every
              lesson into an edge.
            </p>
            <p className="mt-5 text-sm text-slate-500">
              <a href="mailto:hello@tradelens.example.com" className="transition-colors hover:text-accent-light">
                hello@tradelens.example.com
              </a>
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.heading} aria-label={`${col.heading} links`}>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#home" className="text-sm text-slate-500 transition-colors hover:text-accent-light">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} TradeLens. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Trading involves risk. TradeLens is a journaling tool, not financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
