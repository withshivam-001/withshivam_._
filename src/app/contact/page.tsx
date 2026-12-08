import Link from "next/link";
import { PageHeading } from "@/components/motion/title";
import { SocialLinks } from "@/components/site/footer";
import { ContactForm } from "@/features/contact/form";
import { profile } from "@/data/profile";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Contact", "Contact Shivam about design and web development projects.", "/contact");

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const initialService = services.find(({ slug }) => slug === service)?.slug ?? "";

  return (
    <section className="shell inner-page">
      <PageHeading label="Contact" title="Tell me about your project."><p>Share what you’re building, what you need, and any dates you’re working toward.</p></PageHeading>
      <div className="contact-layout">
        <ContactForm initialService={initialService} key={initialService} />
        <aside className="contact-aside">
          <div><h2>Prefer email?</h2><a className="text-link" href={"mailto:" + profile.email}>{profile.email}</a></div>
          <div id="socials"><h2>Find me online</h2><SocialLinks /></div>
          <p>Read how the form handles your information on the <Link href="/privacy-policy">privacy page</Link>.</p>
        </aside>
      </div>
    </section>
  );
}
