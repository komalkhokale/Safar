"use client";

import React, { useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

interface InfoItem {
  title: string;
  points: string[];
}

interface FlightInformationProps {
  title?: string;
  items?: InfoItem[];
  /** Collapsible sections — default false */
  collapsible?: boolean;
}

const defaultItems: InfoItem[] = [
  {
    title: "Check travel guidelines and baggage information below:",
    points: [
      "Carry no more than 1 check-in baggage and 1 hand baggage per passenger. If violated, airline may levy extra charges.",
    ],
  },
  {
    title: "Availability of Boarding Pass:",
    points: [
      "Once web check-in is completed, your boarding pass will be available within 6 hours of your flight departure.",
    ],
  },
  {
    title: "Unaccompanied Minors Travelling:",
    points: [
      "An unaccompanied minor usually refers to a child traveling without an adult aged 18 or older.",
      "Please check with the airline for their rules and regulations regarding unaccompanied minors, as these can differ between airlines.",
    ],
  },
];

function InfoIcon() {
  return (
    <span className="ii-icon" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        {/* Outer circle */}
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.6" />
        {/* Down-pointing chevron */}
        <path
          d="M7 8.5l3 3 3-3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function InfoSection({
  item,
  collapsible,
}: {
  item: InfoItem;
  collapsible: boolean;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="ii-section">
      <button
        className="ii-section-header"
        onClick={() => collapsible && setOpen((v) => !v)}
        aria-expanded={open}
        style={{ cursor: collapsible ? "pointer" : "default" }}
      >
        <InfoIcon />
        <span className="ii-section-title">{item.title}</span>
        {collapsible && (
          <svg
            className={`ii-chevron ${open ? "open" : ""}`}
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        )}
      </button>

      {open && (
        <ul className="ii-points">
          {item.points.map((point, idx) => (
            <li key={idx} className="ii-point">
              <span className="ii-bullet" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function FlightInformation({
  title = "Important Information",
  items = defaultItems,
  collapsible = false,
}: FlightInformationProps) {
  return (
    <>
      <style>{`
        .ii-root {
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 20px 24px 8px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          max-width: 700px;
        }

        .ii-heading {
          font-size: 15px;
          font-weight: 700;
          color: #111827;
          margin: 0 0 16px;
          letter-spacing: -0.01em;
        }

        .ii-section {
          margin-bottom: 16px;
        }

        .ii-section-header {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          background: none;
          border: none;
          padding: 0;
          text-align: left;
          width: 100%;
        }

        .ii-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #ef4444;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .ii-section-title {
          font-size: 13.5px;
          font-weight: 700;
          color: #111827;
          line-height: 1.45;
          flex: 1;
        }

        .ii-chevron {
          flex-shrink: 0;
          margin-top: 3px;
          color: #6b7280;
          transition: transform 0.2s ease;
        }
        .ii-chevron.open {
          transform: rotate(180deg);
        }

        .ii-points {
          list-style: none;
          margin: 6px 0 0 26px;
          padding: 0;
        }

        .ii-point {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 13px;
          color: #374151;
          line-height: 1.55;
          margin-bottom: 6px;
        }

        .ii-bullet {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #374151;
          flex-shrink: 0;
          margin-top: 6px;
        }

        .ii-divider {
          height: 1px;
          background: #f3f4f6;
          margin: 0 0 16px;
        }
      `}</style>

      <div className="ii-root">
        <h2 className="ii-heading">{title}</h2>

        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            <InfoSection item={item} collapsible={collapsible} />
            {idx < items.length - 1 && <div className="ii-divider" />}
          </React.Fragment>
        ))}
      </div>
    </>
  );
}