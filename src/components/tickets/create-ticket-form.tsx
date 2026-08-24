"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { createTicketSchema, type CreateTicketInput } from "@/lib/validations/tickets";
import { createTicket } from "@/server/actions/tickets";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function CreateTicketForm({
  departments,
}: {
  departments: { id: string; name: string }[];
}) {
  const t = useTranslations("Tickets");
  const tError = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateTicketInput>({ resolver: zodResolver(createTicketSchema) });

  async function onSubmit(values: CreateTicketInput) {
    setError(null);
    const result = await createTicket(values);
    if (!result.success) {
      setError(result.error);
      return;
    }
    router.push(`/dashboard/tickets/${result.id}`);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {error ? (
        <Alert variant="destructive">
          <AlertDescription>{tError(error)}</AlertDescription>
        </Alert>
      ) : null}
      <div className="flex flex-col gap-1.5">
        <Label>{t("department")}</Label>
        <Controller
          control={control}
          name="departmentId"
          render={({ field }) => (
            <Select
              items={Object.fromEntries(departments.map((d) => [d.id, d.name]))}
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("department")} />
              </SelectTrigger>
              <SelectContent>
                {departments.map((d) => (
                  <SelectItem key={d.id} value={d.id}>
                    {d.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.departmentId ? (
          <p className="text-sm text-destructive">
            {tError(errors.departmentId.message ?? "")}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">{t("subject")}</Label>
        <Input id="title" {...register("title")} />
        {errors.title ? (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message">{t("message")}</Label>
        <Textarea id="message" rows={5} {...register("message")} />
        {errors.message ? (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        ) : null}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-fit">
        {t("submit")}
      </Button>
    </form>
  );
}
