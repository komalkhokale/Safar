"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface Badge {
  label: string;
  variant: "best-value" | "cheapest" | "on-time" | "promo";
}

interface FlightCardProps {
  /** Airline logo URL or a React node */
  airlineLogo?: string;
  airlineName: string;
  flightNumber: string;
  aircraft?: string;
  departureTime: string;
  departureCode: string;
  departureCity?: string;
  arrivalTime: string;
  arrivalCode?: string;
  arrivalCity?: string;
  arrivalNextDay?: boolean;
  duration: string;
  stops: "Non stop" | "Direct" | "1 stop" | "2 stops";
  price: string;
  currency?: "INR" | "USD" | "EUR" | "GBP";
  perPerson?: boolean;
  badges?: Badge[];
  onTimePercent?: number;
  promoCode?: string;
  promoDiscount?: string;
  bookingHref?: string;
  onViewPrices?: () => void;
  onLockPrice?: () => void;
  onAddToCompare?: () => void;
  showCompare?: boolean;
  lockPriceAmount?: string;
  freeSeats?: string;
}

// ── Sub-components ─────────────────────────────────────────────────────────────

const StopLine = ({ stops }: { stops: string }) => {
  const isDirect = stops === "Direct" || stops === "Non stop";
  return (
    <div className="stop-line-wrapper">
      <div className={`stop-line ${isDirect ? "direct" : "has-stop"}`}>
        <span className="dot left" />
        {!isDirect && <span className="mid-dot" />}
        <span className="dot right" />
      </div>
      <span
        className={`stop-label ${isDirect ? "direct-label" : "stop-color"}`}
      >
        {stops}
      </span>
    </div>
  );
};

const Badge = ({ badge }: { badge: Badge }) => (
  <span className={`badge badge-${badge.variant}`}>{badge.label}</span>
);

export default function FlightCard({
  airlineLogo,
  airlineName,
  flightNumber,
  aircraft,
  departureTime,
  departureCode,
  departureCity,
  arrivalTime,
  arrivalCode,
  arrivalCity,
  arrivalNextDay,
  duration,
  stops,
  price,
  currency = "INR",
  perPerson = true,
  badges = [],
  onTimePercent,
  promoCode,
  promoDiscount,
  bookingHref,
  // onViewPrices,
  onLockPrice,
  onAddToCompare,
  showCompare = false,
  lockPriceAmount,
  freeSeats,
}: FlightCardProps) {
  const [compared, setCompared] = useState(false);
  const router = useRouter(); // ✅ Added router

  const currencySymbol: Record<string, string> = {
    INR: "₹",
    USD: "USD ",
    EUR: "€",
    GBP: "£",
  };
  const symbol = currencySymbol[currency] ?? currency + " ";

  return (
    <>
      <div className="fc-root relative">
        {/* Free seat banner */}
        {freeSeats && (
          <div className="fc-top-banner">
            <svg
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
            {freeSeats}
          </div>
        )}

        {/* Body */}
        <div className="fc-body">
          {/* LEFT */}
          <div className="fc-left">
            {/* Airline */}
            <div className="fc-airline-row">
              {airlineLogo ? (
                <img src={airlineLogo} alt={airlineName} className="fc-logo" />
              ) : (
                <div className="fc-logo-fallback">
                  {airlineName.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div>
                {/* <div className="fc-flight-num">
                  {flightNumber}{aircraft ? ` · ${aircraft}` : ""}
                </div> */}
              </div>
            </div>

            {/* Timing */}
            <div className="fc-timing">
              <div className="fc-port">
                <div className="fc-time">{departureTime}</div>
                <div
                  className={`fc-code ${departureCode ? "green" : "default"}`}
                >
                  {departureCode}
                </div>
                {departureCity && (
                  <div className="fc-city">{departureCity}</div>
                )}
              </div>

              <div className="fc-mid">
                <div className="fc-duration">
                  <svg
                    width="12"
                    height="12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path strokeLinecap="round" d="M12 6v6l4 2" />
                  </svg>
                  {duration}
                </div>
                <StopLine stops={stops} />
              </div>

              <div className="fc-port">
                <div className="fc-time">
                  {arrivalTime}
                  {arrivalNextDay && (
                    <span className="fc-next-day">+1 DAY</span>
                  )}
                </div>
                <div className="fc-code default">{arrivalCode}</div>
                {arrivalCity && <div className="fc-city">{arrivalCity}</div>}
              </div>
            </div>

          
          </div>

          <div className="fc-divider" />

          {/* RIGHT */}
          <div className="relative flex w-[230px] min-w-[230px] flex-col justify-center px-6 py-5">
            {/* WISHLIST */}
            {showCompare && (
              <button
                onClick={() => {
                  setCompared((v) => !v);
                  onAddToCompare?.();
                }}
                className={`absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-2xl border transition-all duration-200
      ${
        compared
          ? "border-red-200 bg-red-50"
          : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50"
      }`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={compared ? "#ef4444" : "none"}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 21s-6.716-4.35-9.192-8.192C.331 9.295 2.12 4.5 6.75 4.5c2.008 0 3.354 1.022 4.25 2.09C11.896 5.522 13.242 4.5 15.25 4.5c4.63 0 6.419 4.795 3.942 8.308C18.716 16.65 12 21 12 21z"
                    stroke={compared ? "#ef4444" : "#64748b"}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}

            {/* PRICE */}
            <div className="text-center">
              <div className="text-3xl font-bold tracking-tight text-slate-900">
                {symbol}
                {price}
              </div>

              {perPerson && (
                <div className="mt-1 text-sm text-slate-400">/adult</div>
              )}
            </div>

            {/* BUTTON */}
            <button
              className="mt-5 w-[80%] rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              onClick={() => router.push(bookingHref ?? "/flights/booking")}
            >
              Selected
            </button>

            {/* LOCK PRICE */}
            {lockPriceAmount && (
              <button
                className="mt-3 flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                onClick={onLockPrice}
              >
                <div className="flex items-center gap-2">
                  <svg
                    width="12"
                    height="12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />

                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                  Lock @ {lockPriceAmount}
                </div>

                <svg
                  width="12"
                  height="12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Promo bar */}
        {promoCode && (
          <div className="fc-promo-bar">
            <div className="fc-promo-dot" />
            Get {promoDiscount} OFF on this booking using{" "}
            <strong>&nbsp;{promoCode}&nbsp;</strong> code
          </div>
        )}
      </div>
    </>
  );
}
