"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Tab = "one-way" | "round-trip" | "multi-city";

interface FlightRow {
  id: number;
  from: string;
  to: string;
  depart: string;
}

const SwapIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#155dfc" strokeWidth="1.5">
    <path d="M3 6h10M10 3l3 3-3 3" />
    <path d="M13 10H3M6 7l-3 3 3 3" />
  </svg>
);

const ChevronIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2 4l4 4 4-4" />
  </svg>
);

const PlusCircleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="7" cy="7" r="5" />
    <path d="M7 4v6M4 7h6" />
  </svg>
);

const MinusCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="8" cy="8" r="6" />
    <path d="M5 8h6" />
  </svg>
);

// ─── FieldBox — text or date input ───────────────────────────────────────────
const FieldBox = ({
  label,
  value,
  onChange,
  placeholder,
  focused,
  type = "text",
}: {
  label?: string;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  focused?: boolean;
  type?: string;
}) => (
  <div
    style={{
      border: focused ? "1.5px solid #5CC8A0" : "0.5px solid #d1d5db",
      borderRadius: 8,
      padding: "10px 14px",
      minHeight: 56,
      background: "#fff",
      cursor: "text",
      transition: "border-color 0.15s",
    }}
    onClick={(e) => (e.currentTarget.querySelector("input") as HTMLInputElement)?.focus()}
  >
    {label && (
      <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 2 }}>{label}</div>
    )}
    <input
      type={type}
      value={value ?? ""}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder ?? label ?? ""}
      style={{
        width: "100%",
        border: "none",
        outline: "none",
        background: "transparent",
        fontSize: 15,
        fontWeight: value ? 500 : 400,
        color: value ? "#111827" : "#9ca3af",
        padding: 0,
        colorScheme: "light",
      }}
    />
  </div>
);

const SelectPill = ({
  options,
  defaultValue,
}: {
  options: string[];
  defaultValue?: string;
}) => (
  <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
    <select
      defaultValue={defaultValue ?? options[0]}
      style={{
        padding: "7px 28px 7px 12px",
        borderRadius: "20px",
        border: "0.5px solid #d1d5db",
        background: "transparent",
        fontSize: "13px",
        color: "#6b7280",
        cursor: "pointer",
        appearance: "none",
        WebkitAppearance: "none",
      }}
    >
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
    <span style={{ position: "absolute", right: 8, pointerEvents: "none" }}>
      <ChevronIcon />
    </span>
  </div>
);

const swapBtnStyle: React.CSSProperties = {
  width: 32,
  height: 32,
  borderRadius: "50%",
  border: "0.5px solid #d1d5db",
  background: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  justifySelf: "center",
  flexShrink: 0,
};

const footerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginTop: 12,
  flexWrap: "wrap",
};

// ─── FooterControls — onSearch prop added ────────────────────────────────────
const FooterControls = ({ onSearch }: { onSearch: () => void }) => (
  <>
    <SelectPill options={["1 Adult", "2 Adults", "3 Adults"]} />
    <SelectPill options={["Economy", "Business", "First"]} />
    <button
      onClick={onSearch}
      style={{
        padding: "10px 28px",
        borderRadius: 8,
        background: "#155dfc",
        border: "none",
        color: "#fff",
        fontSize: 15,
        fontWeight: 500,
        cursor: "pointer",
      }}
    >
      Search
    </button>
  </>
);

// ─── One-way ──────────────────────────────────────────────────────────────────
const OneWayPane = ({ onSearch }: { onSearch: () => void }) => {
  const [from, setFrom] = useState("Mumbai (BOM)");
  const [to, setTo] = useState("Riyadh (RUH)");
  const [depart, setDepart] = useState("");

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 36px 1fr 1fr",
          alignItems: "center",
          gap: 8,
          marginBottom: 8,
        }}
      >
        <FieldBox label="From" value={from} onChange={setFrom} />
        <button style={swapBtnStyle} onClick={handleSwap}>
          <SwapIcon />
        </button>
        <FieldBox label="To" value={to} onChange={setTo} />
        <FieldBox
          label="Depart"
          value={depart}
          onChange={setDepart}
          type="date"
          placeholder="DD MMM YYYY"
        />
      </div>
      <div style={footerStyle}>
        <div style={{ flex: 1 }} />
        <FooterControls onSearch={onSearch} />
      </div>
    </div>
  );
};

