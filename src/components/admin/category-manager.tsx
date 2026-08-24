"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { categorySchema, type CategoryInput } from "@/lib/validations/admin";
import { saveCategory, deleteCategory } from "@/server/actions/admin/taxonomy";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
import type { Category } from "@/generated/prisma/client";

export function CategoryManager({ items }: { items: Category[] }) {
  const t = useTranslations("Admin");
  const tError = useTranslations();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CategoryInput>({
    resolver: zodResolver(categorySchema),
    defaultValues: { slug: "", nameFa: "", nameEn: "", enabled: true },
  });

  function openCreate() {
    setEditing(null);
    reset({ slug: "", nameFa: "", nameEn: "", enabled: true });
    setError(null);
    setOpen(true);
  }

  function openEdit(item: Category) {
    setEditing(item);
    reset({
      id: item.id,
      slug: item.slug,
      nameFa: item.nameFa,
      nameEn: item.nameEn,
      enabled: item.enabled,
    });
    setError(null);
    setOpen(true);
  }

  async function onSubmit(values: CategoryInput) {
    const result = await saveCategory(values);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setOpen(false);
  }

  async function onDelete(id: string) {
    if (!confirm(t("confirmDelete"))) return;
    await deleteCategory(id);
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
            <TableHead>{t("nameFa")}</TableHead>
            <TableHead>{t("nameEn")}</TableHead>
            <TableHead>{t("enabled")}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-mono text-xs">{item.slug}</TableCell>
              <TableCell>{item.nameFa}</TableCell>
              <TableCell>{item.nameEn}</TableCell>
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
              <Label htmlFor="nameFa">{t("nameFa")}</Label>
              <Input id="nameFa" {...register("nameFa")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="nameEn">{t("nameEn")}</Label>
              <Input id="nameEn" {...register("nameEn")} />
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
