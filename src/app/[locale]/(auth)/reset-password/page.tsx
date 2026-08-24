import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthCard } from "@/components/auth/auth-card";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export default async function ResetPasswordPage({
  params,
  searchParams,
}: PageProps<"/[locale]/reset-password">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { token } = await searchParams;

  if (typeof token !== "string" || !token) notFound();

  const t = await getTranslations("Auth");

  return (
    <AuthCard title={t("resetTitle")}>
      <ResetPasswordForm token={token} />
    </AuthCard>
  );
}
