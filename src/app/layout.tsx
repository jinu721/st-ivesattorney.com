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

const siteTitle = "St. Ives Attorneys & Solicitors | Advocates, Madras High Court";
const siteDescription =
  "St. Ives Attorneys & Solicitors — advocates practicing at the Madras High Court, representing Corporates and High-Net-Worth Individuals in Civil, Criminal, Corporate, Tax and Family Law.";

export const metadata: Metadata = {
  metadataBase: new URL("https://stives.glifz.site"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: "St. Ives Attorneys & Solicitors",
    description: siteDescription,
    url: "/",
    siteName: "St. Ives Attorneys & Solicitors",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "St. Ives Attorneys & Solicitors — Advocates, Madras High Court",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "St. Ives Attorneys & Solicitors",
    description: siteDescription,
    images: ["/images/og-image.jpg"],
  },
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
