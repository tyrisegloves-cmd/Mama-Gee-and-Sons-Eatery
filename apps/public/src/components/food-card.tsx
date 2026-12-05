"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  image: string;
  title: string;
  description?: string;
  price?: number;
  category?: string;
  className?: string;
  imageClassName?: string;
  overlay?: ReactNode;
  onClick?: () => void;
  variants?: Variants;
};

/**
 * Uniform food card with hover lift, soft shadow, and image zoom.
 * Uses viewport-agnostic variants so it can live inside a StaggerContainer
 * or animate on its own.
 */
export function FoodCard({ href, image, title, description, price, category, className, imageClassName, overlay, onClick, variants = fadeUp }: Props) {
  const reduce = useReducedMotion();
  const Wrapper = href ? Link : ("div" as const);

  const cardBody = (
    <>
      <div className={cn("relative aspect-[4/5] overflow-hidden rounded-xl bg-[var(--sand-deep)]", imageClassName)}>
        <motion.div
          className="absolute inset-0"
          initial={false}
          whileHover={reduce ? undefined : { scale: 1.08 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image src={image} alt={title} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
        </motion.div>
        {price !== undefined && (
          <div className="absolute right-3.5 top-3.5 rounded-full bg-[#FFFEFA]/95 px-3.5 py-1.5 text-xs font-bold text-[#5D260B] shadow-md border border-[#FFB300]/40 backdrop-blur">
            GH₵ {price}
          </div>
        )}
        {overlay}
      </div>
      <div className="pt-5">
        {category && <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#F57C00]">{category}</p>}
        <h3 className="mt-2 font-serif text-3xl text-[var(--forest)] transition-colors group-hover:text-[#F57C00]">{title}</h3>
        {description && <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{description}</p>}
      </div>
    </>
  );

  return (
    <motion.article
      variants={variants}
      whileHover={reduce ? undefined : { y: -8 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative cursor-pointer rounded-2xl overflow-hidden p-3.5 bg-white border border-[var(--border)] shadow-[0_4px_20px_rgba(93,38,11,0.04)] transition-all duration-500 hover:border-[#F57C00]/40 hover:shadow-[0_25px_50px_-15px_rgba(93,38,11,0.18)] dark:bg-[var(--surface-card)]",
        className,
      )}
      onClick={onClick}
    >
      {href ? (
        <Wrapper href={href} className="block">
          {cardBody}
        </Wrapper>
      ) : (
        <div>{cardBody}</div>
      )}
    </motion.article>
  );
}
