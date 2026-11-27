import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import { DisclaimerGate } from "@/components/site/disclaimer-gate";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "St. Ives Attorneys & Solicitors",
  description:
    "St. Ives Attorneys & Solicitors — advocates practicing at the Madras High Court, representing Corporates and High-Net-Worth Individuals in Civil, Criminal, Corporate, Tax and Family Law.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <DisclaimerGate />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
