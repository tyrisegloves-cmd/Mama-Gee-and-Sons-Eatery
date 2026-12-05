"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Check, Loader2 } from "lucide-react";
import { FormEvent, useState, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { MotionButton } from "@/components/ui/motion-button";
import { cn } from "@/lib/utils";

/**
 * A field with an animated floating label + underline that expands on focus.
 * Works for input, textarea, and select using discriminated variants.
 */
type BaseFieldProps = { label: string; required?: boolean };
type InputField = BaseFieldProps & { type?: string; as?: "input"; children?: never } & InputHTMLAttributes<HTMLInputElement>;
type TextareaField = BaseFieldProps & { as: "textarea"; children?: never } & TextareaHTMLAttributes<HTMLTextAreaElement>;
type SelectField = BaseFieldProps & { as: "select"; children: React.ReactNode } & SelectHTMLAttributes<HTMLSelectElement>;

function AnimatedField(props: InputField | TextareaField | SelectField) {
  const { label, required, className, ...rest } = props;
  const [focused, setFocused] = useState(false);

  const commonHandlers = {
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };

  const control = (() => {
    if ("as" in props && props.as === "textarea") {
      const { as: _as, children: _c, ...tRest } = rest as TextareaField;
      return <textarea {...(tRest as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...commonHandlers} required={required} className={cn("field peer normal-case", className)} rows={props.rows ?? 4} />;
    }
    if ("as" in props && props.as === "select") {
      const { as: _as, children, ...sRest } = rest as SelectField;
      return <select {...(sRest as SelectHTMLAttributes<HTMLSelectElement>)} {...commonHandlers} required={required} className={cn("field peer normal-case", className)}>{children}</select>;
    }
    const { as: _as, children: _c, ...iRest } = rest as InputField;
    return <input {...(iRest as InputHTMLAttributes<HTMLInputElement>)} {...commonHandlers} required={required} className={cn("field peer normal-case", className)} />;
  })();

  return (
    <label className="relative block">
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[.18em] text-[var(--text-muted)]">
        {label}{required && <span className="ml-1 text-[#F57C00]">*</span>}
      </span>
      <div className="relative">
        {control}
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

export function ReservationForm() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const reduce = useReducedMotion();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setState("success");
      setMessage(result.message);
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {state === "success" ? (
        <motion.div
          key="success"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid min-h-[480px] place-items-center text-center"
        >
          <div>
            <motion.div
              initial={reduce ? { opacity: 0 } : { scale: 0, rotate: -45 }}
              animate={reduce ? { opacity: 1 } : { scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 15, delay: 0.15 }}
              className="mx-auto grid size-20 place-items-center rounded-full bg-[#F57C00]/15"
            >
              <motion.div
                initial={reduce ? { opacity: 0 } : { scale: 0 }}
                animate={reduce ? { opacity: 1 } : { scale: 1 }}
                transition={{ delay: 0.35, type: "spring", stiffness: 260, damping: 18 }}
                className="grid size-14 place-items-center rounded-full bg-[#F57C00] text-white shadow-lg"
              >
                <Check className="size-6" strokeWidth={3} />
              </motion.div>
            </motion.div>
            <motion.h2
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-6 font-serif text-4xl text-[var(--forest)]"
            >
              Your table awaits
            </motion.h2>
            <motion.p
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--text-muted)]"
            >
              {message}
            </motion.p>
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <MotionButton className="mt-7" onClick={() => setState("idle")}>
                Make another request
              </MotionButton>
            </motion.div>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={submit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid gap-6"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <AnimatedField label="First name" name="first_name" required maxLength={80} placeholder="Kwesi" />
            <AnimatedField label="Last name" name="last_name" required maxLength={80} placeholder="Asante" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <AnimatedField label="Email" name="email" type="email" required maxLength={180} placeholder="kwesi@example.com" />
            <AnimatedField label="Phone" name="phone" type="tel" required maxLength={40} placeholder="+233 24 123 4567" />
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <AnimatedField label="Date" name="date" type="date" required min={new Date().toISOString().split("T")[0]} />
            <AnimatedField label="Time" as="select" name="time" required defaultValue="">
              <option value="" disabled>Select</option>
              {["5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </AnimatedField>
            <AnimatedField label="Guests" as="select" name="guests" required defaultValue="2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
              ))}
            </AnimatedField>
          </div>
          <AnimatedField label="A note for us" name="notes" as="textarea" maxLength={1000} placeholder="Celebration, allergies, or anything we should know…" />

          <AnimatePresence>
            {state === "error" && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded bg-[#a83d4a]/8 p-3 text-sm text-[#a83d4a]"
              >
                {message}
              </motion.p>
            )}
          </AnimatePresence>

          <MotionButton disabled={state === "loading"} size="lg" className="mt-2 w-full" type="submit">
            {state === "loading" ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Sending request…
              </>
            ) : (
              <>
                <CalendarDays className="size-4" /> Request a table
              </>
            )}
          </MotionButton>
          <p className="text-center text-[11px] leading-5 text-[var(--text-muted)]">
            This is a reservation request. Our team will confirm your table by email.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
