import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-[calc(100dvh-72px)] pt-[72px]">
      <div className="text-center px-8">
        <p className="type-hero text-[var(--fg)] opacity-10 mb-8 select-none">
          404
        </p>
        <p className="type-micro text-[var(--fg-dim)] mb-10">
          This page could not be found.
        </p>
        <Link
          href="/"
          className="inline-block type-micro text-[var(--fg)] border border-[rgba(246,242,236,0.12)] px-8 py-4 hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:border-[var(--fg)] transition-all duration-500"
        >
          Return to Index
        </Link>
      </div>
    </main>
  );
}
