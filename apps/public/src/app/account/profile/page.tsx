import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ProfileDetails } from "@/components/profile-details";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/server";

export const metadata: Metadata = { title: "My Profile" };

/**
 * The customer's profile. Data is fetched on the server with the caller's own
 * session — RLS on public.profiles guarantees only their own row is visible,
 * and the /account layout has already redirected unauthenticated visitors.
 */
export default async function AccountProfilePage() {
  if (!isSupabaseConfigured()) redirect("/login");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent("/account/profile")}`);

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone")
    .eq("id", user.id)
    .maybeSingle();

  return (
    <main className="min-h-screen bg-[#FFF9EF] px-5 pb-20 pt-28 text-[#4A2410] sm:px-8 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <Link href="/account" className="inline-flex items-center gap-2 text-sm font-semibold text-[#A66A00] hover:underline"><ArrowLeft className="size-4" /> Account dashboard</Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-[.2em] text-[#A66A00]">Your details</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold">My profile</h1>
        <p className="mt-2 text-sm text-[#795F4D]">Manage the details your Mama Gee account uses for orders and reservations.</p>
        <section className="mt-8 rounded-2xl border border-[#F0E3D2] bg-white p-6 shadow-sm sm:p-8">
          <ProfileDetails
            userId={user.id}
            email={user.email ?? ""}
            fullName={profile?.full_name ?? null}
            phone={profile?.phone ?? null}
            profileMissing={!profile}
          />
        </section>
      </div>
    </main>
  );
}
