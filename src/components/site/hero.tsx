import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/site/contact-modal";
import { allPractices } from "@/lib/site-data";

const stats = [
  { value: "30+", label: "Years of Experience" },
  { value: `${allPractices.length}`, label: "Areas of Practice" },
];

export function Hero() {
  return (
    <section className="relative isolate grid min-h-[100svh] content-end overflow-hidden bg-ink text-white">
      <Image
        src="/images/hero-office.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 scale-105 animate-[hero-zoom_18s_ease-out_forwards] object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/30 via-25% to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 pt-36 pb-14 sm:px-8 sm:pb-16">
          <p className="mb-6 animate-in fade-in slide-in-from-bottom-3 font-heading text-xl text-white/85 italic duration-700 sm:text-2xl">
            &ldquo;Fear not, I will help you and uphold you with justice.&rdquo;
            <span className="ml-2 not-italic text-brand">— Isaiah 41:10</span>
          </p>
          <h1 className="animate-in fade-in slide-in-from-bottom-4 text-[3.2rem] leading-[1.02] tracking-[-0.025em] duration-1000 sm:text-7xl lg:text-[6.5rem]">
            Principled Counsel.
            <br />
            Resolute Advocacy.
          </h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
        <div>
          <p className="max-w-[56ch] animate-in fade-in slide-in-from-bottom-4 text-base leading-relaxed text-white/85 delay-150 duration-1000 fill-mode-both sm:text-lg">
            <strong className="font-semibold text-white">St. Ives Attorneys &amp; Solicitors</strong> is
            a distinguished team of advocates practicing at the Madras High Court — representing
            Corporates and High-Net-Worth Individuals from Trial Courts and specialized Tribunals to
            the Supreme Court of India.
          </p>

          <dl className="mt-10 flex animate-in fade-in gap-0 delay-300 duration-1000 fill-mode-both">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={i === 0 ? "border-t border-white/30 pt-4 pr-10" : "mt-8 border-t border-white/30 pt-4 pr-10 pl-6 sm:pl-10"}
              >
                <dd className="font-heading text-6xl leading-none font-medium sm:text-7xl">{s.value}</dd>
                <dt className="mt-2 text-sm text-white/70">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-6 bg-white p-7 text-ink delay-500 duration-1000 fill-mode-both sm:p-9 lg:justify-self-end">
          <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Advocates · Madras High Court
          </p>
          <p className="mt-3 font-heading text-[2rem] leading-tight font-semibold sm:text-[2.25rem]">
            Result-oriented advocacy,
            <br /> built on integrity.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/practice-areas">
                Our Expertise
                <ArrowUpRight />
              </Link>
            </Button>
            <ContactModal
              trigger={
                <Button variant="outline">
                  Speak With Us
                  <ArrowUpRight />
                </Button>
              }
            />
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
