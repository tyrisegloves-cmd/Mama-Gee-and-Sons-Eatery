import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Next.js 16 proxy (the current name for middleware).
 *
 * Refreshes the Supabase auth session cookie on every navigation so that
 * server components and route handlers always see a valid access token —
 * browser-side refresh alone is not enough for server-rendered pages.
 *
 * When Supabase is not configured, requests pass through untouched.
 */
export default async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return supabaseResponse;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options),
        );
      },
    },
  });

  // Important: do not run code between createServerClient and this call —
  // the session refresh writes cookies through setAll above.
  try {
    await supabase.auth.getUser();
  } catch {
    // An expired or invalid session simply resolves to no user.
    // Never block navigation because of an auth hiccup.
  }
  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
