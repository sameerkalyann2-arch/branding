"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "@/lib/data";
import type { Product } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

export default function ProductIndexSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = useState<Product | null>(PRODUCTS[0]);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        rowsRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.045,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-xl rule-top">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 mb-20">
          <div className="col-span-12 lg:col-span-4">
            <p className="type-micro text-[var(--fg-dim)]">02 — Index</p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <h2 className="type-h2 text-[var(--fg)] max-w-[12ch]">
              A catalogue of restrained objects.
            </h2>
          </div>
        </div>

        <div
          className="relative"
          onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
          onMouseLeave={() => setVisible(false)}
        >
          <div className="hidden lg:block pointer-events-none fixed z-[80] w-[320px] aspect-[4/5] bg-[var(--bg-raised)] overflow-hidden"
            style={{
              left: pos.x + 28,
              top: pos.y - 160,
              opacity: visible ? 1 : 0,
              transform: visible ? "scale(1)" : "scale(0.96)",
              transition:
                "opacity 300ms ease, transform 500ms cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {active && (
              <Image
                key={active.id}
                src={active.images[0]}
                alt=""
                fill
                className="object-cover"
                sizes="320px"
              />
            )}
          </div>

          <div className="border-t border-[rgba(246,242,236,0.08)]">
            {PRODUCTS.map((product, i) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                ref={(el) => {
                  rowsRef.current[i] = el;
                }}
                data-cursor="View"
                onMouseEnter={() => {
                  setActive(product);
                  setVisible(true);
                }}
                className="group grid grid-cols-12 gap-4 items-baseline py-7 border-b border-[rgba(246,242,236,0.08)]"
              >
                <span className="col-span-2 lg:col-span-1 type-micro text-[var(--fg-dim)] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="col-span-10 lg:col-span-6 type-h4 text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors duration-300">
                  {product.name}
                </span>
                <span className="hidden lg:block col-span-3 type-micro text-[var(--fg-dim)]">
                  {product.category} / {product.metadata.origin}
                </span>
                <span className="hidden lg:block col-span-2 type-micro text-[var(--fg-dim)] text-right tabular-nums">
                  USD {product.price.toLocaleString()}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
