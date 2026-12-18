"use client";
import { contactBatchSize, contactVideoLimit, standardLimit } from "@/data/upload-limits";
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
import { layouts, animations, type Layout, type BlockItem } from "@/data/block-layouts";
import type { ContactPageContent } from "@/data/contact-page";
import Link from "next/link";
import type { Article } from "@/data/articles";
import { Field } from "./field";
import { ProjectFields, SiteFields } from "./forms";
import type { Project } from "@/data/projects";
import type { SiteSettings } from "@/lib/portfolio-content";
import { publishPanel, publishArticle, publishProject, publishSettings } from "./actions";

const UploadContext = createContext({
  busy: false,
  changed: () => {},
  change: (_state: boolean) => {
    void _state;
  },
});
async function uploadContactVideo(file: File, progress: (value:number)=>void) {
  async function send(type: "part" | "finish", body: Blob | string) {
    for (let attempt=0; ; attempt++) {
      const response = await fetch("/admin/upload?type=contact-" + type, {method:"POST",body}).catch(()=>null);
      if (attempt < 2 && (!response || response.status >= 500)) {
        await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));
        continue;
      }
      if (!response) throw new Error("Connection lost. Please retry the video upload.");
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      return result;
    }
  }
  const ids:string[] = [];
  for (let start=0; start<file.size; start+=contactBatchSize) {
    const part = file.slice(start,start+contactBatchSize);
    const result = await send("part",part);
    ids.push(result.id);
    progress(Math.floor(99*(start+part.size)/file.size));
  }
  return send("finish",JSON.stringify(ids));
}

