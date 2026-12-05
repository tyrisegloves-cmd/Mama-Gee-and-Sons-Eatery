"use client";

import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from "framer-motion";
import { fadeUp, viewport } from "@/lib/motion";

type Props = HTMLMotionProps<"div"> & {
  as?: "div" | "section" | "article" | "header" | "aside" | "li" | "ul";
  variants?: Variants;
  delay?: number;
};

/** Fade-up on viewport entry with graceful reduced-motion fallback. */
export function Reveal({ as = "div", variants = fadeUp, delay = 0, children, ...rest }: Props) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  if (reduce) return <MotionTag {...rest}>{children}</MotionTag>;
  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
