"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatedCounter } from "@/components/animated-counter";
import { FoodCard } from "@/components/food-card";
import { Reveal } from "@/components/motion/reveal";
import { StaggerContainer } from "@/components/motion/stagger";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import { MotionButton } from "@/components/ui/motion-button";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/client";
import { dishes, menuImageFallback, type Dish } from "@/lib/data";
import { ease, fadeUp } from "@/lib/motion";

// Curated marketing fallback — replaced by real featured dishes from
// public.menu_items (is_featured + is_available) whenever they exist.
const staticFeatured = dishes.filter((d) => d.featured).slice(0, 3);

const stats = [
  { value: 8, suffix: "+", label: "Years in Osu" },
  { value: 60, suffix: "+", label: "Signature dishes" },
  { value: 45, suffix: "K", label: "Guests hosted" },
  { value: 4.9, suffix: "", label: "Guest rating" },
];

export default function HomePage() {
  const reduce = useReducedMotion();
  const [heroReady, setHeroReady] = useState(false);
  const [featured, setFeatured] = useState<Dish[]>(staticFeatured);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  useEffect(() => {
    // Prefer real featured dishes from the database; the curated static
    // section remains only as a marketing fallback for preview mode or
    // while the menu table has no featured items yet.
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    let active = true;
    void (async () => {
      const { data, error } = await supabase
        .from("menu_items")
        .select("id, name, description, price, category, image_url, dietary")
        .eq("is_featured", true)
        .eq("is_available", true)
        .order("sort_order")
        .limit(3);
      if (!active || error || !data?.length) return;
      setFeatured(
        data.map((row) => ({
          id: row.id,
          name: row.name,
          description: row.description,
          price: Number(row.price),
          category: row.category,
          image: row.image_url || menuImageFallback,
          featured: true,
          dietary: row.dietary || [],
        })),
      );
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const startHero = () => setHeroReady(true);
    window.addEventListener("mamagee:splash-complete", startHero);
    // Also start when the splash was bypassed (for reduced motion or navigation).
    const fallback = window.setTimeout(startHero, 4500);
    return () => {
      window.removeEventListener("mamagee:splash-complete", startHero);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <main>
      <section
        ref={heroRef}
        className="relative min-h-screen overflow-hidden bg-[#3D1805] text-[#FFFEFA]"
      >
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
          <div className={reduce ? "absolute inset-0" : "absolute inset-0 kenburns"}>
            <Image
              src="/images/ghanaian-feast-hero.png"
              alt="A Ghanaian feast with jollof rice, grilled chicken, plantains, and traditional dishes"
              fill
              priority
              className="object-cover opacity-60"
              sizes="100vw"
            />
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#3D1805]/85 via-[#3D1805]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3D1805]/65 via-transparent to-black/10" />

        <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-24 lg:px-8">
          <motion.div
            initial="hidden"
            animate={heroReady ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.2, delayChildren: 0.25 } },
            }}
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.28em] text-[#FFB300]"
            >
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: heroReady ? 1 : 0 }}
                transition={{ delay: 0.55, duration: 0.8, ease: ease.smooth }}
                className="h-px w-9 origin-left bg-[#FFB300]/80"
              />
              Ghanaian soul · Osu, Accra
            </motion.p>
            <motion.h1 variants={fadeUp} className="display-title">
              <span className="block overflow-hidden pb-1">
                <motion.span className="block" initial={{ y: "110%" }} animate={{ y: heroReady ? 0 : "110%" }} transition={{ delay: 0.15, duration: 0.9, ease: ease.smooth }}>
                  Where every bowl
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.em className="block font-normal text-[#FFB300]" initial={{ y: "110%" }} animate={{ y: heroReady ? 0 : "110%" }} transition={{ delay: 0.3, duration: 0.95, ease: ease.smooth }}>
                  tells a story.
                </motion.em>
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-xl text-base leading-8 text-white/80 md:text-lg"
            >
              Authentic Ghanaian cooking elevated — bold spices, smoky firewood, and the warmth
              of Accra&apos;s finest ingredients, served with genuine akwaaba.
            </motion.p>
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
              }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <motion.div variants={fadeUp}>
                <MotionButton href="/reservations" size="lg">
                  Reserve your table <ArrowRight className="size-4" />
                </MotionButton>
              </motion.div>
              <motion.div variants={fadeUp}>
                <MotionButton
                  href="/menu"
                  variant="outline"
                  size="lg"
                  glow={false}
                  className="border-white/40 !text-white hover:!bg-[#F57C00] hover:!border-[#F57C00] hover:!text-white"
                >
                  Explore the menu
                </MotionButton>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

      </section>

      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">From our kitchen</p>
              <h2 className="section-title mt-4 text-[var(--forest)]">Flavours to remember</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--text-muted)]">
              Every plate begins with exceptional Ghanaian produce and ends with a moment of pure delight.
            </p>
          </Reveal>

          <StaggerContainer staggerChildren={0.15} className="mt-12 grid gap-7 md:grid-cols-3">
            {featured.map((dish, index) => (
              <FoodCard
                key={dish.id}
                href="/menu"
                image={dish.image}
                title={dish.name}
                description={dish.description}
                price={dish.price}
                category={dish.category}
                className={index === 1 ? "md:mt-12" : ""}
              />
            ))}
          </StaggerContainer>

          <Reveal delay={0.2} className="mt-14 text-center">
            <MotionButton href="/menu" variant="outline">
              View full menu <ArrowRight className="size-4" />
            </MotionButton>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--sand-deep)] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <Reveal variants={{ hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: ease.smooth } } }} className="relative min-h-[560px] rounded-2xl overflow-hidden shadow-xl border border-[var(--border)]">
            <Image
              src="https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Mama Gee and her sons preparing the signature family feast"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, x: 20 }}
              whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: ease.smooth, delay: 0.3 }}
              className="absolute -bottom-1 right-0 sm:bottom-6 sm:right-6 bg-[#F57C00] px-7 py-5 text-white shadow-2xl rounded-tl-xl sm:rounded-xl border-l-4 border-[#FFB300]"
            >
              <p className="font-serif text-2xl italic">&ldquo;Family, fire, and flavour.&rdquo;</p>
            </motion.div>
          </Reveal>

          <Reveal variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: ease.smooth } } }} className="lg:px-12">
            <p className="eyebrow">Mama Gee&apos;s table · This week</p>
            <h2 className="section-title mt-4 text-[var(--forest)]">A celebration of Ghanaian home cooking</h2>
            <p className="mt-7 text-base leading-8 text-[var(--text-muted)]">
              Mama Gee and her sons bring you a feast inspired by Sunday dinners in Accra — spiced kelewele,
              slow-simmered nkruma soup, charcoal-grilled whole tilapia, and fragrant firewood jollof.
            </p>
            <div className="my-8 h-px bg-[var(--border)]" />
            <div className="flex items-end justify-between">
              <div>
                <p className="font-serif text-2xl text-[var(--forest)]">Family Feast Experience</p>
                <p className="mt-1 text-xs uppercase tracking-[.16em] text-[var(--text-muted)]">Five courses · House sobolo pairing</p>
              </div>
              <span className="font-serif text-3xl font-bold text-[#F57C00]">GH&#8373; 550</span>
            </div>
            <MotionButton href="/reservations" className="mt-9">
              Experience the menu
            </MotionButton>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--surface)] px-6 py-20 lg:px-8">
        <StaggerContainer className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="text-center">
              <AnimatedCounter
                to={stat.value}
                suffix={stat.suffix}
                className="font-serif text-5xl text-[var(--forest)] md:text-6xl"
              />
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[.2em] text-[var(--text-muted)]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>
      </section>

      <Reveal as="section" className="px-6 py-24 lg:py-32">
        <TestimonialsCarousel />
      </Reveal>

      <section className="relative overflow-hidden bg-[#5D260B] px-6 py-24 text-center text-[#FFFEFA]">
        <Image
          src="/images/akwaaba-kitchen.png"
          alt="Warm African-inspired culinary kitchen"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#3D1805]/65" />
        <Reveal className="relative mx-auto max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[.28em] text-[#FFB300]">An evening made for you</p>
          <h2 className="section-title mt-4 text-[#FFFEFA]">Akwaaba — you are welcome.</h2>
          <p className="mx-auto mt-5 max-w-xl text-[#FFFEFA]/80">
            Join us for dinner, a celebration, or simply because tonight deserves something extraordinary.
          </p>
          <MotionButton
            href="/reservations"
            variant="primary"
            size="lg"
            className="mt-9"
          >
            Reserve your table <ArrowRight className="size-4" />
          </MotionButton>
        </Reveal>
      </section>
    </main>
  );
}
