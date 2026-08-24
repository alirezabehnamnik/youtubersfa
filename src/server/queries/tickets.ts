import { db } from "@/server/db";

export async function listUserTickets(userId: string) {
  return db.ticket.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    include: { department: true },
  });
}

export async function listAllTickets() {
  return db.ticket.findMany({
    orderBy: { updatedAt: "desc" },
    include: { department: true, user: true, assignedAdmin: true },
    take: 100,
  });
}

export async function getTicketWithMessages(id: string) {
  return db.ticket.findUnique({
    where: { id },
    include: {
      department: true,
      user: true,
      assignedAdmin: true,
      messages: {
        orderBy: { createdAt: "asc" },
        include: { authorUser: true, authorAdmin: true },
      },
    },
  });
}
