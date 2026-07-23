"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/product-card";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ["All", "Furniture", "Lighting", "Objects", "Textiles"];

export default function ShopPage() {
  const [active, setActive] = useState("All");
  const headerRef = useRef<HTMLDivElement>(null);

  const filtered =
    active === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === active);

  const lead = filtered[0];
  const rest = filtered.slice(1);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { clipPath: "inset(0 0 100% 0)", y: 30 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            duration: 1,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main>
      {/* Header */}
      <div className="pt-[72px]">
        <div className="container-editorial pt-24 lg:pt-40 pb-16 rule">
          <div ref={headerRef} className="grid grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="col-span-12 lg:col-span-8">
              <p className="type-micro text-[var(--fg-dim)] mb-5">
                {PRODUCTS.length} Pieces Total / Commercial Catalogue
              </p>
              <h1 className="type-h1 text-[var(--fg)]">
                Collection
              </h1>
            </div>
            <p className="col-span-12 lg:col-span-3 lg:col-start-10 type-body-sm text-[var(--fg-dim)] leading-[1.8]">
              A restrained index of furniture, lighting, textiles, and objects.
              Every piece is selected for proportion, material honesty, and time.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rule">
        <div className="container-editorial">
          <div className="flex items-center gap-8 overflow-x-auto py-5 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  disabled={count === 0}
                  aria-pressed={active === cat}
                  className={`flex items-baseline gap-2 shrink-0 transition-all duration-300 ${
                    active === cat
                      ? "text-[var(--fg)]"
                      : "text-[var(--fg-dim)] hover:text-[var(--fg)]"
                  } ${count === 0 ? "opacity-30 cursor-not-allowed" : ""}`}
                >
                  <span className="type-micro">{cat}</span>
                  <span className="type-micro text-[var(--fg-dim)]">
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lead Spread */}
      {lead && (
        <section className="section-md">
          <div className="container-editorial">
            <Link
              href={`/product/${lead.slug}`}
              data-cursor="View"
              className="group grid grid-cols-12 gap-8 lg:gap-12 items-end"
            >
              <div className="col-span-12 lg:col-span-7 relative aspect-[4/3] bg-[var(--bg-raised)] overflow-hidden">
                <Image
                  src={lead.images[0]}
                  alt={lead.name}
                  fill
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                />
              </div>
              <div className="col-span-12 lg:col-span-4 lg:col-start-9 border-t border-[rgba(246,242,236,0.08)] pt-8">
                <p className="type-micro text-[var(--fg-dim)] mb-5">
                  Lead Object / {lead.category}
                </p>
                <h2 className="type-h3 text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors duration-300 mb-6">
                  {lead.name}
                </h2>
                <p className="type-body-sm text-[var(--fg-dim)] leading-[1.8] mb-8">
                  {lead.description}
                </p>
                <p className="type-micro text-[var(--fg-dim)] tabular-nums">
                  USD {lead.price.toLocaleString()}
                </p>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Grid */}
      <section className="section-lg">
        <div className="container-editorial">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-24">
              {rest.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i + 1} />
              ))}
            </div>
          </motion.div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-48">
              <p className="type-body-sm text-[var(--fg-dim)]">
                No pieces in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
