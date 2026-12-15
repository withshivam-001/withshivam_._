export const profile = {
  name: "Shivam",
  displayName: "Shivam",
  role: "Full-stack developer & UI/UX designer",
  shortRole: "Full-stack developer",
  summary: "I design websites and web apps in Figma and build them with React, Next.js and Node.js. Explore my interface concepts or send me a project brief.",
  about: "I prototype in Figma and build with TypeScript, React and Node.js. That lets me check how a screen behaves when data is missing, a request fails or someone returns to finish a task.",
  email: "arjunvishwkarna001@gmail.com",
  portrait: "/images/profile/shivam.webp",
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
  return { status: "inquiries", label: "Project enquiries" };
}

export const navigation = [
  { href: "/", label: "Home", primary: true },
  { href: "/works", label: "Work", primary: true },
  { href: "/services", label: "Services", primary: true },
  { href: "/about", label: "About", primary: true },
  { href: "/contact", label: "Contact", primary: true },
  { href: "/resume", label: "Résumé" },
  { href: "/blog", label: "Journal" },
];
