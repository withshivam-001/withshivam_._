export const profile = {
  name: "Shivam Vishwakarma",
  displayName: "Shivam",
  role: "Full-stack developer & UI/UX designer",
  shortRole: "Full-stack developer",
  summary: "I design interfaces and build the web apps behind them, from the first prototype to the final implementation.",
  about: "I work across interface design, frontend development, and APIs. I prototype in Figma and build with TypeScript, React, and Node.js.",
  email: "arjunvishwkarma001@gmail.com",
  portrait: "/images/profile/shivam.webp",
  heroPortrait: "/images/profile/hero-portrait.webp",
  resume: "/documents/shivam-vishwakarma-resume.pdf",
  social: [
    { label: "GitHub", href: "https://github.com/withshivam-001" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/withshivam" },
    { label: "WhatsApp Channel", href: "https://whatsapp.com/channel/0029VbAmqU94dTnI0nAUJV09" },
  ],
};

const availabilityLabels = {
  available: "Available for work",
  limited: "Limited availability",
  unavailable: "Currently unavailable",
} as const;

export function availability() {
  const status = process.env.PORTFOLIO_AVAILABILITY;
  if (status === "available" || status === "limited" || status === "unavailable") {
    return { status, label: availabilityLabels[status] };
  }
  return { status: "inquiries", label: "Project inquiries" };
}

export const navigation = [
  { href: "/", label: "Home", primary: true },
  { href: "/works", label: "Works", primary: true },
  { href: "/services", label: "Services", primary: true },
  { href: "/about", label: "About", primary: true },
  { href: "/contact", label: "Contact", primary: true },
  { href: "/resume", label: "Résumé" },
  { href: "/blog", label: "Journal" },
];
