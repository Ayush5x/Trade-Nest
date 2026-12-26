import { Link } from "react-router-dom";

const footerLinks = {
  Explore: [
    { label: "Home", to: "/" },
    { label: "Courses", to: "/courses" },
    { label: "Research", to: "/research" },
    { label: "Market tools", to: "/tools" },
  ],
  Learn: [
    { label: "About Trade Nest", to: "/#about" },
    { label: "Trading Journal", to: "/journal" },
    { label: "Testimonials", to: "/#testimonials" },
  ],
  Connect: [
    { label: "Contact us", to: "/contact" },
    { label: "Free consultation", to: "/consultation" },
  ],
};

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050811] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] animate-enter">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 rounded-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-sm font-extrabold tracking-wide text-[#E4C342]">
                TN
              </span>
              <span className="font-serif text-xl font-bold">
                Trade<span className="text-[#D6B43F]">Nest</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
              Explore trading education, market research and practical learning resources.
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
              Learn · Practice · Trade
            </p>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <nav key={heading} aria-label={`${heading} links`}>
              <h2 className="text-sm font-bold uppercase tracking-widest text-[#D4AF37]">
                {heading}
              </h2>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="inline-block text-sm text-gray-400 transition-all hover:translate-x-1 hover:text-white focus-visible:translate-x-1 focus-visible:text-white focus-visible:outline-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Trade Nest. All rights reserved.</p>
          <p>Trading education for informed learning.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
