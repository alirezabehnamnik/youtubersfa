import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export default function HomePage() {
  const t = useTranslations("HomePage");

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 bg-background px-6 py-32 text-center">
      <div className="absolute end-4 top-4">
        <ThemeToggle />
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        {t("title")}
      </h1>
      <p className="max-w-md text-lg text-muted-foreground">
        {t("description")}
      </p>
      <nav className="flex gap-4 text-sm font-medium">
        <Link href="/" locale="fa" className="text-primary hover:underline">
          فارسی
        </Link>
        <Link href="/" locale="en" className="text-primary hover:underline">
          English
        </Link>
      </nav>
    </div>
  );
}
