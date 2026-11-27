import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";

export function AboutSection({ compact = false }: { compact?: boolean } = {}) {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal>
          <Eyebrow>About the firm</Eyebrow>
          <h2 className="text-[2.75rem] leading-[1.05] sm:text-6xl md:text-[4rem]">
            Advocacy at scale. Counsel in confidence.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-lg leading-relaxed sm:text-xl">
            <span className="font-heading text-[1.75rem] font-semibold">St. Ives</span> Attorneys &amp; Solicitors is a
            prominent law firm comprised of a distinguished team of advocates practicing at the Madras
            High Court. We deliver result-oriented advocacy on a large scale, specializing in
            high-stakes Corporate, Banking, IP and Tax matters to Admiralty and Family Law.
          </p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Our experienced practitioners represent clients across all Civil and Criminal
            jurisdictions — from Trial Courts and specialized Tribunals (including the NCLT) to the
            Supreme Court of India.
          </p>
          {!compact && (
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Guided by principles of integrity and absolute confidentiality, we serve as trusted
              advisors to Corporates and High-Net-Worth Individuals (HNIs). Whether navigating complex
              adversarial proceedings or securing resolutions through mediation, our lawyers are
              committed to a strategic, solution-based approach that vigorously protects our
              clients&rsquo; interests.
            </p>
          )}
          {compact && (
            <div className="mt-10">
              <Button asChild variant="outline">
                <Link href="/about">
                  More About Us <ArrowUpRight />
                </Link>
              </Button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
