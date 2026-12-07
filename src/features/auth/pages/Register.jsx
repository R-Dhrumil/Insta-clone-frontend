import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../hook/useAuth";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const { handleRegister, loading } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = {};
    if (!name.trim()) nextErrors.name = "Username is required";
    else if (name.trim().length < 3) nextErrors.name = "Username must be at least 3 characters";
    if (!email.trim()) nextErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email";
    if (!password) nextErrors.password = "Password is required";
    else if (password.length < 6) nextErrors.password = "Password must be at least 6 characters";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    await handleRegister(name.trim(), email.trim(), password);
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(244,63,94,0.16),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.12),transparent_30%)]" />

      <div className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-[0_30px_100px_rgba(0,0,0,0.55)] md:grid-cols-[1.15fr_0.85fr]">
        <section className="flex min-h-[650px] flex-col justify-center px-6 py-10 sm:px-12">
          <div className="mb-8 md:hidden">
            <Link to="/" className="flex items-center gap-3 text-lg font-bold text-white">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-pink-500 to-violet-600">I</span>
              InstaClone
            </Link>
          </div>

          <div className="mb-7">
            <p className="mb-2 text-sm font-medium text-pink-400">Join the community</p>
            <h1 className="text-3xl font-bold text-white">Create account</h1>
            <p className="mt-2 text-sm text-zinc-400">Set up your profile in a few seconds.</p>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-300">Username</label>
              <input
                id="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: "" }));
                }}
                type="text"
                name="name"
                autoComplete="username"
                placeholder="Choose a username"
                className={`w-full rounded-xl border bg-white/[0.035] px-4 py-3.5 text-white placeholder-zinc-600 outline-none transition ${
                  errors.name ? "border-red-500/80" : "border-white/10"
                } focus:border-pink-500/70 focus:ring-4 focus:ring-pink-500/10`}
              />
              {errors.name && <p className="mt-2 text-sm text-red-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">Email</label>
              <input
                id="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: "" }));
                }}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={`w-full rounded-xl border bg-white/[0.035] px-4 py-3.5 text-white placeholder-zinc-600 outline-none transition ${
                  errors.email ? "border-red-500/80" : "border-white/10"
                } focus:border-pink-500/70 focus:ring-4 focus:ring-pink-500/10`}
              />
              {errors.email && <p className="mt-2 text-sm text-red-400">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="register-password" className="mb-2 block text-sm font-medium text-zinc-300">Password</label>
              <input
                id="register-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: "" }));
                }}
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="Create a password"
                className={`w-full rounded-xl border bg-white/[0.035] px-4 py-3.5 text-white placeholder-zinc-600 outline-none transition ${
                  errors.password ? "border-red-500/80" : "border-white/10"
                } focus:border-pink-500/70 focus:ring-4 focus:ring-pink-500/10`}
              />
              {errors.password && <p className="mt-2 text-sm text-red-400">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 py-3.5 font-semibold text-white shadow-lg shadow-pink-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-zinc-500">
            Already have an account?
            <Link to="/login" className="ml-1.5 font-semibold text-pink-400 hover:text-pink-300">
              Log in
            </Link>
          </p>
        </section>

        <aside className="hidden min-h-[650px] flex-col justify-between border-l border-white/10 bg-gradient-to-br from-[#191014] via-[#17131d] to-[#0d0d12] p-10 md:flex">
          <Link to="/" className="flex items-center gap-3 text-xl font-bold text-white">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-pink-500 to-violet-600 text-lg">I</span>
            InstaClone
          </Link>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-pink-400">Start sharing</p>
            <h2 className="text-4xl font-bold leading-tight text-white">Make every moment social.</h2>
            <p className="mt-5 max-w-xs text-sm leading-6 text-zinc-400">
              Create your account, post photos, and stay close to the people you care about.
            </p>
          </div>

          <div className="h-1 w-16 rounded-full bg-gradient-to-r from-pink-500 to-violet-500" />
        </aside>
      </div>
    </main>
  );
};

export default Register;
