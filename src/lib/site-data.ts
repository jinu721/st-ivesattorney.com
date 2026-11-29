export const navLinks = [
  { href: "/about", label: "About Us", sub: "Who we are" },
  { href: "/practice-areas", label: "Expertise", sub: "Litigation, NRI & advisory" },
  { href: "/people", label: "Leadership", sub: "Managing Partner" },
  { href: "/contact", label: "Contact Us", sub: "Chennai office" },
] as const;

export const contact = {
  phoneDisplay: "+91 8939 065061",
  phoneHref: "tel:+918939065061",
  email: "rajms27@outlook.com",
  emailHref: "mailto:rajms27@outlook.com",
  addressLines: [
    "A2701, Seawood, Hiranandani",
    "Egattur, Chennai 600130",
    "Tamil Nadu, India",
  ],
};

export type PracticeIcon =
  | "civil"
  | "corporate"
  | "criminal"
  | "defense"
  | "bail"
  | "divorce"
  | "foreign"
  | "nri"
  | "risk"
  | "planning"
  | "governance"
  | "response";

export type Practice = {
  slug: string;
  title: string;
  icon: PracticeIcon;
  summary: string;
  body: string;
};

export type PracticeGroup = {
  slug: string;
  title: string;
  intro: string;
  practices: Practice[];
};

// Copy taken from the firm's own deck (St Ives.pptx).
export const practiceGroups: PracticeGroup[] = [
  {
    slug: "litigation",
    title: "Litigation",
    intro:
      "Representation across all Civil and Criminal jurisdictions — from Trial Courts and specialized Tribunals to the Supreme Court of India.",
    practices: [
      {
        slug: "civil",
        title: "Civil Advocate/Lawyer",
        icon: "civil",
        summary: "Property disputes, contractual disagreements and civil rights matters.",
        body: "From property disputes and contractual disagreements to civil rights matters, our team is committed to delivering effective legal solutions. We represent your interests vigorously to achieve a fair and just resolution.",
      },
      {
        slug: "corporate",
        title: "Corporate Advocate/Lawyer",
        icon: "corporate",
        summary: "Tailored counsel for startups and established corporations alike.",
        body: "Whether you are a startup seeking expert counsel or an established corporation requiring sophisticated legal support, we provide tailored, results-driven services to help your business thrive in a complex regulatory environment.",
      },
      {
        slug: "criminal",
        title: "Criminal Advocate/Lawyer",
        icon: "criminal",
        summary: "A dedicated defense when your freedom and reputation are on the line.",
        body: "When your freedom and reputation are on the line, you need a dedicated defense. Our criminal lawyers are committed to safeguarding your rights, providing high-level representation, and building a robust defense tailored to your case.",
      },
      {
        slug: "defense",
        title: "Defense Advocate/Lawyer",
        icon: "defense",
        summary: "Fairness and the protection of your legal rights, first.",
        body: "Our experienced advocates prioritize fairness and the protection of your legal rights. We specialize in solving complex legal challenges through a combination of strategic thinking and a client-focused, approachable manner.",
      },
      {
        slug: "bail",
        title: "Bail Advocate/Lawyer",
        icon: "bail",
        summary: "Time is of the essence — quick, favourable results.",
        body: "Time is of the essence in bail matters. Our team specializes in navigating the complexities of the legal system to secure quick and favourable results. We have a history of success in resolving bail-related issues efficiently.",
      },
      {
        slug: "divorce",
        title: "Divorce Advocate/Lawyer",
        icon: "divorce",
        summary: "Compassionate support and expert guidance through difficult transitions.",
        body: "Navigating a divorce is never easy, but our seasoned legal team is here to provide the compassionate support and expert guidance you need. With a proven track record of success, we focus on securing your interests to ensure a smooth transition into your next chapter.",
      },
    ],
  },
  {
    slug: "nri",
    title: "Specialized NRI Services",
    intro:
      "Bridging international residency and Indian law for Non-Resident Indians and those on foreign work permits.",
    practices: [
      {
        slug: "foreign-court",
        title: "Foreign Court Matters",
        icon: "foreign",
        summary: "Cross-border litigation across the intersection of Indian and foreign law.",
        body: "Legal proceedings become significantly more complex when they involve the intersection of Indian and Foreign laws. We help minimize the frustration of cross-border litigation, managing the intricacies of dual jurisdictions with precision.",
      },
      {
        slug: "nri-legal",
        title: "NRI Legal Services",
        icon: "nri",
        summary: "Annulments, custody, divorce and maintenance for NRIs.",
        body: "Non-Resident Indians (NRIs) and those on foreign work permits often face unique challenges in matrimonial disputes. We provide specialized support for annulments, custody, and divorce, bridging the gap between international residency and Indian law. Financial stability is a critical component of matrimonial proceedings. We assist spouses in filing for or defending maintenance applications, ensuring that those who cannot support themselves receive the necessary legal protection.",
      },
    ],
  },
  {
    slug: "advisory",
    title: "Our Advisory Services",
    intro:
      "We deliver tailored guidance across tax, compliance, and strategic planning to ensure your business remains resilient and proactive. Our experts help you navigate complex regulatory landscapes while driving operational excellence.",
    practices: [
      {
        slug: "risk-compliance",
        title: "Risk & Compliance",
        icon: "risk",
        summary: "Navigate tax and regulatory requirements with confidence.",
        body: "Navigate tax and regulatory requirements with confidence through our specialist risk management advice.",
      },
      {
        slug: "strategic-planning",
        title: "Strategic & Operational Planning",
        icon: "planning",
        summary: "Align daily operations with long-term goals.",
        body: "Align your daily operations with long-term goals to enhance efficiency and growth.",
      },
      {
        slug: "regulatory-governance",
        title: "Regulatory Governance",
        icon: "governance",
        summary: "Robust internal controls and corporate governance frameworks.",
        body: "Stay ahead of emerging laws with robust internal controls and corporate governance frameworks.",
      },
      {
        slug: "response-strategy",
        title: "Defense & Response Strategy",
        icon: "response",
        summary: "Expert support during ED, GST and Customs investigations.",
        body: "We provide expert support during investigations, from educating you on your legal rights to drafting formal responses for authorities like the ED, GST, or Customs.",
      },
    ],
  },
];

