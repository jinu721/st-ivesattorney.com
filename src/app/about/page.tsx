import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { CtaBand, NextLinks, QuoteBand, ValuesSection, WhereWeAppear } from "@/components/site/sections";
import { Container, SectionTitle } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "About Us | St. Ives Attorneys & Solicitors",
  description:
    "St. Ives Attorneys & Solicitors is a prominent law firm of advocates practicing at the Madras High Court.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        crumb="About Us"
        title="Integrity. Confidentiality. Result-oriented advocacy."
        intro="A distinguished team of advocates practicing at the Madras High Court, serving as trusted advisors to Corporates and High-Net-Worth Individuals."
      />

      <section className="py-14 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <SectionTitle bar className="mb-0">
            Advocacy at scale.
            <br className="hidden sm:block" /> Counsel in confidence.
          </SectionTitle>
          <div className="space-y-4 text-[1.05rem] leading-relaxed">
            <p>
              St. Ives Attorneys &amp; Solicitors is a prominent law firm comprised of a
              distinguished team of advocates practicing at the Madras High Court. We deliver
              result-oriented advocacy on a large scale, specializing in high-stakes Corporate,
              Banking, IP and Tax matters to Admiralty and Family Law.
            </p>
            <p>
              Our experienced practitioners represent clients across all Civil and Criminal
              jurisdictions — from Trial Courts and specialized Tribunals (including the NCLT) to the
              Supreme Court of India.
            </p>
            <p>
              Guided by principles of integrity and absolute confidentiality, we serve as trusted
              advisors to Corporates and High-Net-Worth Individuals (HNIs). Whether navigating complex
              adversarial proceedings or securing resolutions through mediation, our lawyers are
              committed to a strategic, solution-based approach that vigorously protects our
              clients&rsquo; interests.
            </p>
          </div>
        </Container>
      </section>

      <div className="border-t border-line" />
      <ValuesSection />
      <WhereWeAppear />
      <QuoteBand />
      <CtaBand />
      <div className="pt-10">
        <NextLinks
          links={[
            { href: "/practice-areas", label: "Our expertise" },
            { href: "/people", label: "Meet our Managing Partner" },
            { href: "/contact", label: "Contact us" },
          ]}
        />
      </div>
    </>
  );
}
