import { Scale, Globe2, Building2, ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { practiceGroups, type PracticeGroup } from "@/lib/site-data";

const icons: Record<PracticeGroup["icon"], LucideIcon> = {
  litigation: Scale,
  nri: Globe2,
  advisory: Building2,
};

export function PracticeAreas({
  limit,
  viewAllHref,
}: {
  limit?: number;
  viewAllHref?: string;
} = {}) {
  const groups = limit ? practiceGroups.slice(0, limit) : practiceGroups;

  return (
    <section className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-primary uppercase">
              <span className="h-px w-5 bg-primary" />
              Practice Areas
            </div>
            <h2 className="max-w-[20ch] text-3xl sm:text-4xl">
              Three practice groups, one disciplined approach.
            </h2>
          </div>
          {viewAllHref ? (
            <Button variant="outline" className="bg-background" asChild>
              <Link href={viewAllHref}>
                View All Practice Areas
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          ) : (
            <p className="max-w-[38ch] text-sm text-muted-foreground">
              From Trial Courts and specialized Tribunals to the Supreme
              Court of India — litigation, NRI matters and corporate
              advisory under one roof.
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => {
            const Icon = icons[group.icon];
            return (
              <div
                key={group.title}
                className="group rounded-xl border border-border/50 bg-card p-6 shadow-[0_1px_2px_rgba(16,21,31,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_18px_40px_-20px_rgba(16,21,31,0.35)]"
              >
                <div className="mb-5 flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" strokeWidth={1.6} />
                </div>
                <h3 className="font-heading text-lg">{group.title}</h3>
                <ul className="mt-4 flex flex-col">
                  {group.items.map((item, i) => (
                    <li
                      key={item}
                      className={
                        i === 0
                          ? "py-2 text-sm text-muted-foreground"
                          : "border-t border-border/70 py-2 text-sm text-muted-foreground"
                      }
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
