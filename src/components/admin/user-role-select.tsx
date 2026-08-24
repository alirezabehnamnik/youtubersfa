"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateUserRole } from "@/server/actions/admin/users";
import type { UserRole } from "@/generated/prisma/enums";

export function UserRoleSelect({
  userId,
  role,
  disabled,
}: {
  userId: string;
  role: UserRole;
  disabled?: boolean;
}) {
  const [value, setValue] = useState(role);

  async function onChange(next: string | null) {
    if (!next) return;
    const previous = value;
    setValue(next as UserRole);
    const result = await updateUserRole({ id: userId, role: next });
    if (!result.success) setValue(previous);
  }

  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="USER">USER</SelectItem>
        <SelectItem value="ADMIN">ADMIN</SelectItem>
        <SelectItem value="SUPERADMIN">SUPERADMIN</SelectItem>
      </SelectContent>
    </Select>
  );
}
