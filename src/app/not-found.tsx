import Link from "next/link";
import { PageHeading } from "@/components/motion/title";

export default function NotFound() {
  return (
    <section className="shell section-block">
      <PageHeading label="Error 404" title="Page not found"><p>That link may have changed. Browse my projects, search the Journal or tell me what you were looking for.</p></PageHeading>
      <div className="actions"><Link href="/" className="button button-dark">Go home</Link><Link href="/works" className="button button-outline">Browse work</Link><Link href="/blog" className="button button-outline">Search the Journal</Link><Link href="/contact" className="button button-outline">Contact Shivam</Link></div>
    </section>
  );
}
