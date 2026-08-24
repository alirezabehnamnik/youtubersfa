import { useTranslations } from "next-intl";
import { signIn } from "@/server/auth";
import { Button } from "@/components/ui/button";

export function GoogleSignInButton() {
  const t = useTranslations("Auth");

  return (
    <form
      action={async () => {
        "use server";
        await signIn("google", { redirectTo: "/" });
      }}
    >
      <Button type="submit" variant="outline" className="w-full">
        {t("continueWithGoogle")}
      </Button>
    </form>
  );
}
