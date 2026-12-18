"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRotation } from "./use-rotation";

type Cover = { image: string; alt: string };

export function BlogSpotlight({ covers }: { covers: Cover[] }) {
  const { offset, interaction } = useRotation(covers.length, 5000);
  const cover = covers[offset % covers.length];
  return (
    <div className="blog-spotlight">
      <Link href="/blog" className="hero-blog" {...interaction}>
        {cover && (
          <Image key={cover.image} src={cover.image} unoptimized width={560} height={320} alt={cover.alt} />
        )}
        <span>Explore the blog <ArrowRight size={18} aria-hidden /></span>
      </Link>
    </div>
  );
}
