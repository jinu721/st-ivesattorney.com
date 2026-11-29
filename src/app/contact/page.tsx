import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { ContactSection } from "@/components/site/contact-section";

export const metadata: Metadata = {
  title: "Contact Us | St. Ives Attorneys & Solicitors",
  description: "Get in touch with St. Ives Attorneys & Solicitors, Chennai.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        crumb="Contact Us"
        title="Get in touch with us"
        intro="Speak with our team in complete confidence."
        imagePosition="object-[50%_60%]"
      />
      <ContactSection />
    </>
  );
}
