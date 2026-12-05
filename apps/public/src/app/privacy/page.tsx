import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Privacy Policy | Mama Gee and Sons Eatery",
  description: "Privacy policy for Mama Gee and Sons Eatery in Accra, Ghana.",
};

export default function PrivacyPage() {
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
          <p className="eyebrow mt-6">Legal &amp; Transparency</p>
          <h1 className="display-title mt-4 text-[var(--forest)]">Privacy Policy</h1>
          <p className="mt-4 text-xs text-[var(--text-muted)]">Last updated: October 2026</p>
        </Reveal>

        <Reveal className="mt-10 space-y-8 text-sm leading-7 text-[var(--text-muted)]">
          <section>
            <h2 className="font-serif text-2xl text-[var(--forest)]">1. Introduction</h2>
            <p className="mt-2">
              At Mama Gee and Sons Eatery (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), we respect your privacy and are committed to protecting any personal data you share with us through our website, online ordering system, and reservation services.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[var(--forest)]">2. Information We Collect</h2>
            <p className="mt-2">
              When you reserve a table, place an online takeaway order, or get in touch with us, we may collect your name, email address, phone number, delivery address in Accra, and any dietary preferences or notes you choose to share.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[var(--forest)]">3. How We Use Your Data</h2>
            <p className="mt-2">
              We use your information exclusively to confirm your table reservations, prepare and deliver your food orders, respond to inquiries, and ensure you have an unforgettable dining experience at Mama Gee and Sons Eatery.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[var(--forest)]">4. Contact Us</h2>
            <p className="mt-2">
              For any questions concerning your personal data, please contact us at{" "}
              <a href="mailto:akwaaba@mamageeandsons.com" className="font-bold text-[#F57C00] hover:text-[#E65100] hover:underline">
                akwaaba@mamageeandsons.com
              </a>{" "}
              or call +233 30 295 0147.
            </p>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
