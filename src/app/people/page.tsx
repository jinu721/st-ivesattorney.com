import type { Metadata } from "next";
import { LeadershipSection } from "@/components/site/leadership-section";
import { QuoteSection } from "@/components/site/quote-section";

export const metadata: Metadata = {
  title: "Leadership | St. Ives Attorneys & Solicitors",
  description:
    "Adv. Raj Munuswamy, Managing Partner — Madras High Court advocate with over 30 years across military service, global corporate finance and legal practice.",
};

export default function PeoplePage() {
  return (
    <>
      <LeadershipSection />
      <QuoteSection />
    </>
  );
}
