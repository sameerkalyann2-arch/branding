"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  "Material first.",
  "Quiet proportions.",
  "Built to age.",
  "Nothing decorative without reason.",
];

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const linesRef = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      linesRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: i * 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-xl bg-[var(--bg-light)] text-[#111111]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="col-span-12 lg:col-span-4">
            <p className="type-micro text-[#4b4742] mb-6">01 — Manifesto</p>
            <p className="type-body-sm text-[#5e5851] max-w-[280px] leading-[1.8]">
              We treat every object as if it were printed on paper: precise,
              considered, and impossible to forget.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <h2 className="type-h1 text-[#111111] max-w-[11ch] mb-10">
              Objects should feel inevitable.
            </h2>

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 lg:col-span-7">
                <p
                  ref={(el) => {
                    linesRef.current[0] = el;
                  }}
                  className="type-h4 text-[#2b2722] leading-[1.45] max-w-[18ch]"
                >
                  Form is not decoration. It is the record of discipline.
                </p>
              </div>
              <div className="col-span-12 lg:col-span-5">
                <div className="rule-top pt-6">
                  {PRINCIPLES.map((line, i) => (
                    <p
                      key={line}
                      ref={(el) => {
                        linesRef.current[i + 1] = el;
                      }}
                      className="type-micro text-[#5e5851] py-3 border-b border-[rgba(17,17,17,0.08)] last:border-b-0"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
