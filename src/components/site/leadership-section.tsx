import Link from "next/link";
import { CircleCheck, ArrowRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { leadership } from "@/lib/site-data";

export function LeadershipSection({
  compact = false,
  viewAllHref,
}: {
  compact?: boolean;
  viewAllHref?: string;
} = {}) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-primary uppercase">
              <span className="h-px w-5 bg-primary" />
              Leadership
            </div>
            <h2 className="text-3xl sm:text-4xl">
              Led from the front, every matter.
            </h2>
          </div>
          {viewAllHref && (
            <Button variant="outline" asChild>
              <Link href={viewAllHref}>
                Full Profile
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          )}
        </div>

        <div className="grid gap-10 rounded-xl border border-border/60 bg-card p-6 shadow-[0_1px_2px_rgba(16,21,31,0.04)] sm:p-8 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Avatar className="size-20 ring-1 ring-border">
              <AvatarFallback className="bg-accent font-mono text-lg font-semibold text-accent-foreground">
                {leadership.initials}
              </AvatarFallback>
            </Avatar>
            <h3 className="mt-5 font-heading text-xl">{leadership.name}</h3>
            <p className="text-sm text-muted-foreground">{leadership.role}</p>
            <p className="mt-2 font-mono text-[0.65rem] tracking-[0.06em] text-primary/80 uppercase">
              {leadership.focus}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {leadership.credentials.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.68rem] text-muted-foreground"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div>
            {leadership.bio.slice(0, compact ? 1 : undefined).map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-base text-foreground/80"
                    : "mt-4 text-sm text-muted-foreground"
                }
              >
                {para}
              </p>
            ))}
            {!compact && (
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {leadership.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm text-muted-foreground"
                  >
                    <CircleCheck
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      strokeWidth={1.8}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
