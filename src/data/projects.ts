import type { ArticleSection } from "./articles";

export type Project = {
  blocks?: ArticleSection[];
  kind: "documented" | "concept";
  slug: string;
  title: string;
  category: string;
  collection?: string;
  edited?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  headline?: string;
  captions?: string[];
  cta?: string;
  serviceId?: string;
  description: string;
  problem: string;
  objective: string;
  technologies: string[];
  features: string[];
  approach: string;
  result?: string;
  repository?: string;
  cover: string;
  coverAlt: string;
  live?: string;
  screenshots?: { src: string; alt: string }[];
};

export const workFilters = ["Stores & bookings", "Dashboards", "Content & search", "Planning & collaboration"] as const;

const concepts: Omit<Project, "kind" | "cover" | "repository" | "live" | "screenshots">[] = [
  {
    slug: "fieldnotes",
    title: "Fieldnotes",
    category: "Knowledge base",
    collection: "Content & search",
    headline: "Fieldnotes — a team knowledge base",
    seoTitle: "Fieldnotes | A team knowledge base concept",
    seoDescription: "Explore Fieldnotes, a team knowledge base concept. Browse a collection or search for a note. Check the owner, review date and related material.",
    description: "How can a new teammate tell which answer is current?",
    problem: "Meeting notes and chat threads can hold different answers to the same question. A search result alone doesn’t tell the reader which to trust.",
    objective: "How can a new teammate tell which answer is current?",
    result: "Can a new teammate identify the most recently reviewed answer without opening every revision?",
    captions: ["Browse a collection or search for a note.", "Check the owner, review date and related material."],
    cta: "Discuss a knowledge base",
    serviceId: "ui-ux",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    features: ["Search across collections", "Note owners and review dates", "Draft and published views", "Related notes and backlinks"],
    approach: "The design keeps the note owner and review date near the content. Separate revisions let readers check what changed without giving every version equal prominence in search.",
    coverAlt: "Fieldnotes concept with a knowledge library displayed on a desktop monitor",
  },
  {
    slug: "folio-ledger",
    title: "Folio Ledger",
    category: "Invoicing dashboard",
    collection: "Dashboards",
    headline: "Folio Ledger — an invoice dashboard for small teams",
    seoTitle: "Folio Ledger | An invoice dashboard for small teams concept",
    seoDescription: "Explore Folio Ledger, an invoice dashboard concept. Filter invoices by status and due date. Open a record to check the balance and payment details.",
    description: "Which invoices need a follow-up today?",
    problem: "When invoices are spread across tools, due dates and unpaid balances are hard to compare.",
    objective: "Which invoices need a follow-up today?",
    result: "Can someone identify an overdue invoice, confirm the amount and return to the filtered list?",
    captions: ["Filter invoices by status and due date.", "Open a record to check the balance and payment details."],
    cta: "Plan a dashboard",
    serviceId: "development",
    technologies: ["React", "TypeScript", "PostgreSQL"],
    features: ["Invoice and client directories", "Draft editor and preview", "Due date and payment status filters", "Printable invoice layout"],
    approach: "The register keeps status, due date and balance together. The proposed mobile list keeps the same filters as the desktop table, so switching screens preserves the way a team sorts the work.",
    coverAlt: "Folio Ledger concept showing a dark invoicing dashboard with violet charts",
  },
  {
    slug: "canopy",
    title: "Canopy",
    category: "E-commerce",
    collection: "Stores & bookings",
    headline: "Canopy — an online plant shop",
    seoTitle: "Canopy | An online plant shop concept",
    seoDescription: "Explore Canopy, an online plant shop concept. Narrow the catalogue by light or care needs. Review the care profile before adding a plant to a shortlist.",
    description: "Which plant will suit the light in this room?",
    problem: "A shopper may know the conditions in their home better than the names of plants. A gallery of photographs alone leaves the care decision to guesswork.",
    objective: "Which plant will suit the light in this room?",
    result: "Can a first-time buyer shortlist a suitable plant without knowing its name?",
    captions: ["Narrow the catalogue by light or care needs.", "Review the care profile before adding a plant to a shortlist."],
    cta: "Discuss product filters",
    serviceId: "e-commerce",
    technologies: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    features: ["Light and care filters", "Plant care and size profiles", "Saved shortlist", "Cart and checkout concept"],
    approach: "Light and care needs act as filters in the catalogue and appear again on the product page. The same attributes help someone narrow the list and check a choice.",
    coverAlt: "Canopy concept showing a plant shop on a laptop and phone",
  },
  {
    slug: "wayfind",
    title: "Wayfind",
    category: "Trip planner",
    collection: "Planning & collaboration",
    headline: "Wayfind — a day-by-day trip planner",
    seoTitle: "Wayfind | A day-by-day trip planner concept",
    seoDescription: "Explore Wayfind, a day-by-day trip planner concept. See the order of stops for one day. Check a meeting time and walking directions.",
    description: "How do saved places become a plan for the day?",
    problem: "Travel ideas arrive as map pins and messages. Once the trip starts, the group needs a time and a place for each stop.",
    objective: "How do saved places become a plan for the day?",
    result: "Can a traveller move a stop without dragging and confirm the change in both views?",
    captions: ["See the order of stops for one day.", "Check a meeting time and walking directions."],
    cta: "Discuss an itinerary flow",
    serviceId: "ui-ux",
    technologies: ["React", "TypeScript", "MapLibre"],
    features: ["Saved places and notes", "Day-by-day timeline", "Map and list views", "Read-only itinerary sharing"],
    approach: "One itinerary feeds the map and timeline. Visible move controls offer an alternative to dragging and make the idea testable with a keyboard.",
    coverAlt: "Wayfind concept showing a map and itinerary on a phone and tablet",
  },
  {
    slug: "tempo-room",
    title: "Tempo Room",
    category: "Booking platform",
    collection: "Stores & bookings",
    headline: "Tempo Room — a rehearsal room booking flow",
    seoTitle: "Tempo Room | A rehearsal room booking flow concept",
    seoDescription: "Explore Tempo Room, a rehearsal room booking flow concept. Compare rooms and their equipment. Review a session and its time before requesting it.",
    description: "Is the room available, and does it have the gear we need?",
    problem: "Musicians need to compare equipment, capacity and timing before choosing a room. Availability can change while they decide.",
    objective: "Is the room available, and does it have the gear we need?",
    result: "If a slot is taken, can someone select a new time without losing the room choice?",
    captions: ["Compare rooms and their equipment.", "Review a session and its time before requesting it."],
    cta: "Plan a booking flow",
    serviceId: "development",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    features: ["Studio rooms and equipment", "Available time slots", "Booking review", "Calendar and list views"],
    approach: "The proposed booking flow puts equipment on the room page and checks the slot again at confirmation. If the slot has gone, the next action should be choosing another time.",
    coverAlt: "Tempo Room concept showing a booking calendar inside a recording studio",
  },
  {
    slug: "patchwork",
    title: "Patchwork",
    category: "Community portal",
    collection: "Planning & collaboration",
    headline: "Patchwork — a repair workshop directory",
    seoTitle: "Patchwork | A repair workshop directory concept",
    seoDescription: "Explore Patchwork, a repair workshop directory concept. Find a workshop by repair type or access needs. Check what to bring and request an appointment.",
    description: "Where can I take this item for repair?",
    problem: "A workshop listing is useful only if a visitor can tell whether the team handles their item and what to bring.",
    objective: "Where can I take this item for repair?",
    result: "Can a visitor choose the right session and see which details will go to the organiser?",
    captions: ["Find a workshop by repair type or access needs.", "Check what to bring and request an appointment."],
    cta: "Discuss a directory",
    serviceId: "development",
    technologies: ["React", "Node.js", "PostgreSQL"],
    features: ["Workshop directory", "Repair category and access filters", "Appointment requests", "Organizer queue"],
    approach: "The request starts with the item and the fault. Public listings describe the session. Private information belongs in the organiser’s request queue.",
    coverAlt: "Patchwork concept showing a workshop scheduling app on a tablet",
  },
  {
    slug: "common-table",
    title: "Common Table",
    category: "Restaurant website",
    collection: "Stores & bookings",
    headline: "Common Table — a mobile restaurant menu",
    seoTitle: "Common Table | A mobile restaurant menu concept",
    seoDescription: "Explore Common Table, a mobile restaurant menu concept. Browse the seasonal menu. Check a dish before requesting a table.",
    description: "Can I check a dish and request a table from my phone?",
    problem: "Guests need a current menu, opening times and a route to a reservation before choosing where to eat.",
    objective: "Can I check a dish and request a table from my phone?",
    result: "Can someone reach the request form from the dish they were reading and distinguish a request from a confirmed booking?",
    captions: ["Browse the seasonal menu.", "Check a dish before requesting a table."],
    cta: "Plan a restaurant website",
    serviceId: "web-design",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    features: ["Responsive seasonal menu", "Dietary labels per dish", "Reservation request form", "Hours and directions"],
    approach: "The menu is readable page content. Dish details carry the ingredient and dietary information. The proposed booking controls sit alongside that information so the guest can keep their place.",
    coverAlt: "Common Table concept with a restaurant menu and reservation interface",
  },
  {
    slug: "relay",
    title: "Relay",
    category: "Service status dashboard",
    collection: "Dashboards",
    headline: "Relay — a public service status page",
    seoTitle: "Relay | A public service status page concept",
    seoDescription: "Explore Relay, a public service status page concept. Find the affected service by name and status. Follow the incident timeline to the most recent update.",
    description: "Which service is affected, and what changed?",
    problem: "A single warning about a whole system can leave customers unsure whether their work is interrupted.",
    objective: "Which service is affected, and what changed?",
    result: "Can a visitor identify the affected service and the latest update without using colour?",
    captions: ["Find the affected service by name and status.", "Follow the incident timeline to the most recent update."],
    cta: "Discuss a status page",
    serviceId: "development",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    features: ["Service status summaries", "Incident update timeline", "Maintenance calendar", "Accessible status history"],
    approach: "The design gives each service a written status and connects incidents to a sequence of updates. Colour supports the text. A planned maintenance entry has a different purpose from a live incident.",
    coverAlt: "Relay concept showing a status dashboard with cyan charts",
  },
  {
    slug: "archive-radio",
    title: "Archive Radio",
    category: "Editorial media site",
    collection: "Content & search",
    headline: "Archive Radio — an independent radio archive",
    seoTitle: "Archive Radio | An independent radio archive concept",
    seoDescription: "Explore the Archive Radio concept. Browse the library by topic, guest or series. Review episode details, duration and listening controls.",
    description: "Can a listener find another episode without stopping the current one?",
    problem: "A chronological feed makes it difficult to find an older conversation by guest, topic or series.",
    objective: "Can a listener find another episode without stopping the current one?",
    result: "Can a listener browse for a second interview while the first one keeps playing?",
    captions: ["Browse the library by topic, guest or series.", "Review episode details, duration and listening controls."],
    cta: "Plan a media archive",
    serviceId: "development",
    technologies: ["Next.js", "React", "HTML Audio"],
    features: ["Episode library and topic filters", "Series and guest pages", "Persistent audio player", "Transcript and show notes"],
    approach: "The concept separates browsing from playback. The player stays in the proposed site shell while the episode list changes, with labelled controls for keyboard use.",
    coverAlt: "Archive Radio concept showing an audio archive inside a radio studio",
  },
  {
    slug: "frame-lab",
    title: "Frame Lab",
    category: "Photography platform",
    collection: "Planning & collaboration",
    headline: "Frame Lab — a photo proofing gallery",
    seoTitle: "Frame Lab | A photo proofing gallery concept",
    seoDescription: "Explore Frame Lab, a photo proofing gallery concept. Compare proofs in a contact sheet. Review an individual frame and shortlist it.",
    description: "Which frames did the client choose?",
    problem: "Separate filename lists and comment threads make it hard to reconcile a client’s final choices.",
    objective: "Which frames did the client choose?",
    result: "Can the client remove a selection, check the remaining frames and submit the intended list?",
    captions: ["Compare proofs in a contact sheet.", "Review an individual frame and shortlist it."],
    cta: "Discuss a review workflow",
    serviceId: "ui-ux",
    technologies: ["Next.js", "TypeScript", "Object storage"],
    features: ["Private gallery and contact sheet", "Keyboard image comparison", "Shortlist and feedback", "Review summary for export"],
    approach: "A shared shortlist connects comments to the frame being reviewed. Thumbnails support quick comparison and a final review gathers the selections before submission.",
    coverAlt: "Frame Lab concept showing black-and-white photography proofs on a desktop",
  },
];

export const projects: Project[] = concepts.map((concept) => ({
  ...concept,
  kind: "concept",
  screenshots: [
    { src: "/images/projects/screens/"+concept.slug+"-overview.webp", alt: concept.title+" overview screen" },
    { src: "/images/projects/screens/"+concept.slug+"-detail.webp", alt: concept.title+" detail screen" },
  ],
  cover: "/images/projects/" + concept.slug + ".webp",
}));
