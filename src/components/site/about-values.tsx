import { values } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

export function AboutValues() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading eyebrow="Our approach" title="What guides every engagement" />
        <div className="grid gap-px border border-border bg-border md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100} className="bg-paper p-8 sm:p-10">
              <span className="font-heading text-6xl font-medium text-brand italic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 text-[1.75rem]">{v.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
