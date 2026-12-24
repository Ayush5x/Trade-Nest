const testimonials = [
  {
    name: "Vishal",
    course: "Price Action Mastery",
    review:
      "The Price Action Mastery course helped me understand chart patterns and structure my market analysis. The practical examples made the concepts easier to follow.",
  },
  {
    name: "Rushi",
    course: "Options Trading Pro",
    review:
      "Options Trading Pro explained options concepts and risk management in a clear, structured way. I found the practical examples helpful.",
  },
  {
    name: "Saurabh",
    course: "Stock Market Foundation",
    review:
      "Stock Market Foundation gave me a clear starting point. The lessons made basic market concepts easier to understand.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-[#080B15] px-6 py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
            Student feedback
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            What Our Students Say
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              className="motion-card animate-enter rounded-2xl border border-white/10 bg-[#0B1221] p-6"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-lg tracking-widest text-[#D4AF37]" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <blockquote className="mt-4 leading-7 text-gray-300">
                “{item.review}”
              </blockquote>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="mt-1 text-sm text-gray-400">{item.course}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
