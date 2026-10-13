import type { MetadataRoute } from "next";

import { publicSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(publicSiteUrl ? { allow: "/", disallow: ["/api/", "/*/dashboard", "/*/admin", "/*/shop/orders", "/*/requests/new"] } : { disallow: "/" }),
    },
    ...(publicSiteUrl ? { sitemap: `${publicSiteUrl}/sitemap.xml` } : {}),
  };
}
