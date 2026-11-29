import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { PageIntro } from "@/components/site/page-intro";
import { CtaBand, QuoteBand } from "@/components/site/sections";
import { Card, Container, SectionTitle } from "@/components/site/ui";
import { contact, leadership } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Leadership | St. Ives Attorneys & Solicitors",
  description:
    "Adv. Raj Munuswamy, Managing Partner — Madras High Court advocate with over 30 years across military service, global corporate finance and legal practice.",
};

export default function PeoplePage() {
  return (
    <>
      <PageIntro
        crumb="Leadership"
        title="Meet our Managing Partner"
        intro="Disciplined, results-driven representation — shaped by military service, global corporate finance and three decades of experience."
      />

      <section className="py-14 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-[340px_1fr] lg:gap-12">
          {/* Profile card */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Card>
              <div className="relative aspect-[976/905] bg-panel">
                <Image
                  src={leadership.photo}
                  alt={`Portrait of ${leadership.name}`}
                  fill
                  sizes="340px"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6">
                <p className="text-[1.4rem]">{leadership.name}</p>
                <p className="text-subtle">{leadership.role}</p>
                <div className="mt-5 space-y-2 text-[0.95rem]">
                  <a href={contact.phoneHref} className="flex items-center gap-2 hover:underline">
                    <Phone className="size-4 text-brand" /> {contact.phoneDisplay}
                  </a>
                  <a href={contact.emailHref} className="flex items-center gap-2 break-all hover:underline">
                    <Mail className="size-4 shrink-0 text-brand" /> {contact.email}
                  </a>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <SectionTitle bar>{leadership.name}</SectionTitle>
            <div className="-mt-4 flex flex-wrap gap-2">
              {leadership.credentials.map((c) => (
                <span key={c} className="border border-line bg-white px-3 py-1 text-sm">
                  {c}
                </span>
              ))}
            </div>

            <div className="mt-8 space-y-5 text-[1.1rem] leading-relaxed">
              {leadership.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-3">
              {leadership.highlights.map((h) => (
                <div key={h.label} className="bg-white p-6">
                  <dd className="text-[2rem] leading-none font-light">{h.value}</dd>
                  <dt className="mt-2 text-sm leading-snug text-subtle">{h.label}</dt>
                </div>
              ))}
            </dl>

            <h3 className="mt-12 text-[1.5rem]">Areas of focus</h3>
            <ul className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2">
              {leadership.focus.map((f) => (
                <li key={f} className="flex items-center gap-3 bg-white px-5 py-4">
                  <span aria-hidden className="h-5 w-1 bg-brand" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <QuoteBand />
      <CtaBand />
    </>
  );
}
