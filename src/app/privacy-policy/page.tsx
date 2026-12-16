import { PageSchema } from "@/components/site/schema";
import Link from "next/link";
import { getPortfolio } from "@/lib/portfolio-content";
import { PageHeading } from "@/components/motion/title";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Privacy and contact form data | Shivam",
  "Read what the project form collects, how I use enquiries and how to contact me about your information.",
  "/privacy-policy",
);

export default async function InformationPage() {
  const { site } = await getPortfolio();
  return (
    <article className="shell inner-page">
      <PageSchema path="/privacy-policy" name="Privacy policy" />
      <PageHeading label="Site information" title="How I handle your enquiry" />
      <div className="policy detail-prose">
        <section><h2>When you contact me</h2><p>I use your name, email and project details to review your enquiry and respond. You can include a website address and location. When inbox storage is enabled, the form saves a private copy. When email delivery is enabled, Resend processes the message.</p></section>
        <section><h2>Spam prevention and external services</h2><p>The form uses short-lived counters to limit spam. Hosting services may keep request logs. External sites have their own privacy practices.</p></section>
        {process.env.NEXT_PUBLIC_GA_ID && <section><h2>Site analytics</h2><p>I use Google Analytics to measure page visits, loading performance, guide downloads and successful enquiries. Google Analytics can use cookies. I do not include your form answers in analytics events.</p></section>}
        <section><h2>Questions or removal requests</h2><p>Email <a href={"mailto:" + site.email}>{site.email}</a> about information you shared through this site.</p></section>
        <Link href="/contact" className="text-link">Contact Shivam ↗</Link>
      </div>
    </article>
  );
}
