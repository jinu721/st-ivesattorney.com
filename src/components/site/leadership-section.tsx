import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { leadership } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

export function PortraitCard({ className = "" }: { className?: string }) {
  return (
    <div className={`group relative aspect-[359/388] w-full overflow-hidden bg-secondary ${className}`}>
      <Image
        src={leadership.photo}
        alt={`Portrait of ${leadership.name}`}
        fill
        sizes="(min-width: 1024px) 380px, 90vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pt-20 text-white">
        <p className="font-heading text-[1.75rem] leading-tight font-semibold">{leadership.name}</p>
        <p className="mt-1 text-sm text-white/80">{leadership.role}</p>
      </div>
    </div>
  );
}

/** Home-page teaser for the managing partner. */
export function LeadershipSection() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Leadership"
          title="Meet Our Managing Partner"
          action={{ href: "/people", label: "Full Profile" }}
        />

        <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
          <Reveal>
            <PortraitCard />
          </Reveal>

          <Reveal delay={120} className="flex flex-col">
            <p className="font-heading text-[1.75rem] leading-snug font-medium sm:text-[2.2rem]">
              Over 30 years across military service, global corporate finance and legal practice —
              brought to every matter, from Trial Court to the Supreme Court of India.
            </p>
            <p className="mt-6 max-w-[64ch] leading-relaxed text-muted-foreground">
              {leadership.bio[1]}
            </p>

            <dl className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-3">
              {leadership.highlights.map((h) => (
                <div key={h.label} className="bg-paper p-6">
                  <dd className="font-heading text-4xl font-semibold text-brand">{h.value}</dd>
                  <dt className="mt-2 text-sm leading-snug text-muted-foreground">{h.label}</dt>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-2">
              {leadership.credentials.map((c) => (
                <span key={c} className="border border-border bg-white px-3 py-1.5 text-xs tracking-wide">
                  {c}
                </span>
              ))}
            </div>

            <div className="mt-10">
              <Button asChild variant="outline">
                <Link href="/people">
                  Read Full Profile <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
