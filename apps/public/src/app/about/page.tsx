import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Sparkles, Utensils } from "lucide-react";
import { AboutGallery } from "@/components/about-gallery";
import { Reveal } from "@/components/motion/reveal";
import { StaggerContainer } from "@/components/motion/stagger";
import { MotionButton } from "@/components/ui/motion-button";
import { fadeUp } from "@/lib/motion";
import { MotionDiv } from "@/components/motion/primitives";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Meet the family and heritage behind Mama Gee and Sons Eatery in Osu, Accra.",
};

const values = [
  { icon: Heart, title: "Roots & Heritage", text: "Every recipe is passed down through generations, honoring authentic Ghanaian home cooking." },
  { icon: Utensils, title: "Fresh & Local", text: "We handpick fresh peppers, garden eggs, tilapia, and spices daily from Accra markets." },
  { icon: Sparkles, title: "Akwaaba Spirit", text: "Warmth, generosity, and community — from our family kitchen directly to your table." },
];

export default function AboutPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#FFFAF2] text-[#4A2410]">
        <div className="mx-auto grid min-h-[720px] max-w-[1600px] lg:grid-cols-[1.02fr_.98fr]">
          <div className="relative z-10 flex items-center px-7 pb-16 pt-36 sm:px-12 lg:px-16 xl:px-24">
            <Reveal>
              <div className="mb-5 flex items-center gap-4 text-[#E96500]"><span className="h-px w-12 bg-[#F57C00]" /><p className="text-[11px] font-bold uppercase tracking-[.28em]">A family legacy</p></div>
              <h1 className="font-serif text-6xl font-semibold leading-[.98] sm:text-7xl lg:text-[6.5rem]">
                Our <em className="font-normal text-[#F57C00]">Story</em>
              </h1>
              <div className="mt-5 h-1 w-48 rounded-full bg-gradient-to-r from-[#F57C00] to-[#FFB300]" />
              <p className="mt-8 max-w-xl text-base leading-8 text-[#563D2E]">
                Mama Gee and Sons Eatery was born from a simple dream — to bring delicious, home-style meals to everyone, with love and care.
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#563D2E]">
                What started as a small family kitchen has grown into a beloved Osu eatery, known for rich Ghanaian flavours, a warm atmosphere, and heartfelt hospitality.
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#563D2E]">
                Today, we continue to serve with passion — because good food brings people together.
              </p>
              <div className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-[#E8A36A] text-center">
                {[{ icon: Heart, label: "Our Heritage" }, { icon: Sparkles, label: "Our Passion" }, { icon: Utensils, label: "Our Promise" }].map(({ icon: Icon, label }) => <div key={label} className="px-2"><span className="mx-auto grid size-14 place-items-center rounded-full bg-[#FFE8C6] text-[#8C3909]"><Icon className="size-6" /></span><p className="mt-3 font-serif text-sm font-semibold sm:text-base">{label}</p></div>)}
              </div>
            </Reveal>
          </div>
          <div className="relative min-h-[520px] overflow-hidden lg:min-h-[720px]">
            <Image src="/images/auth-restaurant-interior.png" alt="Warm dining room at Mama Gee and Sons Eatery" fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFFAF2] via-[#FFFAF2]/25 to-transparent lg:from-[#FFFAF2]/80 lg:via-transparent" />
            <div className="absolute inset-0 flex items-center justify-center p-10">
              <div className="rounded-[2rem] border border-[#FFB300]/80 bg-[#FFF8EC]/90 p-8 shadow-[0_25px_80px_rgba(61,24,5,.22)] backdrop-blur-sm sm:p-12">
                <Image src="/images/logo.png" alt="Mama Gee and Sons Eatery" width={520} height={360} className="h-auto w-[min(60vw,400px)] object-contain" />
              </div>
            </div>
            <div className="absolute bottom-8 right-8 rounded-full bg-[#F57C00] px-5 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg">Osu · Accra</div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--sand-deep)] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <Reveal
            variants={{
              hidden: { opacity: 0, x: -40 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="relative min-h-[650px] overflow-hidden"
          >
            <div className="absolute inset-0 kenburns">
              <Image
                src="https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Mama Gee and her sons in the kitchen"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
          <Reveal
            variants={{
              hidden: { opacity: 0, x: 40 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="lg:px-14"
          >
            <div className="flex items-center gap-4">
              <div className="relative size-14 shrink-0 rounded-full overflow-hidden bg-white shadow-md ring-2 ring-[#FFB300]/80">
                <Image
                  src="/images/logo-circle.png"
                  alt="Mama Gee and Sons Eatery Crest"
                  width={112}
                  height={112}
                  className="size-full object-cover"
                />
              </div>
              <div>
                <p className="eyebrow">The Matriarch &amp; Family</p>
                <h2 className="section-title text-[var(--forest)]">Mama Gee &amp; Sons</h2>
              </div>
            </div>
            <p className="mt-7 text-base leading-8 text-[var(--text-muted)]">
              &ldquo;In our house, the pot was always on the stove and the door was never locked. When you step into our eatery, you are not just a customer — you are family arriving home.&rdquo;
            </p>
            <p className="mt-5 font-serif text-2xl italic leading-8 text-[#E65100]">
              &ldquo;Good food feeds the body, but love feeds the soul.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Gallery with lightbox */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal>
            <p className="eyebrow">Moments from the room</p>
            <h2 className="section-title mt-4 text-[var(--forest)]">A glimpse of our table</h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-[var(--text-muted)]">
              Tap any plate to explore the flavours.
            </p>
          </Reveal>
          <AboutGallery />
        </div>
      </section>

      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal>
            <p className="eyebrow">What guides us</p>
            <h2 className="section-title mt-4 text-[var(--forest)]">Our family values</h2>
          </Reveal>
          <StaggerContainer staggerChildren={0.18} className="mt-14 grid gap-10 md:grid-cols-3">
            {values.map((item) => (
              <MotionDiv key={item.title} variants={fadeUp}>
                <item.icon className="mx-auto size-7 text-[#F57C00]" />
                <h3 className="mt-5 font-serif text-2xl text-[var(--forest)]">{item.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[var(--text-muted)]">{item.text}</p>
              </MotionDiv>
            ))}
          </StaggerContainer>
          <Reveal delay={0.2}>
            <div className="mt-14 flex justify-center gap-4 flex-wrap">
              <MotionButton href="/reservations">Reserve a table</MotionButton>
              <MotionButton href="/order" variant="outline">Order online</MotionButton>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
