import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Minimal production image for docker/Dockerfile.web — traces only the
  // files each route actually needs into .next/standalone.
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "yt3.ggpht.com" },
      { protocol: "https", hostname: "yt3.googleusercontent.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  experimental: {
    // Our only layout is the dynamic `app/[locale]/layout.tsx` — a request
    // whose locale segment doesn't match a real locale (not just an
    // unmatched path within a valid locale) never reaches that layout, so
    // there's no themed not-found.tsx to fall back on without this. See
    // memory/gotchas.md.
    globalNotFound: true,
    serverActions: {
      // Video uploads go through the `uploadVideo` Server Action, which
      // streams the file to the YouTube API — see memory/gotchas.md for
      // why this (not a resumable direct-to-YouTube upload) was the
      // pragmatic choice here, and its scaling limitation.
      bodySizeLimit: "500mb",
    },
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
