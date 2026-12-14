import Link from "next/link";
import { PageHeading } from "@/components/motion/title";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy", "How withshivam handles contact messages and site data.", "/privacy-policy");

export default function PrivacyPage() {
  return (
    <article className="shell inner-page">
      <PageHeading label="Site information" title="Privacy." />
      <div className="policy detail-prose">
        <section><h2>Contact messages</h2><p>The contact form asks for your name, email address, project details, and an optional service. Shivam stores submissions in a private inbox to read and respond to enquiries. You can contact him to request removal. When email delivery is enabled, Resend processes messages on the site’s behalf.</p></section>
        <section><h2>Abuse prevention</h2><p>The site uses short-lived request counters to limit spam. Its hosting provider may keep standard request logs. Some journal articles link to or embed media from external providers, which apply their own privacy practices.</p></section>
        <section><h2>Questions</h2><p>For questions about your information, <Link href="/contact">contact Shivam</Link>.</p></section>
      </div>
    </article>
  );
}
