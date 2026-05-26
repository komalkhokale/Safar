"use client";

import { useState } from "react";
import type { Trip } from "@/lib/types/trips";

/* ─── tiny helpers ─── */
function fmt(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
function money(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}
function stars(n: number) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

/* ─── chevron svg ─── */
const Chevron = ({ open }: { open: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
  >
    <path
      d="M4 6l4 4 4-4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ─── status pill ─── */
const STATUS = {
  upcoming: {
    label: "Upcoming",
    cls: "bg-blue-50 text-blue-600 border-blue-100",
  },
  completed: {
    label: "Completed",
    cls: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  cancelled: {
    label: "Cancelled",
    cls: "bg-red-50 text-red-500 border-red-100",
  },
};

/* ─── left accent colour per type ─── */
const ACCENT = {
  flight: "before:bg-blue-500",
  hotel: "before:bg-indigo-500",
  cab: "before:bg-sky-400",
};

/* ═══════════════════════════════════════════════
   FLIGHT CARD
═══════════════════════════════════════════════ */
function FlightCard({ trip }: { trip: Trip }) {
  const [open, setOpen] = useState(false);
  const fd = trip.flightDetails!;
  const st = STATUS[trip.status];

  return (
    <div
      className={`relative bg-white rounded-2xl border border-slate-100 shadow-sm
        before:absolute before:left-0 before:top-4 before:bottom-4 before:w-1
        before:rounded-full ${ACCENT.flight} overflow-hidden
        transition-shadow duration-200 hover:shadow-md`}
    >
      {/* ── TOP ROW ── */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          {/* airline + meta */}
          <div className="flex items-center gap-3">
            {/* airline icon placeholder */}
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
                  fill="white"
                />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider leading-none mb-1">
                {fd.airline} · {fd.flightNumber}
                {trip.isRoundTrip && (
                  <span className="ml-2 text-blue-500">Round-trip</span>
                )}
              </p>
              <p className="text-[15px] font-bold text-slate-800">
                {trip.title}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {fmt(trip.date)} · {fd.class}
              </p>
            </div>
          </div>

          {/* status + price */}
          <div className="text-right flex-shrink-0">
            <span
              className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full border ${st.cls}`}
            >
              {st.label}
            </span>
            <p
              className={`text-lg font-bold mt-1.5 ${trip.status === "cancelled" ? "text-slate-300 line-through" : "text-slate-800"}`}
            >
              {money(trip.amount)}
            </p>
            {trip.status === "cancelled" && trip.refundAmount && (
              <p className="text-xs font-semibold text-emerald-500">
                Refund: {money(trip.refundAmount)}
              </p>
            )}
          </div>
        </div>

        {/* ── ROUTE BAR ── */}
        <div className="mt-4 flex items-center gap-2">
          {/* from */}
          <div className="text-center min-w-[56px]">
            <p className="text-2xl font-black text-slate-800 leading-none">
              {fd.fromCode}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5 truncate max-w-[64px]">
              {fd.from}
            </p>
            <p className="text-sm font-bold text-slate-600 mt-1">
              {fd.departTime}
            </p>
          </div>

          {/* line */}
          <div className="flex-1 flex flex-col items-center gap-1 px-2">
            <p className="text-[10px] text-slate-400 font-medium">
              {fd.duration}
            </p>
            <div className="w-full flex items-center gap-0">
              <div className="h-[2px] flex-1 bg-slate-200 rounded-full" />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mx-1 flex-shrink-0" />
              <div className="h-[2px] flex-1 bg-slate-200 rounded-full" />
            </div>
            <p className="text-[10px] text-slate-400">
              {fd.stops === 0 ? "Non-stop" : `${fd.stops} stop`}
            </p>
          </div>

          {/* to */}
          <div className="text-center min-w-[56px]">
            <p className="text-2xl font-black text-slate-800 leading-none">
              {fd.toCode}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5 truncate max-w-[64px]">
              {fd.to}
            </p>
            <p className="text-sm font-bold text-slate-600 mt-1">
              {fd.arrivalTime}
            </p>
          </div>
        </div>

        {/* ── quick chips ── */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {trip.pnr && <Chip label={`PNR: ${trip.pnr}`} />}
          {trip.passengers && <Chip label={`${trip.passengers} Pax`} />}
          {fd.terminal && <Chip label={fd.terminal} />}
          {fd.baggage && <Chip label={fd.baggage} />}
        </div>
      </div>

      {/* ── DIVIDER + TOGGLE ── */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-2.5 border-t border-dashed border-slate-100
          text-xs font-semibold text-blue-500 hover:bg-blue-50/50 transition-colors"
      >
        <span>{open ? "Hide details" : "View booking details"}</span>
        <Chevron open={open} />
      </button>

      {/* ── EXPANDED ── */}
      {open && (
        <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
            <Detail label="Booking ID" value={trip.bookingId} mono />
            <Detail label="Booked On" value={fmt(trip.bookedOn)} />
            <Detail label="Payment" value={trip.paymentMethod} />
            {fd.gate && <Detail label="Gate" value={fd.gate} />}
          </div>
          <ActionRow trip={trip} />
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   HOTEL CARD
═══════════════════════════════════════════════ */
function HotelCard({ trip }: { trip: Trip }) {
  const [open, setOpen] = useState(false);
  const hd = trip.hotelDetails!;
  const st = STATUS[trip.status];

  return (
    <div
      className={`relative bg-white rounded-2xl border border-slate-100 shadow-sm
        before:absolute before:left-0 before:top-4 before:bottom-4 before:w-1
        before:rounded-full ${ACCENT.hotel} overflow-hidden
        transition-shadow duration-200 hover:shadow-md`}
    >
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 22V12h6v10"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider leading-none mb-1">
                Hotel
              </p>
              <p className="text-[15px] font-bold text-slate-800">{hd.name}</p>
              <p className="text-xs text-slate-400 mt-0.5">{hd.location}</p>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <span
              className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full border ${st.cls}`}
            >
              {st.label}
            </span>
            <p className="text-lg font-bold mt-1.5 text-slate-800">
              {money(trip.amount)}
            </p>
            <p className="text-xs text-slate-400">{hd.nights} nights</p>
          </div>
        </div>

        {/* Check-in / Check-out bar */}
        <div className="mt-4 flex items-center gap-3 bg-indigo-50/70 rounded-xl px-4 py-3">
          <div className="flex-1">
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">
              Check-in
            </p>
            <p className="text-sm font-bold text-slate-700 mt-0.5">
              {fmt(hd.checkIn)}
            </p>
            <p className="text-xs text-slate-400">From 2:00 PM</p>
          </div>
          <div className="flex flex-col items-center gap-1 px-3">
            <div className="w-12 h-[2px] bg-indigo-200 rounded-full" />
            <p className="text-[10px] text-indigo-400 font-semibold">
              {hd.nights}N
            </p>
          </div>
          <div className="flex-1 text-right">
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">
              Check-out
            </p>
            <p className="text-sm font-bold text-slate-700 mt-0.5">
              {fmt(hd.checkOut)}
            </p>
            <p className="text-xs text-slate-400">Until 11:00 AM</p>
          </div>
        </div>

        {/* chips */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          <Chip label={hd.roomType} />
          <Chip label={`${hd.guests} Guests`} />
          <Chip label={stars(hd.rating)} />
          {hd.amenities?.slice(0, 2).map((a) => (
            <Chip key={a} label={a} />
          ))}
        </div>
      </div>

      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-2.5 border-t border-dashed border-slate-100
          text-xs font-semibold text-indigo-500 hover:bg-indigo-50/50 transition-colors"
      >
        <span>{open ? "Hide details" : "View booking details"}</span>
        <Chevron open={open} />
      </button>

      {open && (
        <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
            <Detail label="Booking ID" value={trip.bookingId} mono />
            <Detail label="Booked On" value={fmt(trip.bookedOn)} />
            <Detail label="Payment" value={trip.paymentMethod} />
            {hd.amenities && (
              <Detail label="Amenities" value={hd.amenities.join(", ")} />
            )}
          </div>
          <ActionRow trip={trip} />
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CAB CARD
═══════════════════════════════════════════════ */
function CabCard({ trip }: { trip: Trip }) {
  const [open, setOpen] = useState(false);
  const cd = trip.cabDetails!;
  const st = STATUS[trip.status];

  return (
    <div
      className={`relative bg-white rounded-2xl border border-slate-100 shadow-sm
        before:absolute before:left-0 before:top-4 before:bottom-4 before:w-1
        before:rounded-full ${ACCENT.cab} overflow-hidden
        transition-shadow duration-200 hover:shadow-md`}
    >
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 17H3v-5l2-5h14l2 5v5h-2"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="7.5"
                  cy="17.5"
                  r="1.5"
                  stroke="white"
                  strokeWidth="1.6"
                />
                <circle
                  cx="16.5"
                  cy="17.5"
                  r="1.5"
                  stroke="white"
                  strokeWidth="1.6"
                />
                <path
                  d="M5 12h14"
                  stroke="white"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider leading-none mb-1">
                Cab · {cd.cabType}
              </p>
              <p className="text-[15px] font-bold text-slate-800">
                {trip.title}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {fmt(trip.date)} · {cd.time}
              </p>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <span
              className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full border ${st.cls}`}
            >
              {st.label}
            </span>
            <p className="text-lg font-bold mt-1.5 text-slate-800">
              {money(trip.amount)}
            </p>
          </div>
        </div>

        {/* route */}
        <div className="mt-4 flex items-start gap-3">
          <div className="flex flex-col items-center gap-1 mt-1 flex-shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            <div className="w-0.5 h-6 bg-slate-200" />
            <div className="w-2.5 h-2.5 rounded-sm bg-slate-400" />
          </div>
          <div className="flex-1 space-y-2">
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Pickup</p>
              <p className="text-sm font-semibold text-slate-700">
                {cd.pickup}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Drop</p>
              <p className="text-sm font-semibold text-slate-700">{cd.drop}</p>
            </div>
          </div>
          <Chip label={cd.distance} />
        </div>
      </div>

      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-2.5 border-t border-dashed border-slate-100
          text-xs font-semibold text-sky-500 hover:bg-sky-50/50 transition-colors"
      >
        <span>{open ? "Hide details" : "View booking details"}</span>
        <Chevron open={open} />
      </button>

      {open && (
        <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
            <Detail label="Booking ID" value={trip.bookingId} mono />
            <Detail label="Booked On" value={fmt(trip.bookedOn)} />
            <Detail label="Payment" value={trip.paymentMethod} />
            {cd.driverName && <Detail label="Driver" value={cd.driverName} />}
          </div>
          <ActionRow trip={trip} />
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SHARED ATOMS
═══════════════════════════════════════════════ */
function Chip({ label }: { label: string }) {
  return (
    <span className="inline-block text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
      {label}
    </span>
  );
}

function Detail({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
        {label}
      </p>
      <p
        className={`text-[13px] text-slate-700 font-semibold mt-0.5 break-all ${mono ? "font-mono text-[12px]" : ""}`}
      >
        {value}
      </p>
    </div>
  );
}

function ActionRow({ trip }: { trip: Trip }) {
  return (
    <div className="flex flex-wrap gap-2 pt-1">
      <button className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors">
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 2v8M5 7l3 3 3-3M3 13h10"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Download Ticket
      </button>

      {trip.status === "upcoming" && (
        <button className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg border border-red-100 text-red-500 hover:bg-red-50 transition-colors">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <circle
              cx="8"
              cy="8"
              r="6"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M5.5 5.5l5 5M10.5 5.5l-5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          Cancel
        </button>
      )}

      {trip.status === "completed" && (
        <button className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path
              d="M13 2L6 9M6 9V5M6 9H10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 12h12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          Rebook
        </button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN EXPORT — dispatcher
═══════════════════════════════════════════════ */
export default function TripCard({ trip }: { trip: Trip }) {
  if (trip.type === "flight") return <FlightCard trip={trip} />;
  if (trip.type === "hotel") return <HotelCard trip={trip} />;
  return <CabCard trip={trip} />;
}
