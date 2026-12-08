import { createHash } from "node:crypto";
import { isIP } from "node:net";

const period = 900;
const local = new Map<string, { count: number; expires: number }>();
const script = [
  "for i, key in ipairs(KEYS) do",
  "  if tonumber(redis.call('GET', key) or '0') >= tonumber(ARGV[i]) then return 0 end",
  "end",
  "for _, key in ipairs(KEYS) do",
  "  if redis.call('INCR', key) == 1 then redis.call('EXPIRE', key, ARGV[#ARGV]) end",
  "end",
  "return 1",
].join("\n");

function fingerprint(value: string) {
  return createHash("sha256").update(value).digest("hex").slice(0, 32);
}

export async function allowedSubmission(request: Request, email: string, id: string) {
  const trustedHeader = process.env.CONTACT_IP_HEADER || (process.env.VERCEL === "1" ? "x-vercel-forwarded-for" : undefined);
  const ip = trustedHeader ? request.headers.get(trustedHeader)?.split(",")[0].trim() : undefined;
  const counters: [string, number][] = [
    ["portfolio-contact:global", 36],
    ["portfolio-contact:sender:" + fingerprint(email.toLowerCase()), 4],
    ["portfolio-contact:submission:" + fingerprint(id), 3],
  ];
  if (ip && isIP(ip)) counters.push(["portfolio-contact:network:" + fingerprint(ip), 8]);

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const result = await fetch(url, {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", script, counters.length, ...counters.map(([key]) => key), ...counters.map(([, limit]) => limit), period]),
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });
    if (!result.ok) throw new Error("Contact limiter unavailable");
    const body: { result?: number } = await result.json();
    if (body.result !== 0 && body.result !== 1) throw new Error("Contact limiter returned an invalid response");
    return body.result === 1;
  }

  const now = Date.now();
  for (const [key, entry] of local) if (entry.expires <= now) local.delete(key);
  if (counters.some(([key, limit]) => (local.get(key)?.count ?? 0) >= limit)) return false;
  for (const [key] of counters) {
    const entry = local.get(key) ?? { count: 0, expires: now + period * 1000 };
    entry.count++;
    local.set(key, entry);
  }
  return true;
}
