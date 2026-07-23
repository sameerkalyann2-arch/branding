"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!trackRef.current || !sectionRef.current) return;

      const cards = trackRef.current.querySelectorAll("[data-showcase-card]");
      const totalWidth = trackRef.current.scrollWidth;

      const getScrollAmount = () => {
        const sectionWidth = window.innerWidth;
        return -(totalWidth - sectionWidth);
      };

      const tween = gsap.to(trackRef.current, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalWidth}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const showcase = PRODUCTS.slice(0, 6);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100dvh] overflow-hidden bg-[var(--bg)]"
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 pt-24">
        <div className="container-editorial">
          <div className="flex items-end justify-between">
            <div>
              <p className="type-micro text-[var(--fg-dim)] mb-3">
                03 — Catalogue Rail
              </p>
              <h2 className="type-h3 text-[var(--fg)]">
                Six Objects in Sequence
              </h2>
            </div>
            <p className="type-micro text-[var(--fg-dim)] hidden md:block">
              Scroll to Explore →
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Track */}
      <div className="flex items-center h-full">
        <div
          ref={trackRef}
          className="flex gap-6 pl-[8vw] pr-[8vw] will-change-transform"
        >
          {showcase.map((product, i) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              data-showcase-card
              data-cursor="View"
              className="group relative shrink-0"
            >
              <div
                className={`relative bg-[var(--bg-raised)] overflow-hidden border border-[rgba(246,242,236,0.06)] ${
                  i % 2 === 0 ? "w-[55vw] h-[60vh] md:w-[40vw] md:h-[65vh]" : "w-[45vw] h-[50vh] md:w-[32vw] md:h-[55vh]"
                }`}
              >
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  sizes="40vw"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg)]/75 to-transparent opacity-100" />
              </div>
              <div className="flex items-baseline justify-between mt-5 max-w-[40vw] border-t border-[rgba(246,242,236,0.06)] pt-4">
                <h3 className="type-body text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors duration-300 max-w-[20ch]">
                  {product.name}
                </h3>
                <span className="type-micro text-[var(--fg-dim)] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
