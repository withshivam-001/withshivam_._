import Image from "next/image";
import type { ArticleSection } from "@/data/articles";
import { ReadingBlock } from "@/components/journal/blocks";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function codeLabel(key: string) {
  return key.replace(/([a-z])([A-Z])/g, "$1 $2");
}

export function ContentBlocks({ sections }: { sections: ArticleSection[] }) {
  return (
    <>
        {sections.map((section, index) => (
          <section key={index} id={"section-" + index} data-layout={section.layout} data-motion={section.animation}>
            {section.heading && <h2>{section.heading}</h2>}
            {section.subheading && <h3>{section.subheading}</h3>}
            {section.image && (
              <figure className="article-image">
                <Image
                  unoptimized
                  src={section.image}
                  alt={
                    section.imageAlt ||
                    section.heading ||
                    "Article illustration"
                  }
                  fill
                  sizes="(max-width: 760px) 94vw, 740px"
                />
              </figure>
            )}
            <div className="block-copy">
            {section.text && (
              <ReactMarkdown
                disallowedElements={["img"]}
                remarkPlugins={[remarkGfm]}
              >
                {section.text}
              </ReactMarkdown>
            )}
            {section.description && <p>{section.description}</p>}
            {section.bulletPoints?.length ? (
              <ul>
                {section.bulletPoints.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.tips?.length ? (
              <>
                <h3>Tips</h3>
                <ul>
                  {section.tips.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {section.tools?.length ? (
              <>
                <h3>Tools</h3>
                <ul>
                  {section.tools.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {section.remarks?.length ? (
              <ul>
                {section.remarks.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.code &&
              Object.entries(section.code).map(([label, value]) => (
                <div key={label}>
                  <h3>{codeLabel(label)}</h3>
                  <pre>
                    <code>{value}</code>
                  </pre>
                </div>
              ))}
            </div>
            {section.items?.length ? (
              <div className={section.layout === "cards" ? "step-cards" : "post-gallery"}>
                {section.items.map((item,n) => (
                  <figure key={n} data-tone={item.image ? "photo" : item.tone}>
                    {item.image && <Image unoptimized src={item.image} alt={item.alt || ""} width={720} height={480} />}
                    {section.layout === "cards" && <div>
                      <span>{String(n+1).padStart(2,"0")}</span><span>{item.label}</span>
                    </div>}
                    {(item.title || item.body) && <figcaption>
                      {item.title && <strong>{item.title}</strong>}
                      {item.body && <p>{item.body}</p>}
                    </figcaption>}
                  </figure>
                ))}
              </div>
            ) : null}
            {section.elements?.map((element, i) => <ReadingBlock key={i} element={element} />)}
          </section>
        ))}
    </>
  );
}
