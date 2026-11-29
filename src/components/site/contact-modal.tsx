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
                        <DialogTitle className="text-[1.9rem] font-normal">Speak With Us</DialogTitle>
            <DialogDescription className="text-left">
              Tell us briefly about your matter and our team will get back to you.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-line py-4 text-sm">
            <a href={contact.phoneHref} className="flex items-center gap-2 hover:underline">
              <Phone className="size-4 text-brand" /> {contact.phoneDisplay}
            </a>
            <a href={contact.emailHref} className="flex items-center gap-2 hover:underline">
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
