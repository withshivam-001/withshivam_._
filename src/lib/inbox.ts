import "server-only";
import { isOwner } from "@/lib/owner";
import {
  database,
  redis,
  usesRedis,
  storageReady,
} from "@/lib/portfolio-content";
import type { ContactInput } from "@/features/contact/fields";

type Delivery = "pending" | "sent" | "failed" | "test" | "inbox";
export type Enquiry = Omit<ContactInput, "website"> & {
  created: string;
  delivery: Delivery;
  read: boolean;
};
const inbox = "withshivam:private:enquiries:v1";
async function local() {
  const db = await database();
  db.exec(
    "CREATE TABLE IF NOT EXISTS enquiries (id TEXT PRIMARY KEY, body TEXT NOT NULL, delivery TEXT NOT NULL, seen INTEGER DEFAULT 0)",
  );
  return db;
}

// Kept separate from public content. A retried submission must not replace the original message.
export async function storeEnquiry(
  { id, name, email, service, message }: ContactInput,
  delivery: Delivery,
) {
  const body = JSON.stringify({
    id,
    name,
    email,
    service,
    message,
    created: new Date().toISOString(),
  });
  if (usesRedis()) {
    await redis(["HSETNX", inbox, id, body]);
    await redis(["HSETNX", inbox + ":delivery", id, delivery]);
  } else {
    const db = await local();
    try {
      db.prepare(
        "INSERT OR IGNORE INTO enquiries(id,body,delivery) VALUES(?,?,?)",
      ).run(id, body, delivery);
    } finally {
      db.close();
    }
  }
  return true;
}
export async function setDelivery(id: string, status: Delivery) {
  if (usesRedis()) {
    await redis(["HSET", inbox + ":delivery", id, status]);
    return;
  }
  const db = await local();
  try {
    db.prepare("UPDATE enquiries SET delivery=? WHERE id=?").run(status, id);
  } finally {
    db.close();
  }
}
export async function markEnquiry(id: string, read: boolean) {
  if (!(await isOwner()) || !/^[a-f0-9-]{36}$/i.test(id))
    throw new Error("Invalid request");
  if (usesRedis()) {
    await redis(
      read ? ["SADD", inbox + ":seen", id] : ["SREM", inbox + ":seen", id],
    );
    return;
  }
  const db = await local();
  try {
    db.prepare("UPDATE enquiries SET seen=? WHERE id=?").run(Number(read), id);
  } finally {
    db.close();
  }
}
export async function getEnquiries(): Promise<Enquiry[]> {
  if (!(await isOwner()) || !storageReady()) return [];
  if (usesRedis()) {
    const [bodies, seen, states]: [string[], string[], string[]] =
      await Promise.all([
        redis(["HVALS", inbox]),
        redis(["SMEMBERS", inbox + ":seen"]),
        redis(["HGETALL", inbox + ":delivery"]),
      ]);
    const read = new Set(seen);
    const delivery = new Map<string, string>();
    for (let i = 0; i < states.length; i += 2)
      delivery.set(states[i], states[i + 1]);
    return bodies
      .map((body) => {
        const entry = JSON.parse(body);
        return {
          ...entry,
          delivery: delivery.get(entry.id) || "pending",
          read: read.has(entry.id),
        };
      })
      .sort((a, b) => b.created.localeCompare(a.created));
  }
  const db = await local();
  try {
    return db
      .prepare("SELECT * FROM enquiries ORDER BY rowid DESC")
      .all()
      .map((row) => ({
        ...JSON.parse(String(row.body)),
        read: Boolean(row.seen),
        delivery: row.delivery,
      }));
  } finally {
    db.close();
  }
}
