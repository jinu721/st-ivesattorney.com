export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/people", label: "Leadership" },
  { href: "/contact", label: "Contact" },
] as const;

export type PracticeGroup = {
  title: string;
  icon: "litigation" | "nri" | "advisory";
  items: string[];
};

export const practiceGroups: PracticeGroup[] = [
  {
    title: "Litigation Practice",
    icon: "litigation",
    items: [
      "Civil Advocacy — property & contractual disputes",
      "Corporate Advocacy — startups to established corporations",
      "Criminal Advocacy — defense & reputation protection",
      "Defense Advocacy — strategic, client-focused representation",
      "Bail Matters — time-sensitive, efficient resolution",
      "Divorce & Matrimonial Disputes",
    ],
  },
  {
    title: "Specialized NRI Services",
    icon: "nri",
    items: [
      "Foreign Court Matters — cross-border, dual-jurisdiction litigation",
      "NRI Matrimonial Disputes — annulment, custody & divorce",
      "Maintenance Applications — filing & defending",
    ],
  },
  {
    title: "Corporate Advisory",
    icon: "advisory",
    items: [
      "Risk & Compliance — tax and regulatory requirements",
      "Strategic & Operational Planning",
      "Regulatory Governance — internal controls & corporate governance",
      "Defense & Response Strategy — ED, GST & Customs investigations",
    ],
  },
];

export const leadership = {
  initials: "RM",
  name: "Adv. Raj Munuswamy",
  role: "Managing Partner",
  credentials: ["LL.B.", "MBA (Finance)", "MA (Economics)", "B.Com"],
  focus: "Banking Regulation, Taxation (GST), Corporate Law & Finance Disputes",
  bio: [
    "An accomplished Advocate at the Madras High Court, Raj brings a multidisciplinary approach built on more than 30 years across military service, global corporate finance, and legal practice.",
    "A veteran of the Indian Army (Operation Vijay), his practice is defined by integrity and strategic foresight. He has managed complex service delivery and dispute resolution for institutions including HSBC, Citi, Morgan Stanley and State Street Bank.",
    "His academic foundation — LL.B., MBA (Finance), MA (Economics) and B.Com — enables nuanced advisory across banking regulation, GST taxation, corporate law and finance-related dispute resolution, from Trial Court to the Supreme Court of India.",
  ],
  highlights: [
    "Veteran, Indian Army (Operation Vijay)",
    "Former counsel to HSBC, Citi, Morgan Stanley & State Street Bank",
    "Practices from Trial Court to the Supreme Court of India",
    "Criminal & civil litigation, disciplined and results-driven",
  ],
};

export const forums = [
  { value: "Madras High Court", label: "Primary forum" },
  { value: "Supreme Court of India", label: "Apex court matters" },
  { value: "NCLT", label: "Specialized tribunal" },
  { value: "Trial Courts", label: "Across jurisdictions" },
];

export const officeDetails = [
  {
    label: "Address",
    value: "A2701, Seawood, Hiranandani, Egattur, Chennai 600130, Tamil Nadu, India",
    copy: false,
  },
  { label: "Phone", value: "+91 8939 065061", copy: true, href: "tel:+918939065061" },
  { label: "Email", value: "rajms27@outlook.com", copy: true, href: "mailto:rajms27@outlook.com" },
] as const;
