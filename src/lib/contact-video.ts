import "server-only";
import { createHash } from "node:crypto";
import { contactBatchSize, contactPartSize, contactVideoLimit } from "@/data/upload-limits";
import { getMedia, storeBlob } from "./portfolio-content";

const digest = (data: Buffer) => createHash("sha256").update(data).digest("hex");
const partId = (hash: string) => "contact-part-" + hash;
export const contactPath = /^\/portfolio-media\/contact\/([a-f0-9]{64}\.(?:mp4|webm))$/;
type Batch = {
  size: number;
  parts: string[];
  format: string;
  movie: boolean;
  data: boolean;
  track: boolean;
};
type Manifest = { size: number; parts: string[]; format: string };

export async function saveBatch(bytes: Buffer) {
  const parts: string[] = [];
  for (let i = 0; i < bytes.length; i += contactPartSize) {
    const part = bytes.subarray(i, i + contactPartSize);
    parts.push(digest(part));
  }
  // Only acknowledge this batch after its immutable, content-addressed parts exist.
  await Promise.all(parts.map((hash, i) =>
    storeBlob(partId(hash), bytes.subarray(i * contactPartSize, (i + 1) * contactPartSize))
  ));
  const mp4 = bytes.toString("latin1", 4, 8) === "ftyp";
  const webm = bytes.length > 32 && bytes.readUInt32BE(0) === 0x1a45dfa3 &&
    bytes.subarray(0, 256).includes("webm") && /V_(VP8|VP9|AV1)/.test(bytes.toString("latin1",0,65536));
  const batch: Batch = {
    parts, size:bytes.length, format:mp4 ? "mp4" : webm ? "webm" : "",
    movie:bytes.includes("moov"), data:bytes.includes("mdat"), track:bytes.includes("vide"),
  };
  const id = digest(bytes);
  await storeBlob("contact-batch-" + id, Buffer.from(JSON.stringify(batch)));
  return id;
}

export async function finishVideo(ids: unknown) {
  if (!Array.isArray(ids) || !ids.length || ids.length > Math.ceil(contactVideoLimit / contactBatchSize) ||
      !ids.every(id => typeof id === "string" && /^[a-f0-9]{64}$/.test(id))) return null;
  const batches = await Promise.all(ids.map(async id => {
    const bytes = await getMedia("contact-batch-" + id);
    return bytes && JSON.parse(bytes.toString()) as Batch;
  }));
  if (batches.some((batch,i) => !batch || (i < ids.length - 1 && batch.size !== contactBatchSize))) return null;
  const size = batches.reduce((sum,batch)=>sum + batch!.size,0);
  if (size > contactVideoLimit) return null;
  const format = batches[0]!.format;
  if (!format || (format === "mp4" && !["movie","data","track"].every(flag =>
    batches.some(batch => batch![flag as "movie" | "data" | "track"])))) return null;
  const manifest = Buffer.from(JSON.stringify({size,format,parts:batches.flatMap(batch => batch!.parts)}));
  const filename = digest(manifest) + "." + format;
  await storeBlob("contact-file-" + filename, manifest);
  return "/portfolio-media/contact/" + filename;
}

export async function contactManifest(filename: string): Promise<Manifest | null> {
  if (!/^[a-f0-9]{64}\.(mp4|webm)$/.test(filename)) return null;
  const bytes = await getMedia("contact-file-" + filename);
  return bytes ? JSON.parse(bytes.toString()) : null;
}

// Fetch only the parts needed for this seek. Backpressure bounds memory per viewer.
export function streamVideo(file: Manifest, start: number, end: number) {
  let index = Math.floor(start / contactPartSize);
  const last = Math.floor(end / contactPartSize);
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      const next = Math.min(index + 4,last + 1);
      const parts = await Promise.all(file.parts.slice(index,next).map(async hash => {
        const bytes = await getMedia(partId(hash));
        if (!bytes || digest(bytes) !== hash) throw new Error("Missing contact video part");
        return bytes;
      }));
      for (const part of parts) {
        const offset = index++ * contactPartSize;
        controller.enqueue(new Uint8Array(part.subarray(Math.max(0,start-offset),end-offset+1)));
      }
      if (index > last) controller.close();
    },
  });
}
