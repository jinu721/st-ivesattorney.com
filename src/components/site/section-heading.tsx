import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div
      className={cn(
        "mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase",
        light ? "text-white/70" : "text-muted-foreground"
      )}
    >
      <span className="h-px w-8 bg-brand" />
      {children}
    </div>
  );
}

/** Large serif section title with an optional "All …" action on the right. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
  light = false,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: { href: string; label: string };
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-14", className)}>
      <div className="max-w-3xl">
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2
          className={cn(
            "text-[2.75rem] leading-[1.05] sm:text-6xl md:text-[4rem]",
            light && "text-white"
          )}
        >
          {title}
        </h2>
        {intro && (
          <p
            className={cn(
              "mt-5 max-w-[62ch] text-base leading-relaxed sm:text-lg",
              light ? "text-white/70" : "text-muted-foreground"
            )}
          >
            {intro}
          </p>
        )}
      </div>
      {action && (
        <Button asChild variant={light ? "light" : "default"}>
          <Link href={action.href}>
            {action.label}
            <ArrowUpRight />
          </Link>
        </Button>
      )}
    </Reveal>
  );
}
