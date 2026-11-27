import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/site/contact-modal";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-ink-foreground sm:py-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 70% at 10% 50%, color-mix(in oklch, var(--primary), transparent 85%), transparent)",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <div>
          <h2 className="text-xl sm:text-2xl">
            Have a legal matter to discuss?
          </h2>
          <p className="mt-2 max-w-[48ch] text-sm text-ink-foreground/65">
            Speak directly with our Managing Partner — confidentially, and at
            no cost for an initial consultation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="tel:+918939065061"
            className="inline-flex items-center gap-2 rounded-md border border-ink-foreground/20 px-4 py-2 text-sm text-ink-foreground transition-colors hover:bg-ink-foreground/10"
          >
            <Phone className="size-4" />
            +91 8939 065061
          </a>
          <ContactModal trigger={<Button>Schedule a Consultation</Button>} />
        </div>
      </div>
    </section>
  );
}
