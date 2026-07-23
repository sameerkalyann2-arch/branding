"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function EditorialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { clipPath: "inset(0 100% 0 0)", scale: 1.15 },
          {
            clipPath: "inset(0 0% 0 0)",
            scale: 1,
            duration: 1.4,
            ease: "power4.out",
            scrollTrigger: {
              trigger: imgRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textRef.current,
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
    <section ref={sectionRef} className="section-lg rule-top">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Image — 7 cols */}
          <div className="col-span-12 lg:col-span-7 order-2 lg:order-1">
            <div
              ref={imgRef}
              className="relative aspect-[4/3] bg-[var(--bg-raised)] overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=80"
                alt="Craft detail"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>
          </div>

          {/* Text — 4 cols offset by 1 */}
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 order-1 lg:order-2">
            <div ref={textRef}>
              <p className="type-micro text-[var(--fg-dim)] mb-6">
                04 — Philosophy
              </p>
              <h2 className="type-h3 text-[var(--fg)] mb-8">
                Built to last.
                <br />
                Designed to age.
              </h2>
              <p className="type-body-sm text-[var(--fg-dim)] leading-[1.7] mb-8 max-w-[380px]">
                We believe the best objects are those you live with for years —
                decades, even. Pieces that develop character rather than lose it.
                Every item in this collection has been selected because it will
                look better in ten years than it does today.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 group"
              >
                <span className="type-micro text-[var(--accent)] group-hover:text-[var(--fg)] transition-colors duration-300">
                  Explore Collection
                </span>
                <span className="w-8 h-px bg-[var(--accent)] group-hover:w-12 group-hover:bg-[var(--fg)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
