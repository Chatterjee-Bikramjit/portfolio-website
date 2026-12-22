import type { NextConfig } from "next";

/**
 * Two build modes:
 *  - Static HTML export (GitHub Pages or any static host): `npm run export:pages` sets STATIC_EXPORT=true.
 *  - Regular Next.js server (e.g. Vercel): `npm run build`.
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      // No image optimisation server on a static host — images are served as-is.
      images: { unoptimized: true },
    }
  : {
      basePath,
      images: {
        formats: ["image/avif", "image/webp"],
        qualities: [75, 90],
        // Add hosts here if you reference portfolio images hosted elsewhere (e.g. Behance CDN).
        remotePatterns: [],
      },
      async headers() {
        return [
          {
            source: "/(.*)",
            headers: [
              { key: "X-Content-Type-Options", value: "nosniff" },
              { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
              { key: "X-Frame-Options", value: "SAMEORIGIN" },
              { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
            ],
          },
        ];
      },
    };

export default nextConfig;
