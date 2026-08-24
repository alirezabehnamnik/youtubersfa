import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getShopCategoryBySlug } from "@/server/queries/shop";

export default async function ShopCategoryPage({
  params,
}: PageProps<"/[locale]/shop/[categorySlug]">) {
  const { locale, categorySlug } = await params;
  setRequestLocale(locale);

  const category = await getShopCategoryBySlug(categorySlug);
  if (!category) notFound();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{category.name}</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {category.subCategories.map((sub) => (
          <Link
            key={sub.id}
            href={`/shop/${category.slug}/${sub.slug}`}
            className="rounded-xl bg-card p-4 font-heading font-semibold ring-1 ring-foreground/10 transition-all duration-200 hover:-translate-y-0.5 hover:ring-primary/40"
          >
            {sub.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
