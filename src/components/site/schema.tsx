import { absolute } from "@/lib/metadata";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

const parents: Record<string, string> = { blog: "Journal", works: "Work", services: "Services" };

export function PageSchema({ path, name, type = "WebPage", entity }: {
  path: string;
  name: string;
  type?: string;
  entity?: object;
}) {
  const url = absolute(path);
  const [, root, slug] = path.split("/");
  const crumbs = [{ name: "Home", item: absolute("/") }];
  if (slug && parents[root]) crumbs.push({ name: parents[root], item: absolute("/" + root) });
  if (path !== "/") crumbs.push({ name, item: url });
  const breadcrumb = crumbs.length > 1 ? {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
  } : undefined;

  return <JsonLd data={{
    "@context": "https://schema.org", "@type": type, "@id": url + "#page",
    name, url, inLanguage: "en", isPartOf: { "@id": absolute("/#site") },
    breadcrumb, mainEntity: entity,
  }} />;
}
