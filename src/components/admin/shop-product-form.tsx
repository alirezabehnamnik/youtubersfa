"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { shopProductSchema, type ShopProductInput } from "@/lib/validations/admin";
import { saveShopProduct } from "@/server/actions/admin/shop";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ShopProductForm({
  defaultValues,
  subCategories,
}: {
  defaultValues: ShopProductInput;
  subCategories: { id: string; label: string }[];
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
  } = useForm<ShopProductInput>({
    resolver: zodResolver(shopProductSchema),
    defaultValues,
  });

  async function onSubmit(values: ShopProductInput) {
    setError(null);
    const result = await saveShopProduct(values);
    if (!result.success) {
      setError(result.error);
      return;
    }
    router.push("/admin/shop/products");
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
            <Label htmlFor="name">{t("name")}</Label>
            <Input id="name" {...register("name")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="slug">{t("slug")}</Label>
            <Input id="slug" {...register("slug")} />
            {errors.slug ? (
              <p className="text-sm text-destructive">{tError(errors.slug.message ?? "")}</p>
            ) : null}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="code">{t("productCode")}</Label>
            <Input id="code" {...register("code")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>{t("subCategory")}</Label>
            <Controller
              control={control}
              name="subCategoryId"
              render={({ field }) => (
                <Select
                  items={Object.fromEntries(subCategories.map((s) => [s.id, s.label]))}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={t("subCategory")} />
                  </SelectTrigger>
                  <SelectContent>
                    {subCategories.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.subCategoryId ? (
              <p className="text-sm text-destructive">
                {tError(errors.subCategoryId.message ?? "")}
              </p>
            ) : null}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="price">{t("price")}</Label>
            <Input id="price" type="number" {...register("price", { valueAsNumber: true })} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="inventory">{t("inventory")}</Label>
            <Input
              id="inventory"
              type="number"
              {...register("inventory", { valueAsNumber: true })}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="minimumQty">{t("minimumQty")}</Label>
            <Input
              id="minimumQty"
              type="number"
              {...register("minimumQty", { valueAsNumber: true })}
            />
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Label htmlFor="description">{t("description")}</Label>
            <Textarea id="description" rows={3} {...register("description")} />
          </div>
          <div className="flex items-center gap-2">
            <Switch
              id="enabled"
              checked={watch("enabled")}
              onCheckedChange={(checked) => setValue("enabled", checked)}
            />
            <Label htmlFor="enabled">{t("enabled")}</Label>
          </div>
        </CardContent>
      </Card>

      <Button type="submit" disabled={isSubmitting} className="w-fit">
        {t("save")}
      </Button>
    </form>
  );
}
