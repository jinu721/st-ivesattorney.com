import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { ContactSection } from "@/components/site/contact-section";

export const metadata: Metadata = {
  title: "Contact Us | St. Ives Attorneys & Solicitors",
  description: "Get in touch with St. Ives Attorneys & Solicitors, Chennai.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact Us"
        title="Get in Touch With Us"
        intro="Speak with our team in complete confidence."
      />
      <ContactSection />
    </>
  );
}
