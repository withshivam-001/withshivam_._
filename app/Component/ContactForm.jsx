// components/ContactForm.jsx
"use client";

import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

export default function ContactForm() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({
        ok: false,
        msg:
          "Email service not configured. Add EmailJS keys to .env.local (NEXT_PUBLIC_*).",
      });
      setSending(false);
      return;
    }

    // send the form using emailjs
    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(
        (result) => {
          setStatus({ ok: true, msg: "Message sent! We'll reply soon." });
          setSending(false);
          formRef.current.reset();
        },
        (error) => {
          console.error("EmailJS error", error);
          setStatus({
            ok: false,
            msg: "Failed to send. Please try again later.",
          });
          setSending(false);
        }
      );
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-500">Your name*</label>
          <input
            name="from_name"
            required
            className="mt-1 w-full bg-transparent border-b border-slate-300 py-2 text-sm outline-none"
          />
        </div>

        <div>
          <label className="text-xs text-slate-500">Your email*</label>
          <input
            name="reply_to"
            type="email"
            required
            className="mt-1 w-full bg-transparent border-b border-slate-300 py-2 text-sm outline-none"
          />
        </div>
      </div>

      <div>
        <label className="text-xs text-slate-500">Your message*</label>
        <textarea
          name="message"
          required
          rows="4"
          className="mt-1 w-full bg-transparent border-b border-slate-300 py-2 text-sm outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          id="accept"
          type="checkbox"
          required
          className="h-4 w-4 accent-rose-500"
        />
        <label htmlFor="accept" className="text-sm text-slate-400">
          I accept the privacy policy*
        </label>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2 rounded-full bg-rose-200 text-rose-900 px-4 py-2 text-sm hover:opacity-95"
        >
          {sending ? "Sending..." : "Submit →"}
        </button>

        <div className="text-sm text-slate-400">
          <span className="block">Follow us: Instagram · LinkedIn · Facebook</span>
        </div>
      </div>

      {status && (
        <div className={`text-sm mt-2 ${status.ok ? "text-green-400" : "text-rose-400"}`}>
          {status.msg}
        </div>
      )}
    </form>
  );
}
