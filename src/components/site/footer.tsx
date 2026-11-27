import Link from "next/link";
import { Scale } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Scale className="size-4 text-gold" strokeWidth={1.6} />
            <span className="font-heading text-base">St. Ives Attorneys</span>
          </div>
          <p className="max-w-[28ch] text-sm text-ink-foreground/60">
            Advocates &amp; Solicitors practicing at the Madras High Court,
            Chennai.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-mono text-xs tracking-[0.08em] text-ink-foreground/45 uppercase">
            Firm
          </h4>
          <ul className="flex flex-col gap-2 text-sm text-ink-foreground/70">
            <li><Link href="/about" className="hover:text-gold">About</Link></li>
            <li><Link href="/people" className="hover:text-gold">Leadership</Link></li>
            <li><Link href="/practice-areas" className="hover:text-gold">Practice Areas</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-mono text-xs tracking-[0.08em] text-ink-foreground/45 uppercase">
            Practice Areas
          </h4>
          <ul className="flex flex-col gap-2 text-sm text-ink-foreground/70">
            <li><Link href="/practice-areas" className="hover:text-gold">Litigation</Link></li>
            <li><Link href="/practice-areas" className="hover:text-gold">NRI Services</Link></li>
            <li><Link href="/practice-areas" className="hover:text-gold">Corporate Advisory</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-mono text-xs tracking-[0.08em] text-ink-foreground/45 uppercase">
            Contact
          </h4>
          <ul className="flex flex-col gap-2 text-sm text-ink-foreground/70">
            <li><Link href="/contact" className="hover:text-gold">Contact Us</Link></li>
            <li>A2701, Seawood, Hiranandani, Egattur</li>
            <li>Chennai 600130, Tamil Nadu, India</li>
            <li><a href="tel:+918939065061" className="hover:text-gold">+91 8939 065061</a></li>
            <li><a href="mailto:rajms27@outlook.com" className="hover:text-gold">rajms27@outlook.com</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <p className="border-t border-ink-foreground/10 pt-5 text-xs text-ink-foreground/45">
          As per the rules of the Bar Council of India, advocates are not
          permitted to advertise or solicit work. This website is intended
          solely for providing information and is not an advertisement or
          solicitation. Nothing on this site is legal advice, and no
          lawyer-client relationship is created by accessing it or by
          submitting an enquiry.
        </p>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 border-t border-ink-foreground/10 px-4 py-5 text-xs text-ink-foreground/45 sm:px-6">
        <span>© 2026 St. Ives Attorneys &amp; Solicitors</span>
        <span>Chennai, Tamil Nadu, India</span>
      </div>
    </footer>
  );
}
