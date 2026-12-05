import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu-browser";
import { Reveal } from "@/components/motion/reveal";
import { MotionButton } from "@/components/ui/motion-button";

export const metadata: Metadata = {
  title: "Menu",
  description: "Explore our Ghanaian menu: bold starters, mains, desserts, and signature drinks crafted in Accra.",
};

export default function MenuPage() {
  return (
    <main className="min-h-screen px-6 pb-24 pt-36 lg:px-8 lg:pt-40">
      <div className="mx-auto max-w-7xl">
        <Reveal as="header" className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Bold spices · Ghanaian at heart</p>
          <h1 className="display-title mt-5 text-[var(--forest)]">The menu</h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
            Our menu celebrates Ghana&apos;s finest produce — from smoky firewood jollof and spiced
            kelewele to slow-braised kontomire lamb, served with warmth and akwaaba spirit.
          </p>
        </Reveal>
        <MenuBrowser />
        <Reveal delay={0.1} className="mt-16 text-center text-xs leading-6 text-[var(--text-muted)]">
          V — Vegetarian · VG — Vegan · GF — Gluten-free · 0% — Non-alcoholic
          <br />
          Please let our team know about any allergies or dietary requirements when booking.
        </Reveal>
        <Reveal delay={0.15} className="mt-12 flex justify-center gap-4 flex-wrap">
          <MotionButton href="/reservations" size="lg">
            Reserve a table
          </MotionButton>
          <MotionButton href="/order" variant="outline" size="lg">
            Order online
          </MotionButton>
        </Reveal>
      </div>
    </main>
  );
}
