import { Quote } from "lucide-react";

export function QuoteSection() {
  return (
    <section className="bg-ink py-20 text-ink-foreground sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Quote
          className="mx-auto mb-6 size-9 text-gold/70"
          strokeWidth={1.3}
          fill="currentColor"
          fillOpacity={0.12}
        />
        <p className="font-heading text-2xl leading-snug italic sm:text-3xl">
          &ldquo;Fear not, I will help you and uphold you with justice.&rdquo;
        </p>
        <p className="mt-6 font-mono text-xs tracking-[0.1em] text-ink-foreground/55 uppercase">
          Isaiah 41:10
        </p>
      </div>
    </section>
  );
}
