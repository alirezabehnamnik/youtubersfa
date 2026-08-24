import { Radio, Play, Camera, ExternalLink } from "lucide-react";
import { TrackedLink } from "@/components/channels/tracked-link";
import { buttonVariants } from "@/components/ui/button";
import type { Youtuber } from "@/generated/prisma/client";

const LINKS: {
  key: "twitchUrl" | "aparatUrl" | "instagramUrl" | "twitterUrl";
  type: "TWITCH" | "APARAT" | "INSTAGRAM" | "TWITTER";
  icon: typeof Radio;
  label: string;
}[] = [
  { key: "twitchUrl", type: "TWITCH", icon: Radio, label: "Twitch" },
  { key: "aparatUrl", type: "APARAT", icon: Play, label: "Aparat" },
  { key: "instagramUrl", type: "INSTAGRAM", icon: Camera, label: "Instagram" },
  { key: "twitterUrl", type: "TWITTER", icon: ExternalLink, label: "Twitter" },
];

export function SocialLinks({ youtuber }: { youtuber: Youtuber }) {
  const active = LINKS.filter((link) => youtuber[link.key]);

  if (active.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {active.map((link) => (
        <TrackedLink
          key={link.key}
          href={youtuber[link.key]!}
          youtuberId={youtuber.id}
          type={link.type}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <link.icon className="size-4" />
          {link.label}
        </TrackedLink>
      ))}
    </div>
  );
}
