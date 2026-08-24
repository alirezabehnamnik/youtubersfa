import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import { auth } from "@/server/auth";
import { listCategories } from "@/server/queries/youtubers";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChannelRequestForm } from "@/components/channel-request-form";

export default async function NewChannelRequestPage({
  params,
}: PageProps<"/[locale]/requests/new">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, session, categories, currentLocale] = await Promise.all([
    getTranslations("Requests"),
    auth(),
    listCategories(),
    getLocale(),
  ]);

  return (
    <div className="mx-auto max-w-lg">
      <Card>
        <CardHeader>
          <CardTitle>{t("title")}</CardTitle>
          <CardDescription>{t("subtitle")}</CardDescription>
        </CardHeader>
        <CardContent>
          <ChannelRequestForm
            categories={categories.map((c) => ({
              id: c.id,
              slug: c.slug,
              label: currentLocale === "fa" ? c.nameFa : c.nameEn,
            }))}
            isLoggedIn={Boolean(session?.user)}
          />
        </CardContent>
      </Card>
    </div>
  );
}
