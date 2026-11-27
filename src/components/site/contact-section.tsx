import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/site-data";
import { ContactForm } from "@/components/site/contact-form";
import { Eyebrow } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";

export function ContactSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="bg-ink p-8 text-white sm:p-10">
            <Eyebrow light>Our office</Eyebrow>
            <h2 className="text-4xl">Chennai</h2>
            <ul className="mt-10 flex flex-col divide-y divide-white/10">
              <li className="flex gap-4 pb-6">
                <MapPin className="mt-1 size-5 shrink-0 text-brand" />
                <address className="leading-relaxed text-white/80 not-italic">
                  {contact.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
              </li>
              <li className="py-6">
                <a href={contact.phoneHref} className="flex gap-4 text-white/80 transition-colors hover:text-white">
                  <Phone className="mt-0.5 size-5 shrink-0 text-brand" />
                  <span className="tabular-nums">{contact.phoneDisplay}</span>
                </a>
              </li>
              <li className="pt-6">
                <a href={contact.emailHref} className="flex gap-4 text-white/80 transition-colors hover:text-white">
                  <Mail className="mt-0.5 size-5 shrink-0 text-brand" />
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
          <iframe
            title="Map showing the St. Ives office in Egattur, Chennai"
            src="https://www.google.com/maps?q=Hiranandani+Seawood+Egattur+Chennai&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-64 w-full border-0 grayscale"
          />
        </Reveal>

        <Reveal delay={120}>
          <Eyebrow>Send an enquiry</Eyebrow>
          <h2 className="mb-10 text-4xl leading-tight sm:text-5xl">Tell us about your matter</h2>
          <ContactForm idPrefix="c" />
        </Reveal>
      </div>
    </section>
  );
}
