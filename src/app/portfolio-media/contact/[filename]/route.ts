import { contactManifest, streamVideo } from "@/lib/contact-video";

export async function GET(request: Request, {params}: {params:Promise<{filename:string}>}) {
  const {filename} = await params;
  const file = await contactManifest(filename);
  if (!file) return new Response(null,{status:404});
  const {size,format} = file;
  const headers = new Headers({
    "Content-Type":"video/" + format,
    "Accept-Ranges":"bytes",
    "Cache-Control":"public, max-age=31536000, immutable",
    "X-Content-Type-Options":"nosniff",
  });
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") || "");
  let start = 0, end = size - 1, status = 200;
  if (range && (range[1] || range[2])) {
    start = range[1] ? Number(range[1]) : Math.max(0,size-Number(range[2]));
    if (range[1] && range[2]) end = Math.min(end,Number(range[2]));
    if (start > end) return new Response(null,{status:416,headers:{"Content-Range":"bytes */" + size}});
    headers.set("Content-Range","bytes " + start + "-" + end + "/" + size);
    status = 206;
  }
  headers.set("Content-Length",String(end-start+1));
  return new Response(request.method === "HEAD" ? null : streamVideo(file,start,end),{status,headers});
}
