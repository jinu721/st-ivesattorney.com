import type { Metadata } from "next";
import { PracticeAreas } from "@/components/site/practice-areas";
import { RecognitionSection } from "@/components/site/recognition-section";

export const metadata: Metadata = {
  title: "Practice Areas | St. Ives Attorneys & Solicitors",
  description:
    "Litigation, NRI & cross-border services, and corporate advisory — from Trial Courts to the Supreme Court of India.",
};

export default function PracticeAreasPage() {
  return (
    <>
      <PracticeAreas />
      <RecognitionSection />
    </>
  );
}
