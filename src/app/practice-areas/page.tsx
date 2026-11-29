import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { PracticeIcon } from "@/components/site/practice-icon";
import { CtaBand, WhereWeAppear } from "@/components/site/sections";
import { Card, Container, SectionTitle } from "@/components/site/ui";
import { practiceGroups } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Expertise | St. Ives Attorneys & Solicitors",
  description:
    "Litigation, NRI & cross-border services, and corporate advisory — from Trial Courts to the Supreme Court of India.",
};

export default function PracticeAreasPage() {
  return (
    <>
      <PageIntro
        crumb="Expertise"
        title="Deep expertise, disciplined advocacy"
        intro="From property disputes and bail matters to cross-border litigation and regulatory investigations — explore how we represent our clients."
        imagePosition="object-[50%_70%]"
      />

      {/* Jump tabs */}
      <div className="sticky top-[73px] z-30 border-b border-line bg-white">
        <Container>
          <nav aria-label="Practice groups" className="flex gap-8 overflow-x-auto">
            {practiceGroups.map((g) => (
              <a
                key={g.slug}
                href={`#${g.slug}`}
                className="shrink-0 border-b-[3px] border-transparent py-4 whitespace-nowrap hover:border-brand"
              >
                {g.title}
              </a>
            ))}
          </nav>
        </Container>
      </div>

      {practiceGroups.map((group, gi) => (
        <section
          key={group.slug}
          id={group.slug}
          className={`scroll-mt-36 py-14 sm:py-16 ${gi > 0 ? "border-t border-line" : ""}`}
        >
          <Container>
            <SectionTitle bar intro={group.intro}>
              {group.title}
            </SectionTitle>
            <div className="grid gap-5 md:grid-cols-2">
              {group.practices.map((p) => (
                <Card key={p.slug} className="scroll-mt-40 p-7">
                  <article id={p.slug} className="scroll-mt-40">
                    <PracticeIcon name={p.icon} className="size-8 text-[#555]" strokeWidth={1.25} />
                    <h3 className="mt-4 text-[1.45rem] leading-snug">{p.title}</h3>
                    <p className="mt-3 leading-relaxed">{p.body}</p>
                  </article>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <div className="border-t border-line" />
      <WhereWeAppear />
      <CtaBand />
    </>
  );
}
