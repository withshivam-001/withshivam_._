import { PageHeading } from "@/components/motion/title";
import { Process, ServiceList } from "@/components/sections/portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Services", "Frontend, full-stack, integrations, and website optimization services.", "/services");

export default function ServicesPage() {
  return (
    <>
      <section className="shell inner-page">
        <PageHeading label="Services" title="Design to development."><p>I work on the interface, the application behind it, or the parts of an existing website that need attention.</p></PageHeading>
        <ServiceList archive />
      </section>
      <Process />
    </>
  );
}
