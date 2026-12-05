import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/server";
import {
  asTrimmedString,
  clientKey,
  isValidEmail,
  isValidFutureReservationDate,
  isValidPhone,
  isValidReservationTime,
  parseGuestCount,
  rateLimit,
} from "@mama-gee/shared/validation";

const RESTAURANT_PHONE = "+233 30 295 0147";

/**
 * Public reservation submissions. Every field is validated server-side, the
 * status is assigned here (never trusted from the client), and persistence
 * goes through the anon-key server client so the database's RLS policies
 * fully apply.
 */
export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, "reservations"), 5, 10 * 60_000)) {
    return NextResponse.json(
      { error: `You've sent several requests recently. Please wait a few minutes or call us on ${RESTAURANT_PHONE}.` },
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

  const firstName = asTrimmedString(data.first_name);
  const lastName = asTrimmedString(data.last_name);
  const email = asTrimmedString(data.email);
  const phone = asTrimmedString(data.phone);
  const date = asTrimmedString(data.date);
  const time = asTrimmedString(data.time);
  const guests = parseGuestCount(data.guests);
  const notes = data.notes === undefined || data.notes === null ? "" : asTrimmedString(data.notes);

  if (!firstName || firstName.length > 80) {
    return NextResponse.json({ error: "Please enter your first name (up to 80 characters)." }, { status: 400 });
  }
  if (!lastName || lastName.length > 80) {
    return NextResponse.json({ error: "Please enter your last name (up to 80 characters)." }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address, e.g. kwesi@example.com." }, { status: 400 });
  }
  if (!phone || !isValidPhone(phone)) {
    return NextResponse.json({ error: "Please enter a valid phone number, e.g. +233 24 123 4567." }, { status: 400 });
  }
  if (!date || !isValidFutureReservationDate(date)) {
    return NextResponse.json({ error: "Please choose a valid date — today or later." }, { status: 400 });
  }
  if (!time || !isValidReservationTime(time)) {
    return NextResponse.json({ error: "Please choose one of the available reservation times." }, { status: 400 });
  }
  if (guests === null) {
    return NextResponse.json({ error: "Online reservations support 1–8 guests." }, { status: 400 });
  }
  if (notes === null || notes.length > 1000) {
    return NextResponse.json({ error: "Notes must be 1,000 characters or fewer." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: `Online reservations are temporarily unavailable. Please call us on ${RESTAURANT_PHONE}.` },
      { status: 503 },
    );
  }

  // Client-supplied privileged fields (status, user id, timestamps, roles…)
  // are never read — the server assigns "pending" and the database's RLS
  // policy rejects anything else.
  const status = "pending";

  const supabase = await createClient();
  const { error } = await supabase.from("reservations").insert({
    first_name: firstName,
    last_name: lastName,
    email,
    phone,
    reservation_date: date,
    reservation_time: time,
    guests,
    notes: notes || null,
    status,
  });

  if (error) {
    // Log the failure code only — never customer details.
    console.error("Reservation insert failed:", error.code ?? "unknown");
    return NextResponse.json(
      { error: `We couldn't save your request right now. Please call us on ${RESTAURANT_PHONE}.` },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: "Your request has been sent. We'll confirm it by email shortly." });
}
