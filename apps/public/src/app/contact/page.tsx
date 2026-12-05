import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { restaurant } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mama Gee and Sons Eatery for dining, private events, takeaway, and catering inquiries in Accra, Ghana.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#FFF6E7] px-6 pb-16 pt-36 text-[#3D1805] lg:pb-20">
        <Image src="/images/auth-restaurant-interior.png" alt="Warm restaurant dining room" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#FFF6E7] via-[#FFF6E7]/95 to-[#3D1805]/20" />
        <Reveal className="relative mx-auto max-w-6xl">
          <p className="text-[11px] font-bold uppercase tracking-[.28em] text-[#B56B00]">Say akwaaba</p>
          <h1 className="display-title mt-5 max-w-3xl text-[#3D1805]">Contact <em className="font-normal text-[#F57C00]">Us</em></h1>
          <p className="mt-3 font-serif text-2xl italic text-[#6D3515]">We&apos;d love to hear from you.</p>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#563D2E]">Have a question, feedback, or need assistance? Our team is here to help. Reach out to us today.</p>
        </Reveal>
      </section>
      <section className="bg-[#FFFCF7] px-6 py-10 lg:px-8 lg:py-12">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[.78fr_1.42fr]">
          <Reveal as="aside" className="overflow-hidden rounded-2xl border border-[#F0DECA] bg-white shadow-[0_12px_40px_rgba(86,45,14,.08)]">
            <h2 className="bg-[#5B2108] px-6 py-5 font-serif text-2xl font-semibold text-white">Our contact details</h2>
            <div className="space-y-6 p-6 sm:p-8 text-sm text-[var(--text-muted)]">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#FFF0D9]"><Phone className="size-5 text-[#C64A0A]" /></span>
                <div><h3 className="font-bold text-[#4A2410]">Phone</h3><a href={`tel:${restaurant.phone}`} className="mt-1 block hover:text-[#F57C00]">{restaurant.phone}</a></div>
              </div>
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#FFF0D9]"><Mail className="size-5 text-[#C64A0A]" /></span>
                <div><h3 className="font-bold text-[#4A2410]">Email</h3><a href={`mailto:${restaurant.email}`} className="mt-1 block break-all hover:text-[#F57C00]">{restaurant.email}</a></div>
              </div>
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#FFF0D9]"><MapPin className="size-5 text-[#C64A0A]" /></span>
                <div><h3 className="font-bold text-[#4A2410]">Address</h3><p className="mt-1">{restaurant.address}</p></div>
              </div>
              <div className="border-t border-[#F0DECA] pt-5">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#5B2108]">Opening hours</h3>
              {restaurant.hours.map((h) => (
                <p key={h} className="mt-3 text-sm text-[var(--text-muted)]">{h}</p>
              ))}
              </div>
            </div>
          </Reveal>
          <Reveal
            as="section"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="overflow-hidden rounded-2xl border border-[#F0DECA] bg-white p-0 shadow-[0_12px_40px_rgba(86,45,14,.08)]"
          >
            <h2 className="bg-[#5B2108] px-6 py-5 font-serif text-2xl font-semibold text-white md:px-8">Send us a message</h2>
            <div className="p-6 md:p-8">
            <p className="mb-6 text-sm text-[var(--text-muted)]">
              For reservation requests, please use our reservations page.
            </p>
            <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
