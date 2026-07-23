"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "@/lib/data";
import { useCart } from "@/providers/cart-provider";
import ProductCard from "@/components/product-card";
import Magnetic from "@/components/magnetic";

gsap.registerPlugin(ScrollTrigger);

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = PRODUCTS.find((p) => p.slug === slug);
  const { addItem, setIsOpen } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  const heroImgRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  if (!product) return notFound();

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      if (heroImgRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { clipPath: "inset(100% 0 0 0)", scale: 1.15 },
          {
            clipPath: "inset(0% 0 0 0)",
            scale: 1,
            duration: 1.6,
            ease: "power4.out",
          }
        );
      }

      if (infoRef.current) {
        gsap.fromTo(
          infoRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            delay: 0.5,
            ease: "power3.out",
          }
        );
      }
    });

    return () => ctx.revert();
  }, [product.id]);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <main>
      <div className="pt-[72px]">
        <div className="container-editorial py-5 rule flex items-center gap-3">
          <Link href="/" className="type-micro text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors">
            Index
          </Link>
          <span className="type-micro text-[var(--fg-dim)]">/</span>
          <Link href="/shop" className="type-micro text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors">
            Collection
          </Link>
          <span className="type-micro text-[var(--fg-dim)]">/</span>
          <span className="type-micro text-[var(--fg)]">{product.name}</span>
        </div>
      </div>

      <section className="section-lg">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-28">
              <p className="type-micro text-[var(--fg-dim)] mb-6">{product.category} / Object Sheet</p>
              <h1 className="type-h1 text-[var(--fg)] max-w-[8ch] mb-6">{product.name}</h1>
              <p className="type-micro text-[var(--fg-dim)] mb-8">{product.subtitle}</p>
              <p className="type-h4 text-[var(--fg)] mb-8">USD {product.price.toLocaleString()}</p>

              <p className="type-body-sm text-[var(--fg-dim)] leading-[1.8] max-w-[36ch] mb-10">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[rgba(246,242,236,0.08)] pt-8 mb-10">
                <Meta label="Year" value={product.metadata.year} />
                <Meta label="Origin" value={product.metadata.origin} />
                <Meta label="Material" value={product.metadata.material} />
                <Meta label="Dimensions" value={product.metadata.dimensions} />
              </div>

              <div className="flex gap-3">
                <Magnetic strength={0.2} className="flex-1">
                  <button
                    onClick={handleAdd}
                    data-cursor={added ? "" : "Add"}
                    className={`w-full py-4 type-micro transition-all duration-500 border ${
                      added
                        ? "border-[var(--accent)] text-[var(--accent)]"
                        : "border-[rgba(246,242,236,0.12)] text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:border-[var(--fg)]"
                    }`}
                  >
                    {added ? "Added to Cart" : "Add to Cart"}
                  </button>
                </Magnetic>
                <button
                  onClick={() => setIsOpen(true)}
                  className="py-4 px-8 type-micro text-[var(--fg-dim)] border border-[rgba(246,242,236,0.06)] hover:border-[rgba(246,242,236,0.2)] hover:text-[var(--fg)] transition-all duration-300"
                >
                  Cart
                </button>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-7">
              <div
                ref={heroImgRef}
                className="relative aspect-[3/4] lg:aspect-[4/5] bg-[var(--bg-raised)] overflow-hidden"
              >
                <Image
                  src={product.images[activeImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-2 gap-3 mt-6 max-w-[320px]">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`relative aspect-[4/5] bg-[var(--bg-raised)] overflow-hidden transition-all duration-300 ${
                        activeImage === i
                          ? "ring-1 ring-[var(--fg)]"
                          : "ring-1 ring-[rgba(246,242,236,0.06)] hover:ring-[rgba(246,242,236,0.2)]"
                      }`}
                      aria-label={`View image ${i + 1}`}
                    >
                      <Image src={img} alt="" fill className="object-cover" sizes="160px" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-md rule-top">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-8 lg:gap-16">
            <div className="col-span-12 lg:col-span-3">
              <p className="type-micro text-[var(--fg-dim)] mb-6 sticky top-28">
                Specification
              </p>
            </div>
            <div className="col-span-12 lg:col-span-9">
              <div className="grid grid-cols-12 gap-8 lg:gap-12">
                <div className="col-span-12 lg:col-span-7">
                  <p className="type-body-sm text-[var(--fg-dim)] leading-[1.8] max-w-[56ch]">
                    {product.details}
                  </p>
                </div>
                <div className="col-span-12 lg:col-span-5 border-t border-[rgba(246,242,236,0.08)] pt-6">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                    <Meta label="Collection" value="Edition 2024" />
                    <Meta label="Finish" value="Matte" />
                    <Meta label="Assembly" value="Hand-finished" />
                    <Meta label="Shipping" value="Global" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-lg rule-top">
          <div className="container-editorial">
            <div className="flex items-end justify-between mb-14">
              <p className="type-micro text-[var(--fg-dim)]">Related Pieces</p>
              <p className="type-micro text-[var(--fg-dim)]">Sequence continues</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-24">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="type-micro text-[var(--fg-dim)] mb-2">{label}</p>
      <p className="type-body-sm text-[var(--fg)]">{value}</p>
    </div>
  );
}
