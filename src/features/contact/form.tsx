"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { emptyFields, type Field, type FieldErrors, type ContactInput, validateContact } from "./fields";

type Response = { message: string; errors?: FieldErrors };

export function ContactForm({ initialService }: { initialService: string }) {
  const [values, setValues] = useState({ ...emptyFields, service: initialService });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<{ success: boolean; message: string }>();
  const form = useRef<HTMLFormElement>(null);
  const previous = useRef<{ payload: string; id: string }>(null);
  const inFlight = useRef(false);

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setNotice(undefined);
  }

  function showErrors(next: FieldErrors) {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      const control = form.current?.elements.namedItem(first);
      if (control instanceof HTMLElement) control.focus();
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    const trap = new FormData(event.currentTarget).get("website");
    const data = {
      name: values.name.trim(),
      email: values.email.trim(),
      service: values.service,
      message: values.message.trim(),
      website: String(trap ?? ""),
    };
    const payload = JSON.stringify(data);
    if (previous.current?.payload !== payload) previous.current = { payload, id: crypto.randomUUID() };
    const input: ContactInput = { ...data, id: previous.current.id };

    setNotice(undefined);
    const validation = validateContact(input);
    if (Object.keys(validation).length) {
      showErrors(validation);
      return;
    }

    inFlight.current = true;
    setPending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const result: Response = await response.json();
      if (response.ok) {
        setValues({ ...emptyFields, service: initialService });
        setErrors({});
        previous.current = null;
      }
      setNotice({ success: response.ok, message: result.message });
      if (result.errors) showErrors(result.errors);
    } catch {
      setNotice({ success: false, message: "The connection failed. Try again or email me directly." });
    } finally {
      setPending(false);
      inFlight.current = false;
    }
  }

  function fieldError(field: Field) {
    return <span className="field-error" id={field + "-error"} aria-live="polite">{errors[field]}</span>;
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate ref={form} aria-busy={pending}>
      <div className="contact-inline">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input autoComplete="name" id="name" name="name" value={values.name} required maxLength={100} readOnly={pending} onChange={(event) => update("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
          {fieldError("name")}
        </div>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input autoComplete="email" id="email" type="email" name="email" value={values.email} required maxLength={254} readOnly={pending} onChange={(event) => update("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
          {fieldError("email")}
        </div>
      </div>
      <div className="field">
        <label htmlFor="service">What do you need? <span>(optional)</span></label>
        <select id="service" name="service" value={values.service} disabled={pending} onChange={(event) => update("service", event.target.value)} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "service-error" : undefined}>
          <option value="">Select a service</option>
          {services.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
        </select>
        {fieldError("service")}
      </div>
      <div className="field">
        <label htmlFor="message">Tell me about your project</label>
        <textarea id="message" name="message" rows={6} value={values.message} required maxLength={3000} readOnly={pending} onChange={(event) => update("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : "message-hint"} />
        <span className="field-hint" id="message-hint">Include a short overview, useful links, and any timing you have in mind.</span>
        {fieldError("message")}
      </div>
      <div className="contact-trap" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="actions"><button type="submit" className="button button-dark" disabled={pending}>{pending ? "Sending…" : "Send message"} <ArrowUpRight size={17} aria-hidden="true" /></button></div>
      <p className="form-status" role="status" data-success={notice?.success}>{notice?.message}</p>
    </form>
  );
}
