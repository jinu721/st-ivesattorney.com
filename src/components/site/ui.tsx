import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "cn";

/** Page-width wrapper used by every section. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-4 sm:px-6", className)}>{children}</div>;
}

/** The small red chevron that follows every text link. */
export function Chevron({ className }: { className?: string }) {
  return (
    <ChevronRight
      aria-hidden
      strokeWidth={2.25}
      className={cn("inline size-[1em] shrink-0 text-brand transition-transform group-hover:translate-x-0.5", className)}
    />
  );
}

/** "Learn more ›" style link. */
export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-1 underline-offset-4 hover:underline", className)}
    >
      {children}
      <Chevron />
    </Link>
  );
}

/** Section title, optionally with the red vertical bar. */
export function SectionTitle({
  children,
  bar = false,
  intro,
  className,
}: {
  children: ReactNode;
  bar?: boolean;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-8", className)}>
      <h2 className="flex items-center gap-3 text-[1.85rem] leading-tight sm:text-[2.1rem]">
        {bar && <span aria-hidden className="h-8 w-1 shrink-0 bg-brand" />}
        {children}
      </h2>
      {intro && <p className="mt-3 max-w-[70ch] text-[1.05rem] leading-relaxed text-subtle">{intro}</p>}
    </div>
  );
}

/** White card with a thin grey border. */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("border border-line bg-white", className)}>{children}</div>;
}

/** Light-blue information notice (Bar Council note). */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-3 border border-[#9fb6cd] bg-[#eef3f8] px-5 py-4 text-[0.95rem] leading-relaxed">
      <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-[#305a85]" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M12 11v6M12 7.5v.01" strokeLinecap="round" />
      </svg>
      <p>{children}</p>
    </div>
  );
}

/** Breadcrumb used at the top of inner pages. */
export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-subtle">
      <Link href="/" className="hover:text-foreground hover:underline">
        Home
      </Link>
      <ChevronRight aria-hidden className="size-3.5" />
      <span className="text-foreground">{current}</span>
    </nav>
  );
}
