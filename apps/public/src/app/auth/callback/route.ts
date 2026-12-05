import { NextResponse } from "next/server";
import { safeNextPath } from "@mama-gee/shared/redirect";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/server";

/**
 * Supabase auth callback (PKCE). Exchanges the one-time code for a session
 * and redirects to a validated, same-origin path only — `?next=` values that
 * are not relative site paths (e.g. "//evil.com" or absolute URLs) fall back
 * to "/" to prevent open redirects.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeNextPath(searchParams.get("next"), "/");
  if (code && isSupabaseConfigured()) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${next}`);
  }
  return NextResponse.redirect(`${origin}/login?error=callback`);
}
