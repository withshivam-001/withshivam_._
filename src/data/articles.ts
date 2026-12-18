import type { Layout, Animation, BlockItem } from "./block-layouts";
import data from "./articles.json";

type Column = { title: string; description?: string; items: string[] };
export type Branch = { label: string; children?: Branch[] };
export type ArticleElement = { title?: string } & (
  | { type: "callout" | "quote" | "example" | "takeaway"; text: string; variant?: string }
  | { type: "comparison"; left: Column; right: Column }
  | { type: "do-dont"; do: string[]; dont: string[] }
  | { type: "table"; columns: string[]; rows: string[][] }
  | { type: "tree"; items: Branch[] }
  | { type: "checklist"; items: string[] }
  | { type: "flow" | "process"; steps: { number?: string; title?: string; label?: string; description?: string }[] }
  | { type: "links"; items: { href: string; label: string }[] }
  | { type: "faq"; items: { question: string; answer: string }[] }
  | { type: "interaction"; states: { state: string; label: string }[] }
  | { type: "component-preview"; components: { state: string; label: string; description: string }[] }
  | { type: "wireframe"; components: { type: string; label?: string; items?: string[] }[] }
  | { type: "case-study"; task: string; observation: string; problem: string; solution: string; expectedOutcome: string }
  | { type: "challenge"; tool?: string; duration?: string; difficulty?: string; deliverables: string[]; successCriteria: string }
  | { type: "persona"; name: string; age: number; role: string; device: string; goal: string; motivations: string[]; painPoints: string[]; quote: string }
);

export type ArticleSection = {
  layout?: Layout;
  animation?: Animation;
  items?: BlockItem[];
  elements?: ArticleElement[];
  subheading?: string;
  imageAlt?: string;
  heading?: string;
  text?: string;
  description?: string;
  image?: string;
  bulletPoints?: string[];
  remarks?: string[];
  tips?: string[];
  tools?: string[];
  code?: Record<string, string>;
};

export type Article = {
  title: string;
  slug: string;
  category: string;
  imageAlt?: string;
  image: string;
  date: string;
  updatedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
  related?: { label: string; href: string }[];
  readTime: string;
  shortDesc: string;
  author: string;
  authorSlug: string;
  content: ArticleSection[];
};

export type ArticleSummary = Omit<Article, "content">;

export const articles: Article[] = (data as Article[]).slice().sort((first, second) =>
  second.date.localeCompare(first.date),
);
export function summarize(articles: Article[]): ArticleSummary[] {
  return articles.map((article) => ({
    title: article.title,
    slug: article.slug,
    category: article.category,
    image: article.image,
    imageAlt: article.imageAlt,
    date: article.date,
    readTime: article.readTime,
    shortDesc: article.shortDesc,
    author: article.author,
    authorSlug: article.authorSlug,
  }));
}

export { articleDate } from "./article-date";
