import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist_Mono, Manrope, Tinos } from "next/font/google";
import { DisclaimerGate } from "@/components/site/disclaimer-gate";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { HideOn } from "@/components/site/hide-on";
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

// Logo wordmark: Tinos is a free Times New Roman clone, matching the firm's deck.
const tinos = Tinos({
  variable: "--typeface-logo",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = "St. Ives Attorneys & Solicitors | Advocates, Madras High Court";
const siteDescription =
  "St. Ives Attorneys & Solicitors — advocates practicing at the Madras High Court, representing Corporates and High-Net-Worth Individuals in Civil, Criminal, Corporate, Tax and Family Law.";

// Opt out of Android Chrome's automatic dark mode, which was inverting
// the white hero card and turning the red ampersand pink.
export const viewport: Viewport = {
  colorScheme: "only light",
};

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
      className={`${manrope.variable} ${cormorant.variable} ${tinos.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <DisclaimerGate />
        <HideOn prefixes={["/preview-v2"]}>
          <Header />
        </HideOn>
        <main className="flex-1">{children}</main>
        <HideOn prefixes={["/preview-v2"]}>
          <Footer />
        </HideOn>
      </body>
    </html>
  );
}
