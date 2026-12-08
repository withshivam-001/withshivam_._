import Link from "next/link";
import { PageHeading } from "@/components/motion/title";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Terms", "Terms for using the withshivam portfolio.", "/terms");

export default function TermsPage() {
  return (
    <article className="shell inner-page">
      <PageHeading label="Site information" title="Terms of use." />
      <div className="policy detail-prose">
        <section><h2>Portfolio content</h2><p>This site presents Shivam’s work, services, and articles. Linked source repositories are governed by their own license terms.</p></section>
        <section><h2>Project inquiries</h2><p>Submitting the contact form starts a conversation. Any project scope, schedule, or fees are agreed separately.</p></section>
        <section><h2>External links</h2><p>Other sites and services operate under their own terms. <Link href="/contact">Contact Shivam</Link> with a question about this portfolio.</p></section>
      </div>
    </article>
  );
}
