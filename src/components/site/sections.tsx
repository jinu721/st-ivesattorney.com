import { Landmark, Phone } from "lucide-react";
import { contact, forums, values } from "@/lib/site-data";
import { AmpersandMarkCalligraphic } from "@/components/site/ampersand-mark";
import { ContactModal } from "@/components/site/contact-modal";
import { Card, Container, SectionTitle, TextLink } from "@/components/site/ui";

/** "Where we appear" — the forums the firm practises before. */
export function WhereWeAppear() {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <SectionTitle bar intro="Representation across all Civil and Criminal jurisdictions, from Trial Courts and specialized Tribunals to the Supreme Court of India.">
          Where we appear
        </SectionTitle>
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {forums.map((f) => (
            <li key={f.value} className="flex items-start gap-3 border-b border-line py-5">
              <Landmark className="mt-1 size-5 shrink-0 text-[#555]" strokeWidth={1.5} />
              <span>
                <span className="block text-[1.2rem]">{f.value}</span>
                <span className="block text-sm text-subtle">{f.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Isaiah 41:10 on a soft grey band, with the firm's mark. */
export function QuoteBand() {
  return (
    <section className="bg-panel">
      <Container className="grid items-center gap-8 py-12 sm:py-14 md:grid-cols-[180px_1fr]">
        <AmpersandMarkCalligraphic className="mx-auto h-28 w-auto text-royal md:mx-0" />
        <figure>
          <blockquote className="text-[1.6rem] leading-snug font-light sm:text-[1.9rem]">
            &ldquo;Fear not, I will help you and uphold you with justice.&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-sm tracking-wide text-subtle">Isaiah 41:10</figcaption>
        </figure>
      </Container>
    </section>
  );
}

/** Closing call to action. */
export function CtaBand() {
  return (
    <section className="pt-14">
      <Container>
        <Card className="flex flex-wrap items-center justify-between gap-6 p-7 sm:p-9">
          <div>
            <h2 className="text-[1.75rem] leading-tight sm:text-[2rem]">Have a legal matter to discuss?</h2>
            <p className="mt-2 text-[1.05rem]">
              Speak directly with our Managing Partner — in complete confidence.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={contact.phoneHref}
              className="inline-flex h-12 items-center gap-2 border border-[#333] bg-white px-5 hover:bg-[#333] hover:text-white"
            >
              <Phone className="size-4" /> {contact.phoneDisplay}
            </a>
            <ContactModal
              trigger={
                <button type="button" className="h-12 bg-brand px-6 text-white hover:bg-brand-hover">
                  Get in Touch
                </button>
              }
            />
          </div>
        </Card>
      </Container>
    </section>
  );
}

/** "Our approach" — the three values. */
export function ValuesSection() {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <SectionTitle bar>Our approach</SectionTitle>
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <Card key={v.title} className="p-7">
              <h3 className="text-[1.4rem] leading-snug">{v.title}</h3>
              <p className="mt-3 leading-relaxed">{v.body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Small "next steps" row of links, used at the bottom of inner pages. */
export function NextLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <Container>
      <div className="flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-8 text-[1.2rem] font-light">
        {links.map((l) => (
          <TextLink key={l.href} href={l.href}>
            {l.label}
          </TextLink>
        ))}
      </div>
    </Container>
  );
}
