import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { restaurant } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E5B64A]/40 bg-[#FFFEFA] text-[#3D1805]">
      {/* Subtle warm ambient glow in top-right */}
      <div className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-[#FFB300]/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 lg:px-8 relative z-10">
        <div className="md:col-span-2">
          <Link href="/" className="inline-flex items-center gap-3.5 group mb-5">
            <div className="relative size-14 shrink-0 rounded-full overflow-hidden bg-white shadow-xl ring-2 ring-[#FFB300]/80 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/logo-circle.png"
                alt="Mama Gee and Sons Eatery Logo"
                width={112}
                height={112}
                className="size-full object-cover"
              />
            </div>
            <div>
              <p className="font-serif text-2xl text-[#3D1805] lg:text-3xl">Mama Gee and Sons Eatery</p>
              <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#A66A00]">Authentic Ghanaian Dining · Osu, Accra</p>
            </div>
          </Link>
          <p className="max-w-sm text-sm leading-7 text-[#563D2E]/80">
            A celebration of Ghanaian culinary heritage — Mama Gee&apos;s treasured family recipes, warm hospitality, and the vibrant flavours of Accra served on every plate.
          </p>
          <div className="mt-7 flex items-center gap-2.5 text-sm text-[#563D2E]">
            <MapPin className="size-4 text-[#B77D00]" />
            <span>{restaurant.address}</span>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.2em] text-[#A66A00]">Explore</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-[#563D2E]/85">
            <Link href="/menu" className="hover:text-[#F57C00] transition-colors">Menu</Link>
            <Link href="/order" className="hover:text-[#F57C00] transition-colors">Order Online</Link>
            <Link href="/about" className="hover:text-[#F57C00] transition-colors">Our Story</Link>
            <Link href="/reservations" className="hover:text-[#F57C00] transition-colors">Reservations</Link>
            <Link href="/contact" className="hover:text-[#F57C00] transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.2em] text-[#A66A00]">Akwaaba</h3>
          <p className="mt-5 text-sm text-[#563D2E]/85">{restaurant.phone}</p>
          <p className="mt-2 text-sm text-[#563D2E]/85">{restaurant.email}</p>
          <Link
            href="/contact"
            aria-label="Contact Mama Gee and Sons Eatery"
            className="mt-6 grid size-10 place-items-center rounded-full border border-[#D8B55D]/60 text-[#563D2E] transition-colors hover:border-[#A66A00] hover:text-[#A66A00]"
          >
            <span className="font-serif text-lg italic">↗</span>
          </Link>
        </div>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center gap-2 border-t border-[#D8B55D]/40 px-6 py-6 text-center text-[11px] tracking-wide text-[#705746] sm:flex-row sm:gap-4">
        <span>© {new Date().getFullYear()} Mama Gee and Sons Eatery · Crafted with pride in Accra, Ghana</span>
        <span className="hidden sm:inline">·</span>
        <div className="flex gap-4">
          <Link href="/privacy" className="transition-colors hover:text-[#A66A00]">Privacy Policy</Link>
          <span>·</span>
          <Link href="/terms" className="transition-colors hover:text-[#A66A00]">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
