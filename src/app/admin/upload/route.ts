import sharp from "sharp";
import { isOwner } from "@/lib/owner";
import { saveMedia, StorageUnavailable } from "@/lib/portfolio-content";

import { contactBatchSize, standardLimit as limit } from "@/data/upload-limits";
import { saveBatch, finishVideo } from "@/lib/contact-video";
const error = (message: string, status: number) =>
  Response.json({ message }, { status });

export async function POST(request: Request) {
  if (!(await isOwner())) return error("Sign in to upload files.", 401);
  const origin = request.headers.get("origin");
  if (
    !origin ||
    !URL.canParse(origin) ||
    new URL(origin).host !== request.headers.get("host")
  ) {
    return error("Open the editor to upload a file.", 403);
  }
  const length = Number(request.headers.get("content-length"));
  if (!length || length > limit) return error("Choose a file up to 4 MB.", 413);

  const type = new URL(request.url).searchParams.get("type");
  if (type === "contact-part" || type === "contact-finish") {
    try {
      if (type === "contact-finish") {
        if (length > 4096) return error("Contact video exceeds 70 MB.", 413);
        const src = await finishVideo(await request.json().catch(() => null));
        return src ? Response.json({src}) : error("Use a complete MP4 or WebM up to 70 MB.", 400);
      }
      if (length > contactBatchSize) return error("Video part is too large.", 413);
      const bytes = Buffer.from(await request.arrayBuffer());
      if (bytes.length !== length) return error("Incomplete video part.",400);
      return Response.json({id:await saveBatch(bytes)});
    } catch (cause) {
      const reason = cause instanceof StorageUnavailable ? cause.reason : "local storage";
      return error("Could not save Contact video (" + reason + "). Check storage and retry.",503);
    }
  }
  if (type === "video") {
    const video = Buffer.from(await request.arrayBuffer());
    const mp4 = video.toString("ascii", 4, 8) === "ftyp" &&
      /^(isom|iso[2-9]|mp4[12]|avc1|M4V )$/.test(video.toString("ascii", 8, 12)) &&
      video.includes("moov") && video.includes("mdat") && video.includes("vide");
    const webm = video.length > 32 && video.readUInt32BE(0) === 0x1a45dfa3 &&
      video.subarray(0, 256).includes("webm") && /V_(VP8|VP9|AV1)/.test(video.toString("latin1",0,65536));
    if (video.length !== length || (!mp4 && !webm))
      return error("Choose an MP4 or WebM video with a video track.", 415);
    try {
      return Response.json({ src:await saveMedia(video, mp4 ? "mp4" : "webm") });
    } catch (cause) {
      const reason = cause instanceof StorageUnavailable ? cause.reason : "local storage";
      console.error("Video upload failed", { reason, bytes: length });
      if (reason === "HTTP 413")
        return error("Storage rejected the upload size. Try a smaller clip or use a /videos/ path.", 413);
      if (reason === "quota" || reason === "HTTP 429")
        return error("The storage plan reached a limit. Check Upstash usage or use a /videos/ path.", 503);
      if (["HTTP 401","HTTP 403","incomplete configuration"].includes(reason))
        return error("Check the Upstash URL and write token in the server settings.", 503);
      if (reason === "TimeoutError" || reason === "TypeError")
        return error("Storage did not respond. Retry the video upload when the connection is stable.", 503);
      return error("Video upload failed (" + reason + "). Check the server storage logs.", 503);
    }
  }
  if (new URL(request.url).searchParams.get("type") === "guide") {
    const pdf = Buffer.from(await request.arrayBuffer());
    if (
      pdf.length !== length ||
      pdf.subarray(0, 5).toString() !== "%PDF-" ||
      !pdf.subarray(-1024).includes("%%EOF")
    )
      return error("Choose a valid PDF document.", 415);
    try {
      return Response.json({ src: await saveMedia(pdf, "pdf") });
    } catch {
      return error("Couldn’t save the PDF. Check your storage.", 503);
    }
  }
  let bytes: Buffer;
  try {
    const input = sharp(Buffer.from(await request.arrayBuffer()), {
      limitInputPixels: 32_000_000,
    });
    const { format } = await input.metadata();
    if (!["jpeg", "png", "webp"].includes(format))
      return error("Use a JPG, PNG or WebP file.", 415);
    bytes = await input
      .rotate()
      .resize({
        width: 2000,
        height: 2400,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 86 })
      .toBuffer();
  } catch {
    return error(
      "Couldn’t read that image. Try a smaller JPG, PNG or WebP.",
      400,
    );
  }
  try {
    return Response.json({ src: await saveMedia(bytes) });
  } catch {
    return error("Couldn’t save the image. Check the storage settings.", 503);
  }
}
