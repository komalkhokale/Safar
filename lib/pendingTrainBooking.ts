import type { BookingConfirmPayload } from "@/lib/booking";

export const PENDING_TRAIN_BOOKING_KEY = "cognexia.pendingTrainBooking";

export function savePendingTrainBooking(payload: BookingConfirmPayload) {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.setItem(PENDING_TRAIN_BOOKING_KEY, JSON.stringify(payload));
}

export function loadPendingTrainBooking(): BookingConfirmPayload | null {
  if (typeof window === "undefined") {
    return null;
  } 

  const raw = window.sessionStorage.getItem(PENDING_TRAIN_BOOKING_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as BookingConfirmPayload;
  } catch {
    return null;
  }
}

export function clearPendingTrainBooking() {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(PENDING_TRAIN_BOOKING_KEY);
}
