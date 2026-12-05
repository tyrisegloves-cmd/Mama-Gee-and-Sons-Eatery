import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/server";
import {
  asTrimmedString,
  clientKey,
  isValidEmail,
  rateLimit,
} from "@mama-gee/shared/validation";

const RESTAURANT_PHONE = "+233 30 295 0147";

/**
 * Public contact-message submissions. Every field is validated server-side
 * and persistence goes through the anon-key server client so the database's
 * RLS policies fully apply. There is deliberately no read/list endpoint.
 */
export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, "contact"), 5, 10 * 60_000)) {
    return NextResponse.json(
      { error: "You've sent several messages recently. Please wait a few minutes or email akwaaba@mamageeandsons.com." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "We couldn't read your request. Please try again." }, { status: 400 });
  }
  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "We couldn't read your request. Please try again." }, { status: 400 });
  }
  const data = body as Record<string, unknown>;

  const name = asTrimmedString(data.name);
  const email = asTrimmedString(data.email);
  const subject = asTrimmedString(data.subject);
  const message = asTrimmedString(data.message);

  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter your name (up to 120 characters)." }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address, e.g. kwesi@example.com." }, { status: 400 });
  }
  // The contact form defaults to "General inquiry"; keep that default when
  // the field is missing or empty, and cap the length like the database.
  const finalSubject = subject && subject.length > 0 ? subject : "General inquiry";
  if (finalSubject.length > 120) {
    return NextResponse.json({ error: "Subject must be 120 characters or fewer." }, { status: 400 });
  }
  if (!message) {
    return NextResponse.json({ error: "Please write us a message." }, { status: 400 });
  }
  if (message.length > 3000) {
    return NextResponse.json({ error: "Messages must be 3,000 characters or fewer." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: `The message service is temporarily unavailable. Please email akwaaba@mamageeandsons.com or call ${RESTAURANT_PHONE}.` },
      { status: 503 },
    );
  }

  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert({
    name,
    email,
    subject: finalSubject,
    message,
  });

  if (error) {
    // Log the failure code only — never customer details.
    console.error("Contact insert failed:", error.code ?? "unknown");
    return NextResponse.json(
      { error: `We couldn't send your message right now. Please email akwaaba@mamageeandsons.com or call ${RESTAURANT_PHONE}.` },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
