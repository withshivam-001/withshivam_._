"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import { ArrowRight, Eye, EyeOff, Upload } from "lucide-react";
import { workFilters, type Project } from "@/data/projects";
import type { SiteSettings } from "@/lib/portfolio-content";
import { login, publishProject, publishSettings } from "./actions";

function LoginButton() {
  const { pending } = useFormStatus();
  return (
    <button className="owner-primary" disabled={pending}>
      {pending ? "Signing in…" : "Sign in"} <ArrowRight size={18} aria-hidden />
    </button>
  );
}

export function LoginForm({ error }: { error?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <form action={login}>
      <label htmlFor="access-key">Private access key</label>
      <div className="owner-key">
        <input
          id="access-key"
          name="key"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          autoCapitalize="none"
          spellCheck={false}
          required
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide key" : "Show key"}
        >
          {visible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
      {error && (
        <p role="alert">
          {error === "expired"
            ? "Session expired. Please sign in again."
            : "Check your private access key and try again."}
        </p>
      )}
      <LoginButton />
    </form>
  );
}

type FieldProps = {
  name: string;
  label: string;
  value?: string;
  hint?: string;
  max?: number;
  rows?: number;
  type?: string;
  optional?: boolean;
  readOnly?: boolean;
  pattern?: string;
};
export function Field({
  name,
  label,
  value,
  hint,
  max,
  rows,
  type = "text",
  optional,
  readOnly,
  pattern,
}: FieldProps) {
  const props = {
    name,
    defaultValue: value,
    required: !optional,
    maxLength: max,
    readOnly,
    id: "owner-" + name,
  };
  return (
    <div className="owner-field">
      <label htmlFor={props.id}>{label}</label>
      {hint && <small>{hint}</small>}
      {rows ? (
        <textarea {...props} rows={rows} data-lenis-prevent />
      ) : (
        <input {...props} type={type} pattern={pattern} />
      )}
    </div>
  );
}

function SiteFields({ site }: { site: SiteSettings }) {
  return (
    <>
      <fieldset>
        <legend>Homepage</legend>
        <Field
          name="role"
          label="Professional title"
          value={site.role}
          max={100}
        />
        <Field
          name="hero"
          label="Hero text after your name"
          hint="Wrap highlighted words in **double asterisks**."
          value={site.hero}
          rows={3}
          max={220}
        />
        <Field
          name="strengths"
          label="Highlights"
          hint="One per line"
          value={site.strengths}
          rows={3}
          max={240}
        />
        <Field
          name="intro"
          label="Homepage introduction"
          value={site.intro}
          rows={4}
          max={1500}
        />
      </fieldset>
      <fieldset>
        <legend>Work & search</legend>
        <Field
          name="workIntro"
          label="Work archive introduction"
          value={site.workIntro}
          rows={3}
          max={500}
        />
        <Field
          name="summary"
          label="Portfolio summary"
          hint="Used in the online résumé and homepage search description."
          value={site.summary}
          rows={3}
          max={320}
        />
      </fieldset>
      <fieldset>
        <legend>Contact</legend>
        <Field
          name="email"
          label="Public contact email"
          type="email"
          value={site.email}
        />
        <Field
          name="footerEmail"
          label="Footer email"
          hint="Use the public email above unless you want a separate footer address."
          type="email"
          value={site.footerEmail}
        />
        <Field
          name="recipient"
          label="Private enquiry inbox"
          hint="Leave blank to use the server’s default recipient."
          optional
          type="email"
          value={site.recipient}
        />
        <Field
          name="github"
          label="GitHub URL"
          type="url"
          optional
          value={site.github}
        />
        <Field
          name="linkedin"
          label="LinkedIn URL"
          type="url"
          optional
          value={site.linkedin}
        />
        <Field
          name="whatsapp"
          label="WhatsApp channel URL"
          type="url"
          optional
          value={site.whatsapp}
        />
      </fieldset>
    </>
  );
}

function ImagePreviews({ paths }: { paths: string }) {
  const images = paths
    .split("\n")
    .map((line) => line.split("|")[0].trim())
    .filter((src) =>
      /^\/(images|portfolio-media)\/[\w/-]+\.(webp|png|jpe?g|avif)$/i.test(src),
    );
  if (!images.length) return null;
  return (
    <div className="owner-previews">
      {images.map((src, index) => (
        <Image
          key={src + index}
          src={src}
          alt={"Image preview " + (index + 1)}
          width={240}
          height={150}
        />
      ))}
    </div>
  );
}

function ProjectImages({
  project,
  uploading,
  setUploading,
}: {
  project?: Project;
  uploading: boolean;
  setUploading: (value: boolean) => void;
}) {
  const [cover, setCover] = useState(project?.cover || "");
  const [gallery, setGallery] = useState(
    project?.screenshots?.map((i) => i.src + " | " + i.alt).join("\n") || "",
  );
  const [message, setMessage] = useState("");
  async function upload(file: File, target: "cover" | "gallery") {
    setUploading(true);
    setMessage("");
    try {
      if (file.size > 4 * 1024 * 1024)
        throw new Error("Choose an image up to 4 MB.");
      const response = await fetch("/admin/upload", {
        method: "POST",
        body: file,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      if (target === "cover") setCover(result.src);
      else
        setGallery((current) =>
          [
            current.trim(),
            result.src + " | " + file.name.replace(/\.[^.]+$/, ""),
          ]
            .filter(Boolean)
            .join("\n"),
        );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Upload failed. Try again.",
      );
    } finally {
      setUploading(false);
    }
  }
  function picker(target: "cover" | "gallery") {
    return (
      <label className="owner-picker">
        <Upload size={16} aria-hidden />
        {target === "cover" ? "Upload cover" : "Add gallery image"}
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          disabled={uploading}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void upload(file, target);
            e.target.value = "";
          }}
        />
      </label>
    );
  }
  return (
    <fieldset>
      <legend>Images</legend>
      <small>
        Upload a JPG, PNG or WebP up to 4 MB, or enter a local /images/ path.
      </small>
      {picker("cover")}
      <ImagePreviews paths={cover} />
      <label>
        Cover image path
        <input
          name="cover"
          required
          value={cover}
          maxLength={800}
          onChange={(e) => setCover(e.target.value)}
        />
      </label>
      <Field
        name="coverAlt"
        label="Cover image description"
        value={project?.coverAlt}
        max={240}
      />
      {picker("gallery")}
      <ImagePreviews paths={gallery} />
      <label>
        Gallery (optional)
        <small>
          One image path | caption per line. The first image also appears in the
          preview.
        </small>
        <textarea
          name="gallery"
          rows={4}
          value={gallery}
          maxLength={10000}
          onChange={(e) => setGallery(e.target.value)}
          data-lenis-prevent
        />
      </label>
      {uploading && <p role="status">Uploading…</p>}
      {message && <p role="alert">{message}</p>}
    </fieldset>
  );
}

