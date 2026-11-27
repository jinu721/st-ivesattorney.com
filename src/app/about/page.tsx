import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { AboutSection } from "@/components/site/about-section";
import { AboutValues } from "@/components/site/about-values";
import { RecognitionSection } from "@/components/site/recognition-section";
import { QuoteSection } from "@/components/site/quote-section";
import { CtaBand } from "@/components/site/cta-band";

export const metadata: Metadata = {
  title: "About Us | St. Ives Attorneys & Solicitors",
  description:
    "St. Ives Attorneys & Solicitors is a prominent law firm of advocates practicing at the Madras High Court.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        title={<>Integrity. Confidentiality. Result&#8209;oriented advocacy.</>}
        intro="A distinguished team of advocates practicing at the Madras High Court, serving as trusted advisors to Corporates and High-Net-Worth Individuals."
      />
      <AboutSection />
      <AboutValues />
      <RecognitionSection />
      <QuoteSection />
      <CtaBand />
    </>
  );
}
