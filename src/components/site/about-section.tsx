import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AboutSection({ compact = false }: { compact?: boolean } = {}) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:items-start">
        <div>
          <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-primary uppercase">
            <span className="h-px w-5 bg-primary" />
            About the Firm
          </div>
          <h2 className="max-w-[18ch] text-3xl sm:text-4xl">
            Advocacy at scale, counsel with confidentiality.
          </h2>
        </div>
        <div>
          <p className="max-w-[60ch] text-lg text-foreground/80">
            St. Ives Attorneys &amp; Solicitors is a prominent law firm
            comprised of a distinguished team of advocates practicing at the
            Madras High Court. We deliver result-oriented advocacy at scale,
            specializing in high-stakes Corporate, Banking, IP and Tax matters
            through to Admiralty and Family Law.
          </p>
          {!compact && (
            <p className="mt-5 max-w-[60ch] text-base text-muted-foreground">
              Our practitioners represent clients across all Civil and
              Criminal jurisdictions — from Trial Courts and specialized
              Tribunals, including the NCLT, to the Supreme Court of India.
              Guided by integrity and absolute confidentiality, we serve as
              trusted advisors to Corporates and High-Net-Worth Individuals,
              whether navigating adversarial proceedings or securing
              resolutions through mediation.
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            {compact ? (
              <>
                <Button variant="outline" asChild>
                  <Link href="/about">Learn More About Us</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/practice-areas">Our Practice Areas</Link>
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" asChild>
                  <Link href="/practice-areas">Our Practice Areas</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/people">Meet Our Managing Partner</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
