"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect } from "react";

type Item = { src: string; alt: string; caption?: string };

type Props = {
  items: Item[];
  index: number | null;
  onClose: () => void;
  onChange: (next: number) => void;
};

export function Lightbox({ items, index, onClose, onChange }: Props) {
  const reduce = useReducedMotion();
  const open = index !== null;

  const paginate = useCallback(
    (dir: number) => {
      if (index === null) return;
      onChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [open, onClose, paginate]);

  return (
    <AnimatePresence>
      {open && index !== null && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.15 }}
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            aria-label="Close gallery"
            className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-white/25 text-white transition hover:border-white"
          >
            <X className="size-4" />
          </motion.button>

          <button
            onClick={(e) => { e.stopPropagation(); paginate(-1); }}
            aria-label="Previous image"
            className="absolute left-4 grid size-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-white md:left-8"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div className="relative mx-auto h-[80vh] w-[92vw] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={items[index].src}
                  alt={items[index].alt}
                  fill
                  className="rounded-sm object-contain"
                  sizes="90vw"
                  priority
                />
                {items[index].caption && (
                  <p className="absolute inset-x-0 -bottom-10 text-center text-sm text-white/75">
                    {items[index].caption}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); paginate(1); }}
            aria-label="Next image"
            className="absolute right-4 grid size-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-white md:right-8"
          >
            <ChevronRight className="size-5" />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[.24em] text-white/60">
            {index + 1} / {items.length}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
