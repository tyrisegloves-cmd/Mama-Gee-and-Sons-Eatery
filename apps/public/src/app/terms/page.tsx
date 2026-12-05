import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Terms of Service | Mama Gee and Sons Eatery",
  description: "Terms of service and dining policies for Mama Gee and Sons Eatery in Accra, Ghana.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen px-6 pb-24 pt-36 lg:px-8 lg:pt-40">
      <div className="mx-auto max-w-3xl">
        <Reveal as="header">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F57C00] hover:text-[#E65100] hover:underline"
          >
            <ArrowLeft className="size-3.5" /> Back to home
          </Link>
          <p className="eyebrow mt-6">Dining &amp; Ordering Policies</p>
          <h1 className="display-title mt-4 text-[var(--forest)]">Terms of Service</h1>
          <p className="mt-4 text-xs text-[var(--text-muted)]">Last updated: October 2026</p>
        </Reveal>

        <Reveal className="mt-10 space-y-8 text-sm leading-7 text-[var(--text-muted)]">
          <section>
            <h2 className="font-serif text-2xl text-[var(--forest)]">1. Reservations</h2>
            <p className="mt-2">
              Online table requests are subject to confirmation by our team. For parties of 9 guests or larger, please call us directly at +233 30 295 0147 so we can ensure personalized dining arrangements.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[var(--forest)]">2. Online Ordering &amp; Delivery</h2>
            <p className="mt-2">
              Orders placed online are prepared fresh in Mama Gee&apos;s kitchen in Osu. Delivery times across Accra are typically between 35–50 minutes depending on your location and traffic conditions. Payment can be made via Cash, Mobile Money (MoMo), or Card upon delivery or pickup.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[var(--forest)]">3. Dietary Requirements &amp; Allergies</h2>
            <p className="mt-2">
              We take allergies seriously. Please notify our team in your reservation notes or online order instructions regarding any allergies (e.g., groundnuts, shellfish, gluten).
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[var(--forest)]">4. Contact Information</h2>
            <p className="mt-2">
              Mama Gee and Sons Eatery, 14 Oxford Street, Osu, Accra, Ghana. Email:{" "}
              <a href="mailto:akwaaba@mamageeandsons.com" className="font-bold text-[#F57C00] hover:text-[#E65100] hover:underline">
                akwaaba@mamageeandsons.com
              </a>.
            </p>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
