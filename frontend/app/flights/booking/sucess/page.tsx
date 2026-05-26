import PaymentSuccess, { type BookingDetail } from '@/components/checkout/PaymentSucess'
import React from 'react'

type FlightSuccessSearchParams = Promise<Record<string, string | string[] | undefined>>;

function getParam(
  params: Record<string, string | string[] | undefined>,
  key: string
) {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
}

function formatFlightDateTime(value?: string) {
  if (!value) return "Date unavailable";

  const departureDate = new Date(value);
  if (Number.isNaN(departureDate.getTime())) {
    return "Date unavailable";
  }

  const date = departureDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const time = departureDate.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

  return `${date} · ${time.toUpperCase()}`;
}

function formatAmount(value?: string, currency = "INR") {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "₹4,299";

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount);
  } catch {
    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount);
  }
}

export default async function Page({
  searchParams,
}: {
  searchParams: FlightSuccessSearchParams;
}) {
  const params = await searchParams;
  const bookingId = getParam(params, "bookingId") ?? "AI-20240920-7712";
  const flightNumber = getParam(params, "flightNumber") ?? "AI-101";
  const origin = getParam(params, "origin") ?? "BOM";
  const destination = getParam(params, "destination") ?? "DEL";
  const currency = getParam(params, "currency") ?? "INR";
  const departureDateTime =
    getParam(params, "departureDateTime") ??
    formatFlightDateTime(getParam(params, "departureTime"));

  const details: BookingDetail[] = [
    { label: "Booking ID", value: bookingId, mono: true, accent: true },
    { label: "Flight", value: `${flightNumber} · ${origin} → ${destination}` },
    { label: "Date & Time", value: departureDateTime },
    { label: "Passenger", value: "1 Adult · Economy" },
    { separator: true, label: "Amount Paid", value: formatAmount(getParam(params, "amount"), currency), accent: true },
    { label: "Status", value: "Confirmed" },
  ];

  return (
    <PaymentSuccess type="flight" details={details} />
  )
}
