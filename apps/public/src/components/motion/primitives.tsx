"use client";

/**
 * Thin re-exports of the framer-motion tag components we use frequently.
 * Having them in a dedicated client module keeps server components lean
 * and lets us import them by their short, semantic names.
 */
import { motion } from "framer-motion";

export const MotionDiv = motion.div;
export const MotionP = motion.p;
export const MotionSpan = motion.span;
export const MotionSection = motion.section;
