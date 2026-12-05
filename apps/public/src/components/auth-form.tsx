"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/client";
import { safeNextPath } from "@mama-gee/shared/redirect";

/* ── tiny fade-up helper ── */
const fadeUp = (delay = 0): Variants => ({
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay } },
});

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [loading, setLoading]   = useState(false);
  const [error,   setError]     = useState("");
  const [notice,  setNotice]    = useState("");
  const [showPw,  setShowPw]    = useState(false);
  const reduce = useReducedMotion();

  /* ── Auth handlers ── */
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); setError("");
    const v = Object.fromEntries(new FormData(e.currentTarget));
    try {
      if (!isSupabaseConfigured()) throw new Error("Authentication is ready. Add your Supabase URL and anon key to enable it.");
      const supabase = createClient();
      const nextPath = safeNextPath(new URLSearchParams(window.location.search).get("next"), "/account");
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: String(v.email),
          password: String(v.password),
          options: { data: { full_name: v.name }, emailRedirectTo: `${location.origin}/auth/callback` },
        });
        if (error) throw error;
        // With email confirmation enabled there is no session yet — the user
        // must confirm first. If confirmation is disabled we are signed in.
        if (data.session) {
          router.push(nextPath);
          router.refresh();
        } else {
          setNotice("Check your inbox to confirm your account.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: String(v.email),
          password: String(v.password),
        });
        if (error) throw error;
        router.push(nextPath);
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally { setLoading(false); }
  }

  async function google() {
    if (!isSupabaseConfigured()) { setError("Add Supabase credentials to enable Google sign-in."); return; }
    const { error } = await createClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback` },
    });
    if (error) setError(error.message);
  }

  async function reset() {
    const email = (document.querySelector('input[name="email"]') as HTMLInputElement | null)?.value;
    if (!email) { setError("Enter your email first."); return; }
    if (!isSupabaseConfigured()) { setError("Add Supabase credentials to enable recovery."); return; }
    const { error } = await createClient().auth.resetPasswordForEmail(email, {
      redirectTo: `${location.origin}/auth/callback`,
    });
    if (error) setError(error.message);
    else setNotice("Password reset instructions are on their way.");
  }

  const isLogin = mode === "login";

  return (
    /*
     * Full-viewport dark panel — mimics the template's dark navy/charcoal card.
     * Left column = form  |  Right column = floating mascot illustration.
     */
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#fffaf3] p-4 sm:p-8">
      <Image src="/images/auth-restaurant-interior.png" alt="" fill priority sizes="100vw" className="scale-105 object-cover blur-[5px]" />
      <div className="absolute inset-0 bg-[#160b04]/30 backdrop-blur-sm" />
      <div className="relative z-10 grid w-full max-w-5xl gap-0 overflow-hidden rounded-2xl shadow-2xl lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px]">

        {/* ══════════════════════════════════
            LEFT — Form panel
        ══════════════════════════════════ */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center border-r border-[#E6C86A]/50 bg-[#FFFDF6]/95 px-8 py-10 backdrop-blur-sm sm:px-12 sm:py-14"
        >
          {/* Logo link */}
          <motion.div variants={fadeUp(0)}>
            <Link href="/" className="inline-flex items-center gap-3 group mb-10">
              <div className="relative size-10 shrink-0 rounded-full overflow-hidden bg-white shadow-md ring-2 ring-[#FFB300]/80 transition-transform duration-300 group-hover:scale-105">
                <Image src="/images/logo-circle.png" alt="Mama Gee Logo" width={80} height={80} className="size-full object-cover" priority />
              </div>
              <span className="font-serif text-xl font-semibold leading-tight text-[#3D1805]">
                Mama Gee &amp; Sons
              </span>
            </Link>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={fadeUp(0.05)} className="mb-2 text-4xl font-bold text-[#4A2B08] sm:text-5xl">
            {isLogin ? "Sign In" : "Register"}
          </motion.h1>
          <motion.p variants={fadeUp(0.08)} className="mb-8 text-sm text-[#735F46]">
            {isLogin
              ? "Welcome back! Sign in to your account."
              : "Join us for easier reservations and special invites."}
          </motion.p>

          {/* ── Form ── */}
          <motion.form variants={fadeUp(0.12)} onSubmit={submit} className="grid gap-4">
            {/* Full name — signup only */}
            {!isLogin && (
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#735F46]">Full name</span>
                <input
                  required name="name" autoComplete="name"
                  placeholder="Your full name"
                  className="auth-field auth-field-light"
                />
              </label>
            )}

            {/* Email */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#735F46]">Email</span>
              <input
                required name="email" type="email" autoComplete="email"
                placeholder="username@gmail.com"
                className="auth-field auth-field-light"
              />
            </label>

            {/* Password */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#735F46]">Password</span>
              <div className="relative">
                <input
                  required minLength={8}
                  name="password"
                  type={showPw ? "text" : "password"}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  placeholder="Password"
                  className="auth-field auth-field-light pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7A61] hover:text-[#A66A00] transition-colors"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </label>

            {/* Forgot password */}
            {isLogin && (
              <button
                type="button" onClick={reset}
                className="-mt-1 justify-self-end text-xs font-semibold text-[#A66A00] transition-colors hover:text-[#F57C00] hover:underline"
              >
                Forgot Password?
              </button>
            )}

            {/* Error / notice */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.p
                  key="err" role="alert"
                  initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="rounded-lg bg-red-500/10 border border-red-500/20 px-3 py-2 text-sm text-red-400"
                >
                  {error}
                </motion.p>
              )}
              {notice && (
                <motion.p
                  key="notice"
                  initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 text-sm text-emerald-400"
                >
                  {notice}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Submit */}
            <button
              type="submit" disabled={loading}
              className="mt-1 w-full rounded-xl bg-[#FFB300] hover:bg-[#F57C00] disabled:opacity-60 disabled:cursor-not-allowed
                         text-[#1a0a02] font-bold text-sm py-3.5 flex items-center justify-center gap-2
                         transition-colors duration-200 shadow-lg shadow-[#FFB300]/20"
            >
              {loading
                ? <Loader2 className="size-4 animate-spin" />
                : <>{isLogin ? "Sign in" : "Create account"} <ArrowRight className="size-4" /></>
              }
            </button>
          </motion.form>

          {/* Divider */}
          <motion.div variants={fadeUp(0.18)} className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#D8C89A]" />
            <span className="text-[10px] uppercase tracking-widest text-[#8C7A61]">or continue with</span>
            <span className="h-px flex-1 bg-[#D8C89A]" />
          </motion.div>

          {/* Google OAuth */}
          <motion.button
            variants={fadeUp(0.2)}
            type="button" onClick={google}
            className="w-full rounded-xl border border-[#D8C89A] bg-white hover:bg-[#FFF8E5] text-[#4A2B08]
                       text-sm font-semibold py-3 flex items-center justify-center gap-3 transition-colors duration-200"
          >
            {/* Google "G" SVG */}
            <svg className="size-5" viewBox="0 0 48 48" fill="none">
              <path d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.6 20-21 0-1.3-.2-2.7-.5-4z" fill="#FFC107"/>
              <path d="M6.3 14.7l7 5.1C15.1 16.1 19.2 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3c-7.6 0-14.2 4.3-17.7 11.7z" fill="#FF3D00"/>
              <path d="M24 45c5.5 0 10.4-1.9 14.2-5.1l-6.6-5.5C29.6 36 26.9 37 24 37c-6.1 0-10.7-3.1-11.8-8.5l-7 5.4C8.1 40.9 15.5 45 24 45z" fill="#4CAF50"/>
              <path d="M44.5 20H24v8.5h11.8c-.6 2.8-2.3 5-4.8 6.4l6.6 5.5C41.6 36.8 45 31 45 24c0-1.3-.2-2.7-.5-4z" fill="#1976D2"/>
            </svg>
            Continue with Google
          </motion.button>

          {/* Toggle mode */}
          <motion.p variants={fadeUp(0.22)} className="mt-8 text-center text-sm text-[#735F46]">
            {isLogin ? "Don't have an account yet?" : "Already have an account?"}{" "}
            <Link
              href={isLogin ? "/sign-up" : "/login"}
              className="font-bold text-[#A66A00] transition-colors hover:text-[#F57C00] hover:underline"
            >
              {isLogin ? "Register for free" : "Sign in"}
            </Link>
          </motion.p>
        </motion.div>

        {/* ══════════════════════════════════
            RIGHT — Mascot / illustration panel
        ══════════════════════════════════ */}
        <div className="relative hidden items-center justify-center overflow-hidden bg-[#FFF4CF]/95 backdrop-blur-sm lg:flex">
          {/* radial glow behind character */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="size-80 rounded-full bg-[#FFB300]/20 blur-3xl" />
          </div>

          {/* Eatery motto */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1], delay: 0.25 }}
            className="relative z-10 mx-8 max-w-sm text-center"
          >
            <p className="font-serif text-4xl leading-tight text-[#3D1805]">A taste of Ghana, served with love.</p>
            <span className="mx-auto mt-6 block h-1 w-16 rounded-full bg-[#FFB300]" />
          </motion.div>

          {/* Brand quote at bottom */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            className="absolute bottom-8 left-0 right-0 px-8 text-center"
          >
            <p className="font-serif text-lg italic leading-snug text-[#563D2E]/70">
              &ldquo;Good food is the soul of every gathering.&rdquo;
            </p>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-[#A66A00]">
              Mama Gee &amp; Sons Eatery · Osu, Accra
            </p>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

