"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  shopSubCategorySchema,
  type ShopSubCategoryInput,
} from "@/lib/validations/admin";
import {
  saveShopSubCategory,
  deleteShopSubCategory,
} from "@/server/actions/admin/shop";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ShopSubCategory } from "@/generated/prisma/client";

type Item = ShopSubCategory & { category: { name: string } };

export function ShopSubCategoryManager({
  items,
  categories,
}: {
  items: Item[];
  categories: { id: string; name: string }[];
}) {
  const t = useTranslations("Admin");
  const tError = useTranslations();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Item | null>(null);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ShopSubCategoryInput>({
    resolver: zodResolver(shopSubCategorySchema),
    defaultValues: { slug: "", name: "", categoryId: "", enabled: true },
  });

  function openCreate() {
    setEditing(null);
    reset({ slug: "", name: "", categoryId: categories[0]?.id ?? "", enabled: true });
    setError(null);
    setOpen(true);
  }

  function openEdit(item: Item) {
    setEditing(item);
    reset({
      id: item.id,
      slug: item.slug,
      name: item.name,
      categoryId: item.categoryId,
      enabled: item.enabled,
    });
    setError(null);
    setOpen(true);
  }

  async function onSubmit(values: ShopSubCategoryInput) {
    const result = await saveShopSubCategory(values);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setOpen(false);
  }

  async function onDelete(id: string) {
    if (!confirm(t("confirmDelete"))) return;
    await deleteShopSubCategory(id);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button size="sm" onClick={openCreate}>
          <Plus className="size-4" />
          {t("addNew")}
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("slug")}</TableHead>
            <TableHead>{t("name")}</TableHead>
            <TableHead>{t("category")}</TableHead>
            <TableHead>{t("enabled")}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-mono text-xs">{item.slug}</TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.category.name}</TableCell>
              <TableCell>{item.enabled ? t("yes") : t("no")}</TableCell>
              <TableCell className="flex justify-end gap-1">
                <Button variant="ghost" size="icon-sm" onClick={() => openEdit(item)}>
                  <Pencil className="size-4" />
                </Button>
                <Button variant="ghost" size="icon-sm" onClick={() => onDelete(item.id)}>
                  <Trash2 className="size-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? t("edit") : t("addNew")}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
            {error ? (
              <Alert variant="destructive">
                <AlertDescription>{tError(error)}</AlertDescription>
              </Alert>
            ) : null}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="slug">{t("slug")}</Label>
              <Input id="slug" {...register("slug")} />
              {errors.slug ? (
                <p className="text-sm text-destructive">{tError(errors.slug.message ?? "")}</p>
              ) : null}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name">{t("name")}</Label>
              <Input id="name" {...register("name")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>{t("category")}</Label>
              <Controller
                control={control}
                name="categoryId"
                render={({ field }) => (
                  <Select
                    items={Object.fromEntries(categories.map((c) => [c.id, c.name]))}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((c) => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="enabled"
                checked={watch("enabled")}
                onCheckedChange={(checked) => setValue("enabled", checked)}
              />
              <Label htmlFor="enabled">{t("enabled")}</Label>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {t("save")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
