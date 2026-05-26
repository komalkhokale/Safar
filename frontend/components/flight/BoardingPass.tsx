"use client";

import { Plane } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface BoardingPassProps {
  from: {
    code: string;
    city: string;
    country: string;
    date: string;
    time: string;
  };
  to: {
    code: string;
    city: string;
    country: string;
    date: string;
    time: string;
  };
  passenger: string;
  seat: string;
  terminal: string;
  gate: string;
  boarding: string;
  airline: string;
  flightNo?: string;
  bookingId?: string;
}

// ─── QR Code SVG (static pattern) ────────────────────────────────────────────

function QRCode() {
  return (
    <svg
      width="110"
      height="110"
      viewBox="0 0 33 33"
      xmlns="http://www.w3.org/2000/svg"
      className="block"
    >
      <rect width="33" height="33" fill="white" />
      <g fill="#0D1B4B">
        {/* Top-left finder */}
        <rect x="1" y="1" width="9" height="9" />
        <rect x="2" y="2" width="7" height="7" fill="white" />
        <rect x="3" y="3" width="5" height="5" />
        {/* Top-right finder */}
        <rect x="23" y="1" width="9" height="9" />
        <rect x="24" y="2" width="7" height="7" fill="white" />
        <rect x="25" y="3" width="5" height="5" />
        {/* Bottom-left finder */}
        <rect x="1" y="23" width="9" height="9" />
        <rect x="2" y="24" width="7" height="7" fill="white" />
        <rect x="3" y="25" width="5" height="5" />
        {/* Data modules */}
        <rect x="12" y="1" width="1" height="2" /><rect x="14" y="1" width="2" height="1" />
        <rect x="17" y="1" width="1" height="1" /><rect x="19" y="2" width="2" height="1" />
        <rect x="12" y="3" width="2" height="1" /><rect x="15" y="3" width="1" height="2" />
        <rect x="17" y="3" width="2" height="1" /><rect x="20" y="3" width="1" height="1" />
        <rect x="12" y="5" width="1" height="1" /><rect x="14" y="5" width="2" height="1" />
        <rect x="18" y="5" width="1" height="2" /><rect x="20" y="5" width="1" height="1" />
        <rect x="12" y="7" width="3" height="1" /><rect x="16" y="7" width="2" height="1" />
        <rect x="19" y="7" width="1" height="1" /><rect x="13" y="9" width="1" height="2" />
        <rect x="15" y="9" width="2" height="1" /><rect x="18" y="9" width="1" height="1" />
        <rect x="20" y="9" width="2" height="1" /><rect x="1" y="12" width="2" height="1" />
        <rect x="4" y="12" width="1" height="2" /><rect x="6" y="12" width="2" height="1" />
        <rect x="9" y="12" width="1" height="1" /><rect x="12" y="12" width="2" height="2" />
        <rect x="15" y="12" width="1" height="1" /><rect x="17" y="12" width="3" height="1" />
        <rect x="21" y="12" width="2" height="1" /><rect x="23" y="12" width="2" height="1" />
        <rect x="26" y="12" width="1" height="2" /><rect x="28" y="12" width="2" height="1" />
        <rect x="1" y="14" width="1" height="1" /><rect x="3" y="14" width="2" height="1" />
        <rect x="6" y="14" width="1" height="1" /><rect x="8" y="14" width="2" height="1" />
        <rect x="12" y="14" width="1" height="1" /><rect x="14" y="14" width="3" height="1" />
        <rect x="18" y="14" width="1" height="2" /><rect x="20" y="14" width="3" height="1" />
        <rect x="24" y="14" width="2" height="1" /><rect x="27" y="14" width="1" height="1" />
        <rect x="29" y="14" width="2" height="1" /><rect x="1" y="16" width="3" height="1" />
        <rect x="5" y="16" width="2" height="1" /><rect x="8" y="16" width="1" height="1" />
        <rect x="12" y="16" width="2" height="1" /><rect x="15" y="16" width="1" height="2" />
        <rect x="17" y="16" width="2" height="1" /><rect x="20" y="16" width="1" height="1" />
        <rect x="22" y="16" width="3" height="1" /><rect x="26" y="16" width="2" height="1" />
        <rect x="2" y="18" width="1" height="1" /><rect x="4" y="18" width="3" height="1" />
        <rect x="8" y="18" width="2" height="1" /><rect x="12" y="18" width="1" height="1" />
        <rect x="14" y="18" width="2" height="1" /><rect x="17" y="18" width="1" height="1" />
        <rect x="19" y="18" width="3" height="1" /><rect x="23" y="18" width="1" height="1" />
        <rect x="25" y="18" width="2" height="1" /><rect x="28" y="18" width="3" height="1" />
        <rect x="1" y="20" width="2" height="1" /><rect x="4" y="20" width="1" height="1" />
        <rect x="6" y="20" width="3" height="1" /><rect x="12" y="20" width="3" height="1" />
        <rect x="16" y="20" width="2" height="1" /><rect x="19" y="20" width="1" height="1" />
        <rect x="21" y="20" width="2" height="1" /><rect x="24" y="20" width="2" height="1" />
        <rect x="27" y="20" width="1" height="2" /><rect x="29" y="20" width="2" height="1" />
        <rect x="12" y="23" width="2" height="2" /><rect x="15" y="23" width="1" height="1" />
        <rect x="17" y="23" width="2" height="1" /><rect x="20" y="23" width="1" height="1" />
        <rect x="22" y="23" width="2" height="1" /><rect x="25" y="23" width="1" height="2" />
        <rect x="12" y="25" width="1" height="1" /><rect x="14" y="25" width="2" height="1" />
        <rect x="17" y="25" width="1" height="1" /><rect x="19" y="25" width="2" height="1" />
        <rect x="22" y="25" width="1" height="1" /><rect x="24" y="25" width="1" height="1" />
        <rect x="26" y="25" width="2" height="1" /><rect x="29" y="25" width="2" height="1" />
        <rect x="12" y="27" width="3" height="1" /><rect x="16" y="27" width="1" height="2" />
        <rect x="18" y="27" width="2" height="1" /><rect x="21" y="27" width="1" height="1" />
        <rect x="23" y="27" width="2" height="1" /><rect x="26" y="27" width="1" height="1" />
        <rect x="28" y="27" width="3" height="1" /><rect x="12" y="29" width="1" height="2" />
        <rect x="14" y="29" width="2" height="1" /><rect x="17" y="29" width="1" height="1" />
        <rect x="19" y="29" width="3" height="1" /><rect x="23" y="29" width="1" height="1" />
        <rect x="25" y="29" width="2" height="1" /><rect x="28" y="29" width="1" height="2" />
        <rect x="12" y="31" width="2" height="1" /><rect x="15" y="31" width="1" height="1" />
        <rect x="17" y="31" width="2" height="1" /><rect x="20" y="31" width="1" height="1" />
        <rect x="22" y="31" width="3" height="1" /><rect x="26" y="31" width="1" height="1" />
      </g>
    </svg>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function BoardingPass({
  from,
  to,
  passenger,
  seat,
  terminal,
  gate,
  boarding,
  airline,
  flightNo,
  bookingId,
}: BoardingPassProps) {
  return (
    <div className="flex justify-center p-6 bg-gray-100 rounded-2xl">
      <div className="flex w-full max-w-2xl bg-white rounded-[18px] border border-gray-200 overflow-visible relative">

        {/* ── Left: QR Section ── */}
        <div className="relative flex items-center justify-center w-[180px] shrink-0 px-5 py-7 border-r-2 border-dashed border-gray-300">
          {/* Top notch */}
          <div className="absolute -top-[13px] -right-[13px] w-[26px] h-[26px] rounded-full bg-gray-100 border border-gray-200 z-10" />
          {/* Bottom notch */}
          <div className="absolute -bottom-[13px] -right-[13px] w-[26px] h-[26px] rounded-full bg-gray-100 border border-gray-200 z-10" />
          <div className="bg-white rounded-lg border border-gray-100 p-1">
            <QRCode />
          </div>
        </div>

        {/* ── Middle: Flight Info ── */}
        <div className="flex-1 px-6 py-7">

          {/* Flight number + booking ID row */}
          {(flightNo || bookingId) && (
            <div className="flex justify-between items-center mb-4">
              {flightNo && (
                <span className="text-xs text-gray-400 font-medium tracking-wide">
                  Flight: <span className="text-gray-700">{flightNo}</span>
                </span>
              )}
              {bookingId && (
                <span className="text-xs text-gray-400 font-medium tracking-wide">
                  ID: <span className="text-gray-700">{bookingId}</span>
                </span>
              )}
            </div>
          )}

          {/* Route row */}
          <div className="flex items-start gap-2 mb-5">
            {/* From */}
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-1 leading-tight">
                {from.city},<br />{from.country}
              </p>
              <p
                className="font-bold text-[#0D1B4B] leading-none tracking-tight"
                style={{ fontSize: "52px" }}
              >
                {from.code}
              </p>
              <p className="text-xs text-gray-400 mt-2">{from.date}</p>
              <p className="text-xs text-gray-400">{from.time}</p>
            </div>

            {/* Dotted line + plane */}
            <div className="flex flex-col items-center justify-center gap-1.5 pt-8 px-2 flex-1">
              <div className="flex items-center gap-1 w-full">
                <div className="flex-1 border-t-2 border-dotted border-gray-300" />
                <Plane size={16} className="text-[#0D1B4B] shrink-0" />
                <div className="flex-1 border-t-2 border-dotted border-gray-300" />
              </div>
              <span className="text-[10px] text-gray-400">Non-stop</span>
            </div>

            {/* To */}
            <div className="flex-1 text-right">
              <p className="text-xs text-gray-400 mb-1 leading-tight">
                {to.city},<br />{to.country}
              </p>
              <p
                className="font-bold text-[#0D1B4B] leading-none tracking-tight"
                style={{ fontSize: "52px" }}
              >
                {to.code}
              </p>
              <p className="text-xs text-gray-400 mt-2">{to.date}</p>
              <p className="text-xs text-gray-400">{to.time}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100 my-4" />

          {/* Passenger details grid */}
          <div className="grid grid-cols-5 gap-0">
            {[
              { label: "Passenger", value: passenger, wide: true },
              { label: "Seat", value: seat },
              { label: "Terminal", value: terminal },
              { label: "Gate", value: gate },
              { label: "Boarding", value: boarding },
            ].map((item, i) => (
              <div
                key={item.label}
                className={[
                  i !== 4 ? "border-r border-gray-100 pr-3" : "",
                  i !== 0 ? "pl-3" : "",
                ].join(" ")}
              >
                <p className="text-[10px] text-gray-400 mb-1 uppercase tracking-wide">
                  {item.label}
                </p>
                <p
                  className="font-bold text-[#0D1B4B]"
                  style={{ fontSize: item.wide ? "13px" : "16px" }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Airline Stub ── */}
        <div className="w-[96px] shrink-0 bg-[#0D1B4B] rounded-r-[18px] flex flex-col items-center justify-between py-6 px-3">
          {/* Plane icon */}
          <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
            <Plane size={18} className="text-white" />
          </div>

          {/* Airline name vertical */}
          <p
            className="text-white font-bold tracking-[4px] uppercase text-[13px]"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {airline}
          </p>

          {/* Boarding pass label */}
          <p
            className="text-white/40 text-[9px] tracking-[2px] uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Boarding Pass
          </p>
        </div>

      </div>
    </div>
  );
}    