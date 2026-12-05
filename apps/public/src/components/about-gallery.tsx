"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/lightbox";
import { StaggerContainer } from "@/components/motion/stagger";
import { fadeUp } from "@/lib/motion";

const gallery = [
  { src: "https://images.pexels.com/photos/6605204/pexels-photo-6605204.jpeg?auto=compress&cs=tinysrgb&w=1400", alt: "Signature jollof rice plating", caption: "Smoky firewood jollof with grilled tilapia" },
  { src: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1400", alt: "Kelewele spiced plantain", caption: "Kelewele bites — ginger, cloves, cayenne" },
  { src: "https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=1400", alt: "Kontomire braised lamb", caption: "Kontomire braised lamb, spiced palm butter" },
  { src: "https://images.pexels.com/photos/34989205/pexels-photo-34989205.jpeg?auto=compress&cs=tinysrgb&w=1400", alt: "Sobolo spritz drinks", caption: "Sobolo spritz — hibiscus, ginger, lime" },
  { src: "https://images.pexels.com/photos/4057736/pexels-photo-4057736.jpeg?auto=compress&cs=tinysrgb&w=1400", alt: "Nkruma soup", caption: "Nkruma soup shot with smoked herrings oil" },
  { src: "https://images.pexels.com/photos/21562981/pexels-photo-21562981.jpeg?auto=compress&cs=tinysrgb&w=1400", alt: "Coconut bofrot pudding", caption: "Coconut bofrot with Ghanaian dark chocolate" },
];

export function AboutGallery() {
  const [index, setIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <>
      <StaggerContainer staggerChildren={0.1} className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {gallery.map((item, i) => (
          <motion.button
            key={item.src}
            variants={fadeUp}
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setIndex(i)}
            className="group relative aspect-square overflow-hidden bg-[var(--sand-deep)]"
            aria-label={`Open ${item.alt}`}
          >
            <motion.div
              className="absolute inset-0"
              initial={false}
              whileHover={reduce ? undefined : { scale: 1.1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="(max-width:768px) 50vw, 33vw" />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </motion.button>
        ))}
      </StaggerContainer>
      <Lightbox items={gallery} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  );
}
