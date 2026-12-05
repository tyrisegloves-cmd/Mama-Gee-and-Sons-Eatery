"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Lightbox } from "@/components/lightbox";
import { categories, dishes, menuImageFallback, type Dish } from "@/lib/data";
import { createClient, isSupabaseConfigured } from "@mama-gee/shared/supabase/client";
import { cn } from "@/lib/utils";

function MenuSkeleton() {
  return (
    <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i}>
          <div className="skeleton aspect-[4/3] w-full" />
          <div className="mt-5 flex justify-between gap-5">
            <div className="flex-1 space-y-3">
              <div className="skeleton h-6 w-3/5" />
              <div className="skeleton h-3 w-full" />
              <div className="skeleton h-3 w-4/5" />
            </div>
            <div className="skeleton h-5 w-10" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function MenuBrowser() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  // Without backend configuration the curated in-memory menu is shown as a
  // preview; a failed or empty database request never falls back to fake data.
  const [menuItems, setMenuItems] = useState<Dish[]>(() => (isSupabaseConfigured() ? [] : dishes));
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Show the skeleton briefly for a premium first paint, then hydrate from
    // Supabase. Without backend configuration the curated in-memory menu is
    // shown as a preview; a failed or empty database request never falls
    // back to fake data. (Retries set loading before bumping reloadKey.)
    let timerFired = false;
    let fetchDone = false;
    const maybeFinish = () => {
      if (timerFired && fetchDone) setLoading(false);
    };
    const startTimer = setTimeout(() => {
      timerFired = true;
      maybeFinish();
    }, 350);

    if (!isSupabaseConfigured()) {
      // Static menu already provided by the lazy state initializer.
      fetchDone = true;
      maybeFinish();
      return () => clearTimeout(startTimer);
    }

    const supabase = createClient();
    const load = async () => {
      const { data, error } = await supabase
        .from("menu_items")
        .select("id, name, description, price, category, image_url, dietary")
        .eq("is_available", true)
        .order("sort_order");
      if (error) {
        setDbError(true);
        setMenuItems([]);
      } else {
        setDbError(false);
        setMenuItems(
          (data ?? []).map((row) => ({
            id: row.id,
            name: row.name,
            description: row.description,
            price: Number(row.price),
            category: row.category,
            image: row.image_url || menuImageFallback,
            dietary: row.dietary || [],
          })),
        );
      }
      fetchDone = true;
      maybeFinish();
    };
    void load();
    const channel = supabase
      .channel("public-menu")
      .on("postgres_changes", { event: "*", schema: "public", table: "menu_items" }, load)
      .subscribe();

    return () => {
      clearTimeout(startTimer);
      void supabase.removeChannel(channel);
    };
  }, [reloadKey]);

  const filtered = useMemo(
    () =>
      menuItems.filter(
        (d) =>
          (category === "All" || d.category === category) &&
          `${d.name} ${d.description}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [category, query, menuItems],
  );

  const lightboxItems = filtered.map((d) => ({ src: d.image, alt: d.name, caption: `${d.name} — ${d.description}` }));

  return (
    <>
      {/* Filter bar */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-stretch justify-between gap-5 border-y border-[var(--border)] py-5 lg:flex-row lg:items-center">
        <nav aria-label="Filter menu by category" className="w-full rounded-2xl bg-[var(--sand-deep)]/60 p-1.5 sm:w-auto">
          <div className="grid grid-cols-3 gap-1 sm:flex sm:flex-wrap sm:justify-center">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "relative min-h-10 rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-[.1em] transition-colors sm:px-4 sm:text-xs sm:tracking-[.12em]",
                category === item ? "text-white" : "text-[var(--forest)] hover:text-[#F57C00]",
              )}
            >
              {category === item && (
                <motion.span
                  layoutId="category-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#F57C00] shadow-[0_6px_20px_rgba(245,124,0,0.3)]"
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          ))}
          </div>
        </nav>
        <motion.label
          initial={false}
          whileFocus={{ scale: 1.01 }}
          className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 transition-colors focus-within:border-[#F57C00] lg:max-w-xs"
        >
          <Search className="size-4 shrink-0 text-[#F57C00]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
            placeholder="Search our menu"
            aria-label="Search menu"
          />
        </motion.label>
        </div>

      {/* Results */}
      {loading ? (
        <MenuSkeleton />
      ) : dbError ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="py-24 text-center"
        >
          <p className="font-serif text-3xl text-[var(--forest)]">We couldn&apos;t load today&apos;s menu</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--text-muted)]">
            Something went wrong on our side — the kitchen is still running. Please try again in a moment.
          </p>
          <button
            onClick={() => {
              setLoading(true);
              setReloadKey((k) => k + 1);
            }}
            className="mt-6 text-xs font-bold uppercase tracking-widest text-[#F57C00] hover:text-[#E65100]"
          >
            Try again
          </button>
        </motion.div>
      ) : !menuItems.length ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="py-24 text-center"
        >
          <p className="font-serif text-3xl text-[var(--forest)]">Our menu is being prepared</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--text-muted)]">
            Akwaaba! Fresh dishes are on their way — check back soon.
          </p>
        </motion.div>
      ) : (
        <>
        <motion.div layout className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((dish, i) => (
              <motion.article
                key={dish.id}
                layout
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.96 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : Math.min(i * 0.05, 0.3) }}
                whileHover={reduce ? undefined : { y: -6 }}
                className="group cursor-zoom-in rounded-2xl overflow-hidden p-3.5 bg-white border border-[var(--border)] shadow-[0_4px_20px_rgba(93,38,11,0.04)] transition-all duration-500 hover:border-[#F57C00]/40 hover:shadow-[0_25px_50px_-15px_rgba(93,38,11,0.18)] dark:bg-[var(--surface-card)]"
                onClick={() => setLightboxIndex(i)}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[var(--sand-deep)]">
                  <motion.div
                    className="absolute inset-0"
                    initial={false}
                    whileHover={reduce ? undefined : { scale: 1.08 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      className="object-cover"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                  </motion.div>
                </div>
                <div className="mt-5 flex justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-serif text-2xl text-[var(--forest)] group-hover:text-[#F57C00] transition-colors">{dish.name}</h2>
                      {dish.dietary?.map((tag) => (
                        <span key={tag} className="text-[9px] font-bold tracking-widest text-[#E65100] bg-[#FFF5EB] px-2 py-0.5 rounded-full border border-[#F57C00]/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{dish.description}</p>
                  </div>
                  <span className="font-serif text-xl font-bold text-[#F57C00] shrink-0">GH₵ {dish.price}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {!filtered.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="py-24 text-center"
          >
            <p className="font-serif text-3xl text-[var(--forest)]">No plates found</p>
            <button
              onClick={() => { setQuery(""); setCategory("All"); }}
              className="mt-4 text-xs font-bold uppercase tracking-widest text-[#F57C00] hover:text-[#E65100]"
            >
              Reset filters
            </button>
          </motion.div>
        )}
        </>
      )}

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </>
  );
}
