import { Link } from "react-router-dom";

function HomeSections() {
  return (
    <>
      <section id="about" className="bg-[#0B1221] px-6 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div className="animate-enter">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
              About Trade Nest
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Learn the market with a clear process.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-400">
              Trade Nest brings core market concepts, technical analysis and
              risk planning together in a structured learning experience.
              Explore the courses and choose a learning path that fits your goals.
            </p>
            <Link
              to="/courses"
              className="mt-7 inline-flex rounded-lg bg-[#D4AF37] px-5 py-3 font-bold text-[#080B15] transition hover:-translate-y-0.5 hover:bg-[#F1D36B]"
            >
              Explore courses
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["01", "Market foundations", "Build a working understanding of market terms and concepts."],
              ["02", "Technical analysis", "Study chart structure, price action and common analysis methods."],
              ["03", "Risk awareness", "Learn to plan trades and understand potential risk before acting."],
              ["04", "Consistent practice", "Use a repeatable process to review what you learn."],
            ].map(([number, title, description], index) => (
              <article
                key={number}
                className="motion-card animate-enter rounded-xl border border-white/10 bg-[#080B15] p-5"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <span className="text-sm font-bold text-[#D4AF37]">{number}</span>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="journal" className="bg-[#080B15] px-6 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
              Trading Journal
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Make every practice session count.
            </h2>
            <p className="mt-5 leading-7 text-gray-400">
              Keep trade ideas, outcomes and lessons together in one place. The
              journal helps you review your own process over time instead of
              relying on memory alone.
            </p>
            <Link
              to="/journal"
              className="mt-6 inline-flex rounded-lg border border-[#D4AF37]/50 px-5 py-3 font-semibold text-[#E4C342] transition hover:-translate-y-0.5 hover:bg-[#D4AF37]/10"
            >
              Open trading journal
            </Link>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0B1221] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Journal prompts
            </p>
            <ul className="mt-5 space-y-4 text-sm text-gray-300">
              {[
                "What was my plan before entering?",
                "What market information supported the plan?",
                "Did I follow my risk rules?",
                "What will I review before my next practice session?",
              ].map((prompt) => (
                <li key={prompt} className="flex gap-3">
                  <span className="text-[#D4AF37]" aria-hidden="true">•</span>
                  <span>{prompt}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-5 text-gray-500">
              Your journal entries are stored locally in your browser.
            </p>
          </div>
        </div>
      </section>

      <section id="tools" className="bg-[#0B1221] px-6 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
              Market tools
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Tools for your research workflow.
            </h2>
            <p className="mt-5 leading-7 text-gray-400">
              These independent services can help with charting, exchange data,
              company screening and options analysis. Review each provider’s
              terms and data before relying on it.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                name: "TradingView",
                category: "Charts & screening",
                description: "Explore interactive charts, technical indicators and stock screening.",
                url: "https://in.tradingview.com/",
              },
              {
                name: "NSE Option Chain",
                category: "Exchange data",
                description: "View NSE listed options by underlying, expiry and strike.",
                url: "https://www.nseindia.com/option-chain",
              },
              {
                name: "Screener.in",
                category: "Company research",
                description: "Review Indian listed-company financials and create stock screens.",
                url: "https://www.screener.in/",
              },
              {
                name: "Sensibull",
                category: "Options analysis",
                description: "Explore option chains, strategy analysis and options charts.",
                url: "https://sensibull.com/",
              },
            ].map((tool, index) => (
              <article
                key={tool.name}
                className="motion-card animate-enter flex flex-col rounded-xl border border-white/10 bg-[#080B15] p-6"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  {tool.category}
                </p>
                <h3 className="mt-3 text-lg font-bold">{tool.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-gray-400">
                  {tool.description}
                </p>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  Visit tool <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#080B15] px-6 py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl border border-[#D4AF37]/25 bg-[#0B1221] p-7 sm:p-10 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
              Have a question?
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Talk with the Trade Nest team.
            </h2>
            <p className="mt-3 text-gray-400">
              Ask about courses or book a consultation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-lg border border-white/20 px-5 py-3 font-semibold transition hover:border-[#D4AF37] hover:text-[#D4AF37]">
              Contact us
            </Link>
            <Link to="/consultation" className="rounded-lg bg-[#D4AF37] px-5 py-3 font-bold text-[#080B15] transition hover:-translate-y-0.5 hover:bg-[#F1D36B]">
              Book consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomeSections;
