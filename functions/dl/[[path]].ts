/**
 * os.wixzel.com/dl/<file>: serves release files (the installer ISOs and
 * their .sha256) from the R2 bucket `wixzel-os-downloads`.
 *
 * Why here and not on a dl.wixzel.com subdomain: R2 custom domains need the
 * domain's DNS on Cloudflare, and wixzel.com's DNS stays where it is. This
 * Cloudflare Pages Function runs only for /dl/*; the rest of the site stays
 * static files.
 *
 * The Pages project binds the bucket as DOWNLOADS (Settings → Bindings).
 * GET and HEAD only. Range requests work, so downloads can resume.
 */

// The few R2 types this file uses (no @cloudflare/workers-types needed).
type R2Range = { offset?: number; length?: number; suffix?: number };
interface R2Object {
  key: string;
  size: number;
  httpEtag: string;
  range?: R2Range;
  writeHttpMetadata(headers: Headers): void;
}
interface R2ObjectBody extends R2Object {
  body: ReadableStream;
}
interface R2Bucket {
  head(key: string): Promise<R2Object | null>;
  get(
    key: string,
    options?: { range?: Headers; onlyIf?: Headers },
  ): Promise<R2ObjectBody | R2Object | null>;
}
type Env = { DOWNLOADS: R2Bucket };
type Context = { request: Request; env: Env; params: { path?: string | string[] } };

/** File names the release job uploads: letters, digits, dot, dash, underscore, slash. */
const KEY = /^[A-Za-z0-9][A-Za-z0-9._-]*(\/[A-Za-z0-9][A-Za-z0-9._-]*)*$/;

const text = (status: number, body: string, extra: Record<string, string> = {}) =>
  new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", ...extra } });

function headersFor(o: R2Object): Headers {
  const h = new Headers();
  o.writeHttpMetadata(h);
  if (!h.has("content-type")) {
    h.set("content-type", o.key.endsWith(".sha256") ? "text/plain; charset=utf-8" : "application/octet-stream");
  }
  h.set("etag", o.httpEtag);
  h.set("accept-ranges", "bytes");
  // Files are named by release tag and never change once uploaded.
  h.set("cache-control", "public, max-age=86400");
  if (!o.key.endsWith(".sha256")) {
    h.set("content-disposition", `attachment; filename="${o.key.split("/").pop()}"`);
  }
  return h;
}

export async function onRequest({ request, env, params }: Context): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return text(405, "Method not allowed\n", { allow: "GET, HEAD" });
  }
  const parts = Array.isArray(params.path) ? params.path : params.path ? [params.path] : [];
  const key = parts.join("/");
  if (!KEY.test(key)) return text(404, "Not found\n");

  if (request.method === "HEAD") {
    const o = await env.DOWNLOADS.head(key);
    if (!o) return text(404, "Not found\n");
    const h = headersFor(o);
    h.set("content-length", String(o.size));
    return new Response(null, { headers: h });
  }

  let o: R2ObjectBody | R2Object | null;
  try {
    o = await env.DOWNLOADS.get(key, { range: request.headers, onlyIf: request.headers });
  } catch {
    // R2 rejects a Range it can't satisfy.
    return text(416, "Range not satisfiable\n");
  }
  if (!o) return text(404, "Not found\n");
  const h = headersFor(o);

  // A failed If-* precondition: R2 returns the object without a body.
  if (!("body" in o)) {
    const conditional = request.headers.has("if-none-match") || request.headers.has("if-modified-since");
    return new Response(null, { status: conditional ? 304 : 412, headers: h });
  }

  if (request.headers.has("range") && o.range) {
    const r = o.range;
    let start: number;
    let length: number;
    if (r.suffix !== undefined) {
      length = Math.min(r.suffix, o.size);
      start = o.size - length;
    } else {
      start = r.offset ?? 0;
      length = r.length ?? o.size - start;
    }
    h.set("content-range", `bytes ${start}-${start + length - 1}/${o.size}`);
    h.set("content-length", String(length));
    return new Response(o.body, { status: 206, headers: h });
  }

  h.set("content-length", String(o.size));
  return new Response(o.body, { headers: h });
}
