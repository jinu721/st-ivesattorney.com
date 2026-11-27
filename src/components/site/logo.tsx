import Link from "next/link";
import { cn } from "cn";

/**
 * The firm's wordmark as it appears in its deck: a red ampersand,
 * "St. Ives" in serif, and "Attorneys | Solicitors" beside it.
 */
export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="St. Ives Attorneys & Solicitors — home"
      className={cn("group flex items-baseline gap-1.5 leading-none", className)}
    >
      <span className="font-heading text-[2.3rem] font-bold text-brand">&amp;</span>
      <span
        className={cn(
          "font-heading text-[1.9rem] font-semibold tracking-tight transition-colors",
          tone === "light" ? "text-white" : "text-foreground"
        )}
      >
        St. Ives
      </span>
      <span
        className={cn(
          "hidden font-heading text-[1rem] font-medium whitespace-nowrap transition-colors sm:inline",
          tone === "light" ? "text-white/75" : "text-foreground/70"
        )}
      >
        Attorneys <span className="text-brand">|</span> Solicitors
      </span>
    </Link>
  );
}
