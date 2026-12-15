"use client";
import {
  createContext,
  useContext,
  useRef,
  useState,
  useTransition,
  type FormEvent,
} from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ArrowRight,
  FileText,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import type { defaultMedia, Panels, AboutContent } from "@/data/editorial";
import type { Article } from "@/data/articles";
import { Field } from "./forms";
import { publishPanel, publishArticle } from "./actions";

const UploadContext = createContext({
  busy: false,
  change: (_state: boolean) => {
    void _state;
  },
});
function Asset({
  name,
  label,
  initial = "",
  pdf = false,
  optional = false,
}: {
  name: string;
  label: string;
  initial?: string;
  pdf?: boolean;
  optional?: boolean;
}) {
  const [src, set] = useState(initial);
  const [status, notify] = useState("");
  const [loading, start] = useState(false);
  const { busy, change } = useContext(UploadContext);
  async function upload(file: File) {
    if (busy) return;
    if (file.size > 4 * 1024 * 1024) {
      notify("Choose a file up to 4 MB.");
      return;
    }
    start(true);
    change(true);
    notify("");
    try {
      const response = await fetch(
        pdf ? "/admin/upload?type=guide" : "/admin/upload",
        { method: "POST", body: file },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      set(result.src);
    } catch (e) {
      notify(e instanceof Error ? e.message : "Could not upload. Try again.");
    } finally {
      start(false);
      change(false);
    }
  }
  const valid = pdf
    ? /^\/(documents|portfolio-media)\/[\w/! -]+\.pdf$/i.test(src)
    : /^\/(images|portfolio-media)\/[\w/! -]+\.(png|webp|avif|jpe?g)$/i.test(
        src,
      );
  return (
    <div className="asset-field">
      <label htmlFor={"asset-" + name}>{label}</label>
      <div className="asset-picker">
        {valid && !pdf ? (
          <Image
            unoptimized
            width={160}
            height={110}
            alt={label + " preview"}
            src={src}
          />
        ) : null}
        {pdf && <FileText size={30} aria-hidden />}
        <div>
          <label className="owner-picker">
            <Upload size={15} aria-hidden />
            {loading ? "Uploading…" : pdf ? "Upload PDF" : "Upload image"}
            <input
              type="file"
              aria-label={"Upload " + label}
              disabled={busy}
              accept={
                pdf ? "application/pdf" : "image/png,image/jpeg,image/webp"
              }
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void upload(file);
                e.target.value = "";
              }}
            />
          </label>
          {valid && (
            <a href={src} target="_blank" rel="noreferrer">
              Open {pdf ? "guide" : "image"} ↗
            </a>
          )}
        </div>
      </div>
      <input
        type="text"
        name={name}
        id={"asset-" + name}
        value={src}
        required={!optional}
        maxLength={800}
        placeholder={pdf ? "/documents/services-and-pricing.pdf" : "/images/my-photo.webp"}
        onChange={(e) => {
          set(e.target.value);
          notify("");
        }}
      />
      {status && <p role="alert">{status}</p>}
    </div>
  );
}

