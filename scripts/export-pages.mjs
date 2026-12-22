#!/usr/bin/env node
/**
 * Builds the site as plain static HTML/CSS/JS into ./docs (used by the GitHub Actions deploy workflow
 * and for local previews; docs/ is not committed).
 *
 *   npm run export:pages
 *       → https://chatterjee-bikramjit.github.io/portfolio-website/
 *
 *   npm run export:pages -- --base-path= --site-url=https://yourdomain.com --cname=yourdomain.com
 *       → custom domain served from the root (writes docs/CNAME)
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, ...v] = a.replace(/^--/, "").split("=");
    return [k, v.join("=")];
  }),
);

const basePath = (args["base-path"] ?? "/portfolio-website").replace(/\/$/, "");
const siteUrl = (args["site-url"] ?? `https://chatterjee-bikramjit.github.io${basePath}`).replace(/\/$/, "");
const cname = args.cname ?? "";
const root = process.cwd();
const outDir = join(root, "out");
const docsDir = join(root, "docs");

console.log(`\nExporting static site\n  base path: ${basePath || "(root)"}\n  site URL:  ${siteUrl}\n`);

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "true", NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl, NEXT_TELEMETRY_DISABLED: "1" },
});
if (result.status !== 0) process.exit(result.status ?? 1);
if (!existsSync(outDir)) {
  console.error("Export failed: ./out was not created.");
  process.exit(1);
}

rmSync(docsDir, { recursive: true, force: true });
cpSync(outDir, docsDir, { recursive: true });
// GitHub Pages runs Jekyll by default, which hides folders starting with "_" (like _next). Disable it.
writeFileSync(join(docsDir, ".nojekyll"), "");
if (cname) writeFileSync(join(docsDir, "CNAME"), `${cname}\n`);
rmSync(outDir, { recursive: true, force: true });

console.log(`\n✓ Static site written to ./docs — preview it with "npm run preview:pages". (GitHub Actions builds and deploys this automatically on push.)\n`);
