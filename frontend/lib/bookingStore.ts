import { promises as fs } from "fs";
import path from "path";
import {
  type BookingContact,
  type BookingConfirmPayload,
  type BookingFareBreakdown,
  type BookingPassenger,
  type BookingPassengerInput,
  type BookingPaymentInfo,
  type BookingTicket,
  formatTicketStation,
  formatTicketDate,
  generateBookingId,
  generatePnr,
  normalizeQuotaLabel,
} from "@/lib/booking";

const BOOKINGS_FILE_PATH = path.join(process.cwd(), "data", "bookings.json");

type BookingFileShape = {
  bookings: Record<string, BookingTicket>;
};

async function ensureBookingsFile() {
  try {
    await fs.access(BOOKINGS_FILE_PATH);
  } catch {
    await fs.mkdir(path.dirname(BOOKINGS_FILE_PATH), { recursive: true });
    await fs.writeFile(
      BOOKINGS_FILE_PATH,
      JSON.stringify({ bookings: {} } satisfies BookingFileShape, null, 2),
      "utf8"
    );
  }
}

async function readBookings() {
  await ensureBookingsFile();
  const raw = await fs.readFile(BOOKINGS_FILE_PATH, "utf8");
  const parsed = JSON.parse(raw) as Partial<BookingFileShape>;
  return parsed.bookings ?? {};
}

async function writeBookings(bookings: Record<string, BookingTicket>) {
  await fs.writeFile(
    BOOKINGS_FILE_PATH,
    JSON.stringify({ bookings } satisfies BookingFileShape, null, 2),
    "utf8"
  );
}

function normalizePassenger(passenger: BookingPassengerInput, index: number): BookingPassenger {
  return {
    name: (passenger.name ?? passenger.passengerName ?? `Passenger ${index + 1}`).trim(),
    age: Number(passenger.age ?? 0) || 0,
    gender: (passenger.gender ?? "Not specified").trim(),
    berth: (passenger.berth ?? "No Preference").trim(),
    status: (passenger.status ?? "CONFIRMED").trim() || "CONFIRMED",
  };
}

function normalizePassengers(payload: BookingConfirmPayload) {
  const inputPassengers =
    payload.passengers && payload.passengers.length > 0
      ? payload.passengers
      : [
          {
            passengerName: payload.passengerName,
            age: payload.age,
            gender: payload.gender,
            berth: payload.berth,
          },
        ];

  return inputPassengers
    .map(normalizePassenger)
    .filter((passenger) => passenger.name.trim().length > 0);
}

function normalizeFare(fare: BookingConfirmPayload["fare"]): BookingFareBreakdown {
  if (typeof fare === "number") {
    return {
      baseFare: fare,
      cateringCharge: 0,
      tax: 0,
      reservationCharge: 0,
      superfastCharge: 0,
      refundShield: 0,
      totalPerAdult: fare,
      totalPayable: fare,
    };
  }

  const baseFare = Number(fare?.baseFare ?? 0);
  const cateringCharge = Number(fare?.cateringCharge ?? 0);
  const tax = Number(fare?.tax ?? 0);
  const reservationCharge = Number(fare?.reservationCharge ?? 0);
  const superfastCharge = Number(fare?.superfastCharge ?? 0);
  const refundShield = Number(fare?.refundShield ?? 0);
  const totalPerAdultFallback =
    baseFare + cateringCharge + tax + reservationCharge + superfastCharge + refundShield;
  const totalPerAdult = Number(fare?.totalPerAdult ?? totalPerAdultFallback);
  const totalPayable = Number(fare?.totalPayable ?? totalPerAdult);

  if (
    totalPayable > 0 ||
    totalPerAdult > 0 ||
    baseFare > 0 ||
    cateringCharge > 0 ||
    tax > 0
  ) {
    return {
      baseFare,
      cateringCharge,
      tax,
      reservationCharge,
      superfastCharge,
      refundShield,
      totalPerAdult,
      totalPayable,
    };
  }

  return {
    baseFare: 0,
    cateringCharge: 0,
    tax: 0,
    reservationCharge: 0,
    superfastCharge: 0,
    refundShield: 0,
    totalPerAdult: 0,
    totalPayable: 0,
  };
}

function normalizeContact(payload: BookingConfirmPayload): BookingContact {
  return {
    email: (payload.contact?.email ?? payload.email ?? "").trim(),
    mobile: (payload.contact?.mobile ?? payload.mobile ?? "").trim(),
  };
}

function normalizePaymentInfo(payload: BookingConfirmPayload): BookingPaymentInfo {
  return {
    orderId: payload.paymentInfo?.orderId?.trim() || "",
    paymentSessionId: payload.paymentInfo?.paymentSessionId?.trim() || "",
    paymentId: payload.paymentInfo?.paymentId?.trim() || "",
    transactionId: payload.paymentInfo?.transactionId?.trim() || "",
    paymentMethod: payload.paymentInfo?.paymentMethod ?? "UPI",
    paidAt: payload.paymentInfo?.paidAt?.trim() || new Date().toISOString(),
    status: "SUCCESS",
  };
}

function validatePayload(
  payload: BookingConfirmPayload,
  passengers: BookingPassenger[],
  contact: BookingContact,
  paymentInfo: BookingPaymentInfo
) {
  if (!payload.trainNumber?.trim() || !payload.trainName?.trim()) {
    throw new Error("Train number and train name are required.");
  }

  if (!payload.from?.trim() || !payload.to?.trim() || !payload.date?.trim()) {
    throw new Error("Journey details are incomplete.");
  }

  if (!contact.email || !contact.mobile) {
    throw new Error("Email and mobile are required.");
  }

  if (passengers.length === 0) {
    throw new Error("At least one passenger is required.");
  }

  if (!paymentInfo.orderId || !paymentInfo.paymentId || !paymentInfo.transactionId) {
    throw new Error("Payment confirmation details are incomplete.");
  }
}

export async function createBooking(payload: BookingConfirmPayload) {
  const passengers = normalizePassengers(payload);
  const contact = normalizeContact(payload);
  const paymentInfo = normalizePaymentInfo(payload);
  validatePayload(payload, passengers, contact, paymentInfo);

  const bookings = await readBookings();
  let pnr = payload.pnr?.trim() || generatePnr();

  while (bookings[pnr]) {
    pnr = generatePnr();
  }

  const booking: BookingTicket = {
    bookingId: payload.bookingId?.trim() || generateBookingId(),
    pnr,
    trainNumber: payload.trainNumber!.trim(),
    trainName: payload.trainName!.trim(),
    from: formatTicketStation(payload.from!),
    to: formatTicketStation(payload.to!),
    date: formatTicketDate(payload.date!),
    departureTime: payload.departureTime?.trim() || "4:55 PM",
    arrivalTime: payload.arrivalTime?.trim() || "8:35 AM",
    duration: payload.duration?.trim() || "",
    class: payload.class?.trim() || "",
    quota: normalizeQuotaLabel(payload.quota),
    platform: payload.platform?.trim() || "TBD",
    passengers,
    fare: normalizeFare(payload.fare),
    paymentInfo,
    contact,
    status: "CONFIRMED",
    bookedAt: new Date().toISOString(),
  };

  bookings[pnr] = booking;
  await writeBookings(bookings);

  return booking;
}

export async function getBookingByPnr(pnr: string) {
  const bookings = await readBookings();
  return bookings[pnr] ?? null;
}
