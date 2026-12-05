"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

type Testimonial = { quote: string; author: string; place: string };

const testimonials: Testimonial[] = [
  { quote: "The jollof rice alone is worth the drive from Kumasi. Smoky, perfectly spiced, and made with so much love.", author: "Abena A.", place: "Kumasi" },
  { quote: "Mama Gee and Sons Eatery has redefined what Ghanaian dining means to me. Every course was an emotional journey.", author: "Kweku D.", place: "Accra" },
  { quote: "From the kelewele bites to the coconut bofrot pudding — an evening of pure Ghanaian pride and warmth.", author: "Efua & Kojo M.", place: "Takoradi" },
  { quote: "Chef Kofi has created something extraordinary — a place that honours our roots while reaching for the stars.", author: "Nana Akosua B.", place: "Tema" },
];

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const reduce = useReducedMotion();

  const paginate = useCallback((dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => paginate(1), 6500);
    return () => clearInterval(timer);
  }, [paginate, reduce]);

  const current = testimonials[index];

  return (
    <div className="relative mx-auto max-w-4xl text-center">
      <Quote className="mx-auto size-9 text-[#FFB300]" />
      <div className="mt-7 flex justify-center gap-1.5 text-[#FFB300]" aria-label="5 out of 5 stars">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} className="size-4 fill-current" />
        ))}
      </div>
      <div className="relative mt-7 min-h-[220px] md:min-h-[260px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.blockquote
            key={index}
            custom={direction}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: direction >= 0 ? 60 : -60 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction >= 0 ? -60 : 60 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <p className="font-serif text-2xl leading-snug text-[var(--forest)] md:text-4xl lg:text-[2.75rem]">
              &ldquo;{current.quote}&rdquo;
            </p>
            <footer className="mt-7 text-xs font-bold uppercase tracking-[.24em] text-[var(--text-muted)]">
              {current.author} · {current.place}
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          onClick={() => paginate(-1)}
          aria-label="Previous testimonial"
          className="grid size-10 place-items-center rounded-full border border-current/20 transition-colors hover:border-[#F57C00] hover:text-[#F57C00]"
        >
          <ChevronLeft className="size-4" />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
              aria-label={`Go to testimonial ${i + 1}`}
              className="relative h-[3px] w-8 overflow-hidden rounded-full bg-[var(--border)]"
            >
              {i === index && (
                <motion.span
                  layoutId="testimonial-indicator"
                  className="absolute inset-0 bg-[#F57C00]"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          onClick={() => paginate(1)}
          aria-label="Next testimonial"
          className="grid size-10 place-items-center rounded-full border border-current/20 transition-colors hover:border-[#F57C00] hover:text-[#F57C00]"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
