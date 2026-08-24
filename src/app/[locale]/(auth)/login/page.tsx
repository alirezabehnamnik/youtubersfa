import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { GoogleSignInButton } from "@/components/auth/google-signin-button";
import { Separator } from "@/components/ui/separator";

export default async function LoginPage({
  params,
  searchParams,
}: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { callbackUrl } = await searchParams;

  const t = await getTranslations("Auth");

  return (
    <AuthCard
      title={t("loginTitle")}
      description={t("loginSubtitle")}
      footer={
        <>
          {t("noAccount")}{" "}
          <Link href="/register" className="font-medium text-primary hover:underline">
            {t("registerButton")}
          </Link>
          <br />
          <Link
            href="/forgot-password"
            className="font-medium text-primary hover:underline"
          >
            {t("forgotPasswordLink")}
          </Link>
        </>
      }
    >
      <LoginForm
        callbackUrl={typeof callbackUrl === "string" ? callbackUrl : undefined}
      />
      <Separator />
      <GoogleSignInButton />
    </AuthCard>
  );
}
