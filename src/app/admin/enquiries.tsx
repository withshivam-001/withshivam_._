"use client";
import { useState } from "react";
import { Mail, RefreshCw, Search, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Enquiry } from "@/lib/inbox";
import { changeReadStatus } from "./actions";

const states = {
  sent: "Email accepted",
  pending: "Email pending",
  test: "Local outbox",
  inbox: "Saved in inbox",
  failed: "Email failed · saved here",
};
const format = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});
export function Enquiries({ items }: { items: Enquiry[] }) {
  const router = useRouter();
  const [query, set] = useState(""),
    [onlyNew, filter] = useState(false);
  const unread = items.filter((i) => !i.read).length;
  const visible = items.filter(
    (i) =>
      (!onlyNew || !i.read) &&
      [i.name, i.email, i.message]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="owner-inbox">
      <div className="inbox-tools">
        <button
          type="button"
          aria-pressed={!onlyNew}
          onClick={() => filter(false)}
        >
          All · {items.length}
        </button>
        <button
          type="button"
          aria-pressed={onlyNew}
          onClick={() => filter(true)}
        >
          Unread · {unread}
        </button>
        <button type="button" onClick={() => router.refresh()}>
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>
      <label>
        <Search size={18} aria-hidden />
        <input
          type="search"
          aria-label="Search enquiries"
          placeholder="Search by name, email or message"
          value={query}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      {!visible.length && (
        <div className="empty-inbox">
          <Mail size={30} />
          <h2>{items.length ? "No matches" : "No enquiries yet"}</h2>
          <p>
            {items.length
              ? "Try another search or filter."
              : "New messages from your contact form will appear here."}
          </p>
        </div>
      )}
      {visible.map((m) => (
        <details key={m.id} className="editor-fold" data-unread={!m.read}>
          <summary>
            <span>
              <strong>{m.name}</strong>
              <small>{m.email}</small>
            </span>
            <time dateTime={m.created}>
              {format.format(new Date(m.created))} IST
            </time>
            <ChevronDown size={16} />
          </summary>
          <div className="editor-fields">
            <small>{states[m.delivery]}</small>
            <p>{m.message}</p>
            <div className="inbox-tools">
              <a
                href={
                  "mailto:" +
                  encodeURIComponent(m.email).replace("%40", "@") +
                  "?subject=Re%3A%20Project%20enquiry"
                }
              >
                Reply by email ↗
              </a>
              <form action={changeReadStatus}>
                <input type="hidden" name="id" value={m.id} />
                <input
                  type="hidden"
                  name="read"
                  value={m.read ? "no" : "yes"}
                />
                <button type="submit">
                  Mark as {m.read ? "unread" : "read"}
                </button>
              </form>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
