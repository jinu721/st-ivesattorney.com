import { forums } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

/** "Where we appear" — the forums the firm practises before. */
export function RecognitionSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Where we appear"
          title="From Trial Court to the Supreme Court"
        />
        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {forums.map((f, i) => (
            <Reveal key={f.value} delay={i * 90} className="group bg-white p-8 transition-colors hover:bg-ink">
              <span className="text-xs tabular-nums tracking-[0.2em] text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-10 font-heading text-[2rem] leading-tight font-semibold transition-colors group-hover:text-white">
                {f.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground transition-colors group-hover:text-white/60">
                {f.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
