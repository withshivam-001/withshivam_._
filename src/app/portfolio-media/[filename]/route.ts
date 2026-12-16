import { getMedia, StorageUnavailable } from "@/lib/portfolio-content";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  const match = /^([a-f0-9]{64})\.(webp|pdf)$/.exec(filename);
  const pdf = match?.[2] === "pdf";
  if (!match) return new Response(null, { status: 404 });
  let image;
  try {
    image = await getMedia((pdf ? "guide-" : "") + match[1]);
  } catch (error) {
    if (!(error instanceof StorageUnavailable)) throw error;
    return new Response(null, {
      status: 503,
      headers: { "Retry-After": "10", "Cache-Control": "no-store" },
    });
  }
  if (!image) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(image), {
    headers: {
      "Content-Type": pdf ? "application/pdf" : "image/webp",
      ...(pdf
        ? { "Content-Disposition": 'inline; filename="Shivam-Services-and-Pricing.pdf"' }
        : {}),
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
