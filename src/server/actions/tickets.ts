"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { createNotification } from "@/server/notifications";
import { rateLimit } from "@/lib/rate-limit";
import { createTicketSchema, replyTicketSchema } from "@/lib/validations/tickets";

function isAdminRole(role?: string) {
  return role === "ADMIN" || role === "SUPERADMIN";
}

export async function createTicket(input: unknown) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "tickets.loginRequired" };
  }

  const parsed = createTicketSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "tickets.invalidInput" };
  }

  const limited = rateLimit(`ticket-create:${session.user.id}`, {
    limit: 5,
    windowMs: 60 * 60 * 1000,
  });
  if (!limited.success) {
    return { success: false as const, error: "tickets.rateLimited" };
  }

  const ticket = await db.ticket.create({
    data: {
      userId: session.user.id,
      departmentId: parsed.data.departmentId,
      title: parsed.data.title,
      status: "OPEN",
      messages: {
        create: { authorUserId: session.user.id, message: parsed.data.message },
      },
    },
  });

  revalidatePath("/[locale]/dashboard/tickets", "page");
  return { success: true as const, id: ticket.id };
}

export async function replyToTicket(input: unknown) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "tickets.loginRequired" };
  }

  const parsed = replyTicketSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "tickets.invalidInput" };
  }

  const ticket = await db.ticket.findUnique({ where: { id: parsed.data.ticketId } });
  if (!ticket) {
    return { success: false as const, error: "tickets.notFound" };
  }

  const isAdmin = isAdminRole(session.user.role);
  if (!isAdmin && ticket.userId !== session.user.id) {
    return { success: false as const, error: "tickets.forbidden" };
  }

  const limited = rateLimit(`ticket-reply:${session.user.id}`, {
    limit: 20,
    windowMs: 60 * 60 * 1000,
  });
  if (!limited.success) {
    return { success: false as const, error: "tickets.rateLimited" };
  }

  await db.$transaction([
    db.ticketMessage.create({
      data: {
        ticketId: ticket.id,
        message: parsed.data.message,
        authorUserId: isAdmin ? null : session.user.id,
        authorAdminId: isAdmin ? session.user.id : null,
      },
    }),
    db.ticket.update({
      where: { id: ticket.id },
      data: { status: isAdmin ? "ADMIN_REPLIED" : "USER_REPLIED" },
    }),
  ]);

  const notifyUserId = isAdmin ? ticket.userId : ticket.assignedAdminId;
  if (notifyUserId) {
    await createNotification({
      userId: notifyUserId,
      type: "TICKET_REPLY",
      payload: { ticketId: ticket.id, title: ticket.title },
    });
  }

  revalidatePath("/[locale]/dashboard/tickets/[id]", "page");
  revalidatePath("/[locale]/admin/tickets/[id]", "page");
  return { success: true as const };
}

export async function closeTicket(ticketId: string) {
  const session = await auth();
  if (!isAdminRole(session?.user?.role)) {
    return { success: false as const, error: "tickets.forbidden" };
  }

  await db.ticket.update({ where: { id: ticketId }, data: { status: "CLOSED" } });
  revalidatePath("/[locale]/admin/tickets/[id]", "page");
  return { success: true as const };
}

export async function assignTicketToMe(ticketId: string) {
  const session = await auth();
  if (!session?.user || !isAdminRole(session.user.role)) {
    return { success: false as const, error: "tickets.forbidden" };
  }

  await db.ticket.update({
    where: { id: ticketId },
    data: { assignedAdminId: session.user.id },
  });
  revalidatePath("/[locale]/admin/tickets/[id]", "page");
  return { success: true as const };
}
