"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { forwardRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline" | "ghost" | "light";
type Size = "default" | "sm" | "lg";

const variantClass: Record<Variant, string> = {
  primary: "bg-[#F57C00] text-white shadow-[0_10px_25px_rgba(245,124,0,0.32)] hover:bg-[#E65100]",
  dark: "bg-[#5D260B] text-[#FFFEFA] shadow-[0_10px_25px_rgba(93,38,11,0.24)] hover:bg-[#3D1805]",
  outline: "border border-current/30 bg-transparent text-current hover:border-[#F57C00] hover:text-[#F57C00]",
  ghost: "text-current hover:bg-[#F57C00]/10 hover:text-[#E65100]",
  light: "bg-[#FFFEFA] text-[#5D260B] shadow-md hover:bg-[#FFF5EB] hover:text-[#E65100]",
};
const sizeClass: Record<Size, string> = {
  default: "h-12 px-7 text-xs",
  sm: "h-10 px-5 text-[11px]",
  lg: "h-14 px-9 text-xs",
};

const baseClass =
  "relative inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-bold uppercase tracking-[.16em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F57C00] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

type Ripple = { id: number; x: number; y: number };

type CommonProps = {
  variant?: Variant;
  size?: Size;
  glow?: boolean;
  className?: string;
  children?: ReactNode;
};

// Two shapes — button-flavoured (default) or an anchor via `href`.
// Using a discriminated union means server components can render a proper
// link (no interactivity crossing boundaries) while client components can
// still use the classic `onClick` form.
type ButtonProps = CommonProps & Omit<HTMLMotionProps<"button">, "children"> & { href?: undefined };
type LinkProps = CommonProps & { href: string; onClick?: never };

type Props = ButtonProps | LinkProps;

export const MotionButton = forwardRef<HTMLButtonElement, Props>(function MotionButton(props, ref) {
  const { variant = "primary", size = "default", glow = true, className, children } = props;
  const reduce = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    if (!reduce) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const id = Date.now();
      setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
      setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 700);
    }
    if ("onClick" in props && typeof props.onClick === "function") {
      (props.onClick as (event: MouseEvent<HTMLElement>) => void)(e);
    }
  };

  const inner = (
    <>
      {glow && !reduce && variant === "primary" && (
        <motion.span
          aria-hidden
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute -inset-1 rounded-full bg-[#F57C00]/30 blur-xl"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ scale: 0, opacity: 0.4 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ left: r.x, top: r.y }}
          className="pointer-events-none absolute -ml-12 -mt-12 size-24 rounded-full bg-white/40"
        />
      ))}
    </>
  );

  const composedClass = cn(baseClass, variantClass[variant], sizeClass[size], className);
  const hoverAnim = reduce ? undefined : { scale: 1.03, y: -2 };
  const tapAnim = reduce ? undefined : { scale: 0.97 };
  const transition = { type: "spring" as const, stiffness: 350, damping: 22 };

  if ("href" in props && props.href) {
    return (
      <motion.div whileHover={hoverAnim} whileTap={tapAnim} transition={transition} className="inline-flex">
        <Link href={props.href} onClick={handleClick} className={composedClass}>
          {inner}
        </Link>
      </motion.div>
    );
  }

  const {
    variant: _v,
    size: _s,
    glow: _g,
    className: _c,
    children: _ch,
    href: _h,
    onClick: _o,
    ...rest
  } = props as ButtonProps;
  void _v;
  void _s;
  void _g;
  void _c;
  void _ch;
  void _h;
  void _o;

  return (
    <motion.button
      ref={ref}
      onClick={handleClick}
      whileHover={hoverAnim}
      whileTap={tapAnim}
      transition={transition}
      className={composedClass}
      {...rest}
    >
      {inner}
    </motion.button>
  );
});
