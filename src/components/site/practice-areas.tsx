import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { allPractices } from "@/lib/site-data";
import { PracticeIcon } from "@/components/site/practice-icon";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

/**
 * Home-page expertise grid: dark tiles with a serif title that swap to a
 * short summary and "Read More" on hover (always shown on touch screens).
 */
export function PracticeAreas() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="Expertise"
          intro="Litigation, NRI and cross-border matters, and corporate advisory — combining courtroom experience with a disciplined, solution-based approach."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {allPractices.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 90}>
              <Link
                href={`/practice-areas#${p.slug}`}
                className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-ink p-6 text-white sm:aspect-square"
              >
                {/* texture + glow */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(120% 80% at 100% 0%, color-mix(in oklch, var(--brand), transparent 82%), transparent 60%), repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 14px)",
                  }}
                />
                <PracticeIcon
                  name={p.icon}
                  aria-hidden
                  className="absolute -right-6 -bottom-6 size-44 text-white/[0.06] transition-all duration-700 group-hover:-translate-y-2 group-hover:text-brand/20"
                />

                <div className="relative flex items-center justify-between text-xs tracking-[0.18em] text-white/50 uppercase">
                  <span>{p.group}</span>
                  <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                </div>

                <div className="relative">
                  <h3 className="font-heading text-[1.75rem] leading-tight sm:text-[2rem]">{p.title}</h3>
                  <div className="grid transition-[grid-template-rows] duration-500 ease-out [grid-template-rows:1fr] lg:[grid-template-rows:0fr] lg:group-hover:[grid-template-rows:1fr] lg:group-focus-visible:[grid-template-rows:1fr]">
                    <div className="overflow-hidden">
                      <p className="mt-3 text-sm leading-relaxed text-white/75">{p.summary}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
                        Read More <ArrowUpRight className="size-3.5 text-brand" />
                      </span>
                    </div>
                  </div>
                  <span className="mt-5 block h-px w-10 bg-brand transition-all duration-500 group-hover:w-full" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
