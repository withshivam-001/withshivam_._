"use client";
import { useRef, useState, type FormEvent } from "react";


const stages = ["Services", "Scope", "Your details", "Review"];
const groups = [
  [
    "Project type",
    "Landing page",
    "Business website",
    "Web app",
    "Online store",
    "Still deciding",
  ],
  [
    "Estimated budget in USD",
    "$350 to under $800",
    "$800 to under $1,500",
    "$1,500 to $3,000",
    "Over $3,000",
    "Let’s discuss",
  ],
  [
    "Preferred launch",
    "As soon as possible",
    "1–3 months",
    "3–6 months",
    "Still planning",
  ],
];
export function ContactForm({
  initialService,offers,
  mode,
  contactEmail,
}: {
  offers:{id:string;slug:string;title:string;help:string}[];
  contactEmail: string;
  initialService: string;
  mode: "email" | "outbox" | "disabled" | "inbox";
}) {
  const [step, setStep] = useState(0),
    [selected, select] = useState<string[]>(
      initialService ? [initialService] : [],
    ),
    [scope, setScope] = useState(["", "", ""]),
    [person, setPerson] = useState({
      name: "",
      email: "",
      location: "",
      url: "",
      brief: "",
    }),
    [notice, say] = useState(""),
    [pending, busy] = useState(false),
    [sent, done] = useState(false);
  const trap = useRef<HTMLInputElement>(null),
    heading = useRef<HTMLHeadingElement>(null),
    lock = useRef(false),
    previous = useRef({ key: "", id: "" });
  const services = offers.filter((x) => selected.includes(x.id)),
    serviceNames =
      services.map((x) => x.title).join(", ") || "Advice on where to start";
  const sections = [
    ["Services", serviceNames],
    [
      "Project scope",
      groups
        .map(([label], i) => label + ": " + (scope[i] || "To discuss"))
        .join("\n"),
    ],
    [
      "Contact details",
      [person.name, person.email, person.location, person.url, person.brief]
        .filter(Boolean)
        .join("\n"),
    ],
  ];
  const message = sections
    .map(([title, value]) => title + "\n" + value)
    .join("\n\n");
  const draft =
    "mailto:" +
    contactEmail +
    "?subject=" +
    encodeURIComponent("Project enquiry · " + serviceNames) +
    "&body=" +
    encodeURIComponent(message);
  function go(n: number) {
    setStep(n);
    say("");
    requestAnimationFrame(() => {
      const h = heading.current;
      h?.focus({ preventScroll: true });
      if (window.matchMedia("(max-width: 800px)").matches)
        h?.closest("form")?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (lock.current) return;
    if (step < 3) {
      go(step + 1);
      return;
    }
    if (mode === "disabled") {
      window.location.assign(draft);
      return;
    }
    lock.current = true;
    busy(true);
    say("");
    try {
      const key = JSON.stringify([person.name, person.email, message]);
      if (previous.current.key !== key) {
        const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), (v) =>
          v.toString(16).padStart(2, "0"),
        )
          .join("")
          .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
        previous.current = { key, id };
      }
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: person.name.trim(),
          email: person.email.trim(),
          service: services[0]?.slug || "",
          message,
          website: trap.current?.value || "",
          id: previous.current.id,
        }),
      });
      const result = await r.json();
      say(result.message);
      if (r.ok) {
        done(true);
        if (mode === "email" || mode === "inbox") window.gtag?.("event", "generate_lead");
      }
    } catch {
      say("The connection failed. Try again or open the email draft below.");
    } finally {
      lock.current = false;
      busy(false);
    }
  }
  if (sent)
    return (
      <section className="brief-card" role="status">
        <small>ENQUIRY COMPLETE</small>
        <h2>
          {mode === "outbox"
            ? "Test enquiry saved."
            : "Thank you for getting in touch."}
        </h2>
        <p>{notice}</p>
      </section>
    );
  return (
    <form
      id="enquiry-form"
      className="brief-card"
      onInvalidCapture={(e) => {
        const field = e.target;
        if (field instanceof HTMLInputElement) {
          say(
            field.id === "brief-email"
              ? "Enter a complete email address to continue."
              : "Enter your name (at least two characters) to continue.",
          );
        }
      }}
      onSubmit={submit}
      aria-busy={pending}
    >
      <div className="brief-progress" aria-hidden>
        {stages.map((s, i) => (
          <span key={s} data-done={i <= step} />
        ))}
      </div>
      <small>
        STEP 0{step + 1} / 04　·　{stages[step]}
      </small>
      <div key={step} className="brief-stage">
        <h2 ref={heading} tabIndex={-1}>
          {
            [
              "What do you need help with?",
              "What are you planning?",
              "How can I reach you?",
              "Does everything look right?",
            ][step]
          }
        </h2>
        {step === 0 && (
          <>
            <p>
              Choose as many services as you need, or continue if you’re unsure.
            </p>
            <div className="brief-options">
              {offers.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={selected.includes(o.id)}
                  onClick={() =>
                    select((s) =>
                      s.includes(o.id)
                        ? s.filter((x) => x !== o.id)
                        : [...s, o.id],
                    )
                  }
                >
                  {selected.includes(o.id) ? "✓ " : "+ "}
                  {o.title} — {o.help}
                </button>
              ))}
            </div>
          </>
        )}
        {step === 1 && <p>A rough idea is fine. You can skip any of these questions.</p>}
        {step === 1 &&
          groups.map(([label, ...options], i) => (
            <fieldset key={label}>
              <legend>{label}</legend>
              <div className="brief-options">
                {options.map((o) => (
                  <button
                    key={o}
                    type="button"
                    aria-pressed={scope[i] === o}
                    onClick={() =>
                      setScope((s) => s.map((x, j) => (i === j ? (x === o ? "" : o) : x)))
                    }
                  >
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        {step === 2 && (
          <>
            {(
              [
                ["name", "Your name", "name", 100],
                ["email", "Email address", "email", 254],
                ["location", "Location (optional)", "country-name", 100],
                ["url", "Current website (optional)", "url", 200],
              ] as const
            ).map(([key, label, ac, max]) => (
              <div className="field" key={key}>
                <label htmlFor={"brief-" + key}>{label}</label>
                <input
                  id={"brief-" + key}
                  name={key === "url" ? "projectUrl" : key}
                  autoCapitalize={
                    key === "email" || key === "url" ? "none" : undefined
                  }
                  inputMode={
                    key === "url" ? "url" : key === "email" ? "email" : "text"
                  }
                  value={person[key]}
                  autoComplete={ac}
                  type={key === "email" ? "email" : "text"}
                  required={key === "name" || key === "email"}
                  pattern={
                    key === "name"
                      ? ".*\\S.*\\S.*"
                      : key === "email"
                        ? "[^\\s@]+@[^\\s@]+\\.[^\\s@]+"
                        : undefined
                  }
                  maxLength={max}
                  onChange={(e) =>
                    setPerson({ ...person, [key]: e.target.value })
                  }
                />
              </div>
            ))}
            <div className="field">
              <label htmlFor="brief-message">
                Project notes (optional)
              </label>
              <textarea
                id="brief-message"
                placeholder="What should the visitor be able to do? Include links, problems or must-have features."
                rows={4}
                maxLength={1600}
                value={person.brief}
                onChange={(e) =>
                  setPerson({ ...person, brief: e.target.value })
                }
              />
            </div>
          </>
        )}
        {step === 3 && (
          <>
            {sections.map(([title, value], i) => (
              <div className="brief-review" key={title}>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => go(i)}
                  aria-label={"Edit " + title}
                >
                  Edit {["services", "scope", "contact details"][i]}
                </button>
                <strong>{title}</strong>
                <p>{value}</p>
              </div>
            ))}
            {mode === "disabled" && (
              <p>
                Your enquiry will open as an addressed email draft. Press Send
                in your email app to deliver it to Shivam.
              </p>
            )}
          </>
        )}
      </div>
      {step === 3 && <p className="brief-privacy">I’ll use these details to review your enquiry and reply by email.</p>}
      <div className="contact-trap" aria-hidden>
        <label>
          Leave empty
          <input ref={trap} name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="brief-controls">
        {step > 0 && (
          <button
            type="button"
            className="brief-back"
            disabled={pending}
            onClick={() => go(step - 1)}
          >
            ← Back
          </button>
        )}
        <button className="offer-action" disabled={pending} type="submit">
          {step < 3
            ? ["Project scope", "Your details", "Review enquiry"][step]
            : pending
              ? "Sending…"
              : mode === "disabled"
                ? "Open email draft"
                : mode === "outbox"
                  ? "Save test enquiry"
                  : "Send enquiry"}{" "}
          <b aria-hidden>↗</b>
        </button>
      </div>
      <p role="status">{notice}</p>
      {notice && <a href={draft}>Open email draft</a>}
    </form>
  );
}
