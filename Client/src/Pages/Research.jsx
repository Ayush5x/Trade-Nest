
function Research() {
  return (
    <section className="min-h-screen bg-[#060B14] text-white">

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 animate-enter">

        <span className="text-[#D4AF37] text-sm font-semibold tracking-[4px] uppercase">
          TradeNest Intelligence
        </span>

        <h1 className="text-4xl md:text-6xl font-bold mt-5">
          News & 
          <span className="text-[#D4AF37]"> Research</span>
        </h1>

        <p className="text-gray-400 max-w-2xl mt-6 text-lg">
          Stay informed with the latest stock market news,
          expert market analysis and research insights.
          Make smarter and more informed trading decisions.
        </p>

      </div>

      {/* Market Overview */}
      <div className="max-w-7xl mx-auto px-6 pb-16 animate-enter animate-enter-1">

        <h2 className="text-2xl font-bold mb-8">
          Market Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {[
            { name: "NIFTY 50", value: "24,850.50", change: "+1.25%" },
            { name: "SENSEX", value: "81,250.75", change: "+0.85%" },
            { name: "BANK NIFTY", value: "56,420.30", change: "+1.10%" },
            { name: "FIN NIFTY", value: "26,150.20", change: "-0.45%" },
          ].map((market) => (

            <div
              key={market.name}
              className="bg-[#0B1221] border border-white/10 rounded-xl p-6 hover:border-[#D4AF37] transition motion-card animate-enter"
            >

              <p className="text-gray-400 text-sm">
                {market.name}
              </p>

              <h3 className="text-2xl font-bold mt-3">
                {market.value}
              </h3>

              <p className={`mt-3 text-sm font-semibold ${
                market.change.startsWith("+")
                  ? "text-emerald-400"
                  : "text-red-400"
              }`}>
                {market.change}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Research Categories */}
      <div className="max-w-7xl mx-auto px-6 pb-20 animate-enter animate-enter-2">

        <h2 className="text-3xl font-bold mb-8">
          Explore Research
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {[
            {
              title: "Market Analysis",
              desc: "Daily Nifty, Bank Nifty and market outlook."
            },
            {
              title: "Technical Research",
              desc: "Charts, Price Action and Trading Strategies."
            },
            {
              title: "Fundamental Research",
              desc: "Company analysis and financial insights."
            }
          ].map((item) => (

            <div
              key={item.title}
              className="bg-[#0B1221] border border-white/10 p-8 rounded-2xl hover:border-[#D4AF37] hover:-translate-y-2 transition duration-300 motion-card animate-enter"
            >

              <h3 className="text-xl font-bold text-[#D4AF37]">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                {item.desc}
              </p>

              <button className="text-[#D4AF37] mt-6 font-semibold">
                Explore Research →
              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Research;
