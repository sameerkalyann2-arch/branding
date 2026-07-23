import Link from "next/link";

export default function Footer() {
  return (
    <footer className="rule-top mt-auto">
      <div className="container-editorial py-24 lg:py-32">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-12 lg:col-span-5">
            <Link
              href="/"
              className="type-micro text-[var(--fg)] tracking-[0.18em] inline-block mb-6"
            >
              THEMA
            </Link>
            <p className="type-body-sm text-[var(--fg-dim)] max-w-[320px] leading-relaxed">
              A curated collection of objects designed to endure. Selected for
              material integrity, quiet beauty, and lasting relevance.
            </p>
          </div>

          {/* Col 2 */}
          <div className="col-span-6 lg:col-span-2">
            <p className="type-micro text-[var(--fg-dim)] mb-5">Navigate</p>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/"
                  className="type-body-sm text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="type-body-sm text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors duration-300"
                >
                  Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="col-span-6 lg:col-span-2">
            <p className="type-micro text-[var(--fg-dim)] mb-5">Information</p>
            <ul className="flex flex-col gap-3">
              <li className="type-body-sm text-[var(--fg-dim)]">Shipping</li>
              <li className="type-body-sm text-[var(--fg-dim)]">Returns</li>
              <li className="type-body-sm text-[var(--fg-dim)]">Contact</li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="col-span-12 lg:col-span-3 flex flex-col lg:items-end justify-between">
            <div className="flex items-center gap-8">
              <span className="type-micro text-[var(--fg-dim)] hover:text-[var(--fg)] cursor-pointer transition-colors">
                IG
              </span>
              <span className="type-micro text-[var(--fg-dim)] hover:text-[var(--fg)] cursor-pointer transition-colors">
                PI
              </span>
            </div>
            <p className="type-micro text-[var(--fg-dim)] mt-8 lg:mt-0">
              © 2024 THEMA
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
