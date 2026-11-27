import { ArrowUpRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/site/contact-modal";
import { Reveal } from "@/components/site/reveal";
import { contact } from "@/lib/site-data";

export function CtaBand() {
  return (
    <section className="bg-brand text-white">
      <Reveal className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-4 py-16 sm:px-8 sm:py-20">
        <div>
          <h2 className="text-4xl leading-tight sm:text-6xl">Have a legal matter to discuss?</h2>
          <p className="mt-4 max-w-[52ch] text-white/85">
            Speak directly with our Managing Partner — in complete confidence.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline-light" size="lg">
            <a href={contact.phoneHref}>
              <Phone /> {contact.phoneDisplay}
            </a>
          </Button>
          <ContactModal
            trigger={
              <Button variant="light" size="lg" className="hover:bg-ink">
                Get in Touch <ArrowUpRight />
              </Button>
            }
          />
        </div>
      </Reveal>
    </section>
  );
}
