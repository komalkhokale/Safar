"use client";
import { useState, useEffect } from "react";

// ── Period-wise data for all 8 cards ──────────────────────────────────────────
const periodData = {
  Today: [
    {
      value: "1,240",
      badge: "+4%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "3.8%",
      badge: "+0.3%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "920",
      badge: "+6%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "320",
      badge: "+2%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "58",
      badge: "-1%",
      badgeColor: "#dc2626",
      badgeBg: "#fee2e2",
      dot: "#f43f5e",
    },
    {
      value: "34",
      badge: "+3%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "19",
      badge: "+1%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "1,240",
      badge: "+4%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
  ],
  "Last Week": [
    {
      value: "8,540",
      badge: "+9%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "4.2%",
      badge: "+0.8%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "6,310",
      badge: "+7%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "2,230",
      badge: "+4%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "342",
      badge: "-2%",
      badgeColor: "#dc2626",
      badgeBg: "#fee2e2",
      dot: "#f43f5e",
    },
    {
      value: "218",
      badge: "+4%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "112",
      badge: "+1%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "8,540",
      badge: "+9%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
  ],
  "Last Month": [
    {
      value: "32,780",
      badge: "+14%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "4.6%",
      badge: "+1.2%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "24,510",
      badge: "+9%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "8,270",
      badge: "+6%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "1,340",
      badge: "-3%",
      badgeColor: "#dc2626",
      badgeBg: "#fee2e2",
      dot: "#f43f5e",
    },
    {
      value: "892",
      badge: "+5%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "463",
      badge: "+2%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      value: "32,780",
      badge: "+11%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
  ],
};

// ── Route breakdown per period ────────────────────────────────────────────────
const routeData = {
  Today: [
    {
      label: "All Routes",
      value: "1,240",
      badge: "+4%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      label: "One Way",
      value: "680",
      badge: "+5%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      label: "Round Trip",
      value: "490",
      badge: "+3%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      label: "Multi-City",
      value: "70",
      badge: "-1%",
      badgeColor: "#dc2626",
      badgeBg: "#fee2e2",
      dot: "#f43f5e",
    },
  ],
  "Last Week": [
    {
      label: "All Routes",
      value: "8,540",
      badge: "+9%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      label: "One Way",
      value: "4,820",
      badge: "+8%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      label: "Round Trip",
      value: "3,100",
      badge: "+11%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      label: "Multi-City",
      value: "620",
      badge: "-2%",
      badgeColor: "#dc2626",
      badgeBg: "#fee2e2",
      dot: "#f43f5e",
    },
  ],
  "Last Month": [
    {
      label: "All Routes",
      value: "32,780",
      badge: "+11%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      label: "One Way",
      value: "18,200",
      badge: "+8%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      label: "Round Trip",
      value: "12,400",
      badge: "+13%",
      badgeColor: "#16a34a",
      badgeBg: "#dcfce7",
      dot: "#16a34a",
    },
    {
      label: "Multi-City",
      value: "2,180",
      badge: "-2%",
      badgeColor: "#dc2626",
      badgeBg: "#fee2e2",
      dot: "#f43f5e",
    },
  ],
};

const periodOptions = ["Today", "Last Week", "Last Month"];

// ── Static card definitions (icons, titles, colors) ──────────────────────────
const cards = [
  {
    title: "Total Flight Bookings",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="24"
        height="24"
      >
        <path d="M22 2L11 13" />
        <path d="M22 2L15 22l-4-9-9-4 19-7z" />
      </svg>
    ),
    iconBg: "#EEF2FF",
    iconColor: "#6366F1",
  },
  {
    title: "Search to Booking Conversion",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="24"
        height="24"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    iconBg: "#FFF7ED",
    iconColor: "#F97316",
  },
  {
    title: "Domestic Flight Bookings",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="24"
        height="24"
      >
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    iconBg: "#F0FDF4",
    iconColor: "#22C55E",
  },
  {
    title: "International Flight Bookings",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="24"
        height="24"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    iconBg: "#EFF6FF",
    iconColor: "#3B82F6",
  },
  {
    title: "Cancellation Requests",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="24"
        height="24"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      </svg>
    ),
    iconBg: "#FFF1F2",
    iconColor: "#F43F5E",
  },
  {
    title: "Refund Requests",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="24"
        height="24"
      >
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 .49-3.51" />
      </svg>
    ),
    iconBg: "#FFF7ED",
    iconColor: "#FB923C",
  },
  {
    title: "Rescheduling Requests",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="24"
        height="24"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    iconBg: "#F5F3FF",
    iconColor: "#8B5CF6",
  },
  {
    title: "Total Route Bookings",
    isRoute: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="24"
        height="24"
      >
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
    iconBg: "#ECFDF5",
    iconColor: "#10B981",
  },
];

