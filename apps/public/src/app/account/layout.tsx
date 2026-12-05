import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/server";

/**
 * Server-side guard for every /account/* route. Unauthenticated visitors are
 * redirected to the login page before any private data is fetched or rendered,
 * so protection never relies on client-side checks alone.
 */
export default async function AccountLayout({ children }: { children: ReactNode }) {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) redirect(`/login?next=${encodeURIComponent("/account")}`);
  } else {
    redirect("/login");
  }

  return <>{children}</>;
}
