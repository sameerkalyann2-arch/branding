"use client";

import { useEffect, useRef } from "react";
import { useCart } from "@/providers/cart-provider";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice } =
    useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const t = setTimeout(() => closeRef.current?.focus(), 120);

    return () => {
      document.body.style.overflow = orig;
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [isOpen, setIsOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 w-full max-w-[420px] h-full bg-[var(--bg)] z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="rule flex items-center justify-between px-8 py-6">
              <span className="type-micro text-[var(--fg)]">Your Cart</span>
              <button
                ref={closeRef}
                onClick={() => setIsOpen(false)}
                className="type-micro text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors"
                aria-label="Close cart"
              >
                Close
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6 no-scrollbar">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <p className="type-body-sm text-[var(--fg-dim)]">
                    Your cart is empty.
                  </p>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="type-micro text-[var(--fg)] border border-[rgba(246,242,236,0.12)] px-6 py-3 hover:border-[var(--fg)] transition-colors"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 rule pb-6"
                    >
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="relative w-20 h-24 shrink-0 bg-[var(--bg-raised)] overflow-hidden group"
                      >
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                          sizes="80px"
                        />
                      </Link>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <Link
                            href={`/product/${item.product.slug}`}
                            onClick={() => setIsOpen(false)}
                            className="type-body-sm text-[var(--fg)] hover:text-[var(--accent)] transition-colors block"
                          >
                            {item.product.name}
                          </Link>
                          <p className="type-micro text-[var(--fg-dim)] mt-1">
                            {item.product.currency} {item.product.price}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1
                                )
                              }
                              className="type-micro text-[var(--fg-dim)] hover:text-[var(--fg)] w-7 h-7 flex items-center justify-center border border-[rgba(246,242,236,0.08)] hover:border-[rgba(246,242,236,0.2)] transition-colors"
                              aria-label={`Decrease ${item.product.name} quantity`}
                            >
                              −
                            </button>
                            <span className="type-micro text-[var(--fg)] min-w-[1.5rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1
                                )
                              }
                              className="type-micro text-[var(--fg-dim)] hover:text-[var(--fg)] w-7 h-7 flex items-center justify-center border border-[rgba(246,242,236,0.08)] hover:border-[rgba(246,242,236,0.2)] transition-colors"
                              aria-label={`Increase ${item.product.name} quantity`}
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="type-micro text-[var(--fg-dim)] hover:text-[var(--accent)] transition-colors"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="rule-top px-8 py-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="type-micro text-[var(--fg-dim)]">Total</span>
                  <span className="type-h4 text-[var(--fg)]">
                    USD {totalPrice.toLocaleString()}
                  </span>
                </div>
                <button className="w-full py-4 type-micro text-[var(--bg)] bg-[var(--fg)] hover:bg-[var(--accent)] transition-colors duration-300">
                  Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
