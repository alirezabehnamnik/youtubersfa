import { publicSiteUrl } from "@/lib/seo";

export function GET() {
  return new Response(`# YoutubersFa\n\n> A Persian and English directory of YouTube channels.\n\n${publicSiteUrl ? `## Public pages\n- [Persian directory](${publicSiteUrl}/fa)\n- [English directory](${publicSiteUrl}/en)\n- [About](${publicSiteUrl}/en/about)` : 'No public domain is configured for this installation.'}\n\nProfiles and channel data are directory content; verify channel links and current figures at their original sources. Dashboards, admin pages, orders and account data are private.\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
