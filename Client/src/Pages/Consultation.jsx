
const CONSULTATION_EMAIL = "YOUR_EMAIL@example.com";

function Consultation() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const course = formData.get("course");

    const subject = encodeURIComponent("Free Consultation Request");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCourse: ${course}`
    );

    window.location.href =
      `mailto:${CONSULTATION_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <main className="min-h-screen bg-[#060B14] px-6 py-16 text-white">
      <div className="mx-auto max-w-2xl animate-enter">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
          Trade Nest Academy
        </p>
        <h1 className="mt-3 text-4xl font-bold">Book a Free Consultation</h1>
        <p className="mt-4 text-gray-400">
          Apni details bhejo, hum course aur learning goals par baat karenge.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-[#0B1221] p-6 sm:p-8 animate-enter animate-enter-2"
        >
          <label className="block">
            <span className="mb-2 block text-sm">Your name</span>
            <input
              required
              name="name"
              type="text"
              className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
              placeholder="Enter your name"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm">Email</span>
            <input
              required
              name="email"
              type="email"
              className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
              placeholder="you@example.com"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm">Phone</span>
            <input
              required
              name="phone"
              type="tel"
              className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
              placeholder="Your phone number"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm">Course of interest</span>
            <select
              name="course"
              defaultValue=""
              className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
            >
              <option value="">Choose a course</option>
              <option>Price Action Mastery</option>
              <option>Options Trading Pro</option>
              <option>Stock Market Foundation</option>
              <option>Other</option>
            </select>
          </label>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#D4AF37] px-5 py-3 font-bold text-[#060B14] transition duration-200 hover:-translate-y-0.5 hover:bg-[#F1D36B] active:scale-[0.98]"
          >
            Send Consultation Request
          </button>
        </form>
      </div>
    </main>
  );
}

export default Consultation;
