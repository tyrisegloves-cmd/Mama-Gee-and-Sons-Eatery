"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { stagger, viewport } from "@/lib/motion";

type Props = HTMLMotionProps<"div"> & {
  as?: "div" | "ul" | "section" | "ol";
  staggerChildren?: number;
  delayChildren?: number;
};

/** Container that staggers its animated children on viewport entry. */
export function StaggerContainer({ as = "div", staggerChildren = 0.12, delayChildren = 0.05, children, ...rest }: Props) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  if (reduce) return <MotionTag {...rest}>{children}</MotionTag>;
  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={stagger(staggerChildren, delayChildren)}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
