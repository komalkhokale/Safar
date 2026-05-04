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

// ─── Icons ────────────────────────────────────────────────────────────────────

const SwapIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="#3b82f6" strokeWidth="1.5">
    <path d="M3 6h10M10 3l3 3-3 3" />
    <path d="M13 10H3M6 7l-3 3 3 3" />
  </svg>
);

const ChevronIcon = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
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

// ─── FieldCard — bordered card style matching reference ───────────────────────
const FieldCard = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label?: string;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  type?: string;
}) => (
  <div
    className="bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-blue-400 transition-colors duration-150 cursor-text"
    style={{ minHeight: 60 }}
    onClick={(e) => (e.currentTarget.querySelector("input") as HTMLInputElement)?.focus()}
  >
    {label && (
      <span className="block text-[10px] font-semibold tracking-[1px] uppercase text-slate-400 mb-1 select-none">
        {label}
      </span>
    )}
    <input
      type={type}
      value={value ?? ""}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder ?? label ?? ""}
      className="w-full border-none outline-none bg-transparent text-[15px] font-semibold text-slate-800 placeholder:text-slate-300 placeholder:font-normal"
      style={{ colorScheme: "light" }}
    />
  </div>
);

// ─── SwapButton ───────────────────────────────────────────────────────────────
const SwapButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center
      text-blue-500 hover:border-blue-400 hover:shadow-md transition-all duration-200 flex-shrink-0"
  >
    <SwapIcon />
  </button>
);

// ─── SelectPill ───────────────────────────────────────────────────────────────
const SelectPill = ({
  options,
  defaultValue,
  icon,
}: {
  options: string[];
  defaultValue?: string;
  icon?: React.ReactNode;
}) => (
  <div className="relative inline-flex items-center bg-white border border-slate-200 rounded-xl px-3 py-2.5 hover:border-blue-300 transition-colors cursor-pointer">
    {icon && <span className="mr-2 text-slate-400">{icon}</span>}
    <div>
      <span className="block text-[10px] font-semibold tracking-[1px] uppercase text-slate-400 leading-none mb-0.5 select-none">
        {options === travellerOptions ? "Travellers" : "Payment"}
      </span>
      <select
        defaultValue={defaultValue ?? options[0]}
        className="text-[14px] font-semibold text-slate-800 bg-transparent border-none outline-none cursor-pointer appearance-none pr-5"
        style={{ WebkitAppearance: "none" }}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
    <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
      <ChevronIcon />
    </span>
  </div>
);

const travellerOptions = ["1 Adult", "2 Adults", "3 Adults"];
const paymentOptions = ["UPI", "Card", "Net Banking"];

// ─── Footer Controls ──────────────────────────────────────────────────────────
const FooterControls = ({ onSearch, leftSlot }: { onSearch: () => void; leftSlot?: React.ReactNode }) => (
  <div className="flex items-center gap-3 mt-3 flex-wrap">
    {leftSlot}
    <div className="flex-1" />
    <SelectPill options={travellerOptions} icon={
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="8" cy="5" r="2.5" />
        <path d="M3 14c0-3 2-5 5-5s5 2 5 5" />
      </svg>
    } />
    <SelectPill options={paymentOptions} icon={
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="2" y="4" width="12" height="9" rx="1.5" />
        <path d="M2 7h12" />
      </svg>
    } />
    <button
      onClick={onSearch}
      className="flex items-center gap-2 px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700
        active:scale-[.98] text-white text-[14px] font-semibold transition-all duration-200
        shadow-sm hover:shadow-md whitespace-nowrap"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="6" cy="6" r="4.5" stroke="white" strokeWidth="1.4" />
        <path d="M10 10l2.5 2.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      Search
    </button>
  </div>
);

// ─── One-way ──────────────────────────────────────────────────────────────────
const OneWayPane = ({ onSearch }: { onSearch: () => void }) => {
  const [from, setFrom] = useState("Mumbai (BOM)");
  const [to, setTo] = useState("Riyadh (RUH)");
  const [depart, setDepart] = useState("");

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-3 flex-[2.5] relative">
          <div className="flex-1">
            <FieldCard label="From" value={from} onChange={setFrom} placeholder="City or airport" />
          </div>
          <SwapButton onClick={() => { setFrom(to); setTo(from); }} />
          <div className="flex-1">
            <FieldCard label="To" value={to} onChange={setTo} placeholder="City or airport" />
          </div>
        </div>
        <div className="flex-1">
          <FieldCard label="Depart" value={depart} onChange={setDepart} type="date" placeholder="DD MMM YYYY" />
        </div>
      </div>
      <FooterControls onSearch={onSearch} />
    </div>
  );
};

