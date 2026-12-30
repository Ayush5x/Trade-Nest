import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../lib/api";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const [message, setMessage] = useState(location.state?.message || "");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("Signing in...");
    const formData = new FormData(event.currentTarget);
    try {
      const { user } = await apiRequest("/auth/login", {
        method: "POST",
        body: { email: formData.get("email"), password: formData.get("password") },
      });
      navigate(user.role === "admin" ? "/admin" : "/");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="relative isolate flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-[#060B14] px-5 py-14 text-white">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#D6B43F]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-blue-500/10 blur-[130px]" />

      <section className="relative w-full max-w-md animate-enter rounded-2xl border border-white/10 bg-[#0B1221]/95 p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-9">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white">
          <span aria-hidden="true">←</span> Back to home
        </Link>

        <div className="mt-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 font-serif text-xl font-bold text-[#E4C342]">
            TN
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Trade Nest Academy
          </p>
          <h1 className="mt-2 text-3xl font-bold">Welcome back</h1>
          <p className="mt-2 text-sm text-gray-400">
            Sign in to continue to your account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium">Email address</span>
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">Password</span>
            <span className="relative block">
              <input
                required
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 pr-20 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute inset-y-0 right-3 my-auto h-8 rounded px-2 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </span>
          </label>

          <div className="flex items-center justify-between gap-3 text-sm">
            <label className="flex items-center gap-2 text-gray-400">
              <input
                type="checkbox"
                name="remember"
                className="h-4 w-4 accent-[#D4AF37]"
              />
              Remember me
            </label>
            <span className="text-xs text-gray-500">Forgot password?</span>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-linear-to-r from-[#E4C342] to-[#B89525] px-5 py-3 font-bold text-[#080B15] shadow-lg shadow-[#D6B43F]/10 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#D6B43F]/20 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Sign in
          </button>

          <p className="min-h-10 text-center text-sm leading-5 text-amber-300" role="status" aria-live="polite">
            {message}
          </p>
        </form>

        <p className="mt-2 text-center text-sm text-gray-400">
          Need help?{" "}
          <Link to="/contact" className="font-semibold text-[#D4AF37] hover:text-[#F1D36B]">
            Contact us
          </Link>
        </p>
        <p className="mt-5 text-center text-sm text-gray-400">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-semibold text-[#D4AF37] hover:text-[#F1D36B]">
            Create account
          </Link>
        </p>
      </section>
    </main>
  );
}

export default Login;
