"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const dash = useTransform(scrollYProgress, (v) => 113 - v * 113);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 20 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 20 }}
          whileHover={reduce ? undefined : { scale: 1.08, boxShadow: "0 20px 45px rgba(245,124,0,.45)" }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full bg-[#F57C00] text-white shadow-[0_12px_30px_rgba(245,124,0,.32)] hover:bg-[#E65100] transition-colors md:size-14"
        >
          <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="20" cy="20" r="18" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="1.5" />
            <motion.circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              stroke="rgba(255,255,255,.9)"
              strokeWidth="1.5"
              strokeDasharray="113"
              style={{ strokeDashoffset: dash }}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp className="relative size-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
