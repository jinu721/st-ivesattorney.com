import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/site-data";
import { ContactForm } from "@/components/site/contact-form";
import { Card, Container, SectionTitle } from "@/components/site/ui";

export function ContactSection() {
  return (
    <section className="py-14 sm:py-16">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <SectionTitle bar>Our office</SectionTitle>
          <Card>
            <ul className="divide-y divide-line">
              <li className="flex gap-4 p-6">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.75} />
                <div>
                  <p className="font-medium">Chennai</p>
                  <address className="mt-1 leading-relaxed not-italic">
                    {contact.addressLines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </address>
                </div>
              </li>
              <li>
                <a href={contact.phoneHref} className="flex gap-4 p-6 hover:underline">
                  <Phone className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.75} />
                  <span>
                    <span className="block font-medium no-underline">Call us</span>
                    <span className="tabular-nums">{contact.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={contact.emailHref} className="flex gap-4 p-6 hover:underline">
                  <Mail className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.75} />
                  <span>
                    <span className="block font-medium">Email us</span>
                    <span className="break-all">{contact.email}</span>
                  </span>
                </a>
              </li>
            </ul>
          </Card>
          <iframe
            title="Map showing the St. Ives office in Egattur, Chennai"
            src="https://www.google.com/maps?q=Hiranandani+Seawood+Egattur+Chennai&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-5 h-64 w-full border border-line"
          />
        </div>

        <div>
          <SectionTitle bar intro="Tell us briefly about your matter and our team will get back to you.">
            Send an enquiry
          </SectionTitle>
          <Card className="p-6 sm:p-8">
            <ContactForm idPrefix="c" />
          </Card>
        </div>
      </Container>
    </section>
  );
}
