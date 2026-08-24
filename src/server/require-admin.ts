import { auth } from "@/server/auth";

// Defense in depth: `proxy.ts` already blocks non-admins from reaching
// `/admin/**` pages, but Server Actions are directly callable and don't go
// through the proxy matcher, so every admin action must re-check here too.
export async function requireAdmin() {
  const session = await auth();
  const role = session?.user?.role;

  if (role !== "ADMIN" && role !== "SUPERADMIN") {
    throw new Error("Forbidden");
  }

  return session!.user;
}
