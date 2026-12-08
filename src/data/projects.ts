export type Project = {
  kind: "documented" | "demo";
  slug: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  objective: string;
  technologies: string[];
  features: string[];
  approach: string;
  repository?: string;
  cover: string;
  coverAlt: string;
  live?: string;
  screenshots?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    kind: "documented",
    slug: "farewell-2024-26",
    title: "Farewell 2024–26",
    category: "Event website",
    description: "A cinematic goodbye for the graduating class, with a video introduction and a social wall for shared memories.",
    problem: "The farewell needed a single place for the class to revisit videos and memories and participate in the event online.",
    objective: "Build an event site with an expressive opening and clear routes to the parts of the experience people return to.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Cloudinary", "Razorpay"],
    features: ["Glitch introduction and video hero", "Social wall, videos, and memories", "Batch and groups pages", "Admin dashboard and payments"],
    approach: "The project separates a Next.js frontend from a Node.js backend. The opening sequence leads into dedicated routes for the wall, videos, memories, groups, and batch content. Authentication, media, and payment integration support the event flows.",
    repository: "https://github.com/withshivam-001/farewell2026",
    cover: "/images/projects/farewell.webp",
    coverAlt: "Farewell 2024–26 cover artwork with a blue-lit stage",
  },
  {
    kind: "documented",
    slug: "college-management-system",
    title: "College Management System",
    category: "Academic web app",
    description: "A role-based campus portal for schedules, announcements, and study materials.",
    problem: "Students, faculty, and administrators need the same academic information, with different responsibilities and permissions.",
    objective: "Give each role a clear workspace for the information it needs and the tasks it owns.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    features: ["Administrator, faculty, and student workspaces", "Branch and subject administration", "Timetable uploads and downloads", "Study materials and campus notices"],
    approach: "A React frontend groups tasks by user role. The Express backend and MongoDB store account and academic records, and JWT-based authentication supports role-specific access.",
    repository: "https://github.com/withshivam-001/MiniProject",
    cover: "/images/projects/campus.webp",
    coverAlt: "College Management System cover artwork with an architectural campus grid",
  },
];
