
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const heroImages = [
  "/images/Hero-img/hero_1.jpg",
  "/images/Hero-img/hero_2.jpg",
  "/images/Hero-img/hero_3.jpg",
  "/images/Hero-img/hero_4.jpg",
]

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Automatically change image every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative isolate min-h-147.5 overflow-hidden bg-[#080B15] text-white sm:min-h-160 lg:min-h-172.5"
    >
      {/* Horizontal image slider */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-1000 ease-in-out"
          style={{
            width: `${heroImages.length * 100}%`,
            transform: `translateX(-${activeIndex * (100 / heroImages.length)}%)`,
          }}
        >
          {heroImages.map((image, index) => (
            <div
              key={image}
              className="h-full"
              style={{ width: `${100 / heroImages.length}%` }}
            >
              <img
                src={image}
                alt={`Trade Nest trading visual ${index + 1}`}
                className="h-full w-full object-cover object-center animate-image-drift"
                fetchPriority={index === 0 ? "high" : "auto"}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dark overlays for text readability */}
      <div className="absolute inset-0 bg-[#080B15]/45" />
      <div className="absolute inset-0 bg-linear-to-r from-[#080B15] via-[#080B15]/90 to-[#080B15]/25" />
      <div className="absolute inset-0 bg-linear-to-t from-[#080B15] via-transparent to-[#080B15]/40" />

      {/* Gold glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#D6B43F]/10 blur-[120px]" />

      {/* Hero content */}
      <div className="relative mx-auto flex min-h-147.5 max-w-7xl items-center px-5 py-20 sm:min-h-160 sm:px-8 lg:min-h-172.5 lg:px-10">

        <div className="max-w-2xl">

          {/* Label */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D6B43F]/30 bg-black/30 px-4 py-2 backdrop-blur-md animate-enter">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#D6B43F]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E4C342] sm:text-xs">
              Trade Nest · Trading Academy
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[58px] animate-enter animate-enter-1">
            Learn the Market.
            <br />
            <span className="text-[#E4C342]">
              Master the Strategy.
            </span>
            <br />
            Trade with Confidence.
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-lg text-sm leading-7 text-gray-300 sm:text-base animate-enter animate-enter-2">
            Discover the world of trading through practical learning,
            market analysis and smart risk management.
            Build your knowledge with Trade Nest.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3 animate-enter animate-enter-3">
            <a
              href="#listings"
              className="group inline-flex items-center gap-3 rounded-lg bg-linear-to-r from-[#E4C342] to-[#B89525] px-6 py-3.5 text-sm font-bold text-[#080B15] shadow-lg shadow-[#D6B43F]/20 transition duration-300 hover:-translate-y-1 hover:shadow-[#D6B43F]/40"
            >
              Explore Courses
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <Link
              to="/consultation"
              className="inline-flex items-center gap-3 rounded-lg border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D6B43F] hover:bg-[#D6B43F]/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C342]"
            >
              Book Free Consultation
              <span className="text-[#E4C342]">↗</span>
            </Link>
          </div>

          {/* Bottom features */}
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-6 animate-enter animate-enter-4">
            {["Market Fundamentals", "Technical Analysis", "Risk Management"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-[#E4C342]">✓</span>
                  <span className="text-xs text-gray-300 sm:text-sm">
                    {item}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Slide progress indicators - display only */}
      <div className="absolute bottom-6 right-6 flex items-center gap-2 sm:right-10">
        {heroImages.map((_, index) => (
          <span
            key={index}
            className={`h-1 rounded-full transition-all duration-500 ${
              activeIndex === index
                ? "w-9 bg-[#E4C342]"
                : "w-4 bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Brand footer */}
      <div className="absolute bottom-6 left-5 hidden text-[10px] font-semibold tracking-[0.25em] text-white/50 sm:left-10 sm:block">
        LEARN <span className="text-[#D6B43F]">·</span> PRACTICE
        <span className="text-[#D6B43F]"> · </span>TRADE
      </div>
    </section>
  );
}
