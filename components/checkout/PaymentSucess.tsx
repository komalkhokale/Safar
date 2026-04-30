"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// ─── Types ────────────────────────────────────────────────────────────────────

export type BookingType = "flight" | "hotel" | "train" | "cab";

export interface BookingDetail {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface PaymentSuccessProps {
  type: BookingType;
  bookingId?: string;
  amount?: string;
  details?: BookingDetail[];
  onViewBooking?: () => void;
  onSearchMore?: () => void;
}

// ─── Config per type ──────────────────────────────────────────────────────────

const CONFIG: Record<
  BookingType,
  {
    label: string;
    emoji: string;
    accent: string;
    accent2: string;
    glow: string;
    searchLabel: string;
    viewLabel: string;
    defaultDetails: BookingDetail[];
    iconPath: string;
  }
> = {
  flight: {
    label: "Flight Booked!",
    emoji: "✈️",
    accent: "#00d4ff",
    accent2: "#7b61ff",
    glow: "rgba(0,212,255,0.3)",
    searchLabel: "Search More Flights",
    viewLabel: "View My Bookings",
    defaultDetails: [
      { label: "Flight", value: "AI-101 · BOM → DEL", highlight: true },
      { label: "Date", value: "29 Apr 2026, 06:30" },
      { label: "Passenger", value: "1 Adult" },
      { label: "Amount Paid", value: "₹4,299", highlight: true },
      { label: "Status", value: "✓ Confirmed", highlight: true },
    ],
    iconPath: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  hotel: {
    label: "Hotel Confirmed!",
    emoji: "🏨",
    accent: "#ff9f43",
    accent2: "#ff6b6b",
    glow: "rgba(255,159,67,0.3)",
    searchLabel: "Search More Hotels",
    viewLabel: "View My Stays",
    defaultDetails: [
      { label: "Hotel", value: "The Grand Mumbai", highlight: true },
      { label: "Check-in", value: "01 May 2026" },
      { label: "Check-out", value: "04 May 2026" },
      { label: "Guests", value: "2 Adults · 1 Room" },
      { label: "Amount Paid", value: "₹12,500", highlight: true },
      { label: "Status", value: "✓ Confirmed", highlight: true },
    ],
    iconPath: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  },
  train: {
    label: "Train Booked!",
    emoji: "🚆",
    accent: "#26de81",
    accent2: "#20bf6b",
    glow: "rgba(38,222,129,0.3)",
    searchLabel: "Search More Trains",
    viewLabel: "View My Tickets",
    defaultDetails: [
      { label: "Train", value: "12951 · Mumbai Rajdhani", highlight: true },
      { label: "Route", value: "CSMT → NDLS" },
      { label: "Date", value: "02 May 2026, 17:00" },
      { label: "Class", value: "3A · 2 Passengers" },
      { label: "Amount Paid", value: "₹2,150", highlight: true },
      { label: "Status", value: "✓ Confirmed", highlight: true },
    ],
    iconPath: "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h1m0-12h8l3 3v8h-1m-8-9h.01",
  },
  cab: {
    label: "Cab Confirmed!",
    emoji: "🚕",
    accent: "#fd9644",
    accent2: "#f7b731",
    glow: "rgba(253,150,68,0.3)",
    searchLabel: "Book Another Cab",
    viewLabel: "Track My Cab",
    defaultDetails: [
      { label: "Cab Type", value: "Sedan · AC", highlight: true },
      { label: "Pickup", value: "Mumbai Airport T2" },
      { label: "Drop", value: "Bandra Kurla Complex" },
      { label: "Time", value: "29 Apr 2026, 09:00" },
      { label: "Amount Paid", value: "₹649", highlight: true },
      { label: "Status", value: "✓ Driver Assigned", highlight: true },
    ],
    iconPath: "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h1m6-10h2l3 3v4h-5V6z",
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function PaymentSuccess({
  type = "flight",
  bookingId,
  amount,
  details,
  onViewBooking,  
  onSearchMore,
}: PaymentSuccessProps) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const cfg = CONFIG[type];

  const displayDetails = details ?? cfg.defaultDetails;
  const displayBookingId =
    bookingId ??
    `#${type.toUpperCase().slice(0, 3)}-2026-${Math.floor(10000 + Math.random() * 90000)}`;

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 300),
      setTimeout(() => setStep(2), 900),
      setTimeout(() => setStep(3), 1500),
      setTimeout(() => setStep(4), 2000),
      setTimeout(() => setStep(5), 2500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleView = () => {
    if (onViewBooking) return onViewBooking();
    router.push("/bookings");
  };
  const handleSearch = () => {
    if (onSearchMore) return onSearchMore();
    router.push(`/${type}s`);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');

        .ps-wrap *, .ps-wrap *::before, .ps-wrap *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .ps-wrap {
          --accent:  ${cfg.accent};
          --accent2: ${cfg.accent2};
          --glow:    ${cfg.glow};
          min-height: 100vh;
          background: radial-gradient(ellipse 90% 55% at 50% -5%, color-mix(in srgb, var(--accent) 18%, #020b18) 0%, #020b18 65%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          position: relative;
          overflow: hidden;
          font-family: 'Sora', sans-serif;
        }

        /* grid */
        .ps-grid {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(color-mix(in srgb, var(--accent) 6%, transparent) 1px, transparent 1px),
            linear-gradient(90deg, color-mix(in srgb, var(--accent) 6%, transparent) 1px, transparent 1px);
          background-size: 56px 56px;
        }

        /* particles */
        .ps-particles { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
        .ps-particle {
          position: absolute; border-radius: 50%; opacity: 0;
          animation: psFloat 4s ease-in-out infinite;
          background: var(--accent);
        }
        @keyframes psFloat {
          0%   { opacity:0; transform:translateY(100vh) scale(0); }
          20%  { opacity:.7; }
          80%  { opacity:.3; }
          100% { opacity:0; transform:translateY(-10vh) scale(1); }
        }

        /* card */
        .ps-card {
          position: relative; width: 100%; max-width: 460px;
          background: rgba(255,255,255,.03);
          border: 1px solid color-mix(in srgb, var(--accent) 20%, transparent);
          border-radius: 28px;
          padding: 48px 40px 40px;
          display: flex; flex-direction: column; align-items: center;
          backdrop-filter: blur(24px);
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--accent) 10%, transparent),
            0 40px 80px rgba(0,0,0,.65),
            inset 0 1px 0 rgba(255,255,255,.06);
        }

        /* icon */
        .ps-icon-wrap { position: relative; width:110px; height:110px; margin-bottom:32px; }

        .ps-pulse {
          position:absolute; inset:-8px; border-radius:50%;
          border:2px solid var(--accent); opacity:0; animation:none;
        }
        .ps-step1 .ps-pulse { animation: psPulse 2s ease-out infinite; }
        @keyframes psPulse {
          0%   { transform:scale(1);   opacity:.6; }
          100% { transform:scale(1.6); opacity:0; }
        }

        .ps-ring {
          position:absolute; inset:-8px; border-radius:50%;
          border:2px solid transparent;
          background: linear-gradient(135deg, var(--accent), var(--accent2)) border-box;
          -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: destination-out; mask-composite:exclude;
          opacity:0; transform:scale(.6);
          transition: opacity .6s ease, transform .6s cubic-bezier(.34,1.56,.64,1);
        }
        .ps-step1 .ps-ring { opacity:1; transform:scale(1); }

        .ps-circle {
          width:110px; height:110px; border-radius:50%;
          background: linear-gradient(135deg,
            color-mix(in srgb, var(--accent) 20%, transparent),
            color-mix(in srgb, var(--accent2) 20%, transparent));
          display:flex; align-items:center; justify-content:center;
        }

        .ps-check-svg { width:52px; height:52px; }
        .ps-check-path {
          stroke: var(--accent); stroke-width:3.5;
          stroke-linecap:round; stroke-linejoin:round; fill:none;
          stroke-dasharray:60; stroke-dashoffset:60;
          transition: stroke-dashoffset .6s cubic-bezier(.4,0,.2,1) .1s;
        }
        .ps-step2 .ps-check-path { stroke-dashoffset:0; }

        /* confetti */
        .ps-confetti { position:absolute; top:50%; left:50%; pointer-events:none; }
        .ps-conf {
          position:absolute; width:6px; height:6px; border-radius:2px; opacity:0;
        }
        .ps-step2 .ps-conf { animation: psConf 1s ease-out forwards; }
        @keyframes psConf {
          0%   { opacity:1; transform:translate(0,0) rotate(0deg) scale(1); }
          100% { opacity:0; transform:translate(var(--tx),var(--ty)) rotate(var(--r)) scale(0); }
        }

        /* text */
        .ps-title {
          font-size:26px; font-weight:800; color:#fff; letter-spacing:-.5px;
          opacity:0; transform:translateY(16px);
          transition: opacity .5s ease, transform .5s ease; text-align:center;
        }
        .ps-step3 .ps-title { opacity:1; transform:translateY(0); }

        .ps-subtitle {
          margin-top:8px; font-size:14px; color:rgba(255,255,255,.4);
          opacity:0; transform:translateY(10px);
          transition: opacity .5s ease .1s, transform .5s ease .1s; text-align:center;
        }
        .ps-step3 .ps-subtitle { opacity:1; transform:translateY(0); }

        /* booking id */
        .ps-bid {
          margin-top:16px; padding:9px 20px;
          background: color-mix(in srgb, var(--accent2) 12%, transparent);
          border:1px solid color-mix(in srgb, var(--accent2) 28%, transparent);
          border-radius:999px;
          font-family:'JetBrains Mono',monospace; font-size:12px;
          color:rgba(255,255,255,.45);
          opacity:0; transition:opacity .5s ease .2s;
        }
        .ps-bid span { color:var(--accent); font-weight:600; }
        .ps-step5 .ps-bid { opacity:1; }

        /* details */
        .ps-details {
          width:100%; margin-top:24px;
          background: color-mix(in srgb, var(--accent) 5%, transparent);
          border:1px solid color-mix(in srgb, var(--accent) 12%, transparent);
          border-radius:16px; padding:20px;
          opacity:0; transform:translateY(20px);
          transition: opacity .5s ease, transform .5s ease;
        }
        .ps-step4 .ps-details { opacity:1; transform:translateY(0); }

        .ps-det-title {
          font-size:10px; font-weight:600; letter-spacing:2px; text-transform:uppercase;
          color:var(--accent); margin-bottom:14px;
          font-family:'JetBrains Mono',monospace;
        }
        .ps-row {
          display:flex; justify-content:space-between; align-items:center;
          padding:8px 0; border-bottom:1px solid rgba(255,255,255,.05);
        }
        .ps-row:last-child { border-bottom:none; }
        .ps-label { font-size:12px; color:rgba(255,255,255,.38); }
        .ps-value { font-size:13px; color:#fff; font-weight:600; font-family:'JetBrains Mono',monospace; }
        .ps-value.hi { color:var(--accent); }

        .ps-divider {
          width:100%; height:1px;
          background:linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 30%, transparent), transparent);
          margin:6px 0;
        }

        /* buttons */
        .ps-btns {
          width:100%; margin-top:24px;
          display:flex; flex-direction:column; gap:12px;
          opacity:0; transform:translateY(16px);
          transition: opacity .5s ease, transform .5s ease;
        }
        .ps-step5 .ps-btns { opacity:1; transform:translateY(0); }

        .ps-btn-p {
          width:100%; padding:15px; border-radius:12px; border:none;
          background:linear-gradient(135deg, var(--accent), var(--accent2));
          color:#fff; font-size:14px; font-weight:700;
          font-family:'Sora',sans-serif; letter-spacing:.4px;
          cursor:pointer; position:relative; overflow:hidden;
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .ps-btn-p::before {
          content:''; position:absolute; inset:0;
          background:linear-gradient(135deg, var(--accent2), var(--accent));
          opacity:0; transition:opacity .3s ease;
        }
        .ps-btn-p:hover { transform:translateY(-2px); box-shadow:0 8px 24px var(--glow); }
        .ps-btn-p:hover::before { opacity:1; }
        .ps-btn-p span { position:relative; z-index:1; }

        .ps-btn-s {
          width:100%; padding:14px; border-radius:12px;
          border:1px solid color-mix(in srgb, var(--accent) 28%, transparent);
          background:transparent; color:rgba(255,255,255,.55);
          font-size:13px; font-weight:500; font-family:'Sora',sans-serif;
          cursor:pointer; transition: border-color .2s, color .2s, background .2s;
        }
        .ps-btn-s:hover {
          border-color:color-mix(in srgb, var(--accent) 60%, transparent);
          color:#fff;
          background:color-mix(in srgb, var(--accent) 8%, transparent);
        }

        @media (max-width:480px) {
          .ps-card { padding:36px 20px 28px; }
          .ps-title { font-size:22px; }
        }
      `}</style>

      <div className={`ps-wrap ps-step${step}`}>
        <div className="ps-grid" />
        <div className="ps-particles">
          {[10, 20, 35, 50, 65, 78, 88, 55].map((left, i) => (
            <div
              key={i}
              className="ps-particle"
              style={{
                left: `${left}%`,
                width: `${[4, 3, 5, 3, 4, 3, 5, 2][i]}px`,
                height: `${[4, 3, 5, 3, 4, 3, 5, 2][i]}px`,
                animationDelay: `${[0, .5, .2, .8, .3, 1, .6, 1.2][i]}s`,
                animationDuration: `${[3.5, 4, 3, 4.5, 3.8, 3.2, 4.2, 3.6][i]}s`,
              }}
            />
          ))}
        </div>

        <div className="ps-card">
          {/* ── Icon ── */}
          <div className="ps-icon-wrap">
            <div className="ps-pulse" />
            <div className="ps-ring" />
            <div className="ps-circle">
              <svg className="ps-check-svg" viewBox="0 0 52 52">
                <path className="ps-check-path" d="M14 27 L22 35 L38 18" />
              </svg>
            </div>
          </div>

          {/* ── Confetti ── */}
          <div className="ps-confetti">
            {[
              { bg: cfg.accent,  tx: "60px",  ty: "-80px",  r: "120deg",  d: ".00s" },
              { bg: "#00ffb3",   tx: "-70px", ty: "-60px",  r: "-90deg",  d: ".05s" },
              { bg: cfg.accent2, tx: "80px",  ty: "-40px",  r: "200deg",  d: ".10s" },
              { bg: "#ff6b9d",   tx: "-50px", ty: "-90px",  r: "-140deg", d: ".05s" },
              { bg: "#ffd166",   tx: "40px",  ty: "-100px", r: "170deg",  d: ".15s" },
              { bg: cfg.accent,  tx: "-90px", ty: "-30px",  r: "-60deg",  d: ".08s" },
              { bg: "#fff",      tx: "100px", ty: "-60px",  r: "80deg",   d: ".12s" },
              { bg: "#ff6b9d",   tx: "-40px", ty: "-110px", r: "-200deg", d: ".03s" },
              { bg: cfg.accent2, tx: "70px",  ty: "-20px",  r: "250deg",  d: ".18s" },
              { bg: "#ffd166",   tx: "-80px", ty: "-70px",  r: "-110deg", d: ".07s" },
            ].map((c, i) => (
              <div
                key={i}
                className="ps-conf"
                style={{
                  background: c.bg,
                  animationDelay: c.d,
                  ["--tx" as string]: c.tx,
                  ["--ty" as string]: c.ty,
                  ["--r" as string]:  c.r,
                }}
              />
            ))}
          </div>

          {/* ── Texts ── */}
          <div className="ps-title">{cfg.emoji} {cfg.label}</div>
          <div className="ps-subtitle">Your booking is confirmed & paid</div>
          <div className="ps-bid">Booking ID: <span>{displayBookingId}</span></div>

          {/* ── Details ── */}
          <div className="ps-details">
            <div className="ps-det-title">Booking Summary</div>
            {displayDetails.map((d, i) => (
              <div key={i}>
                {i === displayDetails.length - 2 && <div className="ps-divider" />}
                <div className="ps-row">
                  <span className="ps-label">{d.label}</span>
                  <span className={`ps-value${d.highlight ? " hi" : ""}`}>{d.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* ── Buttons ── */}
          <div className="ps-btns">
            <button className="ps-btn-p" onClick={handleView}>
              <span>{cfg.viewLabel}</span>
            </button>
            <button className="ps-btn-s" onClick={handleSearch}>
              {cfg.searchLabel}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}