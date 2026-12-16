import Link from "next/link";

export function Breadcrumbs({ parent, href, title }: { parent: string; href: string; title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <Link href="/">Home</Link><span aria-hidden>/</span>
      <Link href={href}>{parent}</Link><span aria-hidden>/</span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}