// ─── Round-trip ───────────────────────────────────────────────────────────────
const RoundTripPane = ({ onSearch }: { onSearch: () => void }) => {
  const [from, setFrom] = useState("Mumbai (BOM)");
  const [to, setTo] = useState("Riyadh (RUH)");
  const [depart, setDepart] = useState("");
  const [ret, setRet] = useState("");

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-3 flex-[2.5] relative">
          <div className="flex-1">
            <FieldCard label="From" value={from} onChange={setFrom} placeholder="City or airport" />
          </div>
          <SwapButton onClick={() => { setFrom(to); setTo(from); }} />
          <div className="flex-1">
            <FieldCard label="To" value={to} onChange={setTo} placeholder="City or airport" />
          </div>
        </div>
        <div className="flex-1">
          <FieldCard label="Depart" value={depart} onChange={setDepart} type="date" placeholder="DD MMM YYYY" />
        </div>
        <div className="flex-1">
          <FieldCard label="Return" value={ret} onChange={setRet} type="date" placeholder="DD MMM YYYY" />
        </div>
      </div>
      <FooterControls onSearch={onSearch} />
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
        <div key={row.id} className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-3 flex-[2.5]">
            <div className="flex-1">
              <FieldCard label="From" value={row.from} onChange={(v) => updateRow(row.id, "from", v)} />
            </div>
            <SwapButton onClick={() => swapRow(row.id)} />
            <div className="flex-1">
              <FieldCard label="To" value={row.to} onChange={(v) => updateRow(row.id, "to", v)} />
            </div>
          </div>
          <div className="flex-1">
            <FieldCard label="Depart" value={row.depart} onChange={(v) => updateRow(row.id, "depart", v)} type="date" />
          </div>
          <button
            onClick={() => removeRow(row.id)}
            className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center
              text-slate-300 hover:border-red-300 hover:text-red-400 hover:bg-red-50 transition-all flex-shrink-0"
          >
            <MinusCircleIcon />
          </button>
        </div>
      ))}
      <FooterControls
        onSearch={onSearch}
        leftSlot={
          <button
            onClick={addRow}
            className="flex items-center gap-2 text-[13px] font-medium text-blue-600
              hover:text-blue-800 transition-colors group"
          >
            <span className="w-[22px] h-[22px] rounded-full border-[1.5px] border-blue-500 flex items-center
              justify-center group-hover:border-blue-700 group-hover:bg-blue-50 transition-all text-blue-500 text-base leading-none">
              +
            </span>
            Add flight
          </button>
        }
      />
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function FlightSearch() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("round-trip");

  const handleSearch = () => {
    router.push("/flights/search");
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "one-way", label: "One-way" },
    { id: "round-trip", label: "Round-trip" },
    { id: "multi-city", label: "Multi-city" },
  ];

  return (
    <div className="w-full font-sans">
      {/* Outer white card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/60 overflow-hidden">

        {/* Pill tabs inside card */}
        <div className="flex items-center gap-2 px-4 pt-4 pb-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-5 py-2 rounded-full text-[13px] font-semibold border select-none
                transition-all duration-200 whitespace-nowrap
                ${
                  activeTab === t.id
                    ? "bg-blue-100 border-blue-200 text-blue-600"
                    : "bg-white border-slate-200 text-slate-500 hover:border-blue-200 hover:text-blue-500"
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100 mt-4" />

        {/* Pane content */}
        <div className="p-4">
          {activeTab === "one-way" && <OneWayPane onSearch={handleSearch} />}
          {activeTab === "round-trip" && <RoundTripPane onSearch={handleSearch} />}
          {activeTab === "multi-city" && <MultiCityPane onSearch={handleSearch} />}
        </div>

      </div>
    </div>
  );
}