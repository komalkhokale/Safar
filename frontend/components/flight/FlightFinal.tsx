"use client";

import React, { useState } from "react";
import { FLIGHT_AIRPORT_SUGGESTIONS } from "@/data/FlightData";

// ─── Types ────────────────────────────────────────────────────────────────────

interface BaggageInfo {
  cabin: string;
  checkIn: string;
}

interface CancellationSlot {
  label: string;
  penalty: string;
  timeRange: string;
  color: "green" | "yellow" | "red";
}

interface FlightFinalProps {
  from?: string;
  to?: string;
  date?: string;
  flightType?: string;
  duration?: string;
  airline?: string;
  flightNumber?: string;
  fareClass?: string;
  departureTime?: string;
  departureAirport?: string;
  departureTerminal?: string;
  arrivalTime?: string;
  arrivalAirport?: string;
  arrivalTerminal?: string;
  baggage?: BaggageInfo;
  cancellationSlots?: CancellationSlot[];
  onAddBaggage?: () => void;
  onViewPolicy?: () => void;
  onViewFareRules?: () => void;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const AkasaLogo = () => (
  <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="20" fill="#FF6B35" />
    <path d="M10 28L20 10L30 28H24L20 20L16 28H10Z" fill="white" />
  </svg>
);

const BaggageIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="6" y="7" width="12" height="14" rx="2" />
    <path d="M9 7V5a3 3 0 0 1 6 0v2" />
    <line x1="12" y1="11" x2="12" y2="17" />
    <line x1="9" y1="14" x2="15" y2="14" />
  </svg>
);

const CheckinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <line x1="9" y1="7" x2="15" y2="7" />
    <line x1="9" y1="11" x2="15" y2="11" />
    <line x1="9" y1="15" x2="13" y2="15" />
  </svg>
);

const ExtrasBagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF6B35" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);

const colorMap = {
  green: { bg: "bg-green-100", text: "text-green-700", dot: "bg-green-500", bar: "bg-green-500" },
  yellow: { bg: "bg-amber-100", text: "text-amber-700", dot: "bg-amber-400", bar: "bg-amber-400" },
  red: { bg: "bg-red-100", text: "text-red-700", dot: "bg-red-500", bar: "bg-red-500" },
};

