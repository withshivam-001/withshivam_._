import type { ReactNode } from "react";

export function AnimatedWords({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="title-words" aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <span className="word-clip" key={index}><span style={{ animationDelay: index * 55 + "ms" }}>{word}</span></span>
        ))}
      </span>
    </>
  );
}

export function PageHeading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <header className="page-heading">
      <p className="eyebrow"><span className="eyebrow-line" />{label}</p>
      <h1><AnimatedWords text={title} /></h1>
      {children && <div className="page-lead">{children}</div>}
    </header>
  );
}
