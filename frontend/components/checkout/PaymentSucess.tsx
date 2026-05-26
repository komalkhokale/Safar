"use client";

import type { ReactElement } from "react";
import { useEffect, useRef, useState } from "react";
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
    Icon: () => ReactElement;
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
    accent: "#E67E22",
    accentLight: "#FFF3E0",
    accentBorder: "#F6C875",
    iconFill: "#E67E22",
    Icon: () => (
      <svg viewBox="0 0 40 40" fill="none" style={{ width: 36, height: 36 }}>
        <rect x="7" y="14" width="26" height="20" rx="3" stroke="#E67E22" strokeWidth="2" />
        <path d="M14 34V20h12v14" stroke="#E67E22" strokeWidth="1.5" />
        <rect x="17" y="24" width="6" height="6" rx="1" fill="#E67E22" />
        <path d="M12 14l8-8 8 8" stroke="#E67E22" strokeWidth="2" strokeLinecap="round" />
        <rect x="11" y="19" width="4" height="4" rx="1" fill="#FFE0B2" />
        <rect x="25" y="19" width="4" height="4" rx="1" fill="#FFE0B2" />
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
  const [toastVisible, setToastVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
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

  const bookingSummary = [cfg.title, ...rows.map((row) => `${row.label}: ${row.value}`)].join("\n");

  const showClipboardToast = () => {
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), 2200);
  };

  const copyBookingSummary = async () => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(bookingSummary);
        showClipboardToast();
        return;
      } catch {
        // Fall through to the legacy copy path when clipboard permissions are blocked.
      }
    }

    const textarea = document.createElement("textarea");
    textarea.value = bookingSummary;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    showClipboardToast();
  };

  const handleShare = async () => {
    const shareData = {
      title: cfg.title,
      text: bookingSummary,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    await copyBookingSummary();
  };

  const handleDownloadPdf = async () => {
    const confirmationCard = document.getElementById("confirmationCard") ?? cardRef.current;
    if (!confirmationCard) return;

    const [{ jsPDF }, html2canvasModule] = await Promise.all([
      import("jspdf"),
      import("html2canvas"),
    ]);
    const html2canvas = html2canvasModule.default;
    const canvas = await html2canvas(confirmationCard, {
      backgroundColor: "#ffffff",
      scale: Math.max(2, window.devicePixelRatio || 1),
      useCORS: true,
      onclone: (clonedDocument) => {
        clonedDocument
          .querySelectorAll("[data-pdf-exclude='true']")
          .forEach((element) => element.remove());
      },
    });
    const pageWidth = canvas.width;
    const pageHeight = canvas.height;
    const pdf = new jsPDF({
      orientation: pageWidth > pageHeight ? "landscape" : "portrait",
      unit: "px",
      format: [pageWidth, pageHeight],
    });

    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, pageWidth, pageHeight);
    pdf.save("booking-confirmation.pdf");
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
          width: 100%;
          max-width: 430px;
          display: flex;
          flex-direction: column;
          align-items: center;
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
        .bs-card.bs-hotel {
          position: relative;
          overflow: hidden;
        }
        .bs-card.bs-hotel::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 150px;
          background: linear-gradient(180deg, #E3F2FD 0%, #fff 100%);
          pointer-events: none;
          z-index: 0;
        }
        .bs-card.bs-hotel > * {
          position: relative;
          z-index: 1;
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
        .bs-hotel .bs-icon-circle {
          background: #FFF3E0 !important;
          border: 1px solid #FFE0B2;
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
        .bs-hotel .bs-check-path { stroke: #4CAF50; }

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
        .bs-hotel .bs-title {
          font-size: 24px;
          font-weight: 700;
          color: #1a1a1a;
          letter-spacing: 0;
          margin-bottom: 8px;
        }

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
        .bs-hotel .bs-sub {
          font-size: 12.5px;
          color: #666;
          line-height: 1.55;
        }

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
        .bs-hotel .bs-table {
          background: #fff;
          border: 1px solid #e9e9e9;
          box-shadow: 0 4px 14px rgba(0,0,0,0.04);
        }

        .bs-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 11px;
          padding-bottom: 11px;
          border-bottom: 0.5px solid #f0f0f0;
        }
        .bs-row:last-child { border-bottom: none; }
        .bs-hotel .bs-row {
          padding-top: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid #eeeeee;
        }
        .bs-hotel .bs-table > div:last-child .bs-row {
          border-bottom: none;
        }
        .bs-sep { height: 0.5px; background: #e0e0e0; margin: 0 18px; }

        .bs-lbl {
          font-size: 12.5px;
          color: #aaa;
          font-weight: 400;
        }
        .bs-hotel .bs-lbl {
          color: #888;
          font-weight: 500;
        }
        .bs-val {
          font-size: 13px;
          color: #111;
          font-weight: 500;
          text-align: right;
        }
        .bs-hotel .bs-val {
          color: #222;
          font-weight: 600;
        }
        .bs-val.mono {
          font-family: 'DM Mono', monospace;
          font-size: 11.5px;
          letter-spacing: 0.6px;
        }
        .bs-hotel .bs-val.bs-booking-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          max-width: 62%;
          padding: 0.25rem 0.5rem;
          border-radius: 0.5rem;
          background: #fff7ed;
          color: #f97316 !important;
          font-size: 0.875rem;
          line-height: 1.35;
          white-space: normal;
          overflow-wrap: anywhere;
        }
        .bs-hotel .bs-val.bs-amount-paid {
          color: #E67E22 !important;
          font-size: 16px;
          font-weight: 800;
        }
        .bs-hotel .bs-val.bs-status-confirmed {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          background: #dcfce7;
          color: #15803d !important;
          font-size: 0.875rem;
          font-weight: 500;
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
        .bs-hotel .bs-btn {
          border-radius: 9999px;
          font-weight: 700;
          transition: all 0.2s ease;
        }
        .bs-btn:hover {
          background: #222;
          box-shadow: 0 4px 16px rgba(0,0,0,0.14);
        }
        .bs-hotel .bs-btn:hover {
          background: #333333;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1);
          transform: scale(1.05);
        }
        .bs-btn:active { transform: scale(0.98); }

        .bs-action-row {
          width: 100%;
          display: flex;
          gap: 12px;
          margin-bottom: 12px;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.4s ease 0.98s, transform 0.4s ease 0.98s;
        }
        .bs-show .bs-action-row {
          opacity: 1;
          transform: translateY(0);
        }
        .bs-action-btn {
          flex: 1 1 0;
          min-width: 0;
          padding: 14px 16px;
          border: none;
          border-radius: 9999px;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .bs-action-btn:hover {
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1);
          transform: scale(1.05);
        }
        .bs-action-btn:active {
          transform: scale(0.98);
        }
        .bs-download-btn {
          background: #1976D2;
        }
        .bs-download-btn:hover {
          background: #1565C0;
        }
        .bs-share-btn {
          background: #2E7D32;
        }
        .bs-share-btn:hover {
          background: #276C2B;
        }
        .bs-toast {
          position: absolute;
          right: 30px;
          bottom: 96px;
          padding: 9px 14px;
          border-radius: 30px;
          background: #222;
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          box-shadow: 0 8px 22px rgba(0,0,0,0.18);
          opacity: 0;
          transform: translateY(8px);
          pointer-events: none;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .bs-toast.bs-toast-show {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 480px) {
          .bs-title { font-size: 18px; }
          .bs-hotel .bs-title { font-size: 20px; }
          .bs-action-row { gap: 10px; }
          .bs-action-btn { padding: 13px 12px; font-size: 13px; }
          .bs-toast { right: 22px; bottom: 90px; }
        }
      `}</style>

      <div className="bs-root">
        <div
          id="confirmationCard"
          ref={cardRef}
          className={`bs-card rounded-3xl shadow-xl border border-gray-200 p-8${type === "hotel" ? " bs-hotel" : ""}${mounted ? " bs-show" : ""}`}
          style={{
            border: "1.5px solid #e0e0e0",
            borderRadius: "20px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
          }}
        >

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
                <div className="bs-row hover:bg-gray-50 transition-all duration-200 rounded-lg px-2">
                  <span className="bs-lbl">{row.label}</span>
                  <span
                    className={`bs-val${row.mono ? " mono" : ""}${type === "hotel" && row.label === "Booking ID" ? " bs-booking-badge bg-orange-50 text-orange-500 rounded-lg px-2 py-1 text-sm" : ""}${type === "hotel" && row.label === "Amount Paid" ? " bs-amount-paid" : ""}${type === "hotel" && row.label === "Status" && row.value === "Confirmed" ? " bs-status-confirmed bg-green-100 text-green-700 rounded-full px-3 py-1 text-sm font-medium" : ""}`}
                    style={row.accent ? { color: cfg.accent } : undefined}
                  >
                    {row.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ── CTA ── */}
          {type === "hotel" && (
            <div className="bs-action-row" data-pdf-exclude="true">
              <button className="bs-action-btn bs-download-btn rounded-full transition-all duration-200 hover:scale-105 hover:shadow-md" onClick={handleDownloadPdf}>
                Download PDF
              </button>
              <button className="bs-action-btn bs-share-btn rounded-full transition-all duration-200 hover:scale-105 hover:shadow-md" onClick={handleShare}>
                Share
              </button>
            </div>
          )}
          <button className="bs-btn rounded-full transition-all duration-200 hover:scale-105 hover:shadow-md" onClick={handleBack} data-pdf-exclude="true">
            Back to Home
          </button>
          {type === "hotel" && (
            <div
              className={`bs-toast${toastVisible ? " bs-toast-show" : ""}`}
              role="status"
              aria-live="polite"
            >
              Copied to clipboard!
            </div>
          )}
        </div>
      </div>
    </>
  );
}
