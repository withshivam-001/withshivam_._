import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/motion/title";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

type Context = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Context): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return pageMetadata(service.title, service.description, "/services/" + slug);
}

export default async function ServicePage({ params }: Context) {
  const { slug } = await params;
  const index = services.findIndex((item) => item.slug === slug);
  const service = services[index];
  if (!service) notFound();
  const next = services[(index + 1) % services.length];

  return (
    <article className="shell inner-page">
      <Link href="/services" className="back-link">← All services</Link>
      <PageHeading label={"Service " + service.mark} title={service.title}><p>{service.description}</p></PageHeading>
      <div className="service-detail-panel">
        <div data-reveal><h2>How I work</h2><p>{service.approach}</p></div>
        <div data-reveal><h2>What it can include</h2><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </div>
      <div className="actions"><Link className="button button-dark" href={"/contact?service=" + slug}>Discuss this service <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      <Link className="next-link" href={"/services/" + next.slug}><div><span className="eyebrow">Next service</span><span>{next.title}</span></div><ArrowUpRight size={32} aria-hidden="true" /></Link>
    </article>
  );
}
