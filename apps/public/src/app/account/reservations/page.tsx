import type { Metadata } from "next";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Users } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = { title: "My Reservations" };

const bookings = [
  { id: "RSV-2048", occasion: "Dinner for two", date: "Friday, 14 November 2025", time: "7:30 PM", guests: "2 guests", note: "Window table requested", status: "Confirmed" },
  { id: "RSV-1982", occasion: "Family lunch", date: "Sunday, 19 October 2025", time: "1:00 PM", guests: "5 guests", note: "Celebrating a birthday", status: "Completed" },
];

export default function AccountReservationsPage() {
  return <main className="min-h-screen bg-[#FFF9EF] px-5 pb-20 pt-28 text-[#4A2410] sm:px-8 lg:px-10">
    <div className="mx-auto max-w-5xl">
      <Link href="/account" className="inline-flex items-center gap-2 text-sm font-semibold text-[#A66A00] hover:underline"><ArrowLeft className="size-4" /> Account dashboard</Link>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#A66A00]">Your visits</p><h1 className="mt-2 font-serif text-4xl font-semibold">My reservations</h1><p className="mt-2 text-sm text-[#795F4D]">Sample booking history for your account preview.</p></div>
        <Link href="/reservations" className="inline-flex items-center gap-2 rounded-full bg-[#F57C00] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#D86600]">Make a new reservation <CalendarDays className="size-4" /></Link>
      </div>
      <div className="mt-8 grid gap-5">
        {bookings.map((booking) => <article key={booking.id} className="rounded-2xl border border-[#F0E3D2] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2E8DA] pb-4"><div><p className="text-xs font-bold uppercase tracking-wider text-[#A66A00]">{booking.id}</p><h2 className="mt-1 font-serif text-2xl font-semibold">{booking.occasion}</h2></div><span className={`rounded-full px-3 py-1.5 text-xs font-bold ${booking.status === "Confirmed" ? "bg-emerald-50 text-emerald-700" : "bg-[#F5F0E8] text-[#78634E]"}`}>{booking.status}</span></div>
          <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4"><p className="flex items-center gap-2"><CalendarDays className="size-4 text-[#E97800]" />{booking.date}</p><p className="flex items-center gap-2"><Clock3 className="size-4 text-[#E97800]" />{booking.time}</p><p className="flex items-center gap-2"><Users className="size-4 text-[#E97800]" />{booking.guests}</p><p className="flex items-center gap-2"><MapPin className="size-4 text-[#E97800]" />Osu dining room</p></div>
          <p className="mt-4 rounded-xl bg-[#FFF9EF] px-4 py-3 text-sm text-[#795F4D]">Note: {booking.note}</p>
        </article>)}
      </div>
      <p className="mt-5 text-xs text-[#88715D]">The bookings shown above are sample data for preview purposes.</p>
    </div>
  </main>;
}
