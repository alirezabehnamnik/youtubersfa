import { z } from "zod";

const usernamePattern = /^[a-zA-Z0-9_]{3,20}$/;
const passwordSchema = z
  .string()
  .min(8, "auth.passwordTooShort")
  .max(72, "auth.passwordTooLong");

export const registerSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    username: z.string().trim().regex(usernamePattern, "auth.usernameInvalid"),
    email: z.email("auth.emailInvalid"),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "auth.passwordsDontMatch",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email("auth.emailInvalid"),
  password: z.string().min(1, "auth.passwordRequired"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
  email: z.email("auth.emailInvalid"),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().min(1),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "auth.passwordsDontMatch",
    path: ["confirmPassword"],
  });
