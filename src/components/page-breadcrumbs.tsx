"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const labels: Record<string, [string, string]> = { channels: ['کانال‌ها', 'Channels'], categories: ['دسته‌بندی‌ها', 'Categories'], games: ['بازی‌ها', 'Games'], tags: ['برچسب‌ها', 'Tags'], about: ['درباره', 'About'], shop: ['فروشگاه', 'Shop'] };

export function PageBreadcrumbs() {
  const segments = usePathname().split('/').filter(Boolean);
  const locale = segments.shift() ?? 'fa';
  if (!segments.length || !labels[segments[0]]) return null;
  const index = locale === 'fa' ? 0 : 1;
  const name = labels[segments[0]][index];
  // Category, tag and game lists live on the directory home; only their detail URLs exist.
  const sectionHref = ['categories', 'games', 'tags', 'channels'].includes(segments[0]) ? `/${locale}` : `/${locale}/${segments[0]}`;
  return <nav aria-label={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'} className="mb-6 text-sm text-muted-foreground"><ol className="flex flex-wrap gap-2"><li><Link href={`/${locale}`}>{locale === 'fa' ? 'خانه' : 'Home'}</Link></li><li aria-hidden="true">/</li><li>{segments.length > 1 ? <Link href={sectionHref}>{name}</Link> : <span aria-current="page">{name}</span>}</li>{segments.length > 1 && <><li aria-hidden="true">/</li><li aria-current="page">{decodeURIComponent(segments[segments.length - 1]).replace(/-/g, ' ')}</li></>}</ol></nav>;
}
