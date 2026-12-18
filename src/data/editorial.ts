import { skills } from "./services";
import type { ArticleSection } from "./articles";
import { offers } from "./offers";
import { profile } from "./profile";
export const defaultMedia = {
  nextMode: "image",
  nextImage: "",
  nextVideo: "",
  heroImage: "/images/profile/hero-portrait.webp",
  guide: profile.guide,
  discoverImage: "/images/process/discover.webp",
  launchImage: "/images/process/launch.webp",
};
export const defaultServices = {
  heading: "What do you need help with?",
  intro: "Choose a service to see an example. If your project spans more than one, tell me what you want visitors to be able to do.",
  pageHeading: "Web design, development and ongoing support",
  pageIntro: "Choose a starting point. I can plan the pages, design a flow, build from Figma or help with an existing site.",
  services: offers.map((offer, i) => ({
    ...offer,
    description: offer.lead,
    tone: ["sand", "violet", "green", "plum", "blue"][i],
    image: "/images/projects/" + offer.image + ".webp",
    alt: ["Common Table restaurant website", "Folio Ledger invoice dashboard", "UI screens and mobile prototype", "Canopy online plant store", "Relay service status overview"][i],
  })),
};
export type Panels = typeof defaultServices;
const principles = [
  {
    label: "Clarity",
    title: "Is the next step clear?",
    detail:
      "I follow the main task from the first page to the final confirmation.",
  },
  {
    label: "Accessibility",
    title: "Can someone use the page with a keyboard?",
    detail:
      "I check focus, contrast and touch targets alongside the layout.",
  },
  {
    label: "Craft",
    title: "What if the page has no data yet?",
    detail:
      "I design loading, empty and error states alongside the main screen.",
  },
  {
    label: "Performance",
    title: "What slows the page down?",
    detail:
      "I check image sizes, page weight and responsiveness on different screens.",
  },
];

const gallery = [
  {
    image: "/images/process/discover.webp",
    alt: "Two people reviewing interface sketches at a table",
    caption: "Sketch",
    description: "What information helps a visitor decide?",
  },
  {
    image: "/images/projects/fieldnotes.webp",
    alt: "The Fieldnotes interface on a desktop monitor",
    caption: "Prototype",
    description:
      "In Fieldnotes, check where the owner and review date appear.",
  },
  {
    image: "/images/process/launch.webp",
    alt: "A website displayed on a laptop and a phone",
    caption: "Review",
    description: "Follow the same task on a phone and a larger display.",
  },
];

export const defaultAbout = {
  seoTitle: "About Shivam | UI/UX designer & web developer",
  seoDescription: "See how I turn a Figma prototype into a working interface and check navigation, keyboard use, error states and performance before launch.",
  introLabel: "Discuss your project",
  introUrl: "/contact",
  displayName: profile.displayName,
  roleOverride: "",
  portraitAlt: "",
  worksLabel: "Browse all {count} projects",
  worksUrl: "/works",
  bioOverride: "",
  serviceLabel: "Explore services",
  serviceUrl: "/services",
  projectLabel: "View the booking concept",
  projectUrl: "/works/tempo-room",
  guideLabel: "Services & pricing (PDF)",
  guideOverride: "",
  toolkitTitle: "My toolkit",
  skills,
  spotlightTitle: "A design decision up close",
  spotlightText: "What happens when a saved place moves to a different day? In the Wayfind concept, a traveller can use move controls alongside dragging. I would test both paths with the same itinerary.",
  spotlightLabel: "Explore Wayfind",
  spotlightUrl: "/works/wayfind",
  galleryLabel: "Explore the Fieldnotes concept",
  galleryUrl: "/works/fieldnotes",
  blocks: [] as ArticleSection[],
  contactMode: "image",
  contactVideo: "",
  contactAlt: "",
  contactLabel: "Send a project brief",
  contactUrl: "/contact",
  statusLabel: "",
  status: "default",
  bio: profile.about,
  homeTitle: "I work on both",
  homeSubtitle: "sides of the screen.",
  homeImage: "/images/profile/NewProfilePic.png",
  heading: "I’m Shivam. I design interfaces and build the software behind them.",
  intro: "I can join at the first sketch, work from a Figma file or review an existing site. We’ll start with the task someone needs to finish.",
  portrait: "/images/profile/profilepic.webp",
  storyTitle: "What happens after someone clicks?",
  story: "For example, a booking screen needs to explain what happens if a time is taken before confirmation. In Tempo Room, I explore where that message belongs and how someone could choose another slot.",
  principlesTitle: "Four checks I make before launch",
  principlesIntro: "I walk through one real task at a time, from the first click to confirmation.",
  principles,
  galleryTitle: "From sketch to screen",
  gallery,
  layout: "grid",
  contactTitle: "What would you like someone to do on your site?",
  contactImage: "/images/process/launch.webp",
};
export type AboutContent = typeof defaultAbout;
