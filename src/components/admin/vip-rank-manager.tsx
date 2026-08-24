"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { vipRankSchema, type VipRankInput } from "@/lib/validations/admin";
import { saveVipRank, deleteVipRank } from "@/server/actions/admin/vip-ranks";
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
import type { VipRank } from "@/generated/prisma/client";

export function VipRankManager({ items }: { items: VipRank[] }) {
  const t = useTranslations("Admin");
  const tError = useTranslations();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<VipRank | null>(null);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<VipRankInput>({
    resolver: zodResolver(vipRankSchema),
    defaultValues: {
      name: "",
      title: "",
      uploadQuota: 0,
      price1Month: 0,
      price3Month: 0,
      enabled: true,
    },
  });

  function openCreate() {
    setEditing(null);
    reset({ name: "", title: "", uploadQuota: 0, price1Month: 0, price3Month: 0, enabled: true });
    setError(null);
    setOpen(true);
  }

  function openEdit(item: VipRank) {
    setEditing(item);
    reset({
      id: item.id,
      name: item.name,
      title: item.title,
      uploadQuota: item.uploadQuota,
      price1Month: item.price1Month,
      price3Month: item.price3Month,
      enabled: item.enabled,
    });
    setError(null);
    setOpen(true);
  }

  async function onSubmit(values: VipRankInput) {
    const result = await saveVipRank(values);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setOpen(false);
  }

  async function onDelete(id: string) {
    if (!confirm(t("confirmDelete"))) return;
    await deleteVipRank(id);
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
            <TableHead>{t("name")}</TableHead>
            <TableHead>{t("title")}</TableHead>
            <TableHead>{t("uploadQuota")}</TableHead>
            <TableHead>{t("price1Month")}</TableHead>
            <TableHead>{t("price3Month")}</TableHead>
            <TableHead>{t("enabled")}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-mono text-xs">{item.name}</TableCell>
              <TableCell>{item.title}</TableCell>
              <TableCell>{item.uploadQuota === 0 ? t("unlimited") : item.uploadQuota}</TableCell>
              <TableCell>{item.price1Month.toLocaleString()}</TableCell>
              <TableCell>{item.price3Month.toLocaleString()}</TableCell>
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
              <Label htmlFor="name">{t("name")}</Label>
              <Input id="name" {...register("name")} />
              {errors.name ? (
                <p className="text-sm text-destructive">{tError(errors.name.message ?? "")}</p>
              ) : null}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="title">{t("title")}</Label>
              <Input id="title" {...register("title")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="uploadQuota">{t("uploadQuota")}</Label>
              <Input
                id="uploadQuota"
                type="number"
                {...register("uploadQuota", { valueAsNumber: true })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="price1Month">{t("price1Month")}</Label>
              <Input
                id="price1Month"
                type="number"
                {...register("price1Month", { valueAsNumber: true })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="price3Month">{t("price3Month")}</Label>
              <Input
                id="price3Month"
                type="number"
                {...register("price3Month", { valueAsNumber: true })}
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
