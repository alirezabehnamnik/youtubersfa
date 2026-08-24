"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { youtuberSchema, type YoutuberInput } from "@/lib/validations/admin";
import { saveYoutuber } from "@/server/actions/admin/youtubers";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Option = { id: string; label: string };

export function YoutuberForm({
  defaultValues,
  categories,
  games,
  tags,
}: {
  defaultValues: YoutuberInput;
  categories: Option[];
  games: Option[];
  tags: Option[];
}) {
  const t = useTranslations("Admin");
  const tError = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<YoutuberInput>({
    resolver: zodResolver(youtuberSchema),
    defaultValues,
  });

  const gameIds = watch("gameIds");
  const tagIds = watch("tagIds");

  function toggleId(field: "gameIds" | "tagIds", id: string) {
    const current = field === "gameIds" ? gameIds : tagIds;
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    setValue(field, next);
  }

  async function onSubmit(values: YoutuberInput) {
    setError(null);
    const result = await saveYoutuber(values);
    if (!result.success) {
      setError(result.error);
      return;
    }
    router.push("/admin/youtubers");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      {error ? (
        <Alert variant="destructive">
          <AlertDescription>{tError(error)}</AlertDescription>
        </Alert>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>{t("basicInfo")}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="title">{t("title")}</Label>
            <Input id="title" {...register("title")} />
            {errors.title ? (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            ) : null}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="slug">{t("slug")}</Label>
            <Input id="slug" {...register("slug")} />
            {errors.slug ? (
              <p className="text-sm text-destructive">{tError(errors.slug.message ?? "")}</p>
            ) : null}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="channelId">{t("channelId")}</Label>
            <Input id="channelId" {...register("channelId")} />
            {errors.channelId ? (
              <p className="text-sm text-destructive">{errors.channelId.message}</p>
            ) : null}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="avatarUrl">{t("avatarUrl")}</Label>
            <Input id="avatarUrl" {...register("avatarUrl")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="bannerUrl">{t("bannerUrl")}</Label>
            <Input id="bannerUrl" {...register("bannerUrl")} />
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Label htmlFor="description">{t("description")}</Label>
            <Textarea id="description" rows={3} {...register("description")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="subscriberCount">{t("subscriberCount")}</Label>
            <Input
              id="subscriberCount"
              type="number"
              {...register("subscriberCount", { valueAsNumber: true })}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="viewCount">{t("viewCount")}</Label>
            <Input
              id="viewCount"
              type="number"
              {...register("viewCount", { valueAsNumber: true })}
            />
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
                    <SelectValue placeholder={t("category")} />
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
            {errors.categoryId ? (
              <p className="text-sm text-destructive">
                {tError(errors.categoryId.message ?? "")}
              </p>
            ) : null}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>{t("region")}</Label>
            <Controller
              control={control}
              name="region"
              render={({ field }) => (
                <Select
                  items={{ IRAN: t("regionIran"), GLOBAL: t("regionGlobal") }}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IRAN">{t("regionIran")}</SelectItem>
                    <SelectItem value="GLOBAL">{t("regionGlobal")}</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("socialLinks")}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="twitchUrl">Twitch</Label>
            <Input id="twitchUrl" {...register("twitchUrl")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="aparatUrl">Aparat</Label>
            <Input id="aparatUrl" {...register("aparatUrl")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="instagramUrl">Instagram</Label>
            <Input id="instagramUrl" {...register("instagramUrl")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="twitterUrl">Twitter</Label>
            <Input id="twitterUrl" {...register("twitterUrl")} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("games")}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          {games.map((g) => (
            <label key={g.id} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={gameIds.includes(g.id)}
                onCheckedChange={() => toggleId("gameIds", g.id)}
              />
              {g.label}
            </label>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("tags")}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          {tags.map((tg) => (
            <label key={tg.id} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={tagIds.includes(tg.id)}
                onCheckedChange={() => toggleId("tagIds", tg.id)}
              />
              {tg.label}
            </label>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("flags")}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm">
            <Switch
              checked={watch("isTop")}
              onCheckedChange={(checked) => setValue("isTop", checked)}
            />
            {t("isTop")}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Switch
              checked={watch("isVip")}
              onCheckedChange={(checked) => setValue("isVip", checked)}
            />
            {t("isVip")}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Switch
              checked={watch("enabled")}
              onCheckedChange={(checked) => setValue("enabled", checked)}
            />
            {t("enabled")}
          </label>
        </CardContent>
      </Card>

      <Button type="submit" disabled={isSubmitting} className="w-fit">
        {t("save")}
      </Button>
    </form>
  );
}
