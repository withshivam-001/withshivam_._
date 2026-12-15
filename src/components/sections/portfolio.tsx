import { Download } from "lucide-react";

import {getPortfolio} from "@/lib/portfolio-content";
import { processSteps, skills } from "@/data/services";

export function Skills() {
  return (
    <div className="skills-grid">
      {skills.map(({ title, items }) => (
        <div key={title} data-reveal><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>
      ))}
    </div>
  );
}

export function Process() {
  return (
    <section className="section-block process-band" aria-labelledby="process-heading">
      <div className="shell process-layout" data-process>
        <div className="process-title">
          <p className="eyebrow"><span className="eyebrow-line" />Process</p>
          <h2 className="display-heading" id="process-heading">How I build.</h2>
          <p>A practical path from the first conversation to a working release.</p>
        </div>
        <div className="process-rail">
          <span className="process-progress" data-process-progress aria-hidden="true" />
          <ol className="process-steps">
            {processSteps.map(({ title, description }, index) => (
              <li key={title} data-reveal>
                <span className="eyebrow" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export async function GuideDownload({ className = "button button-outline" }: { className?: string }) {
  const {media}=await getPortfolio();
  return <a className={className} href={media.guide} download><Download size={17} aria-hidden="true" /> Services & pricing (PDF)</a>;
}
