import type { Metadata } from "next";
import { Cormorant_Garamond, Geist_Mono, Manrope } from "next/font/google";
import { DisclaimerGate } from "@/components/site/disclaimer-gate";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import "./globals.css";

const manrope = Manrope({
  variable: "--typeface-body",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--typeface-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "St. Ives Attorneys & Solicitors | Advocates, Madras High Court",
  description:
    "St. Ives Attorneys & Solicitors — advocates practicing at the Madras High Court, representing Corporates and High-Net-Worth Individuals in Civil, Criminal, Corporate, Tax and Family Law.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <DisclaimerGate />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
