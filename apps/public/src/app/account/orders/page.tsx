import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, Clock3, Package } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = { title: "My Orders" };

const orders = [
  { id: "MG-849201", date: "28 Oct 2025 · 2:30 PM", items: "Jollof Rice with Chicken, Kelewele", total: "GH₵ 195.00", status: "Delivered" },
  { id: "MG-847630", date: "20 Oct 2025 · 1:15 PM", items: "Waakye with Egg, Sobolo", total: "GH₵ 120.00", status: "Delivered" },
  { id: "MG-844112", date: "15 Oct 2025 · 12:45 PM", items: "Banku with Tilapia", total: "GH₵ 160.00", status: "Delivered" },
];

export default function AccountOrdersPage() {
  return <main className="min-h-screen bg-[#FFF9EF] px-5 pb-20 pt-28 text-[#4A2410] sm:px-8 lg:px-10">
    <div className="mx-auto max-w-5xl">
      <Link href="/account" className="inline-flex items-center gap-2 text-sm font-semibold text-[#A66A00] hover:underline"><ArrowLeft className="size-4" /> Account dashboard</Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[.2em] text-[#A66A00]">Your history</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold">My orders</h1>
      <p className="mt-2 text-sm text-[#795F4D]">Example order history for your account dashboard preview.</p>
      <div className="mt-8 space-y-4">
        {orders.map((order) => <article key={order.id} className="rounded-2xl border border-[#F0E3D2] bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-[#FFF0D0] text-[#E97800]"><Package className="size-5" /></span><div><h2 className="font-bold">Order #{order.id}</h2><p className="mt-1 text-xs text-[#88715D]">{order.date}</p></div></div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700"><CheckCircle2 className="size-3.5" />{order.status}</span>
          </div>
          <p className="mt-4 text-sm text-[#795F4D]">{order.items}</p>
          <p className="mt-3 text-sm font-bold">{order.total}</p>
        </article>)}
      </div>
      <Link href="/menu" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F57C00] px-5 py-3 text-sm font-bold text-white">Browse menu <Clock3 className="size-4" /></Link>
    </div>
  </main>;
}
