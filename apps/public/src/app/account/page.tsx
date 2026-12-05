"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, Heart, LogOut, MapPin, Package, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { MotionButton } from "@/components/ui/motion-button";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/client";

export default function AccountPage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  useEffect(() => {
    async function checkUser() {
      if (!isSupabaseConfigured()) {
        // Mock user session for preview
        setUserEmail("guest@mamageeandsons.com");
        setUserName("Kwame Mensah");
        setLoading(false);
        return;
      }
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setUserEmail(user.email ?? null);
          // Prefer the live profile row (RLS-scoped to this user) so the
          // display name stays correct after profile edits.
          const { data: profile } = await supabase
            .from("profiles")
            .select("full_name")
            .eq("id", user.id)
            .maybeSingle();
          setUserName(profile?.full_name || user.user_metadata?.full_name || user.email?.split("@")[0] || "Guest");
        } else {
          router.push("/login");
        }
      } catch {
        setUserEmail("guest@mamageeandsons.com");
        setUserName("Valued Guest");
      } finally {
        setLoading(false);
      }
    }
    void checkUser();
  }, [router]);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    setSignOutError(null);
    try {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        const { error } = await supabase.auth.signOut({ scope: "local" });
        if (error) throw error;
      }
      router.replace("/");
      router.refresh();
    } catch {
      setSignOutError("We couldn’t sign you out. Please try again.");
      setSigningOut(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen px-6 pt-36 text-center">
        <p className="text-sm text-[var(--text-muted)]">Loading your account details…</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF9EF] pb-16 pt-[76px] text-[#4A2410]">
      <div className="mx-auto grid max-w-[1500px] lg:min-h-[calc(100vh-76px)] lg:grid-cols-[248px_1fr]">
        <aside className="relative overflow-hidden bg-gradient-to-b from-[#F57C00] via-[#9F3907] to-[#572006] px-6 py-8 text-white lg:py-10">
          <Link href="/" className="mb-10 flex items-center gap-3">
            <Image src="/images/logo-circle.png" alt="Mama Gee and Sons Eatery" width={52} height={52} className="rounded-full ring-2 ring-[#FFB300]" />
            <span className="font-serif text-xl leading-tight">Mama Gee<br />&amp; Sons Eatery</span>
          </Link>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.25em] text-white/60">Your table</p>
          <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            <a href="#dashboard" className="flex shrink-0 items-center gap-3 rounded-xl bg-[#FF7900] px-4 py-3 text-sm font-semibold"><User className="size-4" /> Dashboard</a>
            <Link href="/account/orders" className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/85 transition-colors hover:bg-white/10"><Package className="size-4" /> My orders</Link>
            <Link href="/account/profile" className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/85 transition-colors hover:bg-white/10"><User className="size-4" /> My profile</Link>
            <Link href="/account/reservations" className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/85 transition-colors hover:bg-white/10"><Calendar className="size-4" /> Reservations</Link>
            <button onClick={handleSignOut} disabled={signingOut} className="mt-3 flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-white/85 transition-colors hover:bg-white/10 disabled:opacity-60"><LogOut className="size-4" /> {signingOut ? "Signing out…" : "Sign out"}</button>
          </nav>
          {signOutError && <p role="alert" className="mt-3 text-xs text-white">{signOutError}</p>}
          <p className="mt-10 hidden font-serif text-2xl italic text-[#FFCA66]/70 lg:block">Made with love<br />in Ghana</p>
        </aside>

        <div id="dashboard" className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <Reveal as="header" className="mb-8 flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#A66A00]">Your Mama Gee account</p>
              <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">Welcome back, {userName?.split(" ")[0]}!</h1>
              <p className="mt-2 text-sm text-[#795F4D]">Good food. Great mood.</p>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-[#F0DFC3] bg-white px-3 py-2 shadow-sm">
              <span className="grid size-10 place-items-center rounded-full bg-[#FFE7B0] text-[#8C3909]"><User className="size-5" /></span>
              <span className="pr-2 text-sm font-semibold">{userName}</span>
            </div>
          </Reveal>

          <section className="relative mb-6 overflow-hidden rounded-3xl bg-[#FFF0D0] p-7 sm:p-10">
            <Image src="/images/ghanaian-feast-hero.png" alt="Ghanaian jollof feast" fill sizes="(max-width: 1024px) 100vw, 75vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFF3D9] via-[#FFF3D9]/90 to-transparent" />
            <div className="relative max-w-lg py-4">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#B35C00]">A little something delicious</p>
              <p className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">Your next favourite meal is waiting.</p>
              <Link href="/menu" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F57C00] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#D86600]">Explore the menu <ArrowRight className="size-4" /></Link>
            </div>
          </section>

          <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Account", value: "Ready for akwaaba", icon: User },
              { label: "Reservations", value: "Plan your next visit", icon: Calendar },
              { label: "Order online", value: "Fresh from our kitchen", icon: Package },
              { label: "Favourites", value: "Find a new favourite", icon: Heart },
            ].map(({ label, value, icon: Icon }) => <div key={label} className="rounded-2xl border border-[#F0E3D2] bg-white p-5 shadow-[0_8px_25px_rgba(92,49,15,.04)]"><Icon className="size-6 text-[#F57C00]" /><p className="mt-4 font-serif text-lg font-semibold">{label}</p><p className="mt-1 text-xs text-[#88715D]">{value}</p></div>)}
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(260px,.8fr)]">
            <section id="orders" className="rounded-2xl border border-[#F0E3D2] bg-white p-6 shadow-[0_8px_25px_rgba(92,49,15,.04)]">
              <div className="flex items-center justify-between gap-3"><h2 className="font-serif text-2xl font-semibold">Your recent activity</h2><Link href="/order" className="text-xs font-bold text-[#C76100] hover:underline">Order food <ArrowRight className="inline size-3.5" /></Link></div>
              <p className="mt-2 text-sm text-[#88715D]">Your account is ready for your next visit.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Link href="/reservations" className="flex items-center gap-3 rounded-xl bg-[#FFF7E9] p-4 transition hover:bg-[#FFEDCF]"><Calendar className="size-5 text-[#E97800]" /><span><b className="block text-sm">Book a table</b><small className="text-[#88715D]">Reserve a warm welcome</small></span></Link>
                <Link href="/contact" className="flex items-center gap-3 rounded-xl bg-[#FFF7E9] p-4 transition hover:bg-[#FFEDCF]"><MapPin className="size-5 text-[#E97800]" /><span><b className="block text-sm">Visit us in Osu</b><small className="text-[#88715D]">14 Oxford Street, Accra</small></span></Link>
              </div>
            </section>
            <section id="profile" className="rounded-2xl border border-[#F0E3D2] bg-white p-6 shadow-[0_8px_25px_rgba(92,49,15,.04)]">
              <h2 className="font-serif text-2xl font-semibold">Your profile</h2>
              <p className="mt-2 text-sm text-[#88715D]">Account details</p>
              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#FFF7E9] p-4"><User className="size-5 text-[#E97800]" /><div className="min-w-0"><p className="truncate text-sm font-semibold">{userName}</p><p className="truncate text-xs text-[#88715D]">{userEmail}</p></div></div>
              <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#C76100] hover:underline">Need account help? <ArrowRight className="size-3.5" /></Link>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
