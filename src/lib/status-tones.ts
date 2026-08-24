import type { StatusTone } from "@/components/ui/status-badge";
import type {
  TicketStatus,
  OrderStatus,
  RequestStatus,
  UploadStatus,
} from "@/generated/prisma/enums";

// Centralized so the same status always reads the same color everywhere
// it appears (design guide §6).
export const TICKET_STATUS_TONE: Record<TicketStatus, StatusTone> = {
  OPEN: "destructive",
  USER_REPLIED: "warning",
  ADMIN_REPLIED: "info",
  PENDING: "warning",
  CLOSED: "muted",
};

export const ORDER_STATUS_TONE: Record<OrderStatus, StatusTone> = {
  PENDING: "warning",
  PAID: "info",
  FULFILLED: "success",
  CANCELLED: "destructive",
};

export const REQUEST_STATUS_TONE: Record<RequestStatus, StatusTone> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "destructive",
};

export const UPLOAD_STATUS_TONE: Record<UploadStatus, StatusTone> = {
  PENDING: "warning",
  SUCCESS: "success",
  FAILED: "destructive",
};
