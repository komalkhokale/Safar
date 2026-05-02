"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export type BookingType = "flight" | "train" | "hotel" | "cab";

export interface BookingDetail {
  label: string;
  value: string;
  mono?: boolean;
  accent?: boolean;
  separator?: boolean; // renders a divider line before this row
}

export interface PaymentSuccessProps {
  type: BookingType;
  orderNumber?: string;
  details?: BookingDetail[];
  onBackToHome?: () => void;
}

const CONFIG: Record<
  BookingType,
  {
    title: string;
    subtitle: string;
    accent: string;
    accentLight: string;
    accentBorder: string;
    iconFill: string;
    Icon: () => JSX.Element;
    defaultDetails: BookingDetail[];
  }
> = {
  flight: {
    title: "Flight booked successfully.",
    subtitle: "Your boarding pass has been sent to your email. Check in online 24 hours before departure.",
    accent: "#2563eb",
    accentLight: "#eff6ff",
    accentBorder: "#bfdbfe",
    iconFill: "#2563eb",
    Icon: () => (
      <svg viewBox="0 0 40 40" fill="none" style={{ width: 36, height: 36 }}>
        <path
          d="M6 24l3-3 6 1.5L22 8l3 1-5 12 6 1.5 3-2.5 1.5 1.5-4 3.5-14-3.5z"
          fill="#2563eb"
        />
        <rect x="6" y="28" width="14" height="2" rx="1" fill="#bfdbfe" />
      </svg>
    ),
    defaultDetails: [
      { label: "Booking ID",    value: "AI-20240920-7712",  mono: true, accent: true },
      { label: "Flight",        value: "AI-101 · BOM → DEL" },
      { label: "Date & Time",   value: "20 Sep 2024 · 06:30 AM" },
      { label: "Passenger",     value: "1 Adult · Economy" },
      { separator: true, label: "Amount Paid",  value: "₹4,299",  accent: true },
      { label: "Status",        value: "Confirmed" },
    ],
  },

  train: {
    title: "Train ticket confirmed.",
    subtitle: "Your e-ticket is ready. Please carry a valid ID proof during your journey.",
    accent: "#16a34a",
    accentLight: "#f0fdf4",
    accentBorder: "#bbf7d0",
    iconFill: "#16a34a",
    Icon: () => (
      <svg viewBox="0 0 40 40" fill="none" style={{ width: 36, height: 36 }}>
        <rect x="9" y="7" width="22" height="20" rx="4" stroke="#16a34a" strokeWidth="2" />
        <rect x="13" y="11" width="6" height="6" rx="1.5" fill="#16a34a" />
        <rect x="21" y="11" width="6" height="6" rx="1.5" fill="#bbf7d0" />
        <path d="M9 21h22" stroke="#16a34a" strokeWidth="1.5" />
        <circle cx="14" cy="31" r="3" stroke="#16a34a" strokeWidth="2" />
        <circle cx="26" cy="31" r="3" stroke="#16a34a" strokeWidth="2" />
        <path d="M17 31h6" stroke="#16a34a" strokeWidth="1.5" />
      </svg>
    ),
    defaultDetails: [
      { label: "PNR Number",    value: "4521896730",         mono: true, accent: true },
      { label: "Train",         value: "12951 · Mumbai Rajdhani" },
      { label: "Route",         value: "CSMT → NDLS" },
      { label: "Date & Time",   value: "02 May 2026 · 17:00" },
      { label: "Class",         value: "3A · 2 Passengers" },
      { separator: true, label: "Amount Paid",  value: "₹2,150",  accent: true },
      { label: "Status",        value: "Confirmed" },
    ],
  },

  hotel: {
    title: "Hotel reservation confirmed.",
    subtitle: "Your booking details have been emailed. Show this at check-in along with a valid ID.",
    accent: "#d97706",
    accentLight: "#fffbeb",
    accentBorder: "#fde68a",
    iconFill: "#d97706",
    Icon: () => (
      <svg viewBox="0 0 40 40" fill="none" style={{ width: 36, height: 36 }}>
        <rect x="7" y="14" width="26" height="20" rx="3" stroke="#d97706" strokeWidth="2" />
        <path d="M14 34V20h12v14" stroke="#d97706" strokeWidth="1.5" />
        <rect x="17" y="24" width="6" height="6" rx="1" fill="#d97706" />
        <path d="M12 14l8-8 8 8" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
        <rect x="11" y="19" width="4" height="4" rx="1" fill="#fde68a" />
        <rect x="25" y="19" width="4" height="4" rx="1" fill="#fde68a" />
      </svg>
    ),
    defaultDetails: [
      { label: "Booking ID",    value: "HTL-20240920-3391",  mono: true, accent: true },
      { label: "Hotel",         value: "The Grand Mumbai" },
      { label: "Check-in",      value: "01 May 2026" },
      { label: "Check-out",     value: "04 May 2026" },
      { label: "Guests",        value: "2 Adults · 1 Room" },
      { separator: true, label: "Amount Paid",  value: "₹12,500", accent: true },
      { label: "Status",        value: "Confirmed" },
    ],
  },

  cab: {
    title: "Cab has been assigned.",
    subtitle: "Your driver details have been sent to your phone. Track your ride in real time.",
    accent: "#7c3aed",
    accentLight: "#f5f3ff",
    accentBorder: "#ddd6fe",
    iconFill: "#7c3aed",
    Icon: () => (
      <svg viewBox="0 0 40 40" fill="none" style={{ width: 36, height: 36 }}>
        <path
          d="M10 22l2-8h16l2 8"
          stroke="#7c3aed" strokeWidth="2" strokeLinecap="round"
        />
        <rect x="7" y="22" width="26" height="10" rx="3" stroke="#7c3aed" strokeWidth="2" />
        <circle cx="13" cy="34" r="3" stroke="#7c3aed" strokeWidth="2" />
        <circle cx="27" cy="34" r="3" stroke="#7c3aed" strokeWidth="2" />
        <rect x="11" y="25" width="7" height="4" rx="1" fill="#ddd6fe" />
        <rect x="22" y="25" width="7" height="4" rx="1" fill="#ddd6fe" />
        <path d="M19 32h2" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    defaultDetails: [
      { label: "Ride ID",       value: "CAB-20240920-5581",  mono: true, accent: true },
      { label: "Cab Type",      value: "Sedan · AC" },
      { label: "Pickup",        value: "Mumbai Airport T2" },
      { label: "Drop",          value: "Bandra Kurla Complex" },
      { label: "Time",          value: "29 Apr 2026 · 09:00 AM" },
      { separator: true, label: "Amount Paid",  value: "₹649",    accent: true },
      { label: "Status",        value: "Driver Assigned" },
    ],
  },
};
export default function PaymentSuccess({
  type = "flight",
  orderNumber,
  details,
  onBackToHome,
}: PaymentSuccessProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const cfg = CONFIG[type];
  const rows = details ?? cfg.defaultDetails;

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const handleBack = () => {
    if (onBackToHome) return onBackToHome();
    router.push("/");
  };

  const confettiDots = [
    { tx: "44px",  ty: "-54px",  r: "120deg",  d: "0.55s", alpha: 1.0 },
    { tx: "-50px", ty: "-38px",  r: "-90deg",  d: "0.60s", alpha: 0.5 },
    { tx: "54px",  ty: "-24px",  r: "200deg",  d: "0.58s", alpha: 1.0 },
    { tx: "-36px", ty: "-58px",  r: "-140deg", d: "0.52s", alpha: 0.3 },
    { tx: "28px",  ty: "-66px",  r: "170deg",  d: "0.65s", alpha: 0.7 },
    { tx: "-62px", ty: "-20px",  r: "-60deg",  d: "0.57s", alpha: 1.0 },
    { tx: "18px",  ty: "-78px",  r: "90deg",   d: "0.63s", alpha: 0.4 },
  ];

  // interpolate hex opacity for confetti
  const hexAlpha = (hex: string, a: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${a})`;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Mono:wght@400;500&display=swap');

        .bs-root {
          font-family: 'DM Sans', sans-serif;
          min-height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #efefef;
          padding: 24px 16px;
        }

        .bs-card {
          background: #fff;
          border-radius: 24px;
          padding: 44px 36px 36px;
          width: 100%;
          max-width: 430px;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow:
            0 1px 2px rgba(0,0,0,0.04),
            0 6px 20px rgba(0,0,0,0.07),
            0 28px 52px rgba(0,0,0,0.05);
          opacity: 0;
          transform: translateY(22px) scale(0.99);
          transition:
            opacity 0.5s cubic-bezier(0.22,1,0.36,1),
            transform 0.5s cubic-bezier(0.22,1,0.36,1);
        }
        .bs-card.bs-show {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        /* icon */
        .bs-icon-outer {
          position: relative;
          width: 82px;
          height: 82px;
          margin-bottom: 26px;
        }
        .bs-icon-ring {
          position: absolute;
          inset: -7px;
          border-radius: 50%;
          opacity: 0;
          transform: scale(0.75);
          transition:
            opacity 0.4s ease 0.55s,
            transform 0.4s cubic-bezier(0.34,1.56,0.64,1) 0.55s;
        }
        .bs-show .bs-icon-ring { opacity: 1; transform: scale(1); }

        .bs-icon-circle {
          width: 82px;
          height: 82px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* check overlay */
        .bs-check-badge {
          position: absolute;
          bottom: -2px;
          right: -2px;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 1px 6px rgba(0,0,0,0.12);
          opacity: 0;
          transform: scale(0.5);
          transition:
            opacity 0.35s ease 0.75s,
            transform 0.35s cubic-bezier(0.34,1.56,0.64,1) 0.75s;
        }
        .bs-show .bs-check-badge { opacity: 1; transform: scale(1); }

        .bs-check-path {
          stroke-width: 2.2;
          stroke-linecap: round;
          stroke-linejoin: round;
          fill: none;
          stroke-dasharray: 20;
          stroke-dashoffset: 20;
          transition: stroke-dashoffset 0.4s ease 0.9s;
        }
        .bs-show .bs-check-path { stroke-dashoffset: 0; }

        /* confetti */
        .bs-confetti {
          position: absolute;
          top: 50%;
          left: 50%;
          pointer-events: none;
        }
        .bs-conf {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 1.5px;
          opacity: 0;
        }
        .bs-show .bs-conf {
          animation: bsConfFly 0.75s ease forwards;
        }
        @keyframes bsConfFly {
          0%   { opacity: 1; transform: translate(0,0) rotate(0deg); }
          100% { opacity: 0; transform: translate(var(--tx), var(--ty)) rotate(var(--r)); }
        }

        /* text */
        .bs-title {
          font-size: 20px;
          font-weight: 600;
          color: #111;
          letter-spacing: -0.3px;
          text-align: center;
          line-height: 1.3;
          margin-bottom: 10px;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.4s ease 0.68s, transform 0.4s ease 0.68s;
        }
        .bs-show .bs-title { opacity: 1; transform: translateY(0); }

        .bs-sub {
          font-size: 13px;
          color: #999;
          text-align: center;
          line-height: 1.65;
          max-width: 290px;
          margin-bottom: 30px;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.4s ease 0.78s, transform 0.4s ease 0.78s;
        }
        .bs-show .bs-sub { opacity: 1; transform: translateY(0); }

        /* table */
        .bs-table {
          width: 100%;
          border-radius: 14px;
          border: 0.5px solid #e8e8e8;
          overflow: hidden;
          margin-bottom: 20px;
          background: #fafafa;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.4s ease 0.88s, transform 0.4s ease 0.88s;
        }
        .bs-show .bs-table { opacity: 1; transform: translateY(0); }

        .bs-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 11px 18px;
          border-bottom: 0.5px solid #f0f0f0;
        }
        .bs-row:last-child { border-bottom: none; }
        .bs-sep { height: 0.5px; background: #e0e0e0; margin: 0 18px; }

        .bs-lbl {
          font-size: 12.5px;
          color: #aaa;
          font-weight: 400;
        }
        .bs-val {
          font-size: 13px;
          color: #111;
          font-weight: 500;
          text-align: right;
        }
        .bs-val.mono {
          font-family: 'DM Mono', monospace;
          font-size: 11.5px;
          letter-spacing: 0.6px;
        }

        /* button */
        .bs-btn {
          width: 100%;
          padding: 15px 20px;
          border-radius: 14px;
          border: none;
          background: #111;
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.1px;
          cursor: pointer;
          opacity: 0;
          transform: translateY(10px);
          transition:
            opacity 0.4s ease 0.98s,
            transform 0.4s ease 0.98s,
            background 0.2s ease,
            box-shadow 0.2s ease;
        }
        .bs-show .bs-btn { opacity: 1; transform: translateY(0); }
        .bs-btn:hover {
          background: #222;
          box-shadow: 0 4px 16px rgba(0,0,0,0.14);
        }
        .bs-btn:active { transform: scale(0.98); }

        @media (max-width: 480px) {
          .bs-card { padding: 36px 20px 28px; }
          .bs-title { font-size: 18px; }
        }
      `}</style>

      <div className="bs-root">
        <div className={`bs-card${mounted ? " bs-show" : ""}`}>

          {/* ── Icon ── */}
          <div className="bs-icon-outer">
            <div
              className="bs-icon-ring"
              style={{ border: `1.5px solid ${cfg.accentBorder}` }}
            />

            <div
              className="bs-icon-circle"
              style={{ background: cfg.accentLight }}
            >
              <cfg.Icon />
            </div>

            {/* ✓ badge */}
            <div className="bs-check-badge">
              <svg width="14" height="14" viewBox="0 0 14 14">
                <path
                  className="bs-check-path"
                  d="M3 7.5 L6 10.5 L11 4.5"
                  stroke={cfg.accent}
                />
              </svg>
            </div>

            {/* confetti */}
            <div className="bs-confetti">
              {confettiDots.map((c, i) => (
                <div
                  key={i}
                  className="bs-conf"
                  style={{
                    background: hexAlpha(cfg.accent, c.alpha),
                    animationDelay: c.d,
                    ["--tx" as string]: c.tx,
                    ["--ty" as string]: c.ty,
                    ["--r" as string]: c.r,
                  }}
                />
              ))}
            </div>
          </div>

          {/* ── Heading ── */}
          <div className="bs-title">{cfg.title}</div>
          <div className="bs-sub">{cfg.subtitle}</div>

          {/* ── Details ── */}
          <div className="bs-table">
            {rows.map((row, i) => (
              <div key={i}>
                {row.separator && <div className="bs-sep" />}
                <div className="bs-row">
                  <span className="bs-lbl">{row.label}</span>
                  <span
                    className={`bs-val${row.mono ? " mono" : ""}`}
                    style={row.accent ? { color: cfg.accent } : undefined}
                  >
                    {row.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ── CTA ── */}
          <button className="bs-btn" onClick={handleBack}>
            Back to Home
          </button>
        </div>
      </div>
    </>
  );
}