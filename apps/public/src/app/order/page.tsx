"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2, Utensils } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { MotionButton } from "@/components/ui/motion-button";
import { categories, dishes, restaurant, type Dish } from "@/lib/data";

type CartItem = {
  dish: Dish;
  quantity: number;
};

export default function OrderPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<"pickup" | "delivery">("pickup");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const reduce = useReducedMotion();

  const filteredDishes = useMemo(() => {
    if (selectedCategory === "All") return dishes;
    return dishes.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  const addToCart = (dish: Dish) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { dish, quantity: 1 }];
    });
  };

  const updateQuantity = (dishId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.dish.id === dishId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (dishId: string) => {
    setCart((prev) => prev.filter((item) => item.dish.id !== dishId));
  };

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
  }, [cart]);

  const deliveryFee = orderType === "delivery" && cart.length > 0 ? 25 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const randomId = "MG-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
    setOrderPlaced(true);
    setCart([]);
  };

  return (
    <main className="min-h-screen px-6 pb-24 pt-36 lg:px-8 lg:pt-40">
      <div className="mx-auto max-w-7xl">
        <Reveal as="header" className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Mama Gee and Sons Eatery · Takeaway &amp; Delivery</p>
          <h1 className="display-title mt-5 text-[var(--forest)]">Order Online</h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
            Freshly prepared Ghanaian dishes made with Mama Gee&apos;s signature touch. Available for pickup at our Osu eatery or fast delivery across Accra.
          </p>
        </Reveal>

        {orderPlaced ? (
          <Reveal className="mx-auto mt-14 max-w-xl rounded-sm border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-[0_20px_50px_rgba(23,57,47,.08)] md:p-12">
            <div className="mx-auto relative size-20 rounded-full overflow-hidden bg-white shadow-lg ring-2 ring-[#FFB300]/80">
              <Image
                src="/images/logo-circle.png"
                alt="Mama Gee and Sons Eatery Logo"
                width={160}
                height={160}
                className="size-full object-cover"
              />
            </div>
            <h2 className="mt-5 font-serif text-3xl text-[var(--forest)]">Akwaaba! Order Confirmed</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Your order <span className="font-bold text-[#F57C00]">{orderId}</span> has been received by Mama Gee&apos;s kitchen.
            </p>
            <div className="my-6 rounded bg-[var(--sand-deep)] p-4 text-left text-xs leading-6 text-[var(--forest)]">
              <p><strong>Order Type:</strong> {orderType === "pickup" ? "Pickup at Osu Eatery" : "Delivery to your address"}</p>
              <p><strong>Estimated preparation time:</strong> 35–45 minutes</p>
              <p><strong>Location:</strong> {restaurant.address}</p>
              <p><strong>Support:</strong> {restaurant.phone}</p>
            </div>
            <div className="flex justify-center gap-4 flex-wrap">
              <MotionButton onClick={() => setOrderPlaced(false)}>
                Order more dishes
              </MotionButton>
              <MotionButton href="/menu" variant="outline">
                View menu
              </MotionButton>
            </div>
          </Reveal>
        ) : (
          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_380px]">
            {/* Menu catalog */}
            <div>
              {/* Category selector */}
              <div className="flex max-w-full gap-2 overflow-x-auto border-b border-[var(--border)] pb-4">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[.14em] transition-all duration-300 ${
                      selectedCategory === cat
                        ? "bg-[#F57C00] text-white shadow-[0_4px_14px_rgba(245,124,0,0.35)]"
                        : "bg-[var(--sand-deep)] text-[var(--forest)] hover:text-[#F57C00]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Dish cards */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {filteredDishes.map((dish) => {
                  const cartItem = cart.find((i) => i.dish.id === dish.id);
                  return (
                    <div
                      key={dish.id}
                      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm transition-all duration-300 hover:border-[#F57C00]/40 hover:shadow-[0_20px_40px_-15px_rgba(93,38,11,0.12)] dark:bg-[var(--surface-card)]"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--sand-deep)]">
                        <Image
                          src={dish.image}
                          alt={dish.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width:768px) 100vw, 30vw"
                        />
                        <div className="absolute right-3 top-3 rounded-full bg-[#FFFEFA]/95 px-3 py-1 text-xs font-bold text-[#5D260B] border border-[#FFB300]/40 shadow-sm backdrop-blur">
                          GH₵ {dish.price}
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#F57C00]">
                            {dish.category}
                          </p>
                          <h3 className="mt-1 font-serif text-xl font-semibold text-[var(--forest)] group-hover:text-[#F57C00] transition-colors">
                            {dish.name}
                          </h3>
                          <p className="mt-2 text-xs leading-5 text-[var(--text-muted)]">
                            {dish.description}
                          </p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between">
                          <span className="font-serif text-lg font-bold text-[#F57C00]">
                            GH₵ {dish.price}
                          </span>
                          {cartItem ? (
                            <div className="flex items-center gap-2 rounded-full border border-[#F57C00] bg-[#FFF5EB] px-3 py-1">
                              <button
                                type="button"
                                onClick={() => updateQuantity(dish.id, -1)}
                                className="text-[#5D260B] hover:text-[#E65100]"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="size-3.5" />
                              </button>
                              <span className="text-xs font-bold text-[#5D260B]">
                                {cartItem.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(dish.id, 1)}
                                className="text-[#5D260B] hover:text-[#E65100]"
                                aria-label="Increase quantity"
                              >
                                <Plus className="size-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(dish)}
                              className="rounded-full bg-[#F57C00] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#E65100]"
                            >
                              Add to bag
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cart sidebar */}
            <aside className="h-fit rounded-2xl border border-[var(--border)] bg-white p-6 shadow-md dark:bg-[var(--surface-card)]">
              <div className="flex items-center gap-2 border-b border-[var(--border)] pb-4">
                <ShoppingBag className="size-5 text-[#F57C00]" />
                <h2 className="font-serif text-2xl text-[var(--forest)]">Your Bag</h2>
                <span className="ml-auto rounded-full bg-[#FFF5EB] border border-[#FFB300]/40 px-2.5 py-0.5 text-xs font-bold text-[#E65100]">
                  {cart.reduce((n, i) => n + i.quantity, 0)}
                </span>
              </div>

              {/* Order mode switch */}
              <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-[var(--sand-deep)] p-1 text-xs font-bold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setOrderType("pickup")}
                  className={`rounded-lg py-2 transition-all ${
                    orderType === "pickup" ? "bg-[#F57C00] text-white shadow" : "text-[var(--forest)] hover:text-[#F57C00]"
                  }`}
                >
                  Pickup
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType("delivery")}
                  className={`rounded-lg py-2 transition-all ${
                    orderType === "delivery" ? "bg-[#F57C00] text-white shadow" : "text-[var(--forest)] hover:text-[#F57C00]"
                  }`}
                >
                  Delivery
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-12 text-center text-[var(--text-muted)]">
                  <Utensils className="mx-auto size-8 opacity-30" />
                  <p className="mt-3 text-sm">Your bag is empty.</p>
                  <p className="mt-1 text-xs">Select dishes from the menu to get started.</p>
                </div>
              ) : (
                <form onSubmit={handleCheckout} className="mt-6 space-y-4">
                  {/* Items list */}
                  <div className="max-h-60 space-y-3 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div key={item.dish.id} className="flex items-center justify-between gap-3 text-xs">
                        <div className="flex-1">
                          <p className="font-bold text-[var(--forest)]">{item.dish.name}</p>
                          <p className="text-[var(--text-muted)]">
                            {item.quantity} × GH₵ {item.dish.price}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-[var(--forest)]">
                            GH₵ {item.dish.price * item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.dish.id)}
                            className="text-red-500 hover:text-red-700"
                            aria-label={`Remove ${item.dish.name}`}
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Customer details */}
                  <div className="space-y-3 pt-4 border-t border-[var(--border)]">
                    <input
                      required
                      placeholder="Your Full Name"
                      className="field text-xs py-2 normal-case"
                      name="name"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone number (+233)"
                      className="field text-xs py-2 normal-case"
                      name="phone"
                    />
                    {orderType === "delivery" && (
                      <input
                        required
                        placeholder="Delivery Address (Accra Area)"
                        className="field text-xs py-2 normal-case"
                        name="address"
                      />
                    )}
                    <textarea
                      placeholder="Special instructions (e.g. less pepper, allergies)"
                      rows={2}
                      className="field text-xs py-2 normal-case !h-auto"
                      name="instructions"
                    />
                  </div>

                  {/* Summary */}
                  <div className="space-y-1.5 pt-4 border-t border-[var(--border)] text-xs text-[var(--text-muted)]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-bold text-[var(--forest)]">GH₵ {subtotal}</span>
                    </div>
                    {orderType === "delivery" && (
                      <div className="flex justify-between">
                        <span>Delivery fee (Accra)</span>
                        <span className="font-bold text-[var(--forest)]">GH₵ {deliveryFee}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm font-bold text-[var(--forest)] pt-2 border-t border-[var(--border)]">
                      <span>Total</span>
                      <span className="font-serif text-lg font-bold text-[#E65100]">GH₵ {total}</span>
                    </div>
                  </div>

                  <MotionButton size="lg" className="w-full mt-4" type="submit">
                    Place order (GH₵ {total}) <ArrowRight className="size-4" />
                  </MotionButton>
                  <p className="text-center text-[10px] text-[var(--text-muted)]">
                    Payment is made upon delivery or pickup (Cash / MoMo / Card).
                  </p>
                </form>
              )}
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
