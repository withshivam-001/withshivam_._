import { PageSchema } from "@/components/site/schema";
import Link from "next/link";
import { PageHeading } from "@/components/motion/title";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Portfolio terms of use | Shivam",
  "Read how to use this portfolio, what sending an enquiry means and when project scope, timing and fees are agreed.",
  "/terms",
);

export default function TermsPage() {
  return (
    <article className="shell inner-page">
      <PageSchema path="/terms" name="Terms" />
      <PageHeading label="Site information" title="Terms for using this portfolio" />
      <div className="policy detail-prose">
        <section><h2>Portfolio examples</h2><p>This site shows my work, services and writing. Projects marked as concepts illustrate design and development decisions. Linked repositories have their own licences.</p></section>
        <section><h2>Project enquiries</h2><p>An enquiry starts a conversation. We agree on scope, timing and fees separately before work begins.</p></section>
        <section><h2>External links</h2><p>Other sites have their own terms. Contact me if you have a question about a portfolio item.</p></section>
        <Link href="/contact" className="text-link">Contact Shivam ↗</Link>
      </div>
    </article>
  );
}
