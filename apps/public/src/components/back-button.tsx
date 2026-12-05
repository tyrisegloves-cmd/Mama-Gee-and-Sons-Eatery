"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

/**
 * A history-aware page control for direct visits and in-app navigation.
 * It stays out of the homepage hero and gracefully falls back to home when
 * the current page was opened directly in a new tab.
 */
export function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();

  if (pathname === "/") return null;

  function goBack() {
    if (window.history.length > 1) router.back();
    else router.push("/");
  }

  return (
    <motion.button
      type="button"
      onClick={goBack}
      aria-label="Go back to the previous page"
      initial={reduce ? { opacity: 0 } : { opacity: 0, x: -14 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
      whileHover={reduce ? undefined : { x: -3, scale: 1.02 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-4 top-[92px] z-40 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.16em] text-[var(--forest)] shadow-[0_10px_30px_rgba(93,38,11,0.08)] backdrop-blur-xl transition-colors hover:border-[#F57C00] hover:text-[#F57C00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F57C00] focus-visible:ring-offset-2 md:left-6"
    >
      <ArrowLeft className="size-3.5" />
      <span>Back</span>
    </motion.button>
  );
}
