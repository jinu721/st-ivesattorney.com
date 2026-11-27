import { ShieldCheck, Target, Layers } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity & Confidentiality",
    body: "Every engagement is guided by absolute confidentiality — the foundation of trust with Corporates and High-Net-Worth Individuals alike.",
  },
  {
    icon: Target,
    title: "Strategic, Solution-Based",
    body: "Whether through adversarial proceedings or mediation, our approach vigorously protects client interests with a disciplined, results-driven strategy.",
  },
  {
    icon: Layers,
    title: "Multidisciplinary Experience",
    body: "A practice shaped by military service, global corporate finance and legal counsel — bringing a broader lens to banking, tax and dispute matters.",
  },
];

export function AboutValues() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-primary uppercase">
          <span className="h-px w-5 bg-primary" />
          Our Approach
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {values.map((value) => (
            <div key={value.title}>
              <div className="mb-5 flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <value.icon className="size-5" strokeWidth={1.6} />
              </div>
              <h3 className="font-heading text-lg">{value.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
