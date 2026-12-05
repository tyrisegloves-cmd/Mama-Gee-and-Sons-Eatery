import type { Metadata } from "next";
import { CalendarDays, Clock3, Phone } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { ReservationForm } from "@/components/reservation-form";
import { restaurant } from "@/lib/data";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Reserve your table at Mama Gee and Sons Eatery in Osu, Accra. Authentic Ghanaian dining and warm hospitality.",
};

export default function ReservationsPage() {
  return (
    <main className="bg-[#FFFCF7] pb-20">
      <section className="relative isolate overflow-hidden px-6 pb-12 pt-32 lg:px-8 lg:pb-16 lg:pt-36">
        <Image src="/images/auth-restaurant-interior.png" alt="Warm, welcoming restaurant dining room" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#4A1C09]/85 via-[#4A1C09]/55 to-[#4A1C09]/20" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal as="aside" className="py-8 text-white lg:py-14">
            <CalendarDays className="mb-7 size-12 text-[#FFB300]" />
            <p className="text-xs font-bold uppercase tracking-[.28em] text-[#FFD27A]">A seat is waiting</p>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">Reserve your table <em className="block font-normal text-[#FFB300]">today.</em></h1>
            <p className="mt-6 max-w-md text-base leading-7 text-white/85">Enjoy a memorable dining experience with us. Share a meal, celebrate, and feel right at home.</p>
            <div className="mt-8 space-y-3 border-t border-white/25 pt-6">
              {restaurant.hours.map((h) => <p key={h} className="flex items-center gap-3 text-sm text-white/85"><Clock3 className="size-4 text-[#FFB300]" />{h}</p>)}
              <p className="flex items-center gap-3 text-sm text-white/85"><Phone className="size-4 text-[#FFB300]" />For parties of 9+, call {restaurant.phone}</p>
            </div>
          </Reveal>
          <Reveal as="section" className="rounded-3xl border border-white/70 bg-[#FFFCF7]/95 p-6 shadow-[0_25px_70px_rgba(39,17,5,.25)] backdrop-blur-sm sm:p-8 lg:p-10">
            <div className="mb-7 flex items-center gap-4 border-b border-[#EBDDCB] pb-6">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#F57C00] text-white shadow-lg shadow-[#F57C00]/20"><CalendarDays className="size-7" /></span>
              <div><h2 className="font-serif text-3xl font-semibold text-[#4A2410]">Make a reservation</h2><p className="mt-1 text-sm text-[#7D6B5A]">Book your table in just a few clicks.</p></div>
            </div>
            <ReservationForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
