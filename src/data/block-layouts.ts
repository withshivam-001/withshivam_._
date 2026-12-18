export const layouts = {
  standard: "Text & image",
  heading: "Heading",
  bullets: "Bullet list",
  image: "Full image",
  left: "Image left",
  right: "Image right",
  card: "Text card",
  cards: "Step cards",
  gallery: "Gallery",
} as const;

export const animations = {
  none: "No animation",
  fade: "Fade in",
  rise: "Slide up",
  zoom: "Zoom in",
} as const;

export type Layout = keyof typeof layouts;
export type Animation = keyof typeof animations;
export type BlockItem = {
  image?: string;
  alt?: string;
  title?: string;
  body?: string;
  label?: string;
  tone?: "light" | "dark";
};
