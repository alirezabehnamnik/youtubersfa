"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import {
  channelRequestSchema,
  type ChannelRequestInput,
} from "@/lib/validations/channel-request";
import { submitChannelRequest } from "@/server/actions/channel-request";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Recaptcha } from "@/components/recaptcha";

type Category = { slug: string; id: string; label: string };

export function ChannelRequestForm({
  categories,
  isLoggedIn,
}: {
  categories: Category[];
  isLoggedIn: boolean;
}) {
  const t = useTranslations("Requests");
  const tError = useTranslations();
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null,
  );
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ChannelRequestInput>({ resolver: zodResolver(channelRequestSchema) });

  async function onSubmit(values: ChannelRequestInput) {
    setMessage(null);
    const result = await submitChannelRequest(values);
    if (!result.success) {
      setMessage({ type: "error", text: tError(result.error) });
      return;
    }
    setMessage({ type: "success", text: t("success") });
  }

  if (message?.type === "success") {
    return (
      <Alert>
        <AlertDescription>{message.text}</AlertDescription>
      </Alert>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {message ? (
        <Alert variant="destructive">
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="channelUrlOrId">{t("channelUrlOrId")}</Label>
        <Input id="channelUrlOrId" {...register("channelUrlOrId")} />
        {errors.channelUrlOrId ? (
          <p className="text-sm text-destructive">
            {errors.channelUrlOrId.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>{t("category")}</Label>
        <Controller
          control={control}
          name="categoryId"
          render={({ field }) => (
            <Select
              items={Object.fromEntries(categories.map((c) => [c.id, c.label]))}
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("categoryPlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="tagNames">{t("tags")}</Label>
        <Input id="tagNames" placeholder={t("tagsHint")} {...register("tagNames")} />
      </div>

      {!isLoggedIn ? (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="submitterEmail">{t("email")}</Label>
          <Input
            id="submitterEmail"
            type="email"
            {...register("submitterEmail")}
          />
          {errors.submitterEmail ? (
            <p className="text-sm text-destructive">
              {tError(errors.submitterEmail.message ?? "")}
            </p>
          ) : null}
        </div>
      ) : null}

      <Recaptcha onVerify={(token) => setValue("recaptchaToken", token)} />

      <Button type="submit" disabled={isSubmitting} className="w-fit">
        {t("submit")}
      </Button>
    </form>
  );
}