export const allPractices = practiceGroups.flatMap((g) =>
  g.practices.map((p) => ({ ...p, group: g.title, groupSlug: g.slug }))
);

export const leadership = {
  name: "Adv. Raj Munuswamy",
  role: "Managing Partner",
  photo: "/images/raj-munuswamy.jpg",
  credentials: ["LL.B.", "MBA (Finance)", "MA (Economics)", "B.Com"],
  focus: ["Banking Regulation", "Taxation (GST)", "Corporate Law", "Finance Disputes"],
  // Deck wording (slide 3). Only two typos fixed: "legal serves" -> "legal services",
  // "the the Supreme Court" -> "the Supreme Court".
  bio: [
    "An accomplished Advocate at the Madras High Court, offer a multidisciplinary approach backed by over 30 plus years of experience in military service, global corporate finance and legal services. Academic foundation—comprising LL.B., MBA (Finance), and MA (Economics), B.Com degrees —enables to provide nuanced advisory services in Banking Regulations, Taxation (GST), Corporate Law and Finance related dispute resolutions.",
    "A veteran of the Indian Army (Operation Vijay), his practice is defined by the values of integrity and strategic foresight. Have successfully managed complex service delivery and dispute resolution for elite institutions such as HSBC, Citi, Morgan Stanley and State Street Banks. He offers a unique partnership model for comprehensive legal services/litigations support across India from Trial Court to the Supreme Court of India, specializing in both Criminal/Civil litigation, ensuring disciplined, results-driven representation for corporate and individual clients",
  ],
  highlights: [
    { value: "30+", label: "Years across military service, global finance and law" },
    { value: "Op. Vijay", label: "Veteran of the Indian Army" },
    { value: "4", label: "Global banks served — HSBC, Citi, Morgan Stanley, State Street" },
  ],
};

export const forums = [
  { value: "Madras High Court", label: "Primary forum" },
  { value: "Supreme Court of India", label: "Apex court matters" },
  { value: "NCLT", label: "Specialized tribunals" },
  { value: "Trial Courts", label: "Across Civil & Criminal jurisdictions" },
];

export const values = [
  {
    title: "Integrity & Confidentiality",
    body: "Every engagement is guided by absolute confidentiality — the foundation of trust with Corporates and High-Net-Worth Individuals alike.",
  },
  {
    title: "Strategic, Solution-Based",
    body: "Whether through adversarial proceedings or mediation, our approach vigorously protects client interests with a disciplined, results-driven strategy.",
  },
  {
    title: "Multidisciplinary Experience",
    body: "A practice shaped by military service, global corporate finance and legal counsel — bringing a broader lens to banking, tax and dispute matters.",
  },
];
