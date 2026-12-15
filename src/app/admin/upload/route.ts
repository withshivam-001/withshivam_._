import sharp from "sharp";
import { isOwner } from "@/lib/owner";
import { saveMedia } from "@/lib/portfolio-content";

const limit = 4 * 1024 * 1024;
const error = (message: string, status: number) =>
  Response.json({ message }, { status });

export async function POST(request: Request) {
  if (!(await isOwner())) return error("Sign in to upload images.", 401);
  const origin = request.headers.get("origin");
  if (
    !origin ||
    !URL.canParse(origin) ||
    new URL(origin).host !== request.headers.get("host")
  ) {
    return error("Open the editor to upload an image.", 403);
  }
  const length = Number(request.headers.get("content-length"));
  if (!length || length > limit) return error("Choose a file up to 4 MB.", 413);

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
