import { z } from "zod";

export const createTicketSchema = z.object({
  departmentId: z.string().min(1, "tickets.departmentRequired"),
  title: z.string().trim().min(3).max(150),
  message: z.string().trim().min(1).max(4000),
});
export type CreateTicketInput = z.infer<typeof createTicketSchema>;

export const replyTicketSchema = z.object({
  ticketId: z.string().min(1),
  message: z.string().trim().min(1).max(4000),
});
export type ReplyTicketInput = z.infer<typeof replyTicketSchema>;
