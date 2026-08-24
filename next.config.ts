import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "yt3.ggpht.com" },
      { protocol: "https", hostname: "yt3.googleusercontent.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  experimental: {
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
