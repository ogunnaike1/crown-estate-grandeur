import type { NextConfig } from "next";

/* Before launch the noindex also goes out as a header, so it covers images, the film and 404s too. */
const launched = process.env.NEXT_PUBLIC_LAUNCHED === "true";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/webp"] },
  async headers() {
    return [
      { source: "/(hero|models|build|brand|fonts|media)/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
      { source: "/:path*", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ...(launched ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
      ] },
    ];
  },
};
export default config;
