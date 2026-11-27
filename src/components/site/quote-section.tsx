import { Reveal } from "@/components/site/reveal";

export function QuoteSection() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-28 text-white sm:py-36">
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 font-heading text-[28rem] leading-none font-bold text-white/[0.04] select-none sm:text-[40rem]"
      >
        &amp;
      </span>
      <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-8">
        <span className="font-heading text-6xl leading-none text-brand">&ldquo;</span>
        <blockquote className="mt-2 font-heading text-4xl leading-snug font-medium italic sm:text-6xl sm:leading-tight">
          Fear not, I will help you and uphold you with justice.
        </blockquote>
        <p className="mt-8 text-xs tracking-[0.25em] text-white/60 uppercase">Isaiah 41:10</p>
      </Reveal>
    </section>
  );
}
