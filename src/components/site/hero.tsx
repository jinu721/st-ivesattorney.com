import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/site/contact-modal";

const stats = [
  { value: "30+", label: "Years combined experience" },
  { value: "3", label: "Core practice groups" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 82% 25%, color-mix(in oklch, var(--primary), transparent 78%), transparent), radial-gradient(40% 40% at 100% 90%, color-mix(in oklch, var(--gold), transparent 85%), transparent)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-16 px-4 py-20 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-28">
        <div>
          <div className="mb-5 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-gold uppercase">
            <span className="h-px w-6 bg-gold" />
            Advocates at Madras High Court
          </div>
          <h1 className="text-[2.6rem] leading-[1.05] sm:text-6xl md:text-[3.75rem]">
            Result-oriented
            <br />
            advocacy, built on
            <br />
            integrity.
          </h1>
          <p className="mt-6 max-w-[44ch] text-base text-ink-foreground/65 sm:text-lg">
            St. Ives Attorneys &amp; Solicitors represents Corporates and
            High-Net-Worth Individuals across Civil, Criminal, Corporate, Tax
            and Family Law — from Trial Courts and specialized Tribunals to
            the Supreme Court of India.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" className="shadow-[0_8px_30px_-10px_var(--primary)]" asChild>
              <Link href="/practice-areas">
                View Practice Areas
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <ContactModal
              trigger={
                <Button
                  size="lg"
                  variant="outline"
                  className="border-ink-foreground/20 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
                >
                  Talk to Our Team
                </Button>
              }
            />
          </div>
          <dl className="mt-14 flex gap-8 sm:gap-12">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={
                  i === 0
                    ? "pl-0"
                    : "border-l border-ink-foreground/15 pl-8 sm:pl-12"
                }
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-mono text-3xl tabular-nums text-gold">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-xs text-ink-foreground/55">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-2xl ring-1 ring-ink-foreground/10 drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)] md:max-w-none">
          <Image
            src="/images/hero-office.jpg"
            alt="Glass and steel office building facade at dusk"
            fill
            sizes="(min-width: 768px) 40vw, 320px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent" />
          <div className="absolute inset-0 ring-1 ring-inset ring-ink-foreground/10" />
          <p className="absolute right-3 bottom-3 font-mono text-[0.6rem] tracking-wide text-ink-foreground/40">
            Photo: Haberdoedas / Unsplash
          </p>
        </div>
      </div>
    </section>
  );
}
