"use client";

import type { ReactNode } from "react";
import type { ClickType } from "@/generated/prisma/enums";

export function TrackedLink({
  href,
  youtuberId,
  type,
  activityId,
  className,
  children,
}: {
  href: string;
  youtuberId: string;
  type: ClickType;
  activityId?: string;
  className?: string;
  children: ReactNode;
}) {
  function track() {
    const body = JSON.stringify({ youtuberId, type, activityId });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/clicks",
        new Blob([body], { type: "application/json" }),
      );
    } else {
      fetch("/api/clicks", { method: "POST", body, keepalive: true }).catch(
        () => {},
      );
    }
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={track}
      className={className}
    >
      {children}
    </a>
  );
}
