"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/product-card";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const featured = PRODUCTS.slice(0, 4);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { clipPath: "inset(0 0 100% 0)", y: 30 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-lg">
      <div className="container-editorial">
        {/* Header */}
        <div className="flex items-end justify-between mb-20 lg:mb-28">
          <div>
            <p className="type-micro text-[var(--fg-dim)] mb-4">01 — Selected</p>
            <h2 ref={headingRef} className="type-h2 text-[var(--fg)]">
              Featured Works
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden md:block type-micro text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors duration-300"
          >
            View All — {PRODUCTS.length}
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
