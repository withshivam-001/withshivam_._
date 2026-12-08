"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="shell section-block">
      <h1 className="display-heading">This page hit a snag.</h1>
      <p className="page-lead">Try loading it again, or return to the homepage.</p>
      <div className="actions"><button type="button" className="button button-dark" onClick={reset}>Try again</button><Link href="/" className="button button-outline">Go home</Link></div>
    </section>
  );
}
