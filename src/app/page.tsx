import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/site/contact-modal";
import { PracticeIcon } from "@/components/site/practice-icon";
import { CtaBand, QuoteBand, WhereWeAppear } from "@/components/site/sections";
import { Card, Chevron, Container, Notice, SectionTitle, TextLink } from "@/components/site/ui";
import { allPractices, leadership } from "@/lib/site-data";

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────── */}
      <section className="bg-white">
        <Container className="grid lg:grid-cols-[1.05fr_1.45fr]">
          <div className="flex flex-col justify-center py-12 lg:pt-14 lg:pb-32 lg:pr-12">
            <p className="text-[0.95rem] text-subtle italic">
              &ldquo;Fear not, I will help you and uphold you with justice.&rdquo; — Isaiah 41:10
            </p>
            <h1 className="mt-4 text-[2.3rem] leading-[1.12] sm:text-[2.6rem] xl:text-[2.8rem]">
              Principled Counsel.
              <br /> Resolute Advocacy.
            </h1>
            <p className="mt-5 max-w-[46ch] text-[1.05rem] leading-relaxed">
              St. Ives Attorneys &amp; Solicitors is a distinguished team of advocates practicing at
              the Madras High Court — representing Corporates and High-Net-Worth Individuals from
              Trial Courts and specialized Tribunals to the Supreme Court of India.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/practice-areas">Our Expertise</Link>
              </Button>
              <ContactModal trigger={<Button variant="outline">Speak With Us</Button>} />
            </div>
          </div>
          <div className="relative -mx-4 h-[280px] sm:-mx-6 sm:h-[380px] lg:mx-0 lg:h-auto">
            <Image
              src="/images/hero-office.jpg"
              alt="Modern office building against a blue sky"
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-[50%_20%]"
            />
          </div>
        </Container>
      </section>

      {/* Cards overlapping the bottom of the photo */}
      <Container className="relative z-10 grid gap-5 md:-mt-20 md:grid-cols-2">
        <Card className="p-7">
          <p className="text-xs tracking-[0.15em] text-subtle uppercase">Advocates · Madras High Court</p>
          <h2 className="mt-3 text-[1.75rem] leading-snug">Result-oriented advocacy, built on integrity.</h2>
          <TextLink href="/about" className="mt-5 text-[1.05rem]">
            Learn more about us
          </TextLink>
        </Card>
        <Card className="grid grid-cols-2 divide-x divide-line">
          {[
            { value: "30+", label: "Years of Experience" },
            { value: `${allPractices.length}`, label: "Areas of Practice" },
          ].map((s) => (
            <div key={s.label} className="p-7">
              <p className="text-[3rem] leading-none font-light">{s.value}</p>
              <p className="mt-3 text-[0.95rem] text-subtle">{s.label}</p>
            </div>
          ))}
        </Card>
      </Container>

      <Container className="mt-10">
        <Notice>
          As per the rules of the Bar Council of India, this website is for information only and
          does not amount to advertising or solicitation.
        </Notice>
      </Container>

      {/* ── About ────────────────────────────────── */}
      <section className="py-14 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <SectionTitle bar className="mb-0">
            Advocacy at scale.
            <br className="hidden sm:block" /> Counsel in confidence.
          </SectionTitle>
          <div className="text-[1.05rem] leading-relaxed">
            <p>
              St. Ives Attorneys &amp; Solicitors is a prominent law firm comprised of a
              distinguished team of advocates practicing at the Madras High Court. We deliver
              result-oriented advocacy on a large scale, specializing in high-stakes Corporate,
              Banking, IP and Tax matters to Admiralty and Family Law.
            </p>
            <p className="mt-4">
              Our experienced practitioners represent clients across all Civil and Criminal
              jurisdictions — from Trial Courts and specialized Tribunals (including the NCLT) to the
              Supreme Court of India.
            </p>
            <TextLink href="/about" className="mt-6 text-[1.1rem]">
              More about us
            </TextLink>
          </div>
        </Container>
      </section>

      {/* ── Expertise ────────────────────────────── */}
      <section className="border-t border-line pt-14 pb-4 sm:pt-16">
        <Container>
          <SectionTitle intro="Litigation, NRI and cross-border matters, and corporate advisory — combining courtroom experience with a disciplined, solution-based approach.">
            Expertise
          </SectionTitle>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {allPractices.map((p) => (
              <Link
                key={p.slug}
                href={`/practice-areas#${p.slug}`}
                className="group flex flex-col border border-line bg-white p-6 transition-colors hover:border-[#9a9a9a]"
              >
                <PracticeIcon name={p.icon} className="size-8 text-[#555]" strokeWidth={1.25} />
                <p className="mt-5 text-[0.75rem] tracking-[0.12em] text-subtle uppercase">{p.group}</p>
                <h3 className="mt-1.5 flex items-start gap-1 text-[1.3rem] leading-snug group-hover:underline group-hover:underline-offset-4">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed">{p.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-[0.95rem]">
                  Read more <Chevron />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Leadership ───────────────────────────── */}
      <section className="py-14 sm:py-16">
        <Container>
          <SectionTitle bar>Meet our Managing Partner</SectionTitle>
          <Card className="grid md:grid-cols-[minmax(0,360px)_1fr]">
            <div className="relative aspect-[976/905] bg-panel md:aspect-auto md:min-h-full">
              <Image
                src={leadership.photo}
                alt={`Portrait of ${leadership.name}`}
                fill
                sizes="(min-width: 768px) 360px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="p-7 sm:p-9">
              <h3 className="text-[1.75rem]">{leadership.name}</h3>
              <p className="text-subtle">{leadership.role}</p>
              <p className="mt-5 text-[1.05rem] leading-relaxed">{leadership.bio[1]}</p>
              <dl className="mt-7 grid gap-px border border-line bg-line sm:grid-cols-3">
                {leadership.highlights.map((h) => (
                  <div key={h.label} className="bg-white p-5">
                    <dd className="text-[1.75rem] leading-none font-light">{h.value}</dd>
                    <dt className="mt-2 text-sm leading-snug text-subtle">{h.label}</dt>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                {leadership.credentials.map((c) => (
                  <span key={c} className="border border-line bg-milk px-3 py-1 text-sm">
                    {c}
                  </span>
                ))}
              </div>
              <TextLink href="/people" className="mt-7 text-[1.1rem]">
                Read full profile
              </TextLink>
            </div>
          </Card>
        </Container>
      </section>

      <WhereWeAppear />
      <QuoteBand />
      <CtaBand />
    </>
  );
}

