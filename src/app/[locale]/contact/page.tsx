import { Mail } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { TelegramIcon, DiscordIcon } from "@/components/icons/brand-icons";

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Contact");

  const links = [
    {
      key: "telegram",
      href: process.env.NEXT_PUBLIC_TELEGRAM_URL,
      icon: TelegramIcon,
      color: "#26A5E4",
    },
    {
      key: "discord",
      href: process.env.NEXT_PUBLIC_DISCORD_URL,
      icon: DiscordIcon,
      color: "#5865F2",
    },
    {
      key: "email",
      href: process.env.NEXT_PUBLIC_CONTACT_EMAIL
        ? `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`
        : undefined,
      icon: Mail,
      color: "var(--primary)",
    },
  ].filter((link) => link.href) as {
    key: "telegram" | "discord" | "email";
    href: string;
    icon: typeof Mail;
    color: string;
  }[];

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground">{t("subtitle")}</p>
      </div>

      {links.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("unavailable")}</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              target={link.key === "email" ? undefined : "_blank"}
              rel={link.key === "email" ? undefined : "noopener noreferrer"}
              className="flex flex-col items-center gap-3 rounded-xl bg-card p-5 text-center ring-1 ring-foreground/10 transition-all duration-200 hover:-translate-y-0.5 hover:ring-foreground/20"
            >
              <span
                className="flex size-11 items-center justify-center rounded-full"
                style={{ backgroundColor: `color-mix(in oklch, ${link.color}, transparent 85%)` }}
              >
                <link.icon className="size-5" style={{ color: link.color }} />
              </span>
              <span className="font-medium">{t(link.key)}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
