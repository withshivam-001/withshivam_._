import Link from "next/link";
import { PageHeading } from "@/components/motion/title";

export default function NotFound() {
  return (
    <section className="shell section-block">
      <PageHeading label="Error 404" title="Page not found."><p>The address may have changed. You can find the current projects and articles below.</p></PageHeading>
      <div className="actions"><Link href="/" className="button button-dark">Go home</Link><Link href="/works" className="button button-outline">Browse work</Link><Link href="/blog" className="button button-outline">Read the journal</Link></div>
    </section>
  );
}
