import { getMedia, mediaId, type MediaFormat, StorageUnavailable } from "@/lib/portfolio-content";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  const match = /^([a-f0-9]{64})\.(webp|pdf|mp4|webm)$/.exec(filename);

  if (!match) return new Response(null, { status: 404 });
  const ext = match[2] as MediaFormat;
  let bytes;
  try {
    bytes = await getMedia(mediaId(match[1], ext));
  } catch (error) {
    if (!(error instanceof StorageUnavailable)) throw error;
    return new Response(null, {
      status: 503,
      headers: { "Retry-After": "10", "Cache-Control": "no-store" },
    });
  }
  if (!bytes) return new Response(null, { status: 404 });
  const headers = new Headers({
    "Content-Type": {webp:"image/webp", pdf:"application/pdf", mp4:"video/mp4", webm:"video/webm"}[ext],
    "X-Content-Type-Options":"nosniff",
    "Cache-Control":"public, max-age=31536000, immutable",
    "Content-Length":String(bytes.length),
  });
  if (ext === "pdf") headers.set("Content-Disposition", 'inline; filename="Shivam-Services-and-Pricing.pdf"');
  if (ext === "mp4" || ext === "webm") {
    headers.set("Accept-Ranges","bytes");
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") || "");
    if (range && (range[1] || range[2])) {
      const size = bytes.length;
      const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(size-1, Number(range[2])) : size-1;
      if (start > end) return new Response(null,{status:416, headers:{"Content-Range":"bytes */" + size}});
      headers.set("Content-Range", "bytes " + start + "-" + end + "/" + size);
      headers.set("Content-Length", String(end-start+1));
      return new Response(new Uint8Array(bytes.subarray(start,end+1)), {status:206,headers});
    }
  }
  return new Response(new Uint8Array(bytes), {headers});
}
