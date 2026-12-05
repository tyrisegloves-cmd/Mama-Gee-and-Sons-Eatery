"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Loader2, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { MotionButton } from "@/components/ui/motion-button";
import { cn } from "@/lib/utils";

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  const [focused, setFocused] = useState(false);
  // Clone the control to attach focus handlers so the underline can animate.
  const control = (children as React.ReactElement<{ onFocus?: () => void; onBlur?: () => void; className?: string }>);
  const enhanced = { ...control, props: {
    ...control.props,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    className: cn("field normal-case", control.props.className),
  } };

  return (
    <label className={cn("relative block", className)}>
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[.18em] text-[var(--text-muted)]">{label}</span>
      <div className="relative">
        {enhanced}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#F57C00] rounded-b"
          initial={false}
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </label>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const reduce = useReducedMotion();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorText("");
    const form = e.currentTarget;
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!r.ok) {
        const result = await r.json().catch(() => null);
        throw new Error(result?.error || "");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : "");
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="py-16 text-center"
        >
          <motion.div
            initial={reduce ? { opacity: 0 } : { scale: 0 }}
            animate={reduce ? { opacity: 1 } : { scale: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 15 }}
            className="mx-auto grid size-16 place-items-center rounded-full bg-[#F57C00] text-white shadow-lg"
          >
            <Check className="size-6" strokeWidth={3} />
          </motion.div>
          <h2 className="mt-5 font-serif text-3xl text-[var(--forest)]">Message received</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">We&apos;ll be in touch within 1–2 business days.</p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={submit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid gap-6"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <Field label="Name"><input required name="name" maxLength={120} placeholder="Kwesi Asante" /></Field>
            <Field label="Email"><input required type="email" name="email" maxLength={180} placeholder="kwesi@example.com" /></Field>
          </div>
          <Field label="Subject">
            <select name="subject" defaultValue="General inquiry">
              <option>General inquiry</option>
              <option>Private dining</option>
              <option>Press & partnerships</option>
              <option>Careers</option>
            </select>
          </Field>
          <Field label="Message"><textarea required name="message" rows={6} maxLength={3000} className="!h-auto pt-3" placeholder="Tell us how we can assist you..." /></Field>
          {status === "error" && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="alert" className="text-sm font-semibold text-[#E65100]">
              {errorText || "Something went wrong. Please email us directly."}
            </motion.p>
          )}
          <MotionButton disabled={status === "loading"} size="lg" type="submit">
            {status === "loading" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />} Send message
          </MotionButton>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
