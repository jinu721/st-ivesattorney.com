"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Copy, Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { officeDetails } from "@/lib/site-data";

function CopyRow({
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
    <div className="flex items-center justify-between gap-3 border-t border-border py-2.5 first:border-t-0 first:pt-0">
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

export function ContactModal({ trigger }: { trigger: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Message received. We'll follow up within one business day.");
    e.currentTarget.reset();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setStatus("");
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="!max-w-xl !w-[calc(100%-2rem)] !max-h-[85vh] flex !flex-col !gap-0 !p-0 overflow-hidden text-left">
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <DialogHeader className="items-start text-left">
            <DialogTitle className="text-xl">
              Tell us what you&apos;re working on.
            </DialogTitle>
            <DialogDescription className="text-left">
              We&apos;ll follow up within one business day — no intake
              queue.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 rounded-xl border border-border/60 bg-card p-4">
            <div className="mb-1 h-0.5 w-8 rounded-full bg-gold" />
            <h3 className="mt-3 font-heading text-sm">Chennai Office</h3>
            <div className="mt-1">
              {officeDetails.map((detail) => (
                <CopyRow key={detail.label} {...detail} />
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div>
              <label htmlFor="m-name" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                Name
              </label>
              <Input id="m-name" required />
            </div>
            <div>
              <label htmlFor="m-email" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                Email
              </label>
              <Input id="m-email" type="email" required />
            </div>
            <div>
              <label htmlFor="m-msg" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                What&apos;s the matter about?
              </label>
              <Textarea id="m-msg" required className="min-h-[100px]" />
            </div>
            <Button type="submit" className="self-start">
              Send Message
              <Send className="size-4" />
            </Button>
            <p className="h-5 text-sm text-primary">{status}</p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
