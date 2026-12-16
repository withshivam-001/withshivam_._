import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PageSchema } from "@/components/site/schema";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/motion/title";
import Image from "next/image";
import { getPortfolio } from "@/lib/portfolio-content";
import { absolute, pageMetadata } from "@/lib/metadata";

type Context = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Context): Promise<Metadata> {
  const { slug } = await params;
  const {panels:{services}}=await getPortfolio();
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return pageMetadata(service.seoTitle, service.seoDescription, "/services/" + slug, service.image);
}

export default async function ServicePage({ params }: Context) {
  const { slug } = await params;
  const {panels:{services}, projects}=await getPortfolio();
  const index = services.findIndex((item) => item.slug === slug);
  const service = services[index];
  if (!service) notFound();
  const example = projects.find(project => project.serviceId === service.id);
  const next = services[(index + 1) % services.length];

  return (
    <article className="shell inner-page">
      <PageSchema path={"/services/" + slug} name={service.title} entity={{ "@type": "Service", name: service.title, description: service.opening, image: absolute(service.image), provider: { "@id": absolute("/#person") } }} />
      <Breadcrumbs parent="Services" href="/services" title={service.title} />
      <PageHeading label={service.title} title={service.headline}><p>{service.opening}</p></PageHeading>
      <Image className="service-detail-image" width={1200} height={720} src={service.image} unoptimized alt={service.alt}/>
      <div className="service-detail-panel">
        <div data-reveal><h2>{service.detailTitle}</h2><p>{service.detail}</p><Link href={service.example} className="text-link">{service.exampleLabel} ↗</Link></div>
        <div data-reveal><h2>What we can include</h2><ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </div>
      <section className="service-qa">
        <h2>{service.question}</h2>
        <p>{service.answer}</p>
        {service.id === "care" && <>
          <h2>A focused review of an existing website</h2>
          <p>Send one page, the task that is failing and the device you used. I’ll review the issue and scope a change.</p>
        </>}
        {service.id === "development" && <>
          <h2>From Figma to a working web app</h2>
          <p>Share your main flow, existing components and any API details. I’ll identify the mobile layouts, error states and connections the build still needs.</p>
          <Link className="text-link" href="/blog/booking-recovery">See how I would handle an unavailable slot ↗</Link>
        </>}
      </section>
      <div className="actions"><Link className="text-link" href={example ? "/works/" + example.slug : "/works"}>{example ? "Explore " + example.title : "Explore project examples"}</Link><Link className="button button-dark" href={"/contact?service=" + service.id}>{service.action} <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      <Link className="next-link" href={"/services/" + next.slug}><div><span className="eyebrow">Next service</span><span>{next.title}</span></div><ArrowUpRight size={32} aria-hidden="true" /></Link>
    </article>
  );
}
