import { forums } from "@/lib/site-data";

export function RecognitionSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-primary uppercase">
          <span className="h-px w-5 bg-primary" />
          Where We Practice
        </div>
        <h2 className="mb-12 max-w-[26ch] text-3xl sm:text-4xl">
          From Trial Court to the Supreme Court of India.
        </h2>

        <dl className="grid divide-y divide-border border-y border-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {forums.map((forum) => (
            <div key={forum.label} className="px-1 py-6 sm:px-6">
              <dd className="font-heading text-xl text-primary sm:text-2xl">
                {forum.value}
              </dd>
              <dd className="mt-2 text-sm text-muted-foreground">
                {forum.label}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[64ch] text-xs text-muted-foreground">
          Representation across all Civil and Criminal jurisdictions, from
          Trial Courts and specialized Tribunals to the Supreme Court of
          India.
        </p>
      </div>
    </section>
  );
}
