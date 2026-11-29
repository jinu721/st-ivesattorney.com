import Link from "next/link";
import { cn } from "cn";
import { AmpersandMarkCalligraphic } from "@/components/site/ampersand-mark";

/**
 * The firm's logo: the client's calligraphic ampersand in royal red,
 * with "St. Ives" and "Attorneys | Solicitors" set in Tinos (Times-style).
 */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <Link
      href="/"
      aria-label="St. Ives Attorneys & Solicitors — home"
      className={cn("flex items-center gap-2.5 font-logo leading-none", className)}
    >
      <AmpersandMarkCalligraphic className={cn("h-11 w-auto shrink-0", light ? "text-white" : "text-royal")} />
      <span className="flex flex-col">
        <span className={cn("text-[1.7rem] tracking-tight", light ? "text-white" : "text-[#222]")}>St. Ives</span>
        <span
          className={cn(
            "mt-1 text-[0.7rem] tracking-[0.08em] whitespace-nowrap uppercase",
            light ? "text-white/75" : "text-[#555]"
          )}
        >
          Attorneys <span className={light ? "text-white/60" : "text-royal"}>|</span> Solicitors
        </span>
      </span>
    </Link>
  );
}
