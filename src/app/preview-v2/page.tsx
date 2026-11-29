// DESIGN PREVIEW (option 2) — home page only, in a calm, light "private banking" style.
// Self-contained: brings its own header and footer (the site's are hidden on /preview-v2).
// Hidden from search engines. Delete this folder if the direction isn't chosen.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hanken_Grotesk } from "next/font/google";
import {
  ArrowUp,
  ChevronRight,
  Info,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Phone,
  Scale,
} from "lucide-react";
import { AmpersandMarkCalligraphic as AmpersandMark } from "@/components/site/ampersand-mark";
import { contact, forums, practiceGroups } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Design Preview 2 | St. Ives Attorneys & Solicitors",
  robots: { index: false, follow: false },
};

const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500", "600"] });

/* Palette for this direction: soft charcoal text, light-grey panels, red only for action. */
const ink = "text-[#333]";

const navItems = [
  { label: "About Us", sub: "Who we are", href: "/about" },
  { label: "Litigation", sub: "Civil, criminal & family", href: "/practice-areas#litigation" },
  { label: "NRI", sub: "Cross-border matters", href: "/practice-areas#nri" },
  { label: "Advisory", sub: "Tax & compliance", href: "/practice-areas#advisory" },
  { label: "Leadership", sub: "Managing Partner", href: "/people" },
  { label: "Contact", sub: "Chennai office", href: "/contact" },
];

const quickLinks = [
  { label: "Civil matters", href: "/practice-areas#civil" },
  { label: "Corporate matters", href: "/practice-areas#corporate" },
  { label: "Criminal matters", href: "/practice-areas#criminal" },
  { label: "Bail matters", href: "/practice-areas#bail" },
  { label: "Divorce & family", href: "/practice-areas#divorce" },
  { label: "Foreign court matters", href: "/practice-areas#foreign-court" },
  { label: "NRI legal services", href: "/practice-areas#nri-legal" },
  { label: "Advisory services", href: "/practice-areas#advisory" },
];

function Chevron({ className = "" }: { className?: string }) {
  return <ChevronRight className={`inline size-[1em] shrink-0 text-brand ${className}`} strokeWidth={2.25} />;
}

