"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function CategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const cats = ["Furniture", "Lighting", "Objects"];
  const images: Record<string, string> = {
    Furniture:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    Lighting:
      "https://images.unsplash.com/photo-1513506003011-3b03c860ad80?w=800&q=80",
    Objects:
      "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&q=80",
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)", y: 60 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            duration: 1.2,
            delay: i * 0.15,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-xl rule-top">
      <div className="container-editorial">
        <p className="type-micro text-[var(--fg-dim)] mb-12">
          05 — Browse by Category
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {cats.map((cat, i) => {
            const count = PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <Link
                key={cat}
                href="/shop"
                ref={(el) => { itemsRef.current[i] = el; }}
                className="group relative aspect-[3/4] md:aspect-[3/5] overflow-hidden block"
                style={{
                  borderRight:
                    i < cats.length - 1
                      ? "1px solid rgba(246, 242, 236, 0.05)"
                      : undefined,
                  borderBottom:
                    i < cats.length - 1
                      ? "1px solid rgba(246, 242, 236, 0.05)"
                      : undefined,
                }}
              >
                <Image
                  src={images[cat]}
                  alt={cat}
                  fill
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] opacity-50 group-hover:opacity-70"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/90 via-[var(--bg)]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 lg:p-12">
                  <h3 className="type-h4 text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors duration-500">
                    {cat}
                  </h3>
                  <p className="type-micro text-[var(--fg-dim)] mt-2">
                    {count} {count === 1 ? "piece" : "pieces"}
                  </p>
                </div>
                {/* Corner accent on hover */}
                <div className="absolute top-8 right-8 w-2 h-2 bg-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
