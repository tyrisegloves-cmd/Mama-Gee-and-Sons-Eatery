"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, KeyRound, Loader2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { MotionButton } from "@/components/ui/motion-button";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/client";

export default function ForgotPasswordPage() {
  return (
    <main className="grid min-h-screen pt-24 lg:grid-cols-2 lg:pt-0">
      <Reveal
        as="section"
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
        }}
        className="flex items-center justify-center px-6 py-16"
      >
        <ForgotPasswordForm />
      </Reveal>
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 kenburns">
          <Image
            src="https://images.pexels.com/photos/6605204/pexels-photo-6605204.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Warm atmosphere at Mama Gee and Sons Eatery"
            fill
            className="object-cover"
            sizes="50vw"
          />
        </div>
        <div className="absolute inset-0 bg-[#3D1805]/45" />
        <Reveal
          className="absolute bottom-12 left-12 max-w-md"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 } },
          }}
        >
          <p className="font-serif text-4xl italic leading-tight text-white">
            &ldquo;There is always a warm seat waiting for you.&rdquo;
          </p>
        </Reveal>
      </div>
    </main>
  );
}

function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleReset(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");

    try {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email, {
          // After the reset link is exchanged at /auth/callback, land the
          // customer in their account so they can continue.
          redirectTo: `${window.location.origin}/auth/callback?next=/account`,
        });
        if (resetErr) throw resetErr;
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send reset instructions.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div>
        <Link href="/" className="inline-flex items-center gap-3.5 group">
          <div className="relative size-12 shrink-0 rounded-full overflow-hidden bg-white shadow-md ring-2 ring-[#FFB300]/80 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/logo-circle.png"
              alt="Mama Gee and Sons Eatery Logo"
              width={96}
              height={96}
              className="size-full object-cover"
              priority
            />
          </div>
          <div>
            <span className="font-serif text-3xl font-semibold text-[var(--forest)] block leading-tight">Mama Gee &amp; Sons</span>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[.3em] text-[#F57C00]">Eatery · Osu, Accra</p>
          </div>
        </Link>
      </div>

      <h1 className="mt-12 font-serif text-5xl text-[var(--forest)]">Reset password</h1>
      <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
        Enter your email address and we&apos;ll send you instructions to reset your password.
      </p>

      {sent ? (
        <div className="mt-8 rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-md dark:bg-[var(--surface-card)]">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-[#F57C00] text-white shadow-md">
            <Check className="size-6" />
          </div>
          <h2 className="mt-4 font-serif text-2xl text-[var(--forest)]">Check your email</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            We&apos;ve sent password reset instructions to your inbox.
          </p>
          <div className="mt-6">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F57C00] hover:text-[#E65100] hover:underline"
            >
              <ArrowLeft className="size-3.5" /> Back to sign in
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleReset} className="mt-8 grid gap-5">
          <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <span className="mb-2 block">Email address</span>
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="field normal-case"
            />
          </label>

          {error && (
            <p role="alert" className="rounded-lg bg-[#E65100]/10 border border-[#E65100]/20 p-3 text-sm font-medium text-[#E65100]">
              {error}
            </p>
          )}

          <MotionButton disabled={loading} size="lg" className="w-full" type="submit">
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send reset link <ArrowRight className="size-4" />
              </>
            )}
          </MotionButton>

          <div className="mt-4 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] hover:text-[#F57C00] transition-colors"
            >
              <ArrowLeft className="size-3.5" /> Return to sign in
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
