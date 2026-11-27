import type { Metadata } from "next";
import { AboutSection } from "@/components/site/about-section";
import { AboutValues } from "@/components/site/about-values";
import { QuoteSection } from "@/components/site/quote-section";

export const metadata: Metadata = {
  title: "About | St. Ives Attorneys & Solicitors",
  description:
    "St. Ives Attorneys & Solicitors is a prominent law firm practicing at the Madras High Court.",
};

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <AboutValues />
      <QuoteSection />
    </>
  );
}
