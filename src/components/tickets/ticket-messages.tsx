import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  message: string;
  createdAt: Date;
  authorUser: { name: string } | null;
  authorAdmin: { name: string } | null;
};

export function TicketMessages({ messages }: { messages: Message[] }) {
  const t = useTranslations("Tickets");

  return (
    <div className="flex flex-col gap-3">
      {messages.map((message) => {
        const isAdmin = Boolean(message.authorAdmin);
        return (
          <div
            key={message.id}
            className={cn(
              "flex flex-col gap-1 rounded-lg border p-3",
              isAdmin ? "border-primary/30 bg-primary/5" : "bg-muted/30",
            )}
          >
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-medium text-foreground">
                {isAdmin
                  ? `${t("support")} — ${message.authorAdmin?.name}`
                  : message.authorUser?.name}
              </span>
              <span>
                {new Intl.DateTimeFormat(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(message.createdAt)}
              </span>
            </div>
            <p className="whitespace-pre-wrap text-sm">{message.message}</p>
          </div>
        );
      })}
    </div>
  );
}
