"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const fieldClass =
  "h-12 rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:border-brand focus-visible:ring-0";

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium tracking-[0.15em] text-muted-foreground uppercase">
        {label}
        {required && <span className="text-brand"> *</span>}
      </label>
      {children}
    </div>
  );
}

/** Enquiry form shared by the contact page and the "Speak With Us" modal. */
export function ContactForm({ idPrefix = "c", compact = false }: { idPrefix?: string; compact?: boolean }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend is wired up yet — confirm locally.
    setSent(true);
    e.currentTarget.reset();
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-paper p-8">
        <CircleCheck className="size-8 text-brand" strokeWidth={1.5} />
        <p className="font-heading text-2xl">Thank you — your message has been received.</p>
        <p className="text-muted-foreground">Our team will get back to you.</p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  const id = (name: string) => `${idPrefix}-${name}`;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7">
      <div className={compact ? "grid gap-7" : "grid gap-7 sm:grid-cols-2"}>
        <Field id={id("name")} label="Full name" required>
          <Input id={id("name")} name="name" required autoComplete="name" className={fieldClass} />
        </Field>
        <Field id={id("email")} label="Email address" required>
          <Input id={id("email")} name="email" type="email" required autoComplete="email" className={fieldClass} />
        </Field>
        {!compact && (
          <>
            <Field id={id("phone")} label="Phone number">
              <Input id={id("phone")} name="phone" type="tel" autoComplete="tel" className={fieldClass} />
            </Field>
            <Field id={id("org")} label="Organisation">
              <Input id={id("org")} name="organisation" autoComplete="organization" className={fieldClass} />
            </Field>
          </>
        )}
      </div>
      <Field id={id("msg")} label="How can we help?" required>
        <Textarea
          id={id("msg")}
          name="message"
          required
          className={`${fieldClass} min-h-[120px] resize-y py-3`}
        />
      </Field>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Submitting this form does not create an advocate-client relationship. Please do not send
        confidential information until we have confirmed we can act for you.
      </p>
      <Button type="submit" variant="brand" size="lg" className="self-start">
        Send Message <ArrowUpRight />
      </Button>
    </form>
  );
}
