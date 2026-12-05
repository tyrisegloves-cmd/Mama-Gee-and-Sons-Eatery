"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ease } from "@/lib/motion";

/**
 * Smooth per-route page transition. Uses `mode="wait"` so the outgoing page
 * finishes fading before the incoming one animates in — feels premium without
 * causing layout thrash.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [showRouteLoader, setShowRouteLoader] = useState(false);

  useEffect(() => {
    if (reduce) return;
    setShowRouteLoader(true);
    const timer = window.setTimeout(() => setShowRouteLoader(false), 650);
    return () => window.clearTimeout(timer);
  }, [pathname, reduce]);

  if (reduce) return <>{children}</>;

  // Stable per-route variation keeps page entrances polished without feeling random on rerenders.
  const styles = [
    { initial: { opacity: 0, y: 22 }, exit: { opacity: 0, y: -10 } },
    { initial: { opacity: 0, x: 18 }, exit: { opacity: 0, x: -10 } },
    { initial: { opacity: 0, scale: 0.985, y: 12 }, exit: { opacity: 0, scale: 0.99 } },
  ];
  const styleIndex = [...pathname].reduce((sum, char) => sum + char.charCodeAt(0), 0) % styles.length;
  const style = styles[styleIndex];

  return (
    <>
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={style.initial}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.8, ease: ease.smooth } }}
        exit={{ ...style.exit, transition: { duration: 0.3, ease: ease.smooth } }}
        style={{ willChange: "opacity, transform" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
    <AnimatePresence>
      {showRouteLoader && (
        <motion.div
          key="route-logo-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-[#FFFCF6]"
          role="status"
          aria-label="Loading page"
        >
          <motion.div
            initial={{ scale: 0.88, y: 8 }}
            animate={{ scale: [0.88, 1, 0.96, 1], y: 0 }}
            transition={{ duration: 0.55, ease: ease.smooth }}
            className="relative size-20 overflow-hidden rounded-full ring-4 ring-[#FFB300]/70 shadow-[0_8px_30px_rgba(245,124,0,.18)]"
          >
            <Image src="/images/logo-circle.png" alt="" fill sizes="80px" className="object-cover" priority />
          </motion.div>
          <p className="text-[10px] font-bold uppercase tracking-[.28em] text-[#9B5A0A]">Mama Gee &amp; Sons Eatery</p>
          <motion.div className="h-1 w-28 overflow-hidden rounded-full bg-[#F4E8D1]">
            <motion.span className="block h-full w-1/2 rounded-full bg-[#F57C00]" animate={{ x: ["-100%", "200%"] }} transition={{ duration: 0.7, ease: "easeInOut", repeat: Infinity }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
