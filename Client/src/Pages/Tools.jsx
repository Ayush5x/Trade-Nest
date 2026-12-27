import { useState } from "react";
import { marketTools } from "../data/marketTools";

const categories = ["All tools", ...marketTools.map((tool) => tool.category)];

function Tools() {
  const [activeCategory, setActiveCategory] = useState("All tools");
  const visibleTools =
    activeCategory === "All tools"
      ? marketTools
      : marketTools.filter((tool) => tool.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#060B14] px-6 py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl">
        <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#111A2C] via-[#0B1221] to-[#080B15] p-7 sm:p-12 lg:p-14">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />
          <div className="relative max-w-3xl animate-enter">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Market toolkit
            </p>
            <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
              The right tools for your workflow.
            </h1>
            <p className="mt-5 max-w-2xl leading-7 text-gray-400">
              Browse charting, exchange data, company research and options analysis
              tools in one place. These are independent third-party services.
            </p>
          </div>
        </header>

        <section className="mt-10" aria-labelledby="tool-list-heading">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
                Browse by workflow
              </p>
              <h2 id="tool-list-heading" className="mt-2 text-2xl font-bold sm:text-3xl">
                Research and analysis tools
              </h2>
            </div>
            <span className="text-sm text-gray-500">
              {visibleTools.length} {visibleTools.length === 1 ? "tool" : "tools"}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter tools by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#080B15]"
                    : "border-white/10 bg-white/3 text-gray-300 hover:border-[#D4AF37]/50 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {visibleTools.map((tool, index) => (
              <article
                key={tool.name}
                className="group motion-card animate-enter flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B1221] p-6"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <div className="mb-5 flex h-28 items-center gap-4 rounded-xl border border-white/5 bg-linear-to-br from-[#111A2C] to-[#080B15] px-5">
                  <img
                    src={tool.logo}   
                    alt={`${tool.name} logo`}
                    loading="lazy"
                    className="h-16 w-16 rounded-xl bg-white p-2 object-contain shadow-lg transition duration-300 group-hover:scale-105"
                  />
                  <span className="text-sm font-semibold text-gray-300">{tool.name}</span>
                </div>
                <span className="self-start rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#E4C342]">
                  {tool.category}
                </span>
                <h3 className="mt-5 text-xl font-bold">{tool.name}</h3>
                <p className="mt-3 min-h-16 text-sm leading-6 text-gray-400">
                  {tool.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {tool.details.map((detail) => (
                    <li key={detail} className="flex gap-2 text-sm text-gray-300">
                      <span className="text-[#D4AF37]" aria-hidden="true">•</span>
                      {detail}
                    </li>
                  ))}
                </ul>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center justify-between rounded-lg border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  Visit {tool.name}
                  <span aria-hidden="true" className="text-[#D4AF37]">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <p className="mt-10 rounded-xl border border-white/10 bg-white/3 p-5 text-sm leading-6 text-gray-500">
          Tool features, access and pricing may change. Check each provider’s current
          terms and verify market information before using it. Trade Nest does not
          operate or endorse these third-party services.
        </p>
      </div>
    </main>
  );
}

export default Tools;
