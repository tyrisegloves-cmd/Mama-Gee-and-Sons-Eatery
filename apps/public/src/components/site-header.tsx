"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Menu, UserRound, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { MotionButton } from "@/components/ui/motion-button";
import { cn } from "@/lib/utils";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/client";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order Online" },
  { href: "/about", label: "Our Story" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

/**
 * Header that starts transparent (over the hero) and smoothly transitions to
 * a solid, blurred background once the user scrolls past the fold.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 40));

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    void supabase.auth.getUser().then(({ data }) => setSignedIn(Boolean(data.user)));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session?.user));
    });
    return () => subscription.unsubscribe();
  }, []);

  const isHomeAtTop = pathname === "/" && !scrolled;
  const textTone = isHomeAtTop ? "text-white" : "text-[var(--forest)]";

  return (
    <motion.header
      initial={reduce ? false : { y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow,border-color] duration-500",
        scrolled
          ? "border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_94%,transparent)] shadow-[0_10px_30px_rgba(93,38,11,0.07)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className={cn("mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8", textTone)}>
        <Link href="/" className="relative z-50 flex items-center gap-3 group" aria-label="Mama Gee and Sons Eatery home">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative size-11 md:size-12 shrink-0 rounded-full overflow-hidden bg-white shadow-md ring-2 ring-[#FFB300]/60 transition-transform duration-300 group-hover:scale-105"
          >
            <Image
              src="/images/logo-circle.png"
              alt="Mama Gee and Sons Eatery Logo"
              width={96}
              height={96}
              className="size-full object-cover"
              priority
            />
          </motion.div>
          <div className="flex flex-col leading-none">
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="font-serif text-[21px] md:text-[23px] font-semibold tracking-[-.02em]"
            >
              Mama Gee &amp; Sons
            </motion.span>
            <motion.span
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-1 text-[8.5px] font-bold uppercase tracking-[.32em] text-[#F57C00]"
            >
              Eatery · Osu, Accra
            </motion.span>
          </div>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {links.map((link, i) => (
            <motion.div
              key={link.href}
              initial={reduce ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={link.href}
                data-active={pathname === link.href}
                className={cn(
                  "nav-link text-[11px] font-bold uppercase tracking-[.18em] transition-colors hover:text-[#F57C00]",
                  pathname === link.href && "text-[#F57C00] font-extrabold",
                )}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        <motion.div
          initial={reduce ? false : { opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="hidden items-center gap-2.5 lg:flex"
        >
          <ThemeToggle />
          {signedIn ? (
            <Link href="/account" aria-label="Your profile" title="Your profile" className="grid size-10 place-items-center rounded-full border border-[#FFB300] bg-[#FFB300]/15 transition-colors hover:bg-[#FFB300]/30">
              <UserRound className="size-4" />
            </Link>
          ) : (
            <Link href="/login" className="rounded-full border border-[#FFB300] bg-[#FFB300] px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider text-[#3D1805] shadow-sm transition-all hover:border-[#F57C00] hover:bg-[#F57C00] hover:text-white">
              Sign in / Sign up
            </Link>
          )}
          <MotionButton href="/reservations" size="sm">
            Book a table
          </MotionButton>
        </motion.div>

        <button
          className={cn("relative z-50 grid size-11 place-items-center lg:hidden", open && "text-[var(--forest)]")}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "x" : "menu"}
              initial={reduce ? false : { opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={reduce ? undefined : { opacity: 0, rotate: 90 }}
              transition={{ duration: 0.25 }}
            >
              {open ? <X /> : <Menu />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 min-h-screen bg-[var(--surface)] px-6 pt-32 lg:hidden"
          >
            <nav className="flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-3 pb-6 border-b border-[var(--border)]"
              >
                <div className="relative size-12 shrink-0 rounded-full overflow-hidden bg-white shadow-md ring-2 ring-[#FFB300]/60">
                  <Image
                    src="/images/logo-circle.png"
                    alt="Mama Gee and Sons Eatery Logo"
                    width={96}
                    height={96}
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-serif text-2xl font-semibold text-[var(--forest)]">Mama Gee &amp; Sons</span>
                  <span className="mt-1 text-[8.5px] font-bold uppercase tracking-[.28em] text-[#F57C00]">Eatery · Osu, Accra</span>
                </div>
              </motion.div>
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    onClick={() => setOpen(false)}
                    href={link.href}
                    className="font-serif text-4xl text-[var(--forest)]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-4 flex items-center gap-4"
              >
                <ThemeToggle />
                {signedIn ? (
                  <Link onClick={() => setOpen(false)} href="/account" className="flex items-center gap-2 rounded-full bg-[#FFB300]/20 px-4 py-2 text-sm font-bold uppercase tracking-widest text-[var(--forest)]"><UserRound className="size-4" /> Profile</Link>
                ) : (
                  <Link onClick={() => setOpen(false)} href="/login" className="rounded-full bg-[#FFB300] px-4 py-2 text-sm font-bold uppercase tracking-widest text-[#3D1805]">Sign in / Sign up</Link>
                )}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <MotionButton href="/reservations" size="lg" className="mt-2 w-full">
                  Book a table
                </MotionButton>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
