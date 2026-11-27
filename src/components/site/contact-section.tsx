"use client";

import { useState, type FormEvent } from "react";
import { Copy, Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { officeDetails } from "@/lib/site-data";

function ContactRow({
  label,
  value,
  copy,
  href,
}: {
  label: string;
  value: string;
  copy: boolean;
  href?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // clipboard unavailable — value is already shown as plain text
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="flex items-center justify-between gap-3 border-t border-border py-3.5 first:border-t-0 first:pt-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex min-w-0 items-center gap-2">
        {href ? (
          <a href={href} className="truncate font-mono text-sm hover:text-primary">
            {value}
          </a>
        ) : (
          <span className="truncate font-mono text-sm">{value}</span>
        )}
        {copy && (
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${label.toLowerCase()}`}
            className="shrink-0 rounded-md border border-border p-1.5 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
}

export function ContactSection() {
  const [status, setStatus] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Message received. We'll follow up within one business day.");
    e.currentTarget.reset();
  }

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-primary uppercase">
          <span className="h-px w-5 bg-primary" />
          Contact
        </div>
        <h2 className="mb-12 text-3xl sm:text-4xl">
          Tell us what you&apos;re working on.
        </h2>

        <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr]">
          <div className="h-fit rounded-xl border border-border/60 bg-card p-6 shadow-[0_1px_2px_rgba(16,21,31,0.04)]">
            <div className="mb-1 h-0.5 w-10 rounded-full bg-gold" />
            <h3 className="mt-4 font-heading text-lg">Chennai Office</h3>
            <div className="mt-2">
              {officeDetails.map((detail) => (
                <ContactRow key={detail.label} {...detail} />
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                Name
              </label>
              <Input id="c-name" required />
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                Email
              </label>
              <Input id="c-email" type="email" required />
            </div>
            <div>
              <label htmlFor="c-msg" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                What&apos;s the matter about?
              </label>
              <Textarea id="c-msg" required className="min-h-[120px]" />
            </div>
            <Button type="submit" className="self-start">
              Send Message
              <Send className="size-4" />
            </Button>
            <p className="h-5 text-sm text-primary">{status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
