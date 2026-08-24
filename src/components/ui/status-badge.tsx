import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type StatusTone =
  | "success"
  | "warning"
  | "info"
  | "vip"
  | "destructive"
  | "primary"
  | "muted";

const TONE_CLASSES: Record<StatusTone, string> = {
  success: "bg-success/12 text-success",
  warning: "bg-warning/12 text-warning",
  info: "bg-info/12 text-info",
  vip: "bg-vip/12 text-vip",
  destructive: "bg-destructive/10 text-destructive",
  primary: "bg-primary/12 text-primary",
  muted: "bg-muted text-muted-foreground",
};

const DOT_CLASSES: Record<StatusTone, string> = {
  success: "bg-success",
  warning: "bg-warning",
  info: "bg-info",
  vip: "bg-vip",
  destructive: "bg-destructive",
  primary: "bg-primary",
  muted: "bg-muted-foreground",
};

// Small tinted pill + dot, per the design guide's status system (§6) —
// used for ticket/order/request status and VIP/Top indicators instead of
// the generic solid-color Badge pill.
export function StatusBadge({
  tone,
  dot = true,
  children,
  className,
}: {
  tone: StatusTone;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {dot ? <span className={cn("size-1.5 shrink-0 rounded-full", DOT_CLASSES[tone])} /> : null}
      {children}
    </span>
  );
}
