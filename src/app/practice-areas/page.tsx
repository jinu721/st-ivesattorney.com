import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { PracticeIcon } from "@/components/site/practice-icon";
import { Reveal } from "@/components/site/reveal";
import { Eyebrow } from "@/components/site/section-heading";
import { RecognitionSection } from "@/components/site/recognition-section";
import { CtaBand } from "@/components/site/cta-band";
import { practiceGroups } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Expertise | St. Ives Attorneys & Solicitors",
  description:
    "Litigation, NRI & cross-border services, and corporate advisory — from Trial Courts to the Supreme Court of India.",
};

export default function PracticeAreasPage() {
  return (
    <>
      <PageHero
        crumb="Expertise"
        title="Deep expertise, disciplined advocacy"
        intro="From property disputes and bail matters to cross-border litigation and regulatory investigations — explore how we represent our clients."
      />

      {/* Group jump links */}
      <div className="sticky top-[68px] z-30 border-b border-border bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl gap-8 overflow-x-auto px-4 sm:px-8">
          {practiceGroups.map((g) => (
            <a
              key={g.slug}
              href={`#${g.slug}`}
              className="shrink-0 border-b-2 border-transparent py-4 text-sm whitespace-nowrap transition-colors hover:border-brand hover:text-brand"
            >
              {g.title}
            </a>
          ))}
        </nav>
      </div>

      {practiceGroups.map((group, gi) => (
        <section
          key={group.slug}
          id={group.slug}
          className={`scroll-mt-32 py-20 sm:py-28 ${gi % 2 === 1 ? "bg-paper" : ""}`}
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-40 lg:self-start">
              <Eyebrow>{String(gi + 1).padStart(2, "0")} — Practice group</Eyebrow>
              <h2 className="text-5xl leading-tight sm:text-6xl">{group.title}</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">{group.intro}</p>
            </Reveal>

            <div className="border-t border-border">
              {group.practices.map((p, i) => (
                <Reveal
                  key={p.slug}
                  delay={i * 60}
                  className="group scroll-mt-36 border-b border-border py-10"
                >
                  <article id={p.slug} className="scroll-mt-36 grid gap-5 sm:grid-cols-[56px_1fr]">
                    <div className="flex size-14 items-center justify-center border border-border text-foreground transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      <PracticeIcon name={p.icon} className="size-6" />
                    </div>
                    <div>
                      <h3 className="text-[1.9rem] sm:text-[2.2rem]">{p.title}</h3>
                      <p className="mt-4 max-w-[68ch] leading-relaxed text-muted-foreground">{p.body}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <RecognitionSection />
      <CtaBand />
    </>
  );
}
