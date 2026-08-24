import type { DefaultSession } from "next-auth";
import type { UserRole } from "@/generated/prisma/enums";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username: string;
      role: UserRole;
      vipRankId: string | null;
      vipExpiresAt: string | null;
    } & DefaultSession["user"];
  }

  // Auth.js's core `session` callback type intersects the JWT- and
  // database-strategy overloads, which pulls in `AdapterUser` (it extends
  // `User`) alongside `Session.user` — so this must stay the same shape as
  // `Session.user` above (in particular `vipExpiresAt` as `string`, not
  // `Date`) or the two collide into an uninhabitable `Date & string` type.
  interface User {
    username: string;
    role: UserRole;
    vipRankId: string | null;
    vipExpiresAt: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    username: string;
    role: UserRole;
    vipRankId: string | null;
    vipExpiresAt: string | null;
  }
}

// `next-auth/jwt` re-exports `JWT` from `@auth/core/jwt` via `export *`,
// which TypeScript's declaration merging doesn't reliably pick up — the
// augmentation above alone left `token.*` typed as `unknown` in callbacks.
// Augmenting the true declaration site directly fixes it.
declare module "@auth/core/jwt" {
  interface JWT {
    id: string;
    username: string;
    role: UserRole;
    vipRankId: string | null;
    vipExpiresAt: string | null;
  }
}
