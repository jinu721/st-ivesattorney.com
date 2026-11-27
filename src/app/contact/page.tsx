import type { Metadata } from "next";
import { ContactSection } from "@/components/site/contact-section";

export const metadata: Metadata = {
  title: "Contact | St. Ives Attorneys & Solicitors",
  description: "Get in touch with St. Ives Attorneys & Solicitors, Chennai.",
};

export default function ContactPage() {
  return <ContactSection />;
}
