// TEMPORARY page for the client to choose the logo ampersand.
// Hidden from search engines; delete this folder once a choice is made.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Caveat_Brush,
  Courgette,
  Kaushan_Script,
  Marck_Script,
  Satisfy,
  Yellowtail,
} from "next/font/google";
import { AmpersandMark } from "@/components/site/ampersand-mark";

export const metadata: Metadata = {
  title: "Logo Options | St. Ives Attorneys & Solicitors",
  robots: { index: false, follow: false },
};

const marck = Marck_Script({ weight: "400", subsets: ["latin"] });
const kaushan = Kaushan_Script({ weight: "400", subsets: ["latin"] });
const caveatBrush = Caveat_Brush({ weight: "400", subsets: ["latin"] });
const yellowtail = Yellowtail({ weight: "400", subsets: ["latin"] });
const courgette = Courgette({ weight: "400", subsets: ["latin"] });
const satisfy = Satisfy({ weight: "400", subsets: ["latin"] });

type Option = {
  name: string;
  note: string;
  recommended?: boolean;
  /** Renders the ampersand at a given height class. */
  amp: (size: "logo" | "large") => ReactNode;
};

function fontAmp(className: string) {
  return function FontAmpersand(size: "logo" | "large") {
    return (
      <span
        className={`${className} block leading-none text-brand ${size === "logo" ? "text-[3rem]" : "text-[7rem]"}`}
      >
        &amp;
      </span>
    );
  };
}

const options: Option[] = [
  {
    name: "Your supplied mark",
    note: "Traced from the artwork you sent (Mistral). An exact match to your brand.",
    recommended: true,
    amp: (size) => (
      <AmpersandMark className={`w-auto text-brand ${size === "logo" ? "h-10" : "h-28"}`} />
    ),
  },
  { name: "Marck Script", note: "Casual, upright pen script — the closest free font to Mistral.", amp: fontAmp(marck.className) },
  { name: "Kaushan Script", note: "Brushier, with bolder strokes.", amp: fontAmp(kaushan.className) },
  { name: "Caveat Brush", note: "Marker-style and informal.", amp: fontAmp(caveatBrush.className) },
  { name: "Courgette", note: "Rounder and more legible.", amp: fontAmp(courgette.className) },
  { name: "Yellowtail", note: "Slanted, retro script.", amp: fontAmp(yellowtail.className) },
  { name: "Satisfy", note: "Smooth, connected script.", amp: fontAmp(satisfy.className) },
  { name: "Classic serif", note: "Plain Times-style ampersand, as in the original presentation.", amp: fontAmp("font-logo font-bold") },
];

function Wordmark({ amp, dark = false }: { amp: ReactNode; dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 font-logo leading-none">
      {amp}
      <span className="flex items-baseline gap-2">
        <span className={`text-[1.9rem] tracking-tight ${dark ? "text-white" : "text-foreground"}`}>
          St. Ives
        </span>
        <span className={`hidden text-[1rem] whitespace-nowrap sm:inline ${dark ? "text-white/75" : "text-foreground/70"}`}>
          Attorneys <span className="text-brand">|</span> Solicitors
        </span>
      </span>
    </span>
  );
}

export default function LogoPreview() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-36 pb-24 sm:px-8">
      <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
        For review
      </p>
      <h1 className="mt-3 text-5xl">Logo ampersand options</h1>
      <p className="mt-4 max-w-[64ch] leading-relaxed text-muted-foreground">
        Each option shows the full logo on a light and a dark background, with the ampersand
        enlarged on the right. Only the &ldquo;&amp;&rdquo; changes; the rest of the logo stays the
        same. Please reply with the number of the option you prefer.
      </p>

      <ol className="mt-12 grid gap-5">
        {options.map((o, i) => (
          <li
            key={o.name}
            className={`grid items-center gap-6 border p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr_160px] ${
              o.recommended ? "border-brand ring-1 ring-brand" : "border-border"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-heading text-3xl font-semibold text-brand">{i + 1}</span>
                <h2 className="text-2xl">{o.name}</h2>
                {o.recommended && (
                  <span className="bg-brand px-2.5 py-1 text-[0.7rem] font-medium tracking-[0.15em] text-white uppercase">
                    Recommended
                  </span>
                )}
              </div>
              <p className="mt-2 mb-6 text-sm text-muted-foreground">{o.note}</p>
              <Wordmark amp={o.amp("logo")} />
            </div>
            <div className="bg-ink p-6 sm:p-8">
              <Wordmark amp={o.amp("logo")} dark />
            </div>
            <div className="flex justify-center">{o.amp("large")}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
