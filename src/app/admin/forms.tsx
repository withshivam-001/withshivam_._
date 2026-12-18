"use client";

import { useState } from "react";
import { Field } from "./field";
import { useFormStatus } from "react-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { workFilters, type Project } from "@/data/projects";
import type { SiteSettings } from "@/lib/portfolio-content";
import { login } from "./actions";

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

export function SiteFields({ site }: { site: SiteSettings }) {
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
          hint="Used in the homepage search description."
          value={site.summary}
          rows={3}
          max={320}
        />
      </fieldset>
      <fieldset>
        <legend>Email & social links</legend>
        <Field
          name="email"
          label="Default public email"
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
      </fieldset>
      <details className="editor-fold">
        <summary>Social links</summary>
        <div className="editor-fields">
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
        </div>
      </details>
    </>
  );
}

export function ProjectFields({ project: p }: { project?: Project }) {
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
        <Field
          name="live"
          label="Live website (optional)"
          type="url"
          value={p?.live}
          optional
          max={500}
        />
      </fieldset>
      <details className="editor-fold">
        <summary>Search and sharing</summary>
        <div className="editor-fields">
        <Field name="seoTitle" label="Search title (optional)" value={p?.seoTitle} max={180} optional />
        <Field name="seoDescription" label="Search description (optional)" value={p?.seoDescription} max={320} rows={3} optional />
        </div>
      </details>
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
