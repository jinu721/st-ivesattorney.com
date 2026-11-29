import Link from "next/link";
import { cn } from "cn";
import { AmpersandMark } from "@/components/site/ampersand-mark";

/**
 * The firm's wordmark: the red ampersand mark (client artwork),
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
      className={cn("group flex items-center gap-2.5 font-logo leading-none", className)}
    >
      <AmpersandMark className="h-10 w-auto shrink-0 text-brand transition-transform duration-300 group-hover:-rotate-6" />
      <span className="flex items-baseline gap-2">
        <span
          className={cn(
            "text-[1.75rem] tracking-tight transition-colors",
            tone === "light" ? "text-white" : "text-foreground"
          )}
        >
          St. Ives
        </span>
        <span
          className={cn(
            "hidden text-[0.95rem] whitespace-nowrap transition-colors sm:inline",
            tone === "light" ? "text-white/75" : "text-foreground/70"
          )}
        >
          Attorneys <span className="text-brand">|</span> Solicitors
        </span>
      </span>
    </Link>
  );
}
