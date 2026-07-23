"use client";

import { useRef, useEffect } from "react";

export default function MarqueeSection() {
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf: number;
    let offset1 = 0;
    let offset2 = 0;

    const animate = () => {
      offset1 -= 0.5;
      offset2 += 0.35;

      const w1 = track1Ref.current?.scrollWidth ?? 0;
      const w2 = track2Ref.current?.scrollWidth ?? 0;

      if (track1Ref.current) {
        track1Ref.current.style.transform = `translateX(${offset1 % (w1 / 2)}px)`;
      }
      if (track2Ref.current) {
        track2Ref.current.style.transform = `translateX(${offset2 % (w2 / 2)}px)`;
      }

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const line1 = "Curated Objects — Designed to Endure — ";
  const line2 = "Material Integrity — Quiet Beauty — Lasting Relevance — ";

  return (
    <section className="py-20 overflow-hidden border-y border-[rgba(246,242,236,0.05)]">
      <div className="mb-4">
        <div ref={track1Ref} className="flex whitespace-nowrap" style={{ willChange: "transform" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="type-h3 text-[var(--fg-dim)]/20 select-none mr-8"
            >
              {line1}
            </span>
          ))}
        </div>
      </div>
      <div>
        <div ref={track2Ref} className="flex whitespace-nowrap" style={{ willChange: "transform" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="type-h3 text-[var(--fg-dim)]/10 select-none mr-8"
            >
              {line2}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
