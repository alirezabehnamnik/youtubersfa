import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/server/db";

const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (raw) => {
        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;

        const user = await db.user.findUnique({
          where: { email: parsed.data.email },
        });
        if (!user?.hashedPassword) return null;

        const valid = await bcrypt.compare(
          parsed.data.password,
          user.hashedPassword,
        );
        if (!valid) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          username: user.username,
          role: user.role,
          vipRankId: user.vipRankId,
          vipExpiresAt: user.vipExpiresAt ? user.vipExpiresAt.toISOString() : null,
        };
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user, trigger }) => {
      if (user) {
        token.id = user.id!;
        token.username = user.username;
        token.role = user.role;
        token.vipRankId = user.vipRankId;
        token.vipExpiresAt = user.vipExpiresAt;
      }

      // Session data can go stale (VIP purchase, admin role change) between
      // token issuance and expiry — refresh from the DB whenever the client
      // calls `update()`.
      if (trigger === "update" && token.id) {
        const fresh = await db.user.findUnique({ where: { id: token.id } });
        if (fresh) {
          token.username = fresh.username;
          token.role = fresh.role;
          token.vipRankId = fresh.vipRankId;
          token.vipExpiresAt = fresh.vipExpiresAt
            ? fresh.vipExpiresAt.toISOString()
            : null;
        }
      }

      return token;
    },
    session: ({ session, token }) => {
      session.user.id = token.id;
      session.user.username = token.username;
      session.user.role = token.role;
      session.user.vipRankId = token.vipRankId;
      session.user.vipExpiresAt = token.vipExpiresAt;
      return session;
    },
  },
});
