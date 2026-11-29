import Link from "next/link";
import { ArrowUp, ChevronRight, Mail, MapPin, Phone, Scale } from "lucide-react";
import { contact, navLinks, practiceGroups } from "@/lib/site-data";
import { Logo } from "@/components/site/logo";
import { Container, TextLink } from "@/components/site/ui";

export function Footer() {
  const strip = [
    { icon: Phone, title: "Call us", body: contact.phoneDisplay, href: contact.phoneHref },
    { icon: Mail, title: "Email us", body: contact.email, href: contact.emailHref },
    { icon: MapPin, title: "Visit our office", body: "Egattur, Chennai 600130", href: "/contact" },
    { icon: Scale, title: "About the firm", body: "Advocates, Madras High Court", href: "/about" },
  ];

  return (
    <footer className="mt-auto">
      {/* Back to top + link columns */}
      <Container>
        <a href="#top" className="mt-12 inline-flex items-center gap-1.5 text-sm hover:underline">
          Back to top <ArrowUp className="size-3.5" />
        </a>
        <div className="mt-6 grid gap-10 border-t border-line py-10 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-subtle">
              Advocates &amp; Solicitors practicing at the Madras High Court, Chennai — representing
              Corporates and High-Net-Worth Individuals across India.
            </p>
          </div>
          <div>
            <h3 className="text-[1.15rem]">The Firm</h3>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              <li><TextLink href="/">Home</TextLink></li>
              {navLinks.map((l) => (
                <li key={l.href}><TextLink href={l.href}>{l.label}</TextLink></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[1.15rem]">Our Expertise</h3>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {practiceGroups.map((g) => (
                <li key={g.slug}><TextLink href={`/practice-areas#${g.slug}`}>{g.title}</TextLink></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[1.15rem]">Chennai Office</h3>
            <address className="mt-4 text-[0.95rem] leading-relaxed not-italic">
              {contact.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
        </div>
      </Container>

      {/* Contact strip */}
      <div className="bg-charcoal text-white">
        <Container className="grid gap-px py-7 md:grid-cols-4">
          {strip.map((c) => (
            <a
              key={c.title}
              href={c.href}
              className="group flex gap-3 border-white/20 py-3 md:border-l md:px-6 md:first:border-0 md:first:pl-0"
            >
              <c.icon className="mt-0.5 size-5 shrink-0 text-white/80" strokeWidth={1.5} />
              <span>
                <span className="block font-medium">{c.title}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-sm break-all text-white/80 group-hover:underline">
                  {c.body} <ChevronRight className="size-3.5 shrink-0" />
                </span>
              </span>
            </a>
          ))}
        </Container>
      </div>

      {/* Legal bar */}
      <div className="bg-ink text-[0.8rem] text-white/80">
        <Container className="py-6">
          <p className="leading-relaxed text-white/65">
            As per the rules of the Bar Council of India, advocates are not permitted to advertise or
            solicit work. This website is intended solely for providing information and is not an
            advertisement or solicitation. Nothing on this site is legal advice, and no
            advocate-client relationship is created by accessing it or by submitting an enquiry.
          </p>
          <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-white/15 pt-5">
            <nav className="flex flex-wrap gap-x-4 gap-y-2">
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              ))}
            </nav>
            <span>
              © {new Date().getFullYear()} St. Ives Attorneys &amp; Solicitors · Chennai, Tamil Nadu, India
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
