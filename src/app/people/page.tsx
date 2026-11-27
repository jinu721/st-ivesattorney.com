import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { PortraitCard } from "@/components/site/leadership-section";
import { Eyebrow } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { QuoteSection } from "@/components/site/quote-section";
import { CtaBand } from "@/components/site/cta-band";
import { contact, leadership } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Leadership | St. Ives Attorneys & Solicitors",
  description:
    "Adv. Raj Munuswamy, Managing Partner — Madras High Court advocate with over 30 years across military service, global corporate finance and legal practice.",
};

export default function PeoplePage() {
  return (
    <>
      <PageHero
        crumb="Leadership"
        title="Meet Our Managing Partner"
        intro="Disciplined, results-driven representation — shaped by military service, global corporate finance and three decades of experience."
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[380px_1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <PortraitCard />
            <div className="mt-6 flex flex-col gap-3">
              <Button asChild variant="outline" className="justify-start">
                <a href={contact.phoneHref}>
                  <Phone /> {contact.phoneDisplay}
                </a>
              </Button>
              <Button asChild variant="outline" className="justify-start">
                <a href={contact.emailHref}>
                  <Mail /> {contact.email}
                </a>
              </Button>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>{leadership.role}</Eyebrow>
              <h2 className="text-5xl sm:text-6xl">{leadership.name}</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {leadership.credentials.map((c) => (
                  <span key={c} className="border border-border px-3 py-1.5 text-xs tracking-wide">
                    {c}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={100} className="mt-10 space-y-6 text-lg leading-relaxed text-foreground/85">
              {leadership.bio.map((para, i) => (
                <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-heading first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-brand" : ""}>
                  {para}
                </p>
              ))}
            </Reveal>

            <Reveal delay={150}>
              <dl className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-3">
                {leadership.highlights.map((h) => (
                  <div key={h.label} className="bg-white p-6">
                    <dd className="font-heading text-4xl font-semibold text-brand">{h.value}</dd>
                    <dt className="mt-2 text-sm leading-snug text-muted-foreground">{h.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={200} className="mt-14">
              <h3 className="text-2xl">Areas of focus</h3>
              <ul className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2">
                {leadership.focus.map((f) => (
                  <li key={f} className="flex items-center gap-3 bg-paper px-5 py-4">
                    <span className="size-1.5 bg-brand" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <QuoteSection />
      <CtaBand />
    </>
  );
}