function Asset({
  name,
  label,
  initial = "",
  pdf = false,
  video = false,
  onSourceChange,
  optional = false,
}: {
  name: string;
  label: string;
  initial?: string;
  pdf?: boolean;
  video?: boolean;
  onSourceChange?: (value: string) => void;
  optional?: boolean;
}) {
  const [src, set] = useState(initial);
  const largeVideo = video && name === "nextVideo";
  const [progress, setProgress] = useState(0);
  const [status, notify] = useState("");
  const [loading, start] = useState(false);
  const { busy, change, changed } = useContext(UploadContext);
  async function upload(file: File) {
    if (busy) return;
    if (file.size > (largeVideo ? contactVideoLimit : standardLimit)) {
      notify(largeVideo ? "Choose a Contact video up to 70 MB." : "Choose a file up to 4 MB.");
      return;
    }
    setProgress(0);
    start(true);
    change(true);
    notify("");
    try {
      let result: {src:string};
      if (largeVideo && file.size > standardLimit) {
        result = await uploadContactVideo(file,setProgress);
      } else {
        const response = await fetch(
          video ? "/admin/upload?type=video" : pdf ? "/admin/upload?type=guide" : "/admin/upload",
          { method: "POST", body: file },
        );
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        result = data;
      }
      set(result.src);
      onSourceChange?.(result.src);
      changed();
    } catch (e) {
      notify(e instanceof Error ? e.message : "Could not upload. Try again.");
    } finally {
      start(false);
      change(false);
    }
  }
  const kind = video ? "video" : pdf ? "PDF" : "image";
  const valid = video
    ? /^\/(videos|portfolio-media)\/[\w/ -]+\.(mp4|webm)$/i.test(src)
    : pdf
    ? /^\/(documents|portfolio-media)\/[\w/! -]+\.pdf$/i.test(src)
    : /^\/(images|portfolio-media)\/[\w/! -]+\.(png|webp|avif|jpe?g)$/i.test(
        src,
      );
  return (
    <div className="asset-field">
      <label htmlFor={"asset-" + name}>{label}</label>
      <div className="asset-picker">
        {valid && video && <video key={src} src={src} controls muted playsInline preload="metadata" width={200} />}
        {valid && !pdf && !video ? (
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
            {loading ? (progress ? "Uploading " + progress + "%" : "Uploading…") : "Upload " + kind}
            <input
              type="file"
              aria-label={"Upload " + label}
              disabled={busy}
              accept={
                video ? "video/mp4,video/webm" : pdf ? "application/pdf" : "image/png,image/jpeg,image/webp"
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
              Open {kind} ↗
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
        placeholder={video ? "/videos/contact.mp4" : pdf ? "/documents/services-and-pricing.pdf" : "/images/my-photo.webp"}
        onChange={(e) => {
          set(e.target.value);
          onSourceChange?.(e.target.value);
          notify("");
        }}
      />
      {optional && src && <button type="button" className="item-remove" disabled={busy}
        onClick={() => { set(""); onSourceChange?.(""); notify(""); changed(); }}>
        <Trash2 size={14} /> Remove {kind}
      </button>}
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
          A transparent PNG or WebP works best for the portrait.
        </small>
        <Asset name="heroImage" label="Hero portrait" initial={m.heroImage} />
      </fieldset>
      <fieldset>
        <legend>Services and pricing</legend>
        <small>
          Default public PDF for services and pricing links.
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
// Keep stable field names so reordering rows also preserves unsaved inputs.
function useRows(count: number, changed: () => void) {
  const [ids, setIds] = useState(() => Array.from({ length:count }, (_, i) => i));
  const next = useRef(count);
  function update(order: number[]) {
    setIds(order);
    changed();
  }
  function add() {
    const id = next.current++;
    update([...ids, id]);
    return id;
  }
  function move(index: number, by: number) {
    const order = ids.slice();
    order.splice(index, 1);
    order.splice(index + by, 0, ids[index]);
    update(order);
  }
  function remove(id: number) {
    update(ids.filter(n => n !== id));
  }
  return { ids, add, move, remove };
}

function ContactEditor({page:m,changed}:{page:ContactPageContent;changed:()=>void}) {
  const [mode,setMode] = useState(m.nextMode);
  const { ids, add, move, remove } = useRows(m.steps.length, changed);
  return <>
      <fieldset>
        <legend>What happens next · Image or video</legend>
        <label>Show on the contact page
          <select name="nextMode" value={mode} onChange={e=>setMode(e.target.value)}>
            <option value="image">Image</option>
            <option value="video">Video · autoplay and loop</option>
          </select>
        </label>
        <small>The image also appears while the video loads. Leave it blank to use the Discover photo.</small>
        <Asset name="nextImage" label="Contact image" initial={m.nextImage} optional />
        <small>Upload an MP4 or WebM up to 70 MB, or use a file in /videos/. The public video plays muted.</small>
        <Asset name="nextVideo" label="Contact video" initial={m.nextVideo} video optional
          onSourceChange={src=>setMode(src.trim() ? "video" : "image")} />
        <Field name="nextAlt" label="Image description" value={m.nextAlt} optional max={240}/>
      </fieldset>
      <fieldset>
        <legend>What happens next · Timeline</legend>
        <Field name="nextHeading" label="Section heading" value={m.nextHeading} max={180}/>
        {ids.map((id,i)=>{
          const pre="step-"+id+"-";
          const step=m.steps[id];
          return <div className="editor-group" key={id}>
            <input type="hidden" name="step-item" value={id}/>
            <div className="section-controls">
              <strong>Step {i+1}</strong>
              <button type="button" disabled={!i} onClick={()=>move(i,-1)}><ArrowUp size={14}/> Up</button>
              <button type="button" disabled={i===ids.length-1} onClick={()=>move(i,1)}><ArrowDown size={14}/> Down</button>
              <button type="button" disabled={ids.length===1} onClick={()=>{
                if(window.confirm("Remove this step from the draft?")) remove(id);
              }}><Trash2 size={14}/> Remove</button>
            </div>
            <Field name={pre+"when"} label="Timing" value={step?.when} max={100}/>
            <Field name={pre+"title"} label="Step title" value={step?.title} max={180}/>
            <Field name={pre+"copy"} label="Description" rows={3} value={step?.copy} max={900}/>
          </div>;
        })}
        {ids.length<24 && <button type="button" className="owner-add-section" onClick={add}><Plus size={16}/> Add step</button>}
      </fieldset>
      <fieldset>
        <legend>Page introduction</legend>
        <Field name="label" label="Page label" value={m.label} max={80}/>
        <Field name="availability" label="Availability text" hint="Leave blank to use site availability." optional value={m.availability} max={100}/>
        <Field name="heading" label="Main heading" value={m.heading} max={180}/>
        <Field name="intro" label="Introduction" value={m.intro} rows={4} max={1500}/>
        <Field name="start" label="Mobile enquiry button" value={m.start} max={80}/>
        <Field name="email" type="email" label="Contact page email override" optional value={m.email} max={254} hint="Leave blank for the site email. The private enquiry inbox stays unchanged."/>
        <Link href="/admin?tab=site" className="text-link">Manage social links and enquiry recipient ↗</Link>
      </fieldset>
      <details className="editor-fold">
        <summary>Help and links</summary>
        <div className="editor-fields">
          <Field name="question" label="Question" value={m.question} max={180}/>
          <Field name="answer" label="Answer" rows={3} value={m.answer} max={900}/>
          <small>Clear a link label to hide it. Enter a site path or HTTPS URL for the destination.</small>
          <Field name="guideLabel" label="PDF button" value={m.guideLabel} optional max={180}/>
          <Field name="briefLabel" label="Project brief link" value={m.briefLabel} optional max={180}/>
          <Field name="briefUrl" label="Brief destination" value={m.briefUrl} optional max={800}/>
          <Field name="privacyLabel" label="Privacy link" value={m.privacyLabel} optional max={180}/>
          <Field name="privacyUrl" label="Privacy destination" value={m.privacyUrl} optional max={800}/>
        </div>
      </details>
      <details className="editor-fold">
        <summary>Enquiry form</summary>
        <div className="editor-fields">
          {m.formHeadings.map((title,i)=><div key={i} className="editor-pair">
            <Field name={"formHeading"+i} label={"Step "+(i+1)+" heading"} value={title} max={180}/>
            <Field name={"button"+i} label="Button text" value={m.buttons[i]} max={80}/>
          </div>)}
          <Field name="serviceHint" label="Services instructions" rows={2} value={m.serviceHint} max={600}/>
          <Field name="scopeHint" label="Scope instructions" rows={2} value={m.scopeHint} max={600}/>
          <Field name="reviewHint" label="Review note" rows={2} value={m.reviewHint} max={600}/>
          <Link href="/admin?tab=services" className="text-link">Edit service options ↗</Link>
        </div>
      </details>
      <fieldset>
        <legend>Search and sharing</legend>
        <Field name="seoTitle" label="Page title" value={m.seoTitle} max={180}/>
        <Field name="seoDescription" label="Search description" value={m.seoDescription} rows={3} max={320}/>
      </fieldset>
  </>;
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
function AboutLink({ page, name, label }: {
  page: AboutContent;
  name: "intro" | "works" | "project" | "service" | "spotlight" | "gallery" | "contact";
  label: string;
}) {
  return <div className="editor-pair">
    <Field name={name+"Label"} label={label} value={page[`${name}Label`]} optional max={180}
      hint={name === "works" ? "Use {count} for the project total. Clear to hide." : "Clear the label to hide this link."} />
    <Field name={name+"Url"} label="Destination" value={page[`${name}Url`]} optional max={800} hint="/page or https://…" />
  </div>;
}

function AboutRows({ page, skills = false, changed }: {
  page: AboutContent; skills?: boolean; changed: () => void;
}) {
  const { ids, add, move, remove } = useRows(skills ? page.skills.length : page.principles.length, changed);
  const name = skills ? "skill-" : "principle-";
  const label = skills ? "Skill group" : "Principle";
  return <>
    {ids.map((id,i)=>{
      const pre = name + id + "-";
      const item = page.principles[id];
      const group = page.skills[id];
      return <div className="editor-group" key={id}>
        <input type="hidden" name={name+"item"} value={id} />
        <div className="section-controls">
          <strong>{label} {i+1}</strong>
          <button type="button" disabled={i===0} onClick={()=>move(i,-1)}><ArrowUp size={14}/> Up</button>
          <button type="button" disabled={i===ids.length-1} onClick={()=>move(i,1)}><ArrowDown size={14}/> Down</button>
          <button type="button" onClick={()=>{
            if (window.confirm("Remove this " + label.toLowerCase() + " from the draft?")) remove(id);
          }}><Trash2 size={14}/> Remove</button>
        </div>
        {skills ? <>
          <Field name={pre+"title"} label="Group title" value={group?.title} max={100}/>
          <Field name={pre+"items"} label="Skills" hint="One per line" value={group?.items.join("\n")} rows={3} max={1000}/>
        </> : <>
          <Field name={pre+"label"} label="Label" value={item?.label} max={70} />
          <Field name={pre+"title"} label="Heading" value={item?.title} max={180} />
          <Field name={pre+"detail"} label="Description" value={item?.detail} rows={2} max={600} />
        </>}
      </div>;
    })}
    {ids.length < 24 && <button className="owner-add-section" type="button" onClick={add}>
      <Plus size={16}/> Add {label.toLowerCase()}
    </button>}
  </>;
}

function About({ page: a, changed }: { page: AboutContent; changed: () => void }) {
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
        <legend>About page introduction</legend>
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
        <AboutLink page={a} name="intro" label="Intro button" />
      </fieldset>
      <fieldset>
        <legend>Profile</legend>
        <Field name="displayName" label="Display name" value={a.displayName} max={100}/>
        <Field name="roleOverride" label="Role on About" hint="Leave blank to use the site role." optional max={180} value={a.roleOverride} />
        <AboutLink page={a} name="works" label="Projects link" />
        <Asset
          name="portrait"
          label="About page portrait"
          initial={a.portrait}
        />
        <Field name="portraitAlt" label="Portrait description" optional max={240} value={a.portraitAlt} hint="Leave blank to use the display name." />
      </fieldset>
      <fieldset>
        <legend>Story</legend>
        <Field name="bioOverride" label="About page bio" hint="Leave blank to use the shared bio above." rows={3} max={1500} optional value={a.bioOverride} />
        <Field
          name="storyTitle"
          label="Story heading"
          value={a.storyTitle}
          max={180}
        />
        <Field name="story" label="Story" value={a.story} rows={5} max={3000} />
        <AboutLink page={a} name="service" label="Services link" />
        <AboutLink page={a} name="project" label="Featured project link" />
        <Field name="guideLabel" label="Download button" value={a.guideLabel} optional max={180} hint="Clear to hide the download." />
        <Asset name="guideOverride" label="About PDF (leave blank for the shared guide)" initial={a.guideOverride} optional pdf />
      </fieldset>
      <details className="editor-fold">
        <summary>Skills and toolkit</summary>
        <div className="editor-fields">
          <Field name="toolkitTitle" label="Screen reader heading" value={a.toolkitTitle} max={180} />
          <AboutRows page={a} skills changed={changed} />
        </div>
      </details>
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
          <AboutRows page={a} changed={changed} />
        </div>
      </details>
      <fieldset>
        <legend>Project spotlight</legend>
        <Field name="spotlightTitle" label="Spotlight heading" value={a.spotlightTitle} optional max={180} hint="Clear to hide this section." />
        <Field name="spotlightText" label="Spotlight description" value={a.spotlightText} optional max={3000} rows={4} />
        <AboutLink page={a} name="spotlight" label="Spotlight link" />
      </fieldset>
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
        <AboutLink page={a} name="gallery" label="Gallery link" />
        <ItemEditor mode="about" prefix="about-" initial={a.gallery.map(photo => ({
          image:photo.image, alt:photo.alt, title:photo.caption, body:photo.description,
        }))} changed={changed} />
      </fieldset>
      <div className="project-block-intro">
        <h2>Extra About sections</h2>
        <p>These blocks appear between the gallery and the contact panel.</p>
      </div>
      <BlockEditor sections={a.blocks} changed={changed} optional />
      <fieldset>
        <legend>Contact panel</legend>
        <Field
          name="contactTitle"
          label="Closing heading"
          value={a.contactTitle}
          max={180}
        />
        <label>Closing media
          <select name="contactMode" defaultValue={a.contactMode}>
            <option value="image">Image</option>
            <option value="video">Video · autoplay and loop</option>
          </select>
        </label>
        <small>The closing image stays visible until the video starts playing.</small>
        <Asset
          name="contactImage"
          label="Closing image"
          initial={a.contactImage}
        />
        <Field name="contactAlt" label="Closing image description" optional value={a.contactAlt} max={240}/>
        <Asset name="contactVideo" label="Closing video" initial={a.contactVideo} video optional />
        <small>MP4 or WebM up to 4 MB, or a local /videos/ path. Plays continuously without sound.</small>
        <AboutLink page={a} name="contact" label="Contact button" />
        <label>Availability
          <select name="status" defaultValue={a.status}>
            <option value="default">Use site availability</option>
            <option value="available">Available for work</option>
            <option value="limited">Limited availability</option>
            <option value="unavailable">Currently unavailable</option>
            <option value="inquiries">Project enquiries</option>
            <option value="hidden">Hidden</option>
          </select>
        </label>
        <Field name="statusLabel" label="Custom availability text" hint="Leave empty to use the selected status." optional value={a.statusLabel} max={100}/>
      </fieldset>
      <fieldset>
        <legend>Search and sharing</legend>
        <Field name="seoTitle" label="About page title" value={a.seoTitle} max={180}/>
        <Field name="seoDescription" label="Search description" value={a.seoDescription} max={320} rows={3}/>
      </fieldset>
    </>
  );
}

function ElementFields({value,path}:{value:unknown; path:string}) {
  if (!value || typeof value !== "object") return null;
  return Object.entries(value).map(([key, entry]) => {
    const name = path + "-" + key;
    if (["type","variant","href","state"].includes(key)) return null;
    if (typeof entry === "string") return (
      <Field key={name} name={name} label={/^\d+$/.test(key) ? "Item " + (Number(key)+1) : key}
        value={entry} optional max={6000} rows={entry.length > 80 ? 3 : undefined} />
    );
    return <ElementFields key={name} value={entry} path={name} />;
  });
}

function ItemEditor({mode, prefix, initial, changed}:{
  mode:"cards" | "gallery" | "about" | "project"; prefix:string; initial?:BlockItem[]; changed:()=>void;
}) {
  const cards = mode === "cards";
  const about = mode === "about";
  const { ids, add, move, remove } = useRows(initial?.length ?? (cards ? 4 : 1), changed);
  const { busy } = useContext(UploadContext);
  return <>
    {cards && <div className="step-sample" aria-label="Alternating card layout">
      {ids.map((id,i) => <span key={id}>{String(i+1).padStart(2,"0")}</span>)}
    </div>}
    {ids.map((id,i) => {
      const item = initial?.[id];
      const pre = prefix + id + "-";
      return <div key={id} className="editor-group">
        <input type="hidden" name={prefix+"item"} value={id} />
        <div className="section-controls">
          <strong>{cards ? "Card" : "Photo"} {i+1}</strong>
          <button type="button" disabled={!i} aria-label="Move earlier" onClick={()=>move(i,-1)}><ArrowUp size={15} /></button>
          <button type="button" disabled={i===ids.length-1} aria-label="Move later" onClick={()=>move(i,+1)}><ArrowDown size={15} /></button>
          <button type="button" disabled={busy} onClick={()=>{
            if (window.confirm("Remove this item from the draft?")) remove(id);
          }}><Trash2 size={15}/> Remove {cards ? "card" : "photo"}</button>
        </div>
        {cards && <>
          <Field name={pre+"label"} label="Corner label (e.g. Week 1)" optional value={item?.label} max={50} />
          <label>Background without photo
            <select name={pre+"tone"} defaultValue={item?.tone || (i%4===2 ? "light":"dark")}>
              <option value="dark">Dark</option><option value="light">Light</option>
            </select>
          </label>
        </>}
        <Asset name={pre+"image"} label={cards ? "Background photo (optional)" : "Gallery photo"} optional={cards} initial={item?.image} />
        <Field name={pre+"alt"} label={mode === "project" ? "Screenshot description" : "Image description"}
          optional={!about && mode !== "project"} value={item?.alt} max={mode === "project" ? 1000 : 240} />
        {mode !== "project" && <>
          <Field name={pre+"title"} label={cards ? "Card heading" : "Caption heading"} optional={mode==="gallery"} value={item?.title} max={120} />
          <Field name={pre+"body"} label={cards ? "Card copy" : "Caption"} rows={2} optional={!about} value={item?.body} max={420} />
        </>}
      </div>;
    })}
    {(mode === "project" || ids.length < 24) && <button className="owner-add-section" type="button" onClick={add}>
      <Plus size={16} /> {cards ? "Add card" : "Add gallery image"}
    </button>}
  </>;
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
      <BlockEditor sections={a?.content} changed={changed} />
    </>
  );
}

function BlockEditor({ sections, changed, optional = false }: {
  sections?: Article["content"];
  changed: () => void;
  optional?: boolean;
}) {
  const { ids, add: append, move, remove } = useRows(sections?.length ?? (optional ? 0 : 1), changed);
  const [types, setTypes] = useState<Record<number, Layout>>({});
  const [opened, setOpened] = useState<Set<string>>(() => new Set());
  function add(layout: Layout) {
    const id = append();
    setOpened(previous => new Set(previous).add(id + layout));
    setTypes({ ...types, [id]: layout });
    requestAnimationFrame(() => document.getElementById("block-" + id)?.scrollIntoView({block:"center"}));
  }
  return (
    <>
      <input type="hidden" name="blockEditor" value="1" />
      {ids.map((id, i) => {
        const section = sections?.[id],
          pre = id + "-",
          layout = types[id] ?? section?.layout ?? "standard";
        return (
          <fieldset key={id} id={"block-" + id} className="article-editor-block">
            <legend>Block {i + 1} · {layouts[layout]}</legend>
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
              {(optional || ids.length > 1) && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Remove this section from the draft?")) {
                      remove(id);
                    }
                  }}
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              )}
            </div>
            <div className="block-options">
              <label>Layout
                <select name={pre + "layout"} value={layout} onChange={e => {
                  const choice = e.target.value as Layout;
                  if ((layout === "cards" || layout === "gallery") &&
                      !window.confirm("Switch layouts? Publishing a different layout will remove the current group. Switch back before saving to keep it.")) return;
                  setOpened(previous => new Set(previous).add(id + choice));
                  setTypes({...types,[id]:choice});
                }}>
                  {Object.entries(layouts).map(([key,title]) => <option key={key} value={key}>{title}</option>)}
                </select>
              </label>
              <label>Animation
                <select name={pre + "animation"} defaultValue={section?.animation || "none"}>
                  {Object.entries(animations).map(([key,title]) => <option key={key} value={key}>{title}</option>)}
                </select>
              </label>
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
            <details className="block-extra" open={!!section?.text || !!section?.description || ["standard","left","right","card"].includes(layout)}>
              <summary>Text</summary>
            <Field
              name={pre + "text"}
              label={layout === "bullets" ? "List introduction" : "Body"}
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
            </details>
            <details className="block-extra" open={layout === "bullets" || !!section?.bulletPoints?.length}>
              <summary>List</summary>
            <Field
              name={pre + "bullets"}
              label="Bullet points"
              optional
              hint="One per line"
              max={9000}
              rows={3}
              value={section?.bulletPoints?.join("\n")}
            />
            </details>
            <details className="block-extra" open={!!section?.image || ["left","right","image"].includes(layout)}>
              <summary>Block image</summary>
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
            </details>
            {(["cards","gallery"] as const).map(mode => (
              <fieldset key={mode} hidden={mode !== layout} disabled={mode !== layout} className="item-list">
                {(layout === mode || opened.has(id + mode) || section?.layout === mode) && <ItemEditor mode={mode} prefix={pre} initial={section?.layout === mode ? section.items : undefined} changed={changed} />}
              </fieldset>
            ))}
            {section?.elements?.map((element, n) => (
              <details className="block-extra" key={n}>
                <summary>{element.title || element.type}</summary>
                <label><input type="checkbox" name={pre + "removeElement"} value={n} /> Remove this {element.type} on publish</label>
                <ElementFields value={element} path={pre + "element-" + n} />
              </details>
            ))}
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
        <fieldset className="block-picker">
          <legend>Add a block</legend>
          {Object.entries(layouts).map(([key, title]) => (
            <button type="button" key={key} onClick={() => add(key as Layout)}>
              <Plus size={16} /> {title}
            </button>
          ))}
        </fieldset>
      )}
    </>
  );
}

function ProjectEditor({project,changed}:{project?:Project; changed:()=>void}) {
  return <>
    <ProjectFields project={project} />
    <fieldset>
      <legend>Cover</legend>
      <Asset name="cover" label="Project cover" initial={project?.cover} />
      <Field name="coverAlt" label="Cover description" value={project?.coverAlt} max={240} />
    </fieldset>
    <fieldset>
      <legend>Project screenshots</legend>
      <input type="hidden" name="screensEditor" value="1" />
      <ItemEditor mode="project" prefix="screen-" changed={changed}
        initial={project?.screenshots?.map(({src,alt})=>({image:src,alt})) ?? []} />
    </fieldset>
    <div className="project-block-intro">
      <h2>Case study blocks</h2>
      <p>Shown after screenshots and before features.</p>
    </div>
    <BlockEditor sections={project?.blocks} changed={changed} optional />
  </>;
}

type Panel =
  | { tab: "site"; site: SiteSettings }
  | { tab: "projects"; project?: Project }
  | { tab: "contact"; page: ContactPageContent }
  | { tab: "media"; media: typeof defaultMedia }
  | { tab: "services"; panels: Panels }
  | { tab: "about"; page: AboutContent }
  | { tab: "journal"; article?: Article; today: string };
const panelActions = {
  site: { label: "Save settings", action: publishSettings },
  projects: { label: "Publish project", action: publishProject },
  journal: { label: "Publish article", action: publishArticle },
  media: { label: "Save media & guide", action: publishPanel },
  about: { label: "Save About", action: publishPanel },
  services: { label: "Save services", action: publishPanel },
  contact: { label: "Save Contact", action: publishPanel },
};

export function ContentEditor(props: Panel & { saved: boolean }) {
  const [pending, run] = useTransition(),
    [busy, change] = useState(false),
    [dirty, setDirty] = useState(false),
    [error, fail] = useState("");
  const changed = () => {
    setDirty(true);
    fail("");
  };
  const { label, action } = panelActions[props.tab];
  function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || busy) return;
    const data = new FormData(event.currentTarget);
    run(async () => {
      const message = await action(data);
      if (message) fail(message);
      else setDirty(false);
    });
  }
  return (
    <UploadContext.Provider value={{ busy, change, changed }}>
      <form
        className="owner-editor"
        method="post"
        onSubmit={publish}
        onChange={changed}
      >
        <input type="hidden" name="panel" value={props.tab} />
        {props.tab !== "site" && <p className="asset-help">
          JPG, PNG and WebP{(props.tab === "media" || props.tab === "about") && " or PDF"} up to 4 MB.
        </p>}
        {props.tab === "site" ? (
          <SiteFields site={props.site} />
        ) : props.tab === "projects" ? (
          <ProjectEditor project={props.project} changed={changed} />
        ) : props.tab === "contact" ? (
          <ContactEditor page={props.page} changed={changed} />
        ) : props.tab === "media" ? (
          <HomeMedia media={props.media} />
        ) : props.tab === "about" ? (
          <About page={props.page} changed={changed} />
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
            {pending ? "Saving…" : label} <ArrowRight size={17} />
          </button>
        </div>
      </form>
    </UploadContext.Provider>
  );
}