function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-1 hover:underline hover:underline-offset-4 ${className}`}>
      {children}
      <Chevron className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

function Wordmark() {
  return (
    <Link href="/preview-v2" className="flex items-center gap-2.5 font-logo leading-none" aria-label="St. Ives Attorneys & Solicitors">
      <AmpersandMark className="h-10 w-auto text-brand" />
      <span className="flex flex-col">
        <span className="text-[1.65rem] tracking-tight text-[#222]">St. Ives</span>
        <span className="mt-1 text-[0.72rem] tracking-[0.08em] text-[#555] uppercase">
          Attorneys <span className="text-brand">|</span> Solicitors
        </span>
      </span>
    </Link>
  );
}

function RedBarHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 font-[inherit] text-[1.75rem] font-normal tracking-normal">
      <span className="h-7 w-1 bg-brand" />
      {children}
    </h2>
  );
}

export default function PreviewV2() {
  return (
    <div id="top" className={`${sans.className} ${ink} bg-white`}>
      {/* Preview badge for the client */}
      <div className="fixed right-4 bottom-4 z-50 bg-[#333] px-3 py-1.5 text-xs tracking-wide text-white shadow-lg">
        Design preview · Option 2
      </div>

      {/* ── Utility bar ─────────────────────────────── */}
      <div className="bg-black text-[0.8rem] text-white">
        <div className="mx-auto flex max-w-[1240px] items-stretch justify-between px-4 sm:px-6">
          <nav className="hidden items-center gap-0 md:flex">
            {["Litigation", "NRI Services", "Advisory"].map((t, i) => (
              <a
                key={t}
                href={`/practice-areas#${["litigation", "nri", "advisory"][i]}`}
                className={`border-r border-white/25 px-3 py-2.5 first:pl-0 last:border-0 ${i === 0 ? "font-semibold" : "text-white/85 hover:text-white"}`}
              >
                {t}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-stretch">
            <a href={contact.phoneHref} className="flex items-center gap-1.5 px-4 text-white/85 hover:text-white">
              <Phone className="size-3.5" /> {contact.phoneDisplay}
            </a>
            <Link href="/contact" className="flex items-center bg-brand px-5 font-medium hover:bg-[#b5001a]">
              Speak With Us
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main navigation ─────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-[#d7d8d6] bg-white">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-4 py-3 sm:px-6">
          <Wordmark />
          <nav className="hidden items-stretch lg:flex">
            {navItems.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                className="group border-l border-[#e5e5e5] px-5 py-1.5 first:border-0"
              >
                <span className="block text-[1.05rem] group-hover:text-brand">{n.label}</span>
                <span className="block text-[0.75rem] text-[#767676]">{n.sub}</span>
              </Link>
            ))}
          </nav>
          <details className="relative lg:hidden">
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center border border-[#d7d8d6]">
              <Menu className="size-5" />
              <span className="sr-only">Menu</span>
            </summary>
            <nav className="absolute right-0 mt-2 w-64 border border-[#d7d8d6] bg-white shadow-lg">
              {navItems.map((n) => (
                <Link key={n.label} href={n.href} className="block border-b border-[#eee] px-4 py-3 last:border-0">
                  <span className="block">{n.label}</span>
                  <span className="block text-xs text-[#767676]">{n.sub}</span>
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </header>

      <main>
        {/* ── Hero ─────────────────────────────────── */}
        <section className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid lg:grid-cols-[0.9fr_1.6fr]">
            <div className="flex flex-col justify-center py-12 lg:py-20 lg:pr-12">
              <h1 className="font-[inherit] text-[2.4rem] leading-[1.15] font-normal tracking-normal sm:text-[2.75rem]">
                Counsel you can
                <br /> rely on
              </h1>
              <p className="mt-5 max-w-[40ch] text-[1.05rem] leading-relaxed">
                A distinguished team of advocates at the Madras High Court — from Trial Courts to the
                Supreme Court of India.
              </p>
              <div className="mt-7">
                <Link href="/about" className="inline-block bg-brand px-5 py-3 text-white hover:bg-[#b5001a]">
                  Know more
                </Link>
              </div>
            </div>
            <div className="relative h-[280px] sm:h-[380px] lg:h-[460px]">
              <Image
                src="/images/hero-office.jpg"
                alt="Modern office building against a blue sky"
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>

          {/* Cards overlapping the bottom of the photo */}
          <div className="relative z-10 grid gap-5 md:-mt-24 md:grid-cols-2 lg:-mt-16">
            {[
              {
                title: "Litigation",
                body: "Civil, Corporate, Criminal, Bail and Divorce matters — from Trial Courts to the Supreme Court of India.",
                href: "/practice-areas#litigation",
              },
              {
                title: "Specialized NRI Services",
                body: "Foreign court matters and matrimonial disputes, bridging the gap between international residency and Indian law.",
                href: "/practice-areas#nri",
              },
            ].map((c) => (
              <div key={c.title} className="border border-[#d7d8d6] bg-white p-6 sm:p-7">
                <h2 className="font-[inherit] text-[1.75rem] font-normal tracking-normal">{c.title}</h2>
                <p className="mt-3 max-w-[52ch] leading-relaxed">{c.body}</p>
                <TextLink href={c.href} className="mt-5 text-[1.05rem]">
                  Learn more
                </TextLink>
              </div>
            ))}
          </div>
        </section>

        {/* ── Notice ───────────────────────────────── */}
        <section className="mx-auto mt-10 max-w-[1240px] px-4 sm:px-6">
          <div className="flex gap-3 border border-[#9fb6cd] bg-[#eef3f8] px-5 py-4 text-[0.95rem]">
            <Info className="mt-0.5 size-5 shrink-0 text-[#305a85]" />
            <p>
              As per the rules of the Bar Council of India, this website is for information only and
              does not amount to advertising or solicitation.
            </p>
          </div>
        </section>

        {/* ── Quick links ──────────────────────────── */}
        <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((q) => (
              <li key={q.label}>
                <TextLink href={q.href} className="text-[1.35rem] font-light">
                  {q.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Three tiles ──────────────────────────── */}
        <section className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                img: "/images/raj-munuswamy.jpg",
                pos: "object-[50%_25%]",
                alt: "Adv. Raj Munuswamy",
                title: "Meet our Managing Partner",
                body: "Adv. Raj Munuswamy — over 30 years across military service, global corporate finance and law.",
                href: "/people",
              },
              {
                img: null,
                pos: "",
                alt: "St. Ives Attorneys & Solicitors",
                title: "About the firm",
                body: "Guided by principles of integrity and absolute confidentiality, we serve as trusted advisors.",
                href: "/about",
              },
              {
                img: "/images/hero-office.jpg",
                pos: "object-[50%_70%]",
                alt: "Office building facade",
                title: "Our Advisory Services",
                body: "Tailored guidance across tax, compliance, and strategic planning.",
                href: "/practice-areas#advisory",
              },
            ].map((t) => (
              <Link key={t.title} href={t.href} className="group flex flex-col border border-[#d7d8d6]">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#ededed]">
                  {t.img ? (
                    <Image src={t.img} alt={t.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className={`object-cover ${t.pos} transition-transform duration-500 group-hover:scale-[1.03]`} />
                  ) : (
                    <div className="flex h-full items-center justify-center gap-4 font-logo">
                      <AmpersandMark className="h-20 w-auto text-brand transition-transform duration-500 group-hover:-rotate-6" />
                      <span className="text-[2rem] leading-none text-[#222]">St. Ives</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 p-6">
                  <h3 className="flex items-center gap-1 font-[inherit] text-[1.5rem] font-normal tracking-normal group-hover:underline group-hover:underline-offset-4">
                    {t.title} <Chevron />
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed">{t.body}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── How we can help ──────────────────────── */}
        <section className="mx-auto max-w-[1240px] px-4 pt-16 pb-4 sm:px-6">
          <h2 className="font-[inherit] text-[1.75rem] font-normal tracking-normal">How we can help</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {practiceGroups.map((g) => (
              <div key={g.slug}>
                <h3 className="font-[inherit] text-[1.25rem] font-normal tracking-normal">{g.title}</h3>
                <ul className="mt-3 space-y-2 text-[0.95rem]">
                  {g.practices.map((p) => (
                    <li key={p.slug}>
                      <TextLink href={`/practice-areas#${p.slug}`}>{p.title}</TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── Where we appear ──────────────────────── */}
        <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
          <RedBarHeading>Where we appear</RedBarHeading>
          <ul className="mt-8 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {forums.map((f) => (
              <li key={f.value} className="flex items-start gap-3 border-b border-[#e5e5e5] pb-5">
                <Landmark className="mt-1 size-5 shrink-0 text-[#555]" strokeWidth={1.5} />
                <span>
                  <span className="block text-[1.15rem]">{f.value}</span>
                  <span className="block text-sm text-[#767676]">{f.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Quote callout ────────────────────────── */}
        <section className="bg-[#ededed]">
          <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-[200px_1fr]">
            <AmpersandMark className="mx-auto h-28 w-auto text-brand md:mx-0" />
            <div>
              <p className="font-[inherit] text-[1.6rem] leading-snug font-light">
                &ldquo;Fear not, I will help you and uphold you with justice.&rdquo;
              </p>
              <p className="mt-3 text-sm tracking-wide text-[#767676]">Isaiah 41:10</p>
            </div>
          </div>
        </section>

        {/* ── Back to top / connect ───────────────── */}
        <section className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <a href="#top" className="mt-8 inline-flex items-center gap-1.5 text-sm hover:underline">
            Back to top <ArrowUp className="size-3.5" />
          </a>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#d7d8d6] py-8">
            <div>
              <TextLink href="/contact" className="text-[1.25rem]">
                Speak with our team
              </TextLink>
              <p className="mt-1 text-sm">Confidential consultations with our Managing Partner.</p>
            </div>
            <Link href="/contact" className="bg-brand px-5 py-3 text-white hover:bg-[#b5001a]">
              Get in touch
            </Link>
          </div>
        </section>
      </main>

      {/* ── Contact strip ──────────────────────────── */}
      <footer>
        <div className="bg-[#404040] text-white">
          <div className="mx-auto grid max-w-[1240px] gap-px px-4 py-8 sm:px-6 md:grid-cols-4">
            {[
              { icon: Phone, title: "Call us", body: contact.phoneDisplay, href: contact.phoneHref },
              { icon: Mail, title: "Email us", body: contact.email, href: contact.emailHref },
              { icon: MapPin, title: "Visit our office", body: "Egattur, Chennai 600130", href: "/contact" },
              { icon: Scale, title: "About the firm", body: "Advocates, Madras High Court", href: "/about" },
            ].map((c) => (
              <a key={c.title} href={c.href} className="group flex gap-3 border-white/20 py-3 md:border-l md:px-6 md:first:border-0 md:first:pl-0">
                <c.icon className="mt-0.5 size-5 shrink-0 text-white/80" strokeWidth={1.5} />
                <span>
                  <span className="block font-medium">{c.title}</span>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm text-white/80 group-hover:underline">
                    {c.body} <ChevronRight className="size-3.5" />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="bg-black text-[0.8rem] text-white/85">
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4 px-4 py-6 sm:px-6">
            <nav className="flex flex-wrap gap-x-4 gap-y-2">
              {[
                ["About Us", "/about"],
                ["Expertise", "/practice-areas"],
                ["Leadership", "/people"],
                ["Contact Us", "/contact"],
              ].map(([l, h]) => (
                <Link key={l} href={h} className="hover:underline">
                  {l}
                </Link>
              ))}
            </nav>
            <p className="max-w-[60ch] text-right">
              © {new Date().getFullYear()} St. Ives Attorneys &amp; Solicitors, Chennai. Nothing on this
              site is legal advice or creates an advocate-client relationship.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
