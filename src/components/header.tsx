"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/providers/cart-provider";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const pathname = usePathname();
  const { totalItems, setIsOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          isHome ? "bg-transparent" : "bg-[var(--bg)]/80 backdrop-blur-md"
        }`}
      >
        <div className="container-editorial">
          <div
            className="flex items-center justify-between"
            style={{ height: 72 }}
          >
            {/* Logo */}
            <Link
              href="/"
              data-cursor="Home"
              className="type-micro text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-300 tracking-[0.18em]"
            >
              THEMA
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-16">
              <NavLink href="/" current={pathname === "/"}>
                Index
              </NavLink>
              <NavLink href="/shop" current={pathname === "/shop"}>
                Collection
              </NavLink>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-8">
              <button
                className="md:hidden type-micro text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-300"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-label="Toggle menu"
              >
                {menuOpen ? "Close" : "Menu"}
              </button>

              <button
                onClick={() => setIsOpen(true)}
                data-cursor="Open"
                className="type-micro text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-300"
                aria-label="Open cart"
              >
                Cart
                {totalItems > 0 && (
                  <sup className="ml-1 text-[var(--accent)] text-[10px]">
                    {totalItems}
                  </sup>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Hairline */}
        <div className="rule opacity-0 md:opacity-100 transition-opacity duration-500" />
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[var(--bg)] pt-24"
          >
            <div className="container-editorial py-12 flex flex-col gap-6">
              <MobileNavLink href="/" onClick={() => setMenuOpen(false)}>
                Index
              </MobileNavLink>
              <MobileNavLink href="/shop" onClick={() => setMenuOpen(false)}>
                Collection
              </MobileNavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({
  href,
  current,
  children,
}: {
  href: string;
  current: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`type-micro transition-colors duration-300 ${
        current ? "text-[var(--fg)]" : "text-[var(--fg-dim)] hover:text-[var(--fg)]"
      }`}
    >
      {children}
      {current && (
        <span className="block h-px w-3 bg-[var(--accent)] mt-1 mx-auto" />
      )}
    </Link>
  );
}

function MobileNavLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="type-h2 text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors duration-300"
    >
      {children}
    </Link>
  );
}
