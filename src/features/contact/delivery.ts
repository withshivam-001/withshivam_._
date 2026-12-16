import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { getPortfolio } from "@/lib/portfolio-content";
import { profile } from "@/data/profile";
import { storageReady } from "@/lib/portfolio-content";
import { ownerConfigured } from "@/lib/owner";
import type { ContactInput } from "./fields";

export function contactMode() {
  if (process.env.RESEND_API_KEY && process.env.CONTACT_FROM) return "email";
  if (
    process.env.NODE_ENV === "development" &&
    process.env.CONTACT_DEV_OUTBOX === "1"
  )
    return "outbox";
  return ownerConfigured() && storageReady() ? "inbox" : "disabled";
}

export async function deliverContact(
  input: ContactInput,
  mode: "email" | "outbox",
) {
  const { site, panels } = await getPortfolio("live");
  const service =
    panels.services.find(({ slug }) => slug === input.service)?.title ??
    "General inquiry";
  const text =
    "From: " +
    input.name +
    " <" +
    input.email +
    ">\nService: " +
    service +
    "\n\n" +
    input.message;

  if (mode === "outbox") {
    const directory = join(process.cwd(), ".contact-outbox");
    await mkdir(directory, { recursive: true });
    try {
      await writeFile(join(directory, input.id + ".txt"), text, { flag: "wx" });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    }
    return;
  }

  const result = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.RESEND_API_KEY,
      "Content-Type": "application/json",
      "Idempotency-Key": "portfolio/" + input.id,
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM,
      to: [
        site.recipient || process.env.CONTACT_TO || site.email || profile.email,
      ],
      reply_to: input.email,
      subject: "Portfolio enquiry · " + service,
      text,
    }),
    signal: AbortSignal.timeout(8500),
  });
  if (!result.ok) {
    const body = await result.json().catch(() => null);
    const category =
      typeof body?.name === "string" && /^[a-z_]{2,64}$/.test(body.name)
        ? body.name
        : "unknown";
    console.error("Contact email rejected by Resend", {
      status: result.status,
      category,
    });
    throw new Error("Email provider rejected the request", {
      cause: result.status,
    });
  }
}
