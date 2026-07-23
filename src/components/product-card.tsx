"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Product } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  product: Product;
  index: number;
  large?: boolean;
}

export default function ProductCard({ product, index, large }: Props) {
  const [hovered, setHovered] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);
  const imgInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imgRef.current || !imgInnerRef.current) return;
    const st = ScrollTrigger.create({
      trigger: imgRef.current,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        const offset = (self.progress - 0.5) * 60;
        if (imgInnerRef.current) {
          imgInnerRef.current.style.transform = `translateY(${offset}px) scale(1.15)`;
        }
      },
    });
    return () => st.kill();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.9,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link
        href={`/product/${product.slug}`}
        className="group block"
        data-cursor="View"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image container */}
        <div
          ref={imgRef}
          className={`relative bg-[var(--bg-raised)] overflow-hidden mb-5 ${
            large ? "aspect-[3/4]" : "aspect-[4/5]"
          }`}
        >
          <div ref={imgInnerRef} className="absolute inset-0" style={{ willChange: "transform" }}>
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              sizes={large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"}
            />
            {product.images[1] && (
              <Image
                src={product.images[1]}
                alt={product.name}
                fill
                className={`object-cover absolute inset-0 transition-opacity duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  hovered ? "opacity-100" : "opacity-0"
                }`}
                sizes={large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 640px) 100vw, 25vw"}
              />
            )}
          </div>
        </div>

        {/* Info */}
        <div className="grid grid-cols-12 gap-4 border-t border-[rgba(246,242,236,0.08)] pt-4">
          <span className="col-span-2 type-micro text-[var(--fg-dim)] tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="col-span-7">
            <h3 className="type-body text-[var(--fg)] leading-tight group-hover:text-[var(--accent)] transition-colors duration-400">
              {product.name}
            </h3>
            <p className="type-micro text-[var(--fg-dim)] mt-2">
              {product.category} / {product.metadata.origin}
            </p>
          </div>
          <span className="col-span-12 sm:col-span-3 type-micro text-[var(--fg-dim)] shrink-0 mt-0.5 tabular-nums sm:text-right">
            USD {product.price.toLocaleString()}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
