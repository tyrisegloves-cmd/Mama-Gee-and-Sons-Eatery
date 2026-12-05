import { isSupabaseConfigured } from "@mama-gee/shared/supabase/server";

export const dynamic = "force-dynamic";

/**
 * Health check for the Supabase integration.
 *
 * Verifies that the required public configuration is present and that the
 * Supabase project API is reachable using the public anon key. Responses
 * never include credentials, URLs, or internal error details.
 */
export async function GET() {
  if (!isSupabaseConfigured()) {
    return Response.json(
      { ok: false, configured: false, supabase: "unconfigured" },
      { status: 503 },
    );
  }

  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

  try {
    const response = await fetch(`${url}/auth/v1/health`, {
      headers: { apikey: key },
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    });

    if (!response.ok) {
      return Response.json(
        { ok: false, configured: true, supabase: "unreachable" },
        { status: 503 },
      );
    }

    return Response.json({ ok: true, configured: true, supabase: "reachable" });
  } catch {
    return Response.json(
      { ok: false, configured: true, supabase: "unreachable" },
      { status: 503 },
    );
  }
}
