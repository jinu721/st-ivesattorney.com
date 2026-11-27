"use client";

import { useState, type ReactNode } from "react";
import { Mail, Phone } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ContactForm } from "@/components/site/contact-form";
import { contact } from "@/lib/site-data";

export function ContactModal({ trigger }: { trigger: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="!max-w-xl !w-[calc(100%-2rem)] !max-h-[88vh] flex !flex-col !gap-0 overflow-hidden !rounded-none !p-0 text-left">
        <div className="flex-1 overflow-y-auto p-7 sm:p-10">
          <DialogHeader className="items-start text-left">
            <span className="mb-2 h-px w-10 bg-brand" />
            <DialogTitle className="font-heading text-3xl font-medium">Speak With Us</DialogTitle>
            <DialogDescription className="text-left">
              Tell us briefly about your matter and our team will get back to you.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-border py-4 text-sm">
            <a href={contact.phoneHref} className="flex items-center gap-2 hover:text-brand">
              <Phone className="size-4 text-brand" /> {contact.phoneDisplay}
            </a>
            <a href={contact.emailHref} className="flex items-center gap-2 hover:text-brand">
              <Mail className="size-4 text-brand" /> {contact.email}
            </a>
          </div>

          <div className="mt-8">
            <ContactForm idPrefix="m" compact />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
