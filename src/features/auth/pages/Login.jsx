import { Link } from "react-router";

import { useState } from "react";
import { useAuth } from "../hook/useAuth";


const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ userName: "", password: "" });
  const { handleLogin, loading } = useAuth();

  // Validation functions for each field
  const validateUserName = (value) => {
    if (!value.trim()) {
      return "Username is required";
    }
    if (value.trim().length < 3) {
      return "Username must be at least 3 characters";
    }
    return "";
  };

  const validatePassword = (value) => {
    if (!value.trim()) {
      return "Password is required";
    }
    if (value.length < 3) {
      return "Password must be at least 6 characters";
    }
    return "";
  };

  // onBlur handler for username field
  const handleUserNameBlur = () => {
    const error = validateUserName(userName);
    setErrors((prev) => ({ ...prev, userName: error }));
  };

  // onBlur handler for password field
  const handlePasswordBlur = () => {
    const error = validatePassword(password);
    setErrors((prev) => ({ ...prev, password: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate both fields before submission
    const userNameError = validateUserName(userName);
    const passwordError = validatePassword(password);

    // If there are any errors, show them and return
    if (userNameError || passwordError) {
      setErrors({ userName: userNameError, password: passwordError });
      return;
    }

    // Clear errors if validation passes
    setErrors({ userName: "", password: "" });

    await handleLogin(userName, password);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(244,63,94,0.16),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.12),transparent_30%)]" />

      <div className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-[0_30px_100px_rgba(0,0,0,0.55)] md:grid-cols-[0.85fr_1.15fr]">
        <aside className="hidden min-h-[620px] flex-col justify-between border-r border-white/10 bg-gradient-to-br from-[#191014] via-[#17131d] to-[#0d0d12] p-10 md:flex">
          <Link to="/" className="flex items-center gap-3 text-xl font-bold text-white">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-pink-500 to-violet-600 text-lg">I</span>
            InstaClone
          </Link>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-pink-400">Welcome back</p>
            <h2 className="text-4xl font-bold leading-tight text-white">Your moments are waiting.</h2>
            <p className="mt-5 max-w-xs text-sm leading-6 text-zinc-400">
              Sign in to catch up with friends and share what is happening.
            </p>
          </div>

          <div className="h-1 w-16 rounded-full bg-gradient-to-r from-pink-500 to-violet-500" />
        </aside>

        <section className="flex min-h-[620px] flex-col justify-center px-6 py-10 sm:px-12">
          <div className="mb-8 md:hidden">
            <Link to="/" className="flex items-center gap-3 text-lg font-bold text-white">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-pink-500 to-violet-600">I</span>
              InstaClone
            </Link>
          </div>

          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-pink-400">Account access</p>
            <h1 className="text-3xl font-bold text-white">Log in</h1>
            <p className="mt-2 text-sm text-zinc-400">Enter your details to continue.</p>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="username" className="mb-2 block text-sm font-medium text-zinc-300">Username</label>
              <input
                id="username"
                value={userName}
                onChange={(e) => {
                  setUserName(e.target.value);
                  setErrors((prev) => ({ ...prev, userName: "" }));
                }}
                onBlur={handleUserNameBlur}
                type="text"
                name="username"
                autoComplete="username"
                placeholder="Enter your username"
                className={`w-full rounded-xl border bg-white/[0.035] px-4 py-3.5 text-white placeholder-zinc-600 outline-none transition ${
                  errors.userName ? "border-red-500/80" : "border-white/10"
                } focus:border-pink-500/70 focus:ring-4 focus:ring-pink-500/10`}
              />
              {errors.userName && (
                <p className="mt-2 text-sm text-red-400">{errors.userName}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-zinc-300">Password</label>
              <input
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: "" }));
                }}
                onBlur={handlePasswordBlur}
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                className={`w-full rounded-xl border bg-white/[0.035] px-4 py-3.5 text-white placeholder-zinc-600 outline-none transition ${
                  errors.password ? "border-red-500/80" : "border-white/10"
                } focus:border-pink-500/70 focus:ring-4 focus:ring-pink-500/10`}
              />
              {errors.password && (
                <p className="mt-2 text-sm text-red-400">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 py-3.5 font-semibold text-white shadow-lg shadow-pink-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-zinc-500">
            Don't have an account?
            <Link to="/register" className="ml-1.5 font-semibold text-pink-400 hover:text-pink-300">
              Create one
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default Login;
