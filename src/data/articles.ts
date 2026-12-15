import data from "./articles.json";

export type ArticleSection = {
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

export const articles: Article[] = [...data].sort((first, second) =>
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

const format = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "UTC",
});
export function articleDate(date: string) {
  return format.format(new Date(date));
}
