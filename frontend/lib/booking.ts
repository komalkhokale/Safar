export type BookingPassengerInput = {
  name?: string;
  passengerName?: string;
  age?: number | string;
  gender?: string;
  berth?: string;
  status?: string;
};

export type BookingPassenger = {
  name: string;
  age: number;
  gender: string;
  berth: string;
  status: string;
};

export type BookingFareBreakdown = {
  baseFare: number;
  cateringCharge: number;
  tax: number;
  reservationCharge: number;
  superfastCharge: number;
  refundShield: number;
  totalPerAdult: number;
  totalPayable: number;
};

export type BookingContact = {
  email: string;
  mobile: string;
};

export type BookingPaymentMethod = "UPI" | "Card" | "Net Banking" | "Wallet";

export type BookingPaymentInfo = {
  orderId: string;
  paymentSessionId: string;
  paymentId: string;
  transactionId: string;
  paymentMethod: BookingPaymentMethod;
  paidAt: string;
  status: "SUCCESS";
};

export type BookingConfirmPayload = {
  bookingId?: string;
  passengerName?: string;
  age?: number | string;
  gender?: string;
  berth?: string;
  trainNumber?: string;
  trainName?: string;
  from?: string;
  to?: string;
  date?: string;
  departureTime?: string;
  arrivalTime?: string;
  duration?: string;
  class?: string;
  quota?: string;
  platform?: string;
  fare?: number | Partial<BookingFareBreakdown>;
  email?: string;
  mobile?: string;
  contact?: Partial<BookingContact>;
  pnr?: string;
  passengers?: BookingPassengerInput[];
  paymentInfo?: Partial<BookingPaymentInfo>;
};

export type BookingTicket = {
  bookingId: string;
  pnr: string;
  trainNumber: string;
  trainName: string;
  from: string;
  to: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  class: string;
  quota: string;
  platform: string;
  passengers: BookingPassenger[];
  fare: BookingFareBreakdown;
  paymentInfo: BookingPaymentInfo;
  contact: BookingContact;
  status: "CONFIRMED";
  bookedAt: string;
};

export type BookingConfirmResponse = {
  success: true;
} & BookingTicket;

export type PaymentInitiateResponse = {
  paymentSessionId: string;
  orderId: string;
  amount: number;
};

export type PaymentConfirmResponse = {
  success: true;
  pnr: string;
  transactionId: string;
  paidAt: string;
};

export type BookingCreateResponse = {
  success: true;
  bookingId: string;
  pnr: string;
  booking: BookingTicket;
};

export function formatTicketDate(value: string) {
  if (!value) {
    return "";
  }

  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) {
    return value;
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function formatTicketStation(value: string) {
  if (!value) {
    return "";
  }

  const bracketMatch = value.match(/^(.*)\(([A-Z0-9]+)\)\s*$/);

  if (bracketMatch) {
    return `${bracketMatch[1].trim()}, ${bracketMatch[2]}`;
  }

  const parts = value.split(" - ").map((part) => part.trim()).filter(Boolean);

  if (parts.length === 2) {
    return `${parts[0]}, ${parts[1]}`;
  }

  return value;
}

export function normalizeQuotaLabel(value?: string) {
  const normalized = (value ?? "General").trim();
  return normalized.replace(/\s+Quota$/i, "") || "General";
}

export function generatePnr() {
  const firstDigit = Math.floor(Math.random() * 9) + 1;
  const remainingDigits = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join("");
  return `${firstDigit}${remainingDigits}`;
}

function generateAlphaNumeric(length: number) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  return Array.from({ length }, () => {
    const index = Math.floor(Math.random() * alphabet.length);
    return alphabet[index];
  }).join("");
}

export function generateBookingId() {
  return `BOOK_${generateAlphaNumeric(12)}`;
}

export function generateOrderId() {
  return `ORD_${generateAlphaNumeric(12)}`;
}

export function generatePaymentSessionId() {
  return `PSESSION_${generateAlphaNumeric(14)}`;
}

export function generatePaymentId() {
  return `PAY_${generateAlphaNumeric(15)}`;
}

export function generateTransactionId() {
  return `TXN_${generateAlphaNumeric(16)}`;
}