function HomeMedia({ media: m }: { media: typeof defaultMedia }) {
  return (
    <>
      <fieldset>
        <legend>Homepage portrait</legend>
        <small>
          The same photo appears in the hero, FAQ and contact panels. A
          transparent PNG or WebP works best for the portrait.
        </small>
        <Asset name="heroImage" label="Hero portrait" initial={m.heroImage} />
      </fieldset>
      <fieldset>
        <legend>Services and pricing</legend>
        <small>
          This PDF is public. All services and pricing links will use it.
        </small>
        <Asset name="guide" label="Services and pricing PDF" pdf initial={m.guide} />
      </fieldset>
      <fieldset>
        <legend>Process photos</legend>
        <div className="editor-pair">
          <Asset
            name="discoverImage"
            label="Discover"
            initial={m.discoverImage}
          />
          <Asset
            name="launchImage"
            label="Launch & grow"
            initial={m.launchImage}
          />
        </div>
      </fieldset>
    </>
  );
}
function Services({ panels: p }: { panels: Panels }) {
  return (
    <>
      <fieldset>
        <legend>Page headings</legend>
        <Field
          name="heading"
          label="Homepage heading"
          value={p.heading}
          max={100}
        />
        <Field
          name="intro"
          label="Homepage introduction"
          value={p.intro}
          max={400}
          rows={2}
        />
        <Field
          name="pageHeading"
          label="Services heading"
          value={p.pageHeading}
          max={120}
        />
        <Field
          name="pageIntro"
          label="Services introduction"
          value={p.pageIntro}
          max={500}
          rows={3}
        />
      </fieldset>
      {p.services.map((o, i) => {
        const pre = o.id + "-";
        return (
          <details key={o.id} className="editor-fold" open={i === 0}>
            <summary>
              0{i + 1}　{o.title}
            </summary>
            <div className="editor-fields">
              <Field
                name={pre + "title"}
                label="Service name"
                value={o.title}
                max={60}
              />
              <Field
                name={pre + "description"}
                label="Homepage description"
                value={o.description}
                rows={2}
                max={260}
              />
              <Asset
                name={pre + "image"}
                label={o.title + " image"}
                initial={o.image}
              />
              <Field
                name={pre + "alt"}
                label="Image description"
                value={o.alt}
                max={220}
              />
              <Field
                name={pre + "lead"}
                label="Service introduction"
                value={o.lead}
                rows={3}
                max={900}
              />
              <details className="owner-extra">
                <summary>Service page, enquiry and search text</summary>
                <Field name={pre + "headline"} label="Detail page heading" value={o.headline} max={140} />
                <Field name={pre + "opening"} label="Detail page introduction" value={o.opening} max={800} rows={3} />
                <Field name={pre + "detailTitle"} label="Approach heading" value={o.detailTitle} max={140} />
                <Field name={pre + "detail"} label="How you handle this work" value={o.detail} max={1500} rows={4} />
                <Field name={pre + "question"} label="Common question" value={o.question} max={220} />
                <Field name={pre + "answer"} label="Answer" value={o.answer} max={900} rows={3} />
                <Field name={pre + "action"} label="Enquiry button" value={o.action} max={90} />
                <Field name={pre + "help"} label="Contact form prompt" value={o.help} max={100} />
                <Field name={pre + "seoTitle"} label="Search title" value={o.seoTitle} max={180} />
                <Field name={pre + "seoDescription"} label="Search description" value={o.seoDescription} max={320} rows={3} />
              </details>
              <div className="editor-pair">
                <Field
                  name={pre + "timing"}
                  label="Timing"
                  value={o.timing}
                  max={90}
                />
                <Field
                  name={pre + "stack"}
                  label="Built on"
                  value={o.stack}
                  max={240}
                />
              </div>
              <Field
                name={pre + "items"}
                label="What’s included"
                hint="One item per line"
                value={o.items.join("\n")}
                rows={6}
                max={1800}
              />
            </div>
          </details>
        );
      })}
    </>
  );
}
function About({ page: a }: { page: AboutContent }) {
  return (
    <>
      <fieldset>
        <legend>About on the homepage</legend>
        <Field
          name="homeTitle"
          label="Opening words"
          value={a.homeTitle}
          max={80}
        />
        <Field
          name="homeSubtitle"
          label="Heading continuation"
          value={a.homeSubtitle}
          max={180}
        />
        <Field
          name="bio"
          label="Bio"
          hint="Also shown on the About page and author page."
          value={a.bio}
          rows={4}
          max={1500}
        />
        <Asset
          name="homeImage"
          label="Homepage About image"
          initial={a.homeImage}
        />
      </fieldset>
      <fieldset>
        <legend>About page</legend>
        <Field
          name="heading"
          label="Main heading"
          value={a.heading}
          max={180}
        />
        <Field
          name="intro"
          label="Introduction"
          value={a.intro}
          rows={3}
          max={900}
        />
        <Asset
          name="portrait"
          label="About page portrait"
          initial={a.portrait}
        />
        <Field
          name="storyTitle"
          label="Story heading"
          value={a.storyTitle}
          max={180}
        />
        <Field name="story" label="Story" value={a.story} rows={5} max={3000} />
      </fieldset>
      <details className="editor-fold">
        <summary>Work principles</summary>
        <div className="editor-fields">
          <Field
            name="principlesTitle"
            label="Section heading"
            value={a.principlesTitle}
            max={180}
          />
          <Field
            name="principlesIntro"
            label="Introduction"
            value={a.principlesIntro}
            max={400}
          />
          {a.principles.map((p, i) => (
            <div key={i} className="editor-group">
              <Field
                name={"label" + i}
                label={"Principle " + (i + 1)}
                value={p.label}
                max={70}
              />
              <Field
                name={"title" + i}
                label="Heading"
                value={p.title}
                max={180}
              />
              <Field
                name={"detail" + i}
                label="Description"
                value={p.detail}
                max={600}
                rows={2}
              />
            </div>
          ))}
        </div>
      </details>
      <fieldset>
        <legend>Image gallery</legend>
        <Field
          name="galleryTitle"
          label="Gallery heading"
          value={a.galleryTitle}
          max={180}
        />
        <label>
          Gallery layout
          <select name="layout" defaultValue={a.layout}>
            <option value="grid">Three columns</option>
            <option value="feature">
              Large photo above two smaller photos
            </option>
            <option value="stacked">Full-width photos</option>
          </select>
        </label>
        {a.gallery.map((p, i) => (
          <div key={i} className="editor-group">
            <Asset
              name={"gallery" + i}
              label={"Gallery photo " + (i + 1)}
              initial={p.image}
            />
            <Field
              name={"alt" + i}
              label="Image description"
              value={p.alt}
              max={240}
            />
            <Field
              name={"caption" + i}
              label="Caption heading"
              value={p.caption}
              max={120}
            />
            <Field
              name={"description" + i}
              label="Caption"
              value={p.description}
              max={420}
              rows={2}
            />
          </div>
        ))}
      </fieldset>
      <fieldset>
        <legend>Contact panel</legend>
        <Field
          name="contactTitle"
          label="Closing heading"
          value={a.contactTitle}
          max={180}
        />
        <Asset
          name="contactImage"
          label="Closing image"
          initial={a.contactImage}
        />
      </fieldset>
    </>
  );
}

