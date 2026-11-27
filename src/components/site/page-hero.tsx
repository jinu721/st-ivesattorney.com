import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

/** Dark photographic banner that opens every inner page. */
export function PageHero({
  crumb,
  title,
  intro,
}: {
  crumb: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src="/images/hero-office.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="mx-auto max-w-7xl px-4 pt-40 pb-20 sm:px-8 sm:pt-48 sm:pb-24">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-white/60">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="text-white">{crumb}</span>
        </nav>
        <h1 className="max-w-4xl text-[3.25rem] leading-[1.02] tracking-[-0.015em] sm:text-7xl md:text-[5rem]">
          {title}
        </h1>
        {intro && (
          <p className="mt-7 max-w-[60ch] text-base leading-relaxed text-white/75 sm:text-lg">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
