import { storeEnquiry, setDelivery } from "@/lib/inbox";
import { ownerConfigured } from "@/lib/owner";
import { NextResponse } from "next/server";
import { contactMode, deliverContact } from "@/features/contact/delivery";
import { validateContact, type ContactInput } from "@/features/contact/fields";
import { allowedSubmission } from "@/features/contact/rate-limit";
import { siteUrl } from "@/lib/metadata";

export const runtime = "nodejs";
const maxBody = 18_000;

function reply(message: string, status: number, extra = {}) {
  const headers: Record<string, string> = { "Cache-Control": "no-store" };
  if (status === 429) headers["Retry-After"] = "900";
  return NextResponse.json({ message, ...extra }, { status, headers });
}

async function readJson(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let content = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBody) throw new RangeError("Body too large");
      content += decoder.decode(value, { stream: true });
    }
    return JSON.parse(content + decoder.decode());
  } finally {
    if (size > maxBody) await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const target = new URL(request.url);
  const host = request.headers.get("host");
  const incomingOrigin = host ? target.protocol + "//" + host : target.origin;
  if (
    !origin ||
    (origin !== incomingOrigin &&
      origin !== target.origin &&
      origin !== siteUrl.origin)
  ) {
    return reply("Open the contact page before sending a message.", 403);
  }
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply("Send the contact form as JSON.", 415);
  if (Number(request.headers.get("content-length")) > maxBody)
    return reply("The message is too long.", 413);

  let body: unknown;
  try {
    body = await readJson(request);
  } catch (error) {
    return error instanceof RangeError
      ? reply("The message is too long.", 413)
      : reply("The form could not be read.", 400);
  }
  if (body === null || typeof body !== "object" || Array.isArray(body))
    return reply("The form could not be read.", 400);

  const input = {} as ContactInput;
  for (const key of [
    "name",
    "email",
    "service",
    "message",
    "website",
    "id",
  ] as const) {
    const value = (body as Record<string, unknown>)[key];
    if (typeof value !== "string")
      return reply("The form could not be read.", 400);
    input[key] = value.trim();
  }
  if (input.website)
    return reply("Thanks. Your message has been received.", 200);
  if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(input.id))
    return reply("The form could not be read.", 400);
  const errors = validateContact(input);
  if (Object.keys(errors).length)
    return reply("Check the highlighted fields.", 422, { errors });

  const mode = contactMode();
  if (mode === "disabled")
    return reply(
      "Email delivery is temporarily unavailable. Please email me directly.",
      503,
    );

  try {
    if (!(await allowedSubmission(request, input.email, input.id)))
      return reply(
        "Too many messages in a short time. Try again later or email me directly.",
        429,
      );
    const stored = ownerConfigured()
      ? await storeEnquiry(input, mode === "inbox" ? "inbox" : "pending").catch(
          () => false,
        )
      : false;
    if (mode === "inbox") {
      return stored
        ? reply("Thanks, I’ve received your enquiry. I’ll reply to the email address you entered.", 200)
        : reply(
            "Could not save your message. Please try again or email me directly.",
            503,
          );
    }
    try {
      await deliverContact(input, mode);
      if (stored)
        await setDelivery(input.id, mode === "outbox" ? "test" : "sent").catch(
          () => {},
        );
    } catch {
      if (!stored) throw new Error("Delivery failed");
      await setDelivery(input.id, "failed").catch(() => {});
      return reply("Thanks, I’ve received your enquiry. I’ll reply to the email address you entered.", 200);
    }
    return reply(
      mode === "outbox"
        ? "Test message saved to the local outbox."
        : "Thanks, your message was sent. I’ll reply to the email address you entered.",
      200,
    );
  } catch {
    return reply(
      "I couldn’t receive your enquiry. Try again or open your draft in your email app.",
      502,
    );
  }
}