export default function FlightDashboard() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [period, setPeriod] = useState("Last Month");
  const [periodOpen, setPeriodOpen] = useState(false);
  const [routeSel, setRouteSel] = useState("All Routes");
  const [routeOpen, setRouteOpen] = useState(false);

  // reset route selection to "All Routes" when period changes
  useEffect(() => {
    setRouteSel("All Routes");
  }, [period]);

  // close any open dropdown on outside click
  useEffect(() => {
    if (!periodOpen && !routeOpen) return;
    const close = () => {
      setPeriodOpen(false);
      setRouteOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [periodOpen, routeOpen]);

  const currentRoute = routeData[period].find((r) => r.label === routeSel);

  const statusLabel = {
    Today: "Updated today",
    "Last Week": "Updated this week",
    "Last Month": "Updated this month",
  }[period];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F1F5F9",
        fontFamily: "'Nunito Sans', 'Segoe UI', sans-serif",
        padding: "32px",
      }}
    >
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "28px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: "700",
              color: "#0F172A",
              margin: 0,
              letterSpacing: "-0.3px",
            }}
          >
            Flights Dashboard
          </h1>
          <p style={{ fontSize: "13px", color: "#64748B", margin: "4px 0 0" }}>
            Flight booking analytics and partner performance overview
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {/* Export Report — unchanged */}
          <button
            style={{
              padding: "9px 18px",
              borderRadius: "8px",
              border: "1.5px solid #CBD5E1",
              background: "#fff",
              color: "#334155",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
              letterSpacing: "0.1px",
            }}
          >
            Export Report
          </button>

          {/* Period Dropdown — replaces Add Flight */}
          <div className="period-dd-wrap">
            <button
              className="period-dd-btn"
              onClick={(e) => {
                e.stopPropagation();
                setPeriodOpen((o) => !o);
                setRouteOpen(false);
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="13"
                height="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {period}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                width="11"
                height="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {periodOpen && (
              <div
                className="period-dd-menu"
                onClick={(e) => e.stopPropagation()}
              >
                {periodOptions.map((opt) => (
                  <button
                    key={opt}
                    className={
                      "period-dd-item" + (period === opt ? " active" : "")
                    }
                    onClick={() => {
                      setPeriod(opt);
                      setPeriodOpen(false);
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Styles ─────────────────────────────────────────────────────────── */}
      <style>{`
        .flight-grid {
          display: grid;
          gap: 16px;
          grid-template-columns: 1fr;
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .flight-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .flight-grid { grid-template-columns: repeat(4, 1fr); }
        }

        /* Period dropdown (header) */
        .period-dd-wrap { position: relative; }
        .period-dd-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 14px;
          border-radius: 8px;
          border: none;
          background: #2563EB;
          color: #fff;
          font-size: 13px; font-weight: 600;
          cursor: pointer; font-family: inherit;
          box-shadow: 0 2px 8px rgba(37,99,235,0.25);
          transition: background 0.15s;
          white-space: nowrap;
        }
        .period-dd-btn:hover { background: #1d4ed8; }
        .period-dd-menu {
          position: absolute;
          top: calc(100% + 6px);
          right: 0;
          background: #fff;
          border: 1.5px solid #E2E8F0;
          border-radius: 8px;
          box-shadow: 0 8px 24px rgba(15,23,42,0.12);
          min-width: 140px;
          z-index: 200;
          overflow: hidden;
          animation: ddIn 0.12s ease;
        }
        .period-dd-item {
          display: block; width: 100%;
          padding: 9px 14px;
          font-size: 13px; font-weight: 500;
          color: #334155; background: none; border: none;
          text-align: left; cursor: pointer; font-family: inherit;
          transition: background 0.1s;
        }
        .period-dd-item:hover  { background: #F1F5F9; }
        .period-dd-item.active { background: #EFF6FF; color: #2563EB; font-weight: 700; }

        /* Route dropdown (card) */
        .route-dd-wrap { position: relative; }
        .route-dd-btn {
          display: inline-flex; align-items: center; gap: 4px;
          padding: 3px 8px;
          border-radius: 6px;
          border: 1.5px solid #CBD5E1;
          background: #fff; color: #334155;
          font-size: 11px; font-weight: 600;
          cursor: pointer; font-family: inherit;
          white-space: nowrap; transition: border-color 0.15s;
        }
        .route-dd-btn:hover { border-color: #94A3B8; }
        .route-dd-menu {
          position: absolute;
          top: calc(100% + 6px);
          right: 0;
          background: #fff;
          border: 1.5px solid #E2E8F0;
          border-radius: 8px;
          box-shadow: 0 8px 24px rgba(15,23,42,0.10);
          min-width: 130px;
          z-index: 100; overflow: hidden;
          animation: ddIn 0.12s ease;
        }
        .route-dd-item {
          display: block; width: 100%;
          padding: 8px 12px;
          font-size: 12px; font-weight: 500;
          color: #334155; background: none; border: none;
          text-align: left; cursor: pointer; font-family: inherit;
          transition: background 0.1s;
        }
        .route-dd-item:hover  { background: #F1F5F9; }
        .route-dd-item.active { background: #EFF6FF; color: #2563EB; font-weight: 700; }

        @keyframes ddIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ── Cards Grid ─────────────────────────────────────────────────────── */}
      <div className="flight-grid">
        {cards.map((card, i) => {
          const isRoute = !!card.isRoute;
          const pd = periodData[period][i];
          const badge = isRoute ? currentRoute.badge : pd.badge;
          const badgeColor = isRoute ? currentRoute.badgeColor : pd.badgeColor;
          const badgeBg = isRoute ? currentRoute.badgeBg : pd.badgeBg;
          const dot = isRoute ? currentRoute.dot : pd.dot;
          const value = isRoute ? currentRoute.value : pd.value;

          return (
            <div
              key={i}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                background: "#fff",
                borderRadius: "14px",
                padding: "20px 22px 18px",
                boxShadow:
                  hoveredCard === i
                    ? "0 8px 28px rgba(15,23,42,0.10)"
                    : "0 1px 4px rgba(15,23,42,0.06)",
                transition: "box-shadow 0.2s ease, transform 0.2s ease",
                transform: hoveredCard === i ? "translateY(-2px)" : "none",
                cursor: "default",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {/* Top row */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    color: "#64748B",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    maxWidth: "65%",
                  }}
                >
                  {card.title}
                </span>

                {isRoute ? (
                  <div className="route-dd-wrap">
                    <button
                      className="route-dd-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setRouteOpen((o) => !o);
                        setPeriodOpen(false);
                      }}
                    >
                      {routeSel}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        width="10"
                        height="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    {routeOpen && (
                      <div
                        className="route-dd-menu"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {routeData[period].map((opt) => (
                          <button
                            key={opt.label}
                            className={
                              "route-dd-item" +
                              (routeSel === opt.label ? " active" : "")
                            }
                            onClick={() => {
                              setRouteSel(opt.label);
                              setRouteOpen(false);
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      background: card.iconBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: card.iconColor,
                      flexShrink: 0,
                    }}
                  >
                    {card.icon}
                  </div>
                )}
              </div>

              {/* Value */}
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: "800",
                  color: "#0F172A",
                  letterSpacing: "-0.5px",
                  lineHeight: "1",
                }}
              >
                {value}
              </div>

              {/* Bottom row */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "2px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "6px" }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: dot,
                      display: "inline-block",
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: "12px",
                      color: "#94A3B8",
                      fontWeight: "500",
                    }}
                  >
                    {statusLabel}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "700",
                    color: badgeColor,
                    background: badgeBg,
                    borderRadius: "6px",
                    padding: "2px 8px",
                  }}
                >
                  {badge}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
