// PAGES=1 writes plain files for GitHub Pages; without it this is a normal Next server.
const pages = process.env.PAGES === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The saved dev cache went stale after restarts and turned the home page into a 404.
  experimental: { turbopackFileSystemCacheForDev: false },
  env: { NEXT_PUBLIC_STATIC_SITE: pages ? "1" : "" },
  // *.api.ts routes need a server, so the static build leaves them out
  pageExtensions: pages ? ["tsx", "ts"] : ["tsx", "ts", "api.ts"],
  ...(pages ? { output: "export", images: { unoptimized: true } } : { headers }),
};

async function headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // SAMEORIGIN (not DENY) so the resume page can embed its own PDF;
          // still blocks other sites from framing us (clickjacking protection).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // long-lived caching only in production, so edits show up in dev
      ...(process.env.NODE_ENV === "production"
        ? [
            {
              source: "/assets/(.*)",
              headers: [
                { key: "Cache-Control", value: "public, max-age=3600, must-revalidate" },
              ],
            },
            {
              source: "/_next/static/(.*)",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
              ],
            },
          ]
        : []),
    ];
}

export default nextConfig;