function Post({
  article: a,
  today,
  changed,
}: {
  article?: Article;
  today: string;
  changed: () => void;
}) {
  const [ids, setIds] = useState(() => a?.content.map((_, i) => i) ?? [0]);
  const nextId = useRef(ids.length);
  function move(i: number, by: number) {
    const result = ids.slice();
    [result[i], result[i + by]] = [result[i + by], result[i]];
    setIds(result);
    changed();
  }
  return (
    <>
      <input type="hidden" name="editing" value={a?.slug || ""} />
      <fieldset>
        <legend>Article details</legend>
        <Field name="title" label="Article title" value={a?.title} max={200} />
        <Field
          name="slug"
          label="Article URL slug"
          readOnly={!!a}
          value={a?.slug}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          hint={
            a
              ? "/blog/" + a.slug
              : "Use lowercase letters, numbers and hyphens, e.g. a-design-guide."
          }
          max={160}
        />
        <Field
          name="shortDesc"
          label="Subtitle and summary"
          value={a?.shortDesc}
          rows={3}
          max={600}
        />
        <Field name="seoTitle" label="Search title (optional)" value={a?.seoTitle} max={180} optional hint="Leave blank to use the article title." />
        <Field name="seoDescription" label="Search description (optional)" value={a?.seoDescription} max={320} rows={3} optional hint="Leave blank to use the summary." />
        <Field name="category" label="Topic" value={a?.category} max={60} />
        <div className="editor-pair">
          <Field
            name="date"
            label="Article date"
            type="date"
            value={a?.date || today}
          />
          <Field
            name="readTime"
            label="Reading time"
            optional
            hint="Leave blank to calculate automatically."
            max={40}
            value={a?.readTime}
          />
        </div>
        <Asset name="image" label="Cover image" initial={a?.image} />
        <Field
          name="imageAlt"
          label="Cover image description"
          optional
          max={240}
          value={a?.imageAlt}
        />
      </fieldset>
      {ids.map((id, i) => {
        const section = a?.content[id],
          pre = id + "-";
        return (
          <fieldset key={id}>
            <legend>Section {i + 1}</legend>
            <input type="hidden" name="section" value={id} />
            <div className="section-controls">
              <button type="button" disabled={!i} onClick={() => move(i, -1)}>
                <ArrowUp size={14} />
                Up
              </button>
              <button
                type="button"
                disabled={i === ids.length - 1}
                onClick={() => move(i, 1)}
              >
                <ArrowDown size={14} />
                Down
              </button>
              {ids.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Remove this section from the draft?")) {
                      setIds(ids.filter((n) => n !== id));
                      changed();
                    }
                  }}
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              )}
            </div>
            <Field
              name={pre + "heading"}
              label="Heading"
              optional
              max={250}
              value={section?.heading}
            />
            <Field
              name={pre + "subheading"}
              label="Subheading"
              optional
              max={320}
              value={section?.subheading}
            />
            <Field
              name={pre + "text"}
              label="Body"
              optional
              rows={6}
              max={30000}
              hint="Use a blank line between paragraphs. Markdown is supported."
              value={section?.text}
            />
            {section?.description && (
              <Field
                name={pre + "description"}
                label="Description"
                optional
                rows={3}
                max={6000}
                value={section.description}
              />
            )}
            <Field
              name={pre + "bullets"}
              label="Bullet points"
              optional
              hint="One per line"
              max={9000}
              rows={3}
              value={section?.bulletPoints?.join("\n")}
            />
            <Asset
              name={pre + "image"}
              label={"Section " + (i + 1) + " image"}
              optional
              initial={section?.image}
            />
            <Field
              name={pre + "imageAlt"}
              label="Image description"
              optional
              value={section?.imageAlt}
              max={240}
            />
            {(section?.code ||
              section?.tips ||
              section?.remarks ||
              section?.tools) && (
              <small>
                Existing code, notes, tips and tool lists stay with this
                section.
              </small>
            )}
          </fieldset>
        );
      })}
      {ids.length < 30 && (
        <button
          className="owner-add-section"
          type="button"
          onClick={() => {
            setIds([...ids, nextId.current++]);
            changed();
          }}
        >
          <Plus size={17} />
          Add section
        </button>
      )}
    </>
  );
}

