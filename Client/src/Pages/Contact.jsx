import { useState } from "react";
import { apiRequest } from "../lib/api";

function Contact() {
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setMessage("Sending your message...");
    try {
      const result = await apiRequest("/inquiries", {
        method: "POST",
        body: {
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          message: formData.get("message"),
          type: "contact",
        },
      });
      setMessage(result.message || "Message sent.");
      form.reset();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="min-h-screen bg-[#060B14] px-6 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-start">
        <section className="animate-enter">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
            Get in touch
          </p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Contact Trade Nest</h1>
          <p className="mt-5 max-w-xl leading-7 text-gray-400">
            Have a question about our courses or trading education? Send us a
            message and our team can follow up with you.
          </p>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B1221] p-6">
            <h2 className="text-lg font-semibold text-[#D4AF37]">Email</h2>
            <p className="mt-2 text-gray-300">Use the form to send your message to the Trade Nest team.</p>
          </div>
        </section>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-[#0B1221] p-6 sm:p-8 animate-enter animate-enter-2"
        >
          <label className="block">
            <span className="mb-2 block text-sm">Name</span>
            <input
              required
              name="name"
              autoComplete="name"
              className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
              placeholder="Your name"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm">Email</span>
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
              placeholder="you@example.com"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm">Phone (optional)</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
              placeholder="Your phone number"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm">Message</span>
            <textarea
              required
              name="message"
              rows="5"
              className="w-full resize-y rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
              placeholder="How can we help?"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#D4AF37] px-5 py-3 font-bold text-[#060B14] transition duration-200 hover:-translate-y-0.5 hover:bg-[#F1D36B] active:scale-[0.98]"
          >
            Send message
          </button>
          <p className="min-h-5 text-sm text-gray-400" role="status" aria-live="polite">{message}</p>
        </form>
      </div>
    </main>
  );
}

export default Contact;
