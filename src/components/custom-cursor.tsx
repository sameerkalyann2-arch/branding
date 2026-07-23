"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const [hidden, setHidden] = useState(true);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      setHidden(false);
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [data-cursor], [role='button']"
      );
      if (interactive) {
        setHovering(true);
        const cursorLabel = interactive.getAttribute("data-cursor");
        setLabel(cursorLabel || "");
      } else {
        setHovering(false);
        setLabel("");
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(animate);
    };

    const onLeave = () => setHidden(true);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9998] hidden md:block"
      style={{ opacity: hidden ? 0 : 1, transition: "opacity 0.3s" }}
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
        style={{ transition: "width 0.3s, height 0.3s, background 0.3s" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full border border-[var(--fg)] flex items-center justify-center"
        style={{
          width: hovering ? 80 : 32,
          height: hovering ? 80 : 32,
          transition: "width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1), background 0.35s, border-color 0.35s",
          background: hovering ? "var(--fg)" : "transparent",
          borderColor: hovering ? "var(--fg)" : "rgba(246,242,236,0.3)",
          mixBlendMode: hovering ? "difference" : "normal",
        }}
      >
        {label && (
          <span
            className="type-micro text-[var(--bg)]"
            style={{ opacity: hovering ? 1 : 0, transition: "opacity 0.2s" }}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