function ProjectFields({ project: p }: { project?: Project }) {
  return (
    <>
      <input type="hidden" name="editing" value={p?.slug || ""} />
      <fieldset>
        <legend>Project details</legend>
        <label>Project status
          <select name="kind" defaultValue={p?.kind || "concept"}>
            <option value="concept">Design concept</option>
            <option value="documented">Documented project</option>
          </select>
        </label>
        <label>Work filter
          <select name="collection" defaultValue={p?.collection || ""}>
            <option value="">Other projects</option>
            {workFilters.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <Field name="title" label="Project name" value={p?.title} max={100} />
        <Field
          name="slug"
          label="Project URL slug"
          hint={
            p
              ? "/works/" + p.slug
              : "Use lowercase letters, numbers and hyphens, e.g. design-studio."
          }
          readOnly={!!p}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          max={100}
          value={p?.slug}
        />
        <Field
          name="category"
          label="Project type"
          value={p?.category}
          max={100}
        />
        <Field
          name="description"
          label="Introduction"
          value={p?.description}
          rows={3}
          max={400}
        />
        <Field name="headline" label="Page heading (optional)" value={p?.headline} max={180} optional hint="Defaults to the project name and type." />
        <Field name="seoTitle" label="Search title (optional)" value={p?.seoTitle} max={180} optional />
        <Field name="seoDescription" label="Search description (optional)" value={p?.seoDescription} max={320} rows={3} optional />
        <Field
          name="live"
          label="Live website (optional)"
          type="url"
          value={p?.live}
          optional
          max={500}
        />
      </fieldset>
      <fieldset>
        <legend>Case study</legend>
        <Field
          name="problem"
          label="The brief"
          rows={3}
          max={4000}
          value={p?.problem}
        />
        <Field
          name="objective"
          label="Design objective"
          rows={3}
          max={2000}
          value={p?.objective}
        />
        <Field
          name="approach"
          label="My approach"
          rows={4}
          max={4000}
          value={p?.approach}
        />
        <Field
          name="result"
          label="Next test for a concept or verified result (optional)"
          rows={3}
          max={2000}
          value={p?.result}
          optional
        />
        <Field
          name="technologies"
          label="Technologies"
          hint="One per line. The first appears in the platform filter."
          rows={3}
          max={1500}
          value={p?.technologies.join("\n")}
        />
        <Field
          name="features"
          label="Features"
          hint="One per line"
          rows={4}
          max={1500}
          value={p?.features.join("\n")}
        />
      </fieldset>
    </>
  );
}

export function Editor({
  project,
  site,
  saved,
}: {
  project?: Project;
  site?: SiteSettings;
  saved: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || uploading) return;
    const data = new FormData(event.currentTarget);
    setError("");
    startTransition(async () => {
      const publish = site ? publishSettings : publishProject;
      const problem = await publish(data);
      if (problem) setError(problem);
      else setDirty(false);
    });
  }
  return (
    <form
      className="owner-editor"
      method="post"
      onSubmit={submit}
      onChange={() => {
        setDirty(true);
        setError("");
      }}
    >
      {site ? (
        <SiteFields site={site} />
      ) : (
        <>
          <ProjectFields project={project} />
          <ProjectImages
            project={project}
            uploading={uploading}
            setUploading={setUploading}
          />
        </>
      )}
      <div className="owner-save">
        {error ? (
          <p role="alert">{error}</p>
        ) : (
          <p role="status">
            {dirty ? "Unsaved changes" : saved ? "Changes published." : ""}
          </p>
        )}
        <button className="owner-primary" disabled={pending || uploading}>
          {pending
            ? "Publishing…"
            : site
              ? "Save site content"
              : "Publish project"}
          <ArrowRight size={17} aria-hidden />
        </button>
      </div>
    </form>
  );
}
