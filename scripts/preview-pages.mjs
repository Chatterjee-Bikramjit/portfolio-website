#!/usr/bin/env node
/**
 * Serves ./docs exactly like GitHub Pages would (under the base path) so you can check the export locally.
 *   npm run preview:pages            → http://localhost:4000/portfolio-website/
 *   npm run preview:pages -- --base-path=   (for a root/custom-domain export)
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const arg = process.argv.find((a) => a.startsWith("--base-path="));
const basePath = (arg ? arg.split("=")[1] : "/portfolio-website").replace(/\/$/, "");
const port = Number(process.env.PORT || 4000);
const docs = join(process.cwd(), "docs");
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".gif": "image/gif", ".ico": "image/x-icon", ".pdf": "application/pdf", ".mp4": "video/mp4", ".webm": "video/webm",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".vtt": "text/vtt",
};

createServer((req, res) => {
  const url = decodeURIComponent((req.url || "/").split("?")[0]);
  if (basePath && !url.startsWith(basePath)) {
    res.writeHead(302, { Location: `${basePath}/` }).end();
    return;
  }
  let file = normalize(join(docs, url.slice(basePath.length)));
  if (!file.startsWith(docs)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404, { "Content-Type": types[".html"] });
    return createReadStream(join(docs, "404.html")).pipe(res);
  }
  res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Previewing ./docs at http://localhost:${port}${basePath}/`));
