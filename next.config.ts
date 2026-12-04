import type { NextConfig } from "next";

/** The piano samples, the pitch model and the amp models have unhashed names: cache them for a week, then revalidate in the background. */
const SOUND_CACHE = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];

const nextConfig: NextConfig = {
  devIndicators: { position: "top-left" },
  async headers() {
    return [
      { source: "/instruments/:path*", headers: SOUND_CACHE },
      { source: "/models/:path*", headers: SOUND_CACHE },
      { source: "/nam/:path*", headers: SOUND_CACHE },
    ];
  },
};

export default nextConfig;
