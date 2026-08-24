"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { updateProfileSchema, type UpdateProfileInput } from "@/lib/validations/profile";
import { updateProfile } from "@/server/actions/profile";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function ProfileForm({
  defaultValues,
}: {
  defaultValues: UpdateProfileInput;
}) {
  const t = useTranslations("Auth");
  const tDashboard = useTranslations("Dashboard");
  const tError = useTranslations();
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null,
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues,
  });

  async function onSubmit(values: UpdateProfileInput) {
    setMessage(null);
    const result = await updateProfile(values);
    if (!result.success) {
      setMessage({ type: "error", text: tError(result.error) });
      return;
    }
    setMessage({ type: "success", text: tDashboard("profileUpdated") });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {message ? (
        <Alert variant={message.type === "error" ? "destructive" : "default"}>
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      ) : null}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">{t("name")}</Label>
        <Input id="name" {...register("name")} />
        {errors.name ? (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="username">{t("username")}</Label>
        <Input id="username" {...register("username")} />
        {errors.username ? (
          <p className="text-sm text-destructive">
            {tError(errors.username.message ?? "")}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-fit">
        {tDashboard("save")}
      </Button>
    </form>
  );
}