// ─── Round-trip ───────────────────────────────────────────────────────────────
const RoundTripPane = ({ onSearch }: { onSearch: () => void }) => {
  const [from, setFrom] = useState("Mumbai (BOM)");
  const [to, setTo] = useState("Riyadh (RUH)");
  const [depart, setDepart] = useState("");
  const [ret, setRet] = useState("");

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 36px 1fr 1fr 1fr",
          alignItems: "center",
          gap: 8,
          marginBottom: 8,
        }}
      >
        <FieldBox label="From" value={from} onChange={setFrom} />
        <button style={swapBtnStyle} onClick={handleSwap}>
          <SwapIcon />
        </button>
        <FieldBox label="To" value={to} onChange={setTo} />
        <FieldBox
          label="Depart"
          value={depart}
          onChange={setDepart}
          type="date"
          placeholder="DD MMM YYYY"
        />
        <FieldBox
          label="Return"
          value={ret}
          onChange={setRet}
          type="date"
          placeholder="DD MMM YYYY"
        />
      </div>
      <div style={{ ...footerStyle, marginTop: 8 }}>
        <div style={{ flex: 1 }} />
        <FooterControls onSearch={onSearch} />
      </div>
    </div>
  );
};

// ─── Multi-city ───────────────────────────────────────────────────────────────
let nextId = 4;

const MultiCityPane = ({ onSearch }: { onSearch: () => void }) => {
  const [rows, setRows] = useState<FlightRow[]>([
    { id: 1, from: "Mumbai (BOM)", to: "Riyadh (RUH)", depart: "2026-04-23" },
    { id: 2, from: "Riyadh (RUH)", to: "", depart: "" },
    { id: 3, from: "", to: "", depart: "" },
  ]);

  const updateRow = (id: number, field: keyof FlightRow, value: string) =>
    setRows((r) => r.map((row) => (row.id === id ? { ...row, [field]: value } : row)));

  const addRow = () =>
    setRows((r) => [...r, { id: nextId++, from: "", to: "", depart: "" }]);

  const removeRow = (id: number) =>
    setRows((r) => (r.length > 1 ? r.filter((x) => x.id !== id) : r));

  const swapRow = (id: number) =>
    setRows((r) =>
      r.map((row) => (row.id === id ? { ...row, from: row.to, to: row.from } : row))
    );

  return (
    <div>
      {rows.map((row) => (
        <div
          key={row.id}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 36px 1fr 1fr 36px",
            alignItems: "center",
            gap: 8,
            marginBottom: 8,
          }}
        >
          <FieldBox
            label="From"
            value={row.from}
            onChange={(v) => updateRow(row.id, "from", v)}
          />
          <button
            style={{ ...swapBtnStyle, opacity: row.from || row.to ? 1 : 0.3 }}
            onClick={() => swapRow(row.id)}
          >
            <SwapIcon />
          </button>
          <FieldBox
            label="To"
            value={row.to}
            onChange={(v) => updateRow(row.id, "to", v)}
          />
          <FieldBox
            label="Depart"
            value={row.depart}
            onChange={(v) => updateRow(row.id, "depart", v)}
            type="date"
          />
          <button
            onClick={() => removeRow(row.id)}
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              border: "none",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#9ca3af",
            }}
          >
            <MinusCircleIcon />
          </button>
        </div>
      ))}
      <div style={footerStyle}>
        <button
          onClick={addRow}
          style={{
            padding: "7px 14px",
            borderRadius: 8,
            border: "0.5px solid #d1d5db",
            background: "transparent",
            fontSize: 13,
            color: "#6b7280",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <PlusCircleIcon />
          + Add flight
        </button>
        <div style={{ flex: 1 }} />
        <FooterControls onSearch={onSearch} />
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function FlightSearch() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("round-trip");

  // Search button click → /flight/search redirect
  const handleSearch = () => {
    router.push("/flights/search");
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "one-way", label: "One-way" },
    { id: "round-trip", label: "Round-trip" },
    { id: "multi-city", label: "Multi-city" },
  ];

  return (
    <div
      style={{
        padding: 16,
        background: "#fff",
        borderRadius: 12,
        border: "0.5px solid #e5e7eb",
        fontFamily: "sans-serif",
        boxShadow: "0 4px 24px 0 rgba(0,0,0,0.08)",
      }}
    >
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              padding: "7px 18px",
              borderRadius: 20,
              border: activeTab === t.id ? "0.5px solid #155dfc" : "0.5px solid #d1d5db",
              background: activeTab === t.id ? "#155dfc" : "transparent",
              fontSize: 14,
              fontWeight: activeTab === t.id ? 500 : 400,
              color: activeTab === t.id ? "#fff" : "#6b7280",
              cursor: "pointer",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === "one-way" && <OneWayPane onSearch={handleSearch} />}
      {activeTab === "round-trip" && <RoundTripPane onSearch={handleSearch} />}
      {activeTab === "multi-city" && <MultiCityPane onSearch={handleSearch} />}
    </div>
  );
}