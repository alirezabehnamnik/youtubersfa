"use client";

import { useRef, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { uploadVideo } from "@/server/actions/upload";

export function UploadForm() {
  const t = useTranslations("Upload");
  const tError = useTranslations();
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null,
  );

  function onSubmit(formData: FormData) {
    setMessage(null);
    startTransition(async () => {
      const result = await uploadVideo(formData);
      if (!result.success) {
        setMessage({ type: "error", text: tError(result.error) });
        return;
      }
      setMessage({ type: "success", text: t("uploadSuccess") });
      formRef.current?.reset();
    });
  }

  return (
    <form ref={formRef} action={onSubmit} className="flex flex-col gap-4">
      {message ? (
        <Alert variant={message.type === "error" ? "destructive" : "default"}>
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      ) : null}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">{t("videoTitle")}</Label>
        <Input id="title" name="title" required maxLength={100} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="description">{t("videoDescription")}</Label>
        <Textarea id="description" name="description" rows={3} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="file">{t("videoFile")}</Label>
        <Input id="file" name="file" type="file" accept="video/*" required />
      </div>
      <Button type="submit" disabled={isPending} className="w-fit">
        {isPending ? t("uploading") : t("upload")}
      </Button>
    </form>
  );
}
