import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/motion/title";
import Image from "next/image";
import { getPortfolio } from "@/lib/portfolio-content";
import { pageMetadata } from "@/lib/metadata";

type Context = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Context): Promise<Metadata> {
  const { slug } = await params;
  const {panels:{services}}=await getPortfolio();
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return pageMetadata(service.title, service.description, "/services/" + slug, service.image);
}

export default async function ServicePage({ params }: Context) {
  const { slug } = await params;
  const {panels:{services}}=await getPortfolio();
  const index = services.findIndex((item) => item.slug === slug);
  const service = services[index];
  if (!service) notFound();
  const next = services[(index + 1) % services.length];

  return (
    <article className="shell inner-page">
      <Link href="/services" className="back-link">← All services</Link>
      <PageHeading label={"Service " + String(index+1).padStart(2,"0")} title={service.title}><p>{service.description}</p></PageHeading>
      <Image className="service-detail-image" width={1200} height={720} src={service.image} unoptimized alt={service.alt}/>
      <div className="service-detail-panel">
        <div data-reveal><h2>How I work</h2><p>{service.lead}</p></div>
        <div data-reveal><h2>What it can include</h2><ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </div>
      <div className="actions"><Link className="button button-dark" href={"/contact?service=" + slug}>Discuss this service <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      <Link className="next-link" href={"/services/" + next.slug}><div><span className="eyebrow">Next service</span><span>{next.title}</span></div><ArrowUpRight size={32} aria-hidden="true" /></Link>
    </article>
  );
}
