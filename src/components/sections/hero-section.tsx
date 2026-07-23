"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const LINES = ["Objects", "of", "Intention."];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const imgRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.6 });

      lineRefs.current.forEach((el, i) => {
        if (!el) return;
        tl.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)", yPercent: 100 },
          {
            clipPath: "inset(0 0 0% 0)",
            yPercent: 0,
            duration: 1.4,
            ease: "power4.out",
          },
          i * 0.15
        );
      });

      tl.to(
        metaRef.current,
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.8"
      );

      tl.to(
        scrollRef.current,
        { opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      );

      if (imgRef.current) {
        gsap.to(imgRef.current, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[112dvh] overflow-hidden bg-[var(--bg)]"
    >
      <div className="pointer-events-none absolute inset-y-0 left-[8vw] right-[8vw] grid grid-cols-4 md:grid-cols-12 gap-6 opacity-[0.035]">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="border-l border-[var(--fg)]" />
        ))}
      </div>

      <div
        ref={imgRef}
        className="absolute right-[8vw] top-[18vh] z-0 hidden h-[66vh] w-[38vw] overflow-hidden bg-[var(--bg-raised)] lg:block"
        style={{ willChange: "transform" }}
      >
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1100&q=80"
          alt="Featured object"
          fill
          className="object-cover grayscale-[20%]"
          priority
          sizes="38vw"
        />
      </div>

      <div className="container-editorial relative z-10 flex min-h-[112dvh] flex-col justify-end pb-14 pt-32 lg:pb-20">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-9">
            <p className="type-micro mb-8 text-[var(--fg-dim)]">
              Museum catalogue / commercial edition
            </p>
            <div className="mb-12">
              {LINES.map((line, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  className="type-hero block overflow-hidden text-[var(--fg)]"
                  style={{ clipPath: "inset(0 0 100% 0)" }}
                >
                  {line}
                </span>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-3 lg:self-end">
            <p className="type-body-sm max-w-[260px] text-[var(--fg-dim)] leading-[1.8]">
              A commercial catalogue shaped like a printed monograph: restrained,
              typographic, and intentionally slow.
            </p>
          </div>
        </div>

        <div ref={metaRef} className="mt-16 opacity-0 translate-y-6">
          <div className="grid grid-cols-2 gap-y-8 border-t border-[rgba(246,242,236,0.08)] pt-8 md:grid-cols-4">
            <MetaItem label="Collection" value="08 Objects" />
            <MetaItem label="Origin" value="6 Countries" />
            <MetaItem label="Year" value="2024" />
            <MetaItem label="Material" value="Honest" />
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="absolute bottom-8 right-[8vw] opacity-0">
        <p
          className="type-micro text-[var(--fg-dim)]"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll
        </p>
      </div>

      <div className="rule" />
    </section>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="type-micro text-[var(--fg-dim)] mb-1.5">{label}</p>
      <p className="type-body-sm text-[var(--fg-muted)]">{value}</p>
    </div>
  );
}
