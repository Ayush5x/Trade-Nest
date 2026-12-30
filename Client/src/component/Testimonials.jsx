import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiRequest("/testimonials")
      .then(({ testimonials: approved }) => {
        if (active) setTestimonials(Array.isArray(approved) ? approved : []);
      })
      .catch(() => {
        if (active) setTestimonials([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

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

        {loading ? (
          <p className="text-center text-sm text-gray-500">Loading reviews...</p>
        ) : testimonials.length === 0 ? (
          <p className="text-center text-sm text-gray-500">Student reviews will appear here after approval.</p>
        ) : (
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
        )}
      </div>
    </section>
  );
}

export default Testimonials;
