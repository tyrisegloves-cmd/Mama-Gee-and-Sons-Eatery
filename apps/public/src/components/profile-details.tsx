"use client";

import { FormEvent, useState } from "react";
import { Check, Loader2, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { MotionButton } from "@/components/ui/motion-button";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/client";

type ProfileDetailsProps = {
  userId: string;
  email: string;
  fullName: string | null;
  phone: string | null;
  profileMissing: boolean;
};

/**
 * The customer's profile card. Customers can only change their full name and
 * phone number — the database's column-level grants make every other profile
 * field (including role) unwritable from the client, no matter what this
 * form submits.
 */
export function ProfileDetails({ userId, email, fullName, phone, profileMissing }: ProfileDetailsProps) {
  const [name, setName] = useState(fullName ?? "");
  const [phoneValue, setPhoneValue] = useState(phone ?? "");
  const [displayName, setDisplayName] = useState(fullName || "Mama Gee guest");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      if (!isSupabaseConfigured()) throw new Error("Account services are not connected yet.");
      const supabase = createClient();
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ full_name: name.trim() || null, phone: phoneValue.trim() || null })
        .eq("id", userId);
      if (updateError) throw updateError;
      setDisplayName(name.trim() || "Mama Gee guest");
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't update your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="flex items-center gap-4 border-b border-[#F0E3D2] pb-6">
        <span className="grid size-14 place-items-center rounded-full bg-[#FFF0D0] text-[#E97800]"><UserRound className="size-7" /></span>
        <div>
          <h2 className="font-serif text-2xl font-semibold">{displayName}</h2>
          <p className="mt-1 text-sm text-[#88715D]">Mama Gee guest</p>
        </div>
      </div>

      {profileMissing && (
        <p className="mt-5 rounded-xl bg-[#FFF0D0] p-4 text-sm text-[#795F4D]">
          We couldn&apos;t find your profile details yet. Sign out and back in once to create them,
          or contact us if this keeps happening.
        </p>
      )}

      <form onSubmit={save} className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl bg-[#FFF9EF] p-4">
          <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A66A00]"><UserRound className="size-4" /> Full name</dt>
          <dd className="mt-2">
            <input
              name="full_name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              maxLength={80}
              placeholder="Your full name"
              className="field normal-case"
            />
          </dd>
        </div>
        <div className="rounded-xl bg-[#FFF9EF] p-4">
          <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A66A00]"><Mail className="size-4" /> Email</dt>
          <dd className="mt-2 text-sm">{email || "—"}</dd>
        </div>
        <div className="rounded-xl bg-[#FFF9EF] p-4">
          <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A66A00]"><Phone className="size-4" /> Phone</dt>
          <dd className="mt-2">
            <input
              name="phone"
              type="tel"
              value={phoneValue}
              onChange={(e) => setPhoneValue(e.target.value)}
              autoComplete="tel"
              maxLength={40}
              placeholder="+233 24 123 4567"
              className="field normal-case"
            />
          </dd>
        </div>
        <div className="rounded-xl bg-[#FFF9EF] p-4 sm:col-span-2">
          <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A66A00]"><MapPin className="size-4" /> Preferred location</dt>
          <dd className="mt-2 text-sm">Osu, Accra, Ghana</dd>
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-[#E65100]/10 border border-[#E65100]/20 p-3 text-sm font-medium text-[#E65100] sm:col-span-2">
            {error}
          </p>
        )}
        {saved && !error && (
          <p role="status" className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-sm font-medium text-emerald-700 sm:col-span-2">
            <Check className="size-4" /> Profile updated.
          </p>
        )}

        <div className="sm:col-span-2">
          <MotionButton type="submit" disabled={saving || profileMissing}>
            {saving ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Saving…
              </>
            ) : (
              "Save changes"
            )}
          </MotionButton>
        </div>
      </form>

      <p className="mt-5 text-xs leading-5 text-[#88715D]">
        Your email address is managed by your sign-in and cannot be changed here.
      </p>
    </>
  );
}
