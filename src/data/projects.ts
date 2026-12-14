export type Project = {
  kind: "documented" | "concept";
  slug: string;
  title: string;
  category: string;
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

const concepts: Omit<Project, "kind" | "cover" | "repository" | "live" | "screenshots">[] = [
  {
    slug: "fieldnotes",
    title: "Fieldnotes",
    category: "Knowledge base",
    description: "A library for teams to capture, find, and maintain shared notes.",
    problem: "Decisions disappear into meeting notes and old threads. New teammates often find several versions of the same answer.",
    result: "The library overview and note detail give readers two useful starting points: browsing a collection or checking who owns an individual note.",
    objective: "Design a writing and search experience that makes ownership, freshness, and related material easy to see.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    features: ["Search across collections", "Note owners and review dates", "Draft and published views", "Related notes and backlinks"],
    approach: "Model notes, collections, and revisions separately. Prototype keyboard-first search and keep archived revisions visible from the note history.",
    coverAlt: "Fieldnotes concept with a knowledge library displayed on a desktop monitor",
  },
  {
    slug: "folio-ledger",
    title: "Folio Ledger",
    category: "Invoicing dashboard",
    description: "A small-business invoicing dashboard that keeps unpaid work easy to track.",
    problem: "When invoices live in several tools, it takes too long to spot unpaid balances and upcoming due dates.",
    result: "The register puts outstanding invoices in one list. Opening a row reveals its balance and payment details without losing the context of the client account.",
    objective: "Give independent teams one place to draft an invoice and review its status.",
    technologies: ["React", "TypeScript", "PostgreSQL"],
    features: ["Invoice and client directories", "Draft editor and preview", "Due date and payment status filters", "Printable invoice layout"],
    approach: "Design around an invoice lifecycle from draft to paid. Use a responsive table on large screens and an equivalent list with the same sort and filter controls on mobile.",
    coverAlt: "Folio Ledger concept showing a dark invoicing dashboard with violet charts",
  },
  {
    slug: "canopy",
    title: "Canopy",
    category: "E-commerce",
    description: "A plant shop organized around light, space, and everyday care.",
    problem: "A beautiful product photo gives shoppers little guidance about whether a plant will thrive in their home.",
    result: "Plant browsing and the care profile work together, so a shopper can compare a plant’s light requirements before adding it to a shortlist.",
    objective: "Help shoppers shortlist plants they can care for and compare practical details before checkout.",
    technologies: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    features: ["Light and care filters", "Plant care and size profiles", "Saved shortlist", "Cart and checkout concept"],
    approach: "Treat care attributes as part of the catalog data so they appear consistently in filters and on product pages. Keep the shopping path usable from a small screen.",
    coverAlt: "Canopy concept showing a plant shop on a laptop and phone",
  },
  {
    slug: "wayfind",
    title: "Wayfind",
    category: "Trip planner",
    description: "A day-by-day itinerary builder that keeps saved places and plans together.",
    problem: "Trip ideas often sit in separate maps and messages until they need to become one practical schedule.",
    result: "The itinerary moves from a day overview to an individual stop, keeping meeting times and walking directions together.",
    objective: "Make it easy to collect places and arrange them into a plan people can read on the move.",
    technologies: ["React", "TypeScript", "MapLibre"],
    features: ["Saved places and notes", "Day-by-day timeline", "Map and list views", "Read-only itinerary sharing"],
    approach: "Use the same itinerary data for the map and timeline. Provide visible move controls alongside dragging so the schedule can be edited with a keyboard.",
    coverAlt: "Wayfind concept showing a map and itinerary on a phone and tablet",
  },
  {
    slug: "tempo-room",
    title: "Tempo Room",
    category: "Booking platform",
    description: "A booking interface for independent music studios and rehearsal rooms.",
    problem: "Availability, equipment, and room capacity are often scattered across separate pages and messages.",
    result: "The room directory leads into a session detail, making it possible to review space, equipment and timing in one sequence.",
    objective: "Let musicians compare rooms and understand what a booking includes.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    features: ["Studio rooms and equipment", "Available time slots", "Booking review", "Calendar and list views"],
    approach: "Build the room page around live availability in the proposed architecture. Use a transaction to reserve a slot and show a clear recovery path if it was just taken.",
    coverAlt: "Tempo Room concept showing a booking calendar inside a recording studio",
  },
  {
    slug: "patchwork",
    title: "Patchwork",
    category: "Community portal",
    description: "A directory and scheduling concept for community repair events.",
    problem: "People with repairable items need to know which workshop can help and what to bring before they arrive.",
    result: "Workshop listings lead directly to repair details, giving visitors the context they need to prepare an appointment request.",
    objective: "Connect visitors to relevant sessions and give organizers a clear list of requests.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    features: ["Workshop directory", "Repair category and access filters", "Appointment requests", "Organizer queue"],
    approach: "Keep public event information separate from private requests. Start the intake flow with the item and problem so applicants can find an appropriate session quickly.",
    coverAlt: "Patchwork concept showing a workshop scheduling app on a tablet",
  },
  {
    slug: "common-table",
    title: "Common Table",
    category: "Restaurant website",
    description: "A neighborhood restaurant site with a readable menu and a short booking flow.",
    problem: "Visitors on phones need current food options, hours, and reservation details before deciding where to go.",
    result: "The seasonal menu and individual dish views surface ingredients and dietary information before a guest requests a table.",
    objective: "Make the menu and booking entry point easy to find from every page.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    features: ["Responsive seasonal menu", "Dietary labels per dish", "Reservation request form", "Hours and directions"],
    approach: "Render the menu as structured page content and reserve client JavaScript for the booking controls. Keep seasonal updates tied to explicit publish dates.",
    coverAlt: "Common Table concept with a restaurant menu and reservation interface",
  },
  {
    slug: "relay",
    title: "Relay",
    category: "Service status dashboard",
    description: "A public status page concept that explains disruptions and planned maintenance.",
    problem: "A single system status can leave customers uncertain about which service is affected and what changed.",
    result: "The service overview and individual status reports present the current state in words as well as colour.",
    objective: "Show the status of each service and give readers a clear timeline during an incident.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    features: ["Service status summaries", "Incident update timeline", "Maintenance calendar", "Accessible status history"],
    approach: "Plan a data model that separates services, incidents, and updates. Keep the public page cacheable so it remains lightweight during periods of heavy traffic.",
    coverAlt: "Relay concept showing a status dashboard with cyan charts",
  },
  {
    slug: "archive-radio",
    title: "Archive Radio",
    category: "Editorial media site",
    description: "A listening library concept for shows, guests, and independent radio recordings.",
    problem: "A chronological feed makes it hard to rediscover episodes by guest, subject, or series.",
    result: "The episode library leads into the selected recording, where its duration and show notes sit alongside the listening context.",
    objective: "Give listeners several ways into the archive and preserve playback while they browse.",
    technologies: ["Next.js", "React", "HTML Audio"],
    features: ["Episode library and topic filters", "Series and guest pages", "Persistent audio player", "Transcript and show notes"],
    approach: "Keep editorial content server-rendered and scope playback state to the persistent site shell. Design controls around the native audio element and label their keyboard actions.",
    coverAlt: "Archive Radio concept showing an audio archive inside a radio studio",
  },
  {
    slug: "frame-lab",
    title: "Frame Lab",
    category: "Photography platform",
    description: "A private gallery concept for sharing proofs and collecting image selections.",
    problem: "Photographers and clients often keep parallel lists of filenames and comments, which leads to duplicate feedback.",
    result: "The collection view and proof detail make it easier to move between a contact sheet and feedback on one selection.",
    objective: "Make it possible to review proofs, compare frames, and submit one set of selections.",
    technologies: ["Next.js", "TypeScript", "Object storage"],
    features: ["Private gallery and contact sheet", "Keyboard image comparison", "Shortlist and feedback", "Review summary for export"],
    approach: "Use responsive thumbnail derivatives in the gallery and load higher-resolution files when opened. Keep original files behind signed access in the proposed architecture.",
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
