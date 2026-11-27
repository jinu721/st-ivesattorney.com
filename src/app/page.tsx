import { Hero } from "@/components/site/hero";
import { AboutSection } from "@/components/site/about-section";
import { PracticeAreas } from "@/components/site/practice-areas";
import { LeadershipSection } from "@/components/site/leadership-section";
import { QuoteSection } from "@/components/site/quote-section";
import { RecognitionSection } from "@/components/site/recognition-section";
import { CtaBand } from "@/components/site/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection compact />
      <PracticeAreas viewAllHref="/practice-areas" />
      <LeadershipSection compact viewAllHref="/people" />
      <QuoteSection />
      <RecognitionSection />
      <CtaBand />
    </>
  );
}
