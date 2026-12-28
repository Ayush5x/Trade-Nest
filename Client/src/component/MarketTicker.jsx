
const marketData = [
  { name: "BANK NIFTY", price: "53,190.15", change: "+0.92%", up: true },
  { name: "SENSEX", price: "81,644.80", change: "+0.68%", up: true },
  { name: "RELIANCE", price: "1,304.25", change: "+1.18%", up: true },
  { name: "HDFCBANK", price: "1,782.60", change: "-0.31%", up: false },
  { name: "TCS", price: "4,218.90", change: "+0.54%", up: true },
  { name: "GOLD (MCX)", price: "77,420", change: "+0.41%", up: true },
  { name: "NIFTY 50", price: "24,812.40", change: "+0.72%", up: true },
];

function MarketTicker() {
  return (
    <div className="w-full bg-[#080B15] border-b border-white/10 overflow-hidden ticker-enter">

      <div className="flex items-center h-12">

        {/* Market Icon */}
        <div className="h-full flex items-center justify-center
          px-5 bg-linear-to- from-[#E4C342] to-[#B89525]
          text-[#080B15] shrink-0 animate-soft-float">

          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 17l6-6 4 4 8-9M15 6h6v6"
            />
          </svg>

        </div>

        {/* Market Items */}
        <div className="ticker-track flex items-center min-w-max">

          {[...marketData, ...marketData].map((item, index) => (
            <div
              key={index}
              className="flex h-12 items-center gap-2 whitespace-nowrap border-r border-white/10 px-5 transition-colors hover:bg-white/[0.04]"
            >

              <span className="text-xs sm:text-sm font-bold tracking-wide text-gray-400">
                {item.name}
              </span>

              <span className="text-xs sm:text-sm font-bold text-white">
                {item.price}
              </span>

              <span
                className={`text-xs sm:text-sm font-bold ${
                  item.up ? "text-[#22C55E]" : "text-[#EF4444]"
                }`}
              >
                {item.change}
              </span>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default MarketTicker;
