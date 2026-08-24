"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import {
  changePasswordSchema,
  type ChangePasswordInput,
} from "@/lib/validations/profile";
import { changePassword } from "@/server/actions/profile";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function ChangePasswordForm() {
  const t = useTranslations("Auth");
  const tDashboard = useTranslations("Dashboard");
  const tError = useTranslations();
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null,
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordInput>({ resolver: zodResolver(changePasswordSchema) });

  async function onSubmit(values: ChangePasswordInput) {
    setMessage(null);
    const result = await changePassword(values);
    if (!result.success) {
      setMessage({ type: "error", text: tError(result.error) });
      return;
    }
    reset();
    setMessage({ type: "success", text: tDashboard("passwordUpdated") });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {message ? (
        <Alert variant={message.type === "error" ? "destructive" : "default"}>
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      ) : null}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="currentPassword">{tDashboard("currentPassword")}</Label>
        <Input
          id="currentPassword"
          type="password"
          {...register("currentPassword")}
        />
        {errors.currentPassword ? (
          <p className="text-sm text-destructive">
            {tError(errors.currentPassword.message ?? "")}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="newPassword">{tDashboard("newPassword")}</Label>
        <Input id="newPassword" type="password" {...register("newPassword")} />
        {errors.newPassword ? (
          <p className="text-sm text-destructive">
            {tError(errors.newPassword.message ?? "")}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="confirmPassword">{t("confirmPassword")}</Label>
        <Input
          id="confirmPassword"
          type="password"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword ? (
          <p className="text-sm text-destructive">
            {tError(errors.confirmPassword.message ?? "")}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-fit">
        {tDashboard("save")}
      </Button>
    </form>
  );
}
