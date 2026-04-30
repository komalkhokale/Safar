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
      <span className={`stop-label ${isDirect ? "direct-label" : "stop-color"}`}>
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
  onViewPrices,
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
     <div className="fc-root">
        {/* Free seat banner */}
        {freeSeats && (
          <div className="fc-top-banner">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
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
                <div className={`fc-code ${departureCode ? "green" : "default"}`}>
                  {departureCode}
                </div>
                {departureCity && <div className="fc-city">{departureCity}</div>}
              </div>

              <div className="fc-mid">
                <div className="fc-duration">
                  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M12 6v6l4 2" />
                  </svg>
                  {duration}
                </div>
                <StopLine stops={stops} />
              </div>

              <div className="fc-port">
                <div className="fc-time">
                  {arrivalTime}
                  {arrivalNextDay && <span className="fc-next-day">+1 DAY</span>}
                </div>
                <div className="fc-code default">{arrivalCode}</div>
                {arrivalCity && <div className="fc-city">{arrivalCity}</div>}
              </div>
            </div>

          
            {showCompare && (
              <div className="fc-actions">
                <button
                  className="fc-compare-btn"
                  onClick={() => { setCompared(v => !v); onAddToCompare?.(); }}
                >
                  
                 
                </button>
              </div>
            )}
          </div>
     
          <div className="fc-divider" />
         
          <div className="fc-right">
            {/* Badges */}
            {badges.length > 0 && (
              <div className="fc-badges">
                {badges.map((b, i) => <Badge key={i} badge={b} />)}
              </div>
            )}

            {/* On-time */}
            {onTimePercent !== undefined && (
              <div className="fc-ontime">
                <div className="fc-ontime-dot" />
                {onTimePercent}% on time
              </div>
            )}
          
            <div className="fc-price-row">
              <span className="fc-price">{symbol}{price}</span>
            </div>
            {perPerson && <div className="fc-per-person" style={{ textAlign: "right" }}>/adult</div>}
           
            <button className="fc-view-btn" onClick={onViewPrices}>
              VIEW PRICES
            </button>

            {/* ✅ Selected button - redirects to /flights/booking */}
            <button
              className="fc-view-btn"
              onClick={() => router.push("/flights/booking")}
            >
              Selected
            </button>

           
            {lockPriceAmount && (
              <button className="fc-lock-btn" onClick={onLockPrice}>
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
                Lock this price @ {lockPriceAmount}
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}

          </div>

        </div>

        {/* Promo bar */}
        {promoCode && (
          <div className="fc-promo-bar">
            <div className="fc-promo-dot" />
            Get {promoDiscount} OFF on this booking using <strong>&nbsp;{promoCode}&nbsp;</strong> code
          </div>
        )}

        
      </div>
    </>
  );
}