function normalizeLocation(value?: string) {
  return (value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getAirportDetails(location: string) {
  const normalizedLocation = normalizeLocation(location);

  return FLIGHT_AIRPORT_SUGGESTIONS.find((suggestion) => {
    const values = [
      suggestion.city,
      suggestion.code,
      suggestion.airport,
      ...(suggestion.aliases ?? []),
    ];

    return values.some((value) => {
      const normalizedValue = normalizeLocation(value);
      return normalizedValue === normalizedLocation || normalizedLocation.includes(normalizedValue);
    });
  });
}

// ─── Main Component ───────────────────────────────────────────────────────────

const FlightFinal: React.FC<FlightFinalProps> = ({
  from = "New Delhi",
  to = "Bengaluru",
  date = "Tuesday, Apr 28",
  flightType = "Non Stop",
  duration = "2h 50m",
  airline = "Akasa Air",
  flightNumber = "QP 1822",
  fareClass = "Economy > SAVER",
  departureTime = "16:40",
  departureAirport,
  departureTerminal,
  arrivalTime = "19:30",
  arrivalAirport,
  arrivalTerminal,
  baggage = {
    cabin: "7 Kgs (1 piece only) / Adult",
    checkIn: "15 Kgs (1 piece only) / Adult",
  },
  cancellationSlots = [
    { label: "Now", penalty: "USD 56.96", timeRange: "Now → 28 Apr 14:40", color: "green" },
    { label: "28 Apr 14:40", penalty: "USD 93.05", timeRange: "28 Apr 14:40 → 16:40", color: "red" },
  ],
  onAddBaggage,
  onViewPolicy,
  onViewFareRules,
}) => {
  const [showPolicy, setShowPolicy] = useState(true);
  const departureDetails = getAirportDetails(from);
  const arrivalDetails = getAirportDetails(to);
  const departureCity = departureAirport ?? departureDetails?.city ?? from;
  const arrivalCity = arrivalAirport ?? arrivalDetails?.city ?? to;
  const departureAirportName =
    departureTerminal ?? `${departureDetails?.airport ?? departureCity}, Terminal T1`;
  const arrivalAirportName =
    arrivalTerminal ?? `${arrivalDetails?.airport ?? arrivalCity}, Terminal T1`;
  const routeCode =
    departureDetails?.code && arrivalDetails?.code
      ? `${departureDetails.code} - ${arrivalDetails.code}`
      : `${departureCity} - ${arrivalCity}`;

  return (
    <div
      style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
      className="w-full max-w-2xl mb-5 rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white"
    >
      {/* ── Header ── */}
      <div className="bg-slate-800 px-5 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-white text-lg font-semibold tracking-wide">
            {from}{" "}
            <span className="text-orange-400 mx-1">→</span>{" "}
            {to}
          </h2>
          <p className="text-slate-400 text-xs mt-0.5">
            {date} &nbsp;·&nbsp; {flightType} &nbsp;·&nbsp; {duration}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-[10px] font-bold tracking-widest bg-amber-500 text-white px-2 py-0.5 rounded-full uppercase">
            Cancellation Fees Apply
          </span>
          <button
            onClick={onViewFareRules}
            className="text-xs text-sky-400 hover:underline"
          >
            View Fare Rules
          </button>
        </div>
      </div>

      {/* ── Airline Row ── */}
      <div className="px-5 py-3 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2">
          <AkasaLogo />
          <span className="text-sm font-semibold text-slate-700">{airline}</span>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
            {flightNumber}
          </span>
        </div>
        <span className="text-xs font-medium text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
          {fareClass}
        </span>
      </div>

      {/* ── Route Timeline ── */}
      <div className="px-5 py-4 flex gap-4 border-b border-slate-100">
        {/* Timeline line */}
        <div className="flex flex-col items-center pt-1">
          <div className="w-3 h-3 rounded-full border-2 border-orange-500 bg-white" />
          <div className="w-0.5 flex-1 bg-slate-200 my-1" />
          <div className="w-3 h-3 rounded-full border-2 border-slate-400 bg-white" />
        </div>

        {/* Stops info */}
        <div className="flex-1 flex flex-col gap-3">
          {/* Departure */}
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-slate-800">{departureTime}</span>
              <span className="text-sm font-semibold text-slate-700">{departureCity}</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{departureAirportName}</p>
          </div>

          {/* Duration badge */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-full">
              ⏱ {duration}
            </span>
          </div>

          {/* Arrival */}
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-slate-800">{arrivalTime}</span>
              <span className="text-sm font-semibold text-slate-700">{arrivalCity}</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{arrivalAirportName}</p>
          </div>
        </div>
      </div>

      {/* ── Baggage Info ── */}
      <div className="px-5 py-3 flex flex-wrap gap-4 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center gap-1.5 text-xs text-slate-600">
          <span className="text-orange-500">
            <BaggageIcon />
          </span>
          <span>
            <strong>Cabin Baggage:</strong> {baggage.cabin}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-600">
          <span className="text-slate-500">
            <CheckinIcon />
          </span>
          <span>
            <strong>Check-In Baggage:</strong> {baggage.checkIn}
          </span>
        </div>
      </div>

      {/* ── Excess Baggage Banner ── */}
      <div className="px-5 py-2.5 flex items-center justify-between bg-orange-50 border-b border-orange-100">
        <div className="flex items-center gap-2 text-xs text-orange-700">
          <ExtrasBagIcon />
          Got excess baggage? Don't stress, buy extra check-in baggage allowance at fab rates!
        </div>
        <button
          onClick={onAddBaggage}
          className="text-xs font-bold text-orange-600 hover:text-orange-800 whitespace-nowrap ml-2 uppercase tracking-wider"
        >
          Add Baggage
        </button>
      </div>

      {/* ── Cancellation Policy ── */}
      <div className="px-5 pt-4 pb-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-700">Cancellation &amp; Date Change Policy</h3>
          <button
            onClick={() => {
              setShowPolicy((p) => !p);
              onViewPolicy?.();
            }}
            className="text-xs text-sky-500 hover:underline"
          >
            {showPolicy ? "Hide Policy" : "View Policy"}
          </button>
        </div>

        {showPolicy && (
          <>
            {/* Route tag */}
            <div className="flex items-center gap-1.5 mb-3">
              <AkasaLogo />
              <span className="text-xs font-semibold text-slate-500 tracking-widest uppercase">
                {routeCode}
              </span>
            </div>

            {/* Cancellation bar */}
            <div className="mb-1.5">
              <div className="text-[10px] text-slate-500 mb-1 font-medium uppercase tracking-widest">
                Cancellation Penalty
              </div>
              <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
                {cancellationSlots.map((slot, i) => (
                  <div
                    key={i}
                    className={`flex-1 ${colorMap[slot.color].bar}`}
                  />
                ))}
              </div>
            </div>

            {/* Slot labels */}
            <div className="grid gap-2 mt-3">
              {cancellationSlots.map((slot, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 ${colorMap[slot.color].bg}`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${colorMap[slot.color].dot}`} />
                    <span className={`text-xs font-semibold ${colorMap[slot.color].text}`}>
                      {slot.timeRange}
                    </span>
                  </div>
                  <span className={`text-xs font-bold ${colorMap[slot.color].text}`}>
                    {slot.penalty}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FlightFinal;
