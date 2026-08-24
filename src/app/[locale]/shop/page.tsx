import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { listShopCategories } from "@/server/queries/shop";

export default async function ShopPage({
  params,
}: PageProps<"/[locale]/shop">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, categories] = await Promise.all([
    getTranslations("Shop"),
    listShopCategories(),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/shop/${category.slug}`}
            className="rounded-xl bg-card p-4 font-heading font-semibold ring-1 ring-foreground/10 transition-all duration-200 hover:-translate-y-0.5 hover:ring-primary/40"
          >
            {category.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
