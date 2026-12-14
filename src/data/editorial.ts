import { offers } from "./offers";
import { profile } from "./profile";
export const defaultMedia = {
  heroImage: "/images/profile/hero-portrait.webp",
  cv: profile.resume,
  discoverImage: "/images/process/discover.webp",
  launchImage: "/images/process/launch.webp",
};
const descriptions = [
  "Clear, responsive websites designed around your content and audience.",
  "Fast web apps with the interface, APIs, and data built together.",
  "User flows, prototypes, and accessible interfaces for the tasks that matter.",
  "Product browsing, checkout flows, and the integrations behind them.",
  "Performance tuning, accessibility fixes, and updates after launch.",
];
export const defaultServices = {
  heading: "Five things I do well",
  intro:
    "I design, build, and support websites and web apps from the first conversation through launch.",
  pageHeading: "From first sketch to ongoing care.",
  pageIntro:
    "Design, development and support for websites that people use every day.",
  services: offers.map((offer, i) => ({
    ...offer,
    description: descriptions[i],
    tone: ["sand", "violet", "green", "plum", "blue"][i],
    image:
      "/images/projects/" +
      (offer.id === "web-design"
        ? "WebDesign"
        : offer.id === "ui-ux"
          ? "UIUX"
          : offer.image) +
      ".webp",
    alt: offer.title + " project preview",
  })),
};
export type Panels = typeof defaultServices;
const principles = [
  {
    label: "Clarity",
    title: "Give every screen a clear next step.",
    detail:
      "I start with the task someone came to do, then shape the content and navigation around it.",
  },
  {
    label: "Accessibility",
    title: "Make room for different ways of using the web.",
    detail:
      "I check keyboard paths, focus states, contrast, and touch targets as the interface takes shape.",
  },
  {
    label: "Craft",
    title: "Work through the states between the screens.",
    detail:
      "Loading, empty results, and errors deserve the same attention as the first impression.",
  },
  {
    label: "Performance",
    title: "Keep the experience quick on everyday devices.",
    detail:
      "I check image sizes, page weight, and responsiveness before handing over a build.",
  },
];

const gallery = [
  {
    image: "/images/process/discover.webp",
    alt: "Two people reviewing interface sketches at a table",
    caption: "Sketch the flow",
    description: "Start with the decisions a visitor needs to make.",
  },
  {
    image: "/images/projects/fieldnotes.webp",
    alt: "The Fieldnotes interface on a desktop monitor",
    caption: "Prototype the interface",
    description:
      "Explore how the content, layout, and interactions fit together.",
  },
  {
    image: "/images/process/launch.webp",
    alt: "A website displayed on a laptop and a phone",
    caption: "Check the real experience",
    description: "Walk through the same task on a phone and a larger screen.",
  },
];

export const defaultAbout = {
  bio: profile.about,
  homeTitle: "I’m Shivam.",
  homeSubtitle: "I make websites that feel easy to use.",
  homeImage: "/images/profile/NewProfilePic.png",
  heading: "I design interfaces and build the apps behind them.",
  intro:
    "I’m Shivam, a full-stack developer and UI/UX designer. I work from the first Figma prototype through the details of a working release.",
  portrait: "/images/profile/profilepic.webp",
  storyTitle: "From prototype to production",
  story:
    "I like being involved on both sides of a project. A design decision about a form, a filter, or a loading state often changes how the data and code need to work.",
  principlesTitle: "What guides my work",
  principlesIntro: "Four checks I return to before a project goes live.",
  principles,
  galleryTitle: "Inside the process",
  gallery,
  layout: "grid",
  contactTitle: "What would you like to build?",
  contactImage: "/images/process/launch.webp",
};
export type AboutContent = typeof defaultAbout;
