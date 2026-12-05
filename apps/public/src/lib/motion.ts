import type { Transition, Variants } from "framer-motion";

// Signature easings — inspired by luxury editorial sites
export const ease = {
  smooth: [0.22, 1, 0.36, 1] as [number, number, number, number],
  out: [0.16, 1, 0.3, 1] as [number, number, number, number],
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
};

export const transition = {
  base: { duration: 0.9, ease: ease.smooth } satisfies Transition,
  quick: { duration: 0.5, ease: ease.out } satisfies Transition,
  slow: { duration: 1.2, ease: ease.smooth } satisfies Transition,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: transition.base },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transition.base },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: transition.base },
};

export const stagger = (staggerChildren = 0.12, delayChildren = 0.05): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

export const letterReveal: Variants = {
  hidden: { y: "110%" },
  visible: (i: number = 0) => ({ y: 0, transition: { duration: 1.1, ease: ease.smooth, delay: i * 0.05 } }),
};

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: ease.out } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3, ease: ease.inOut } },
};

// Viewport defaults used across the site
export const viewport = { once: true, amount: 0.2 } as const;
