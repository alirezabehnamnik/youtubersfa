import { z } from "zod";

export const channelRequestSchema = z.object({
  channelUrlOrId: z.string().trim().min(3).max(300),
  categoryId: z.string().min(1).optional(),
  tagNames: z.string().max(200).optional(),
  submitterEmail: z.email("auth.emailInvalid").optional().or(z.literal("")),
  recaptchaToken: z.string().optional(),
});

export type ChannelRequestInput = z.infer<typeof channelRequestSchema>;
