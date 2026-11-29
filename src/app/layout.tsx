import type { Metadata, Viewport } from "next";
import { Geist_Mono, Hanken_Grotesk, Tinos } from "next/font/google";
import { DisclaimerGate } from "@/components/site/disclaimer-gate";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import "./globals.css";

// Hanken Grotesk: a calm, neutral grotesque used for all headings and text.
const hanken = Hanken_Grotesk({
  variable: "--typeface-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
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
      className={`${hanken.variable} ${tinos.variable} ${geistMono.variable} h-full antialiased`}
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
