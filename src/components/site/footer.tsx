import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, navLinks, practiceGroups } from "@/lib/site-data";
import { Logo } from "@/components/site/logo";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-black text-white">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 -bottom-40 -z-10 font-heading text-[34rem] leading-none font-bold text-white/[0.035] select-none"
      >
        &amp;
      </span>

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 py-14">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-[46ch] text-sm leading-relaxed text-white/60">
              Advocates &amp; Solicitors practicing at the Madras High Court, Chennai — representing
              Corporates and High-Net-Worth Individuals across India.
            </p>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="mb-5 font-sans text-base font-medium">The Firm</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/65">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-sans text-base font-medium">Our Expertise</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/65">
              {practiceGroups.map((g) => (
                <li key={g.slug}>
                  <Link href={`/practice-areas#${g.slug}`} className="hover:text-white">{g.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-5 font-sans text-base font-medium">Chennai Office</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/65">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>{contact.addressLines.join(", ")}</span>
              </li>
              <li>
                <a href={contact.phoneHref} className="flex gap-3 hover:text-white">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand" /> {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={contact.emailHref} className="flex gap-3 hover:text-white">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand" /> {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="border-t border-white/10 py-8 text-xs leading-relaxed text-white/45">
          As per the rules of the Bar Council of India, advocates are not permitted to advertise or
          solicit work. This website is intended solely for providing information and is not an
          advertisement or solicitation. Nothing on this site is legal advice, and no advocate-client
          relationship is created by accessing it or by submitting an enquiry.
        </p>

        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-xs tracking-wide text-white/50 uppercase">
          <span>© {new Date().getFullYear()} St. Ives Attorneys &amp; Solicitors</span>
          <span>Chennai · Tamil Nadu · India</span>
        </div>
      </div>
    </footer>
  );
}
