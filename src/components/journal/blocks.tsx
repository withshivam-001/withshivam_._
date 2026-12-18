import type { ArticleElement, Branch } from "@/data/articles";

function Tree({ items }: { items: Branch[] }) {
  return <ul>{items.map(item => <li key={item.label}>
    {item.label}{item.children && <Tree items={item.children} />}
  </li>)}</ul>;
}

function list(items: string[]) {
  return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function body(e: ArticleElement) {
  switch (e.type) {
    case "quote": return <blockquote>{e.text}</blockquote>;
    case "example":
    case "takeaway":
    case "callout": return <p>{e.text}</p>;
    case "persona": return <>
      <h3>{e.name}, {e.age}</h3>
      <p>{e.role} · {e.device}</p><blockquote>{e.quote}</blockquote>
      <p><strong>Goal</strong> {e.goal}</p>
      <strong>Motivations</strong>{list(e.motivations)}
      <strong>Pain points</strong>{list(e.painPoints)}
    </>;
    case "comparison":
    case "do-dont": {
      const sides = e.type === "comparison" ? [e.left, e.right] :
        [{title:"Do", items:e.do}, {title:"Avoid", items:e.dont}];
      return <div className="reading-pair">{sides.map(side =>
        <div key={side.title}><strong>{side.title}</strong>
          {"description" in side && <p>{side.description}</p>}{list(side.items)}
        </div>)}</div>;
    }
    case "tree": return <Tree items={e.items}/>;
    case "checklist": return e.items.map(item =>
      <label key={item}><input type="checkbox"/>{item}</label>);
    case "process":
    case "flow": return <ol>{e.steps.map((step,i) =>
      <li key={i}><strong>{step.title || step.label}</strong>{step.description && " — " + step.description}</li>)}</ol>;
    case "table": return <div className="reading-scroll" tabIndex={0} role="region" aria-label={e.title || "Comparison"}>
      <table><thead><tr>{e.columns.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead>
      <tbody>{e.rows.map((row,i) => <tr key={i}>{row.map((v,j) => <td key={j}>{v}</td>)}</tr>)}</tbody></table>
    </div>;
    case "wireframe": return <div className="reading-sketch">{e.components.map((c,i) =>
      <div key={i} data-part={c.type}>{c.label || c.items?.map(item => <span key={item}>{item}</span>)}</div>)}</div>;
    case "interaction":
    case "component-preview": return <dl>{(e.type === "interaction" ? e.states : e.components).map(c =>
      <div key={c.state}><dt>{c.state}</dt><dd>{c.label}{"description" in c && " — " + c.description}</dd></div>)}</dl>;
    case "case-study": return <dl>{Object.entries({
      Task:e.task, Observation:e.observation, Problem:e.problem, Solution:e.solution, "Expected outcome":e.expectedOutcome
    }).map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
    case "challenge": return <>
      <p>{[e.tool,e.duration,e.difficulty].filter(Boolean).join(" · ")}</p>
      {list(e.deliverables)}<p><strong>Success criteria</strong> — {e.successCriteria}</p>
    </>;
    case "faq": return e.items.map(item => <details key={item.question}>
      <summary>{item.question}</summary><p>{item.answer}</p>
    </details>);
    case "links": return <ul>{e.items.map(item => <li key={item.href}>
      <a href={item.href}>{item.label} ↗</a></li>)}</ul>;
  }
}

export function ReadingBlock({ element }: { element: ArticleElement }) {
  return <div className="reading-block" data-kind={element.type}>
    {element.title && <h3>{element.title}</h3>}{body(element)}
  </div>;
}