type Panel =
  | { tab: "media"; media: typeof defaultMedia }
  | { tab: "services"; panels: Panels }
  | { tab: "about"; page: AboutContent }
  | { tab: "journal"; article?: Article; today: string };
export function ContentEditor(props: Panel & { saved: boolean }) {
  const [pending, run] = useTransition(),
    [busy, change] = useState(false),
    [dirty, setDirty] = useState(false),
    [error, fail] = useState("");
  const changed = () => {
    setDirty(true);
    fail("");
  };
  const labels = {
    journal: "Publish article",
    media: "Save photos & guide",
    about: "Save About",
    services: "Save services",
  };
  function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || busy) return;
    const data = new FormData(event.currentTarget);
    run(async () => {
      const action = props.tab === "journal" ? publishArticle : publishPanel;
      const message = await action(data);
      if (message) fail(message);
      else setDirty(false);
    });
  }
  return (
    <UploadContext.Provider value={{ busy, change }}>
      <form
        className="owner-editor"
        method="post"
        onSubmit={publish}
        onChange={changed}
      >
        <input type="hidden" name="panel" value={props.tab} />
        <p className="asset-help">
          Upload a JPG, PNG, WebP or guide PDF up to 4 MB, or type the path of a
          file in <code>/images/</code> or <code>/documents/</code>. Changes go
          live when you save.
        </p>
        {props.tab === "media" ? (
          <HomeMedia media={props.media} />
        ) : props.tab === "about" ? (
          <About page={props.page} />
        ) : props.tab === "services" ? (
          <Services panels={props.panels} />
        ) : (
          <Post article={props.article} today={props.today} changed={changed} />
        )}
        <div className="owner-save">
          {error ? (
            <p role="alert">{error}</p>
          ) : (
            <p role="status">
              {busy
                ? "Uploading…"
                : dirty
                  ? "Unsaved changes"
                  : props.saved
                    ? "Changes published."
                    : ""}
            </p>
          )}
          <button className="owner-primary" disabled={busy || pending}>
            {pending ? "Saving…" : labels[props.tab]} <ArrowRight size={17} />
          </button>
        </div>
      </form>
    </UploadContext.Provider>
  );
}
