export const services = [
  {
    slug: "frontend-development", title: "Frontend development", keyword: "Interface", mark: "01",
    description: "From a Figma prototype to a responsive, accessible React interface.",
    deliverables: ["Reusable React and TypeScript components", "Navigation, interaction, and UI states", "Accessible markup and keyboard support"],
    approach: "I start with the page structure and the most important user flows. Then I build components around the states they need to support, including loading, empty, and error states.",
  },
  {
    slug: "full-stack-development", title: "Full-stack development", keyword: "Application", mark: "02",
    description: "Web applications with the interface, backend, and data model designed together.",
    deliverables: ["Next.js or React application", "Node.js application logic and APIs", "Authentication and role-specific flows where needed"],
    approach: "I map the data and permissions alongside the screens. That makes it easier to test a full user flow early and catch edge cases across the frontend and backend.",
  },
  {
    slug: "responsive-web-development", title: "Responsive web development", keyword: "Responsive", mark: "03",
    description: "Layouts that read clearly and feel natural on touchscreens and large displays.",
    deliverables: ["Mobile-first layouts and fluid typography", "Responsive media and navigation", "Device-size and input testing"],
    approach: "I design around content and interaction constraints first. The layout changes when the content needs more space, and I test key flows with touch and keyboard.",
  },
  {
    slug: "api-database-integration", title: "API & database integration", keyword: "Data", mark: "04",
    description: "APIs, data models, and validation that support the way the app actually works.",
    deliverables: ["Endpoint and data model design", "MongoDB or PostgreSQL integration", "Input validation and error handling"],
    approach: "I define what the interface needs to ask for, where data lives, and what can go wrong. Then I implement and verify those boundaries with realistic requests and responses.",
  },
  {
    slug: "website-optimization", title: "Website optimization", keyword: "Performance", mark: "05",
    description: "Measure loading and interaction costs, then improve the parts visitors feel.",
    deliverables: ["Performance and accessibility review", "Image, font, and JavaScript optimization", "Rechecks against the original measurements"],
    approach: "I record a baseline, identify the slowest or most disruptive parts of a page, and measure again after targeted changes. That keeps the work tied to observable improvements.",
  },
];

export const skills = [
  { title: "Languages", items: ["TypeScript", "JavaScript"] },
  { title: "Frontend", items: ["React", "Next.js", "HTML & CSS", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express", "REST APIs"] },
  { title: "Databases", items: ["PostgreSQL", "MongoDB"] },
  { title: "Developer tools", items: ["Figma", "Git", "GitHub"] },
];

export const processSteps = [
  { title: "Discovery & planning", description: "Define the audience, the problem, and the smallest useful scope." },
  { title: "Design & architecture", description: "Prototype the key journeys and map the components, data, and boundaries behind them." },
  { title: "Development", description: "Build working flows incrementally, with feedback on the parts people will use first." },
  { title: "Testing & optimization", description: "Check real screen sizes, keyboard and touch flows, error states, and loading performance." },
  { title: "Deployment", description: "Build for production, verify the deployed paths, and document how the project runs." },
];

export const questions = [
  { question: "How do we get started?", answer: "Send me a short description, any links you already have, and your preferred timing. We can use that to agree on the scope and next steps." },
  { question: "What kinds of projects can I bring you?", answer: "I work on websites and web applications, from design prototypes and responsive frontends to full-stack builds with APIs and databases." },
  { question: "Can you work from an existing design?", answer: "Yes. Share the Figma file or existing site along with the flows that matter most. I can work from an established visual system and flag any states that need clarification." },
  { question: "How long does a build take?", answer: "It depends on the number of pages, features, and feedback rounds. I’ll give you a schedule once we agree on what the first release needs." },
  { question: "Do you offer support after launch?", answer: "We can scope updates, fixes, or performance checks alongside the handover if you’d like ongoing help." },
  { question: "Can you improve an existing website?", answer: "Yes. I can review the current code, accessibility, and performance, then scope changes around the issues people actually encounter." },
];
