"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { FLIGHT_AIRPORT_SUGGESTIONS } from "@/data/FlightData";
import type { FlightLocationSuggestion } from "@/data/FlightData";

type Tab = "one-way" | "round-trip" | "multi-city";

interface FlightRow {
  id: number;
  from: string;
  to: string;
  depart: string;
}

export interface FlightSearchValues {
  from?: string;
  to?: string;
  depart?: string;
  returnDate?: string;
}

interface FlightSearchProps {
  initialValues?: FlightSearchValues;
  initialTab?: Tab;
}

const emptyValues = (values?: FlightSearchValues) => ({
  from: values?.from ?? "",
  to: values?.to ?? "",
  depart: values?.depart ?? "",
  returnDate: values?.returnDate ?? "",
});

const matchesFlightLocation = (
  suggestion: FlightLocationSuggestion,
  query: string,
) => {
  const normalizedQuery = query.trim().toLowerCase();
  const values = [
    suggestion.city,
    suggestion.code,
    suggestion.airport,
    ...(suggestion.aliases ?? []),
  ];
  return values.some((value) => value.toLowerCase().includes(normalizedQuery));
};

const SwapIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    stroke="#3b82f6"
    strokeWidth="1.5"
  >
    <path d="M3 6h10M10 3l3 3-3 3" />
    <path d="M13 10H3M6 7l-3 3 3 3" />
  </svg>
);

const MinusCircleIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <circle cx="8" cy="8" r="6" />
    <path d="M5 8h6" />
  </svg>
);

const FieldCard = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  suggestions,
  min,
}: {
  label?: string;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  suggestions?: FlightLocationSuggestion[];
  min?: string; // <-- NEW: min date for date inputs
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const filteredSuggestions =
    suggestions && value?.trim()
      ? suggestions
          .filter((suggestion) => matchesFlightLocation(suggestion, value))
          .slice(0, 6)
      : [];

  const handleSelect = (suggestion: FlightLocationSuggestion) => {
    onChange?.(suggestion.city);
    setIsOpen(false);
  };

  return (
    <div
      className="relative flex h-16 min-w-0 flex-col justify-center bg-white border border-slate-200 rounded-xl px-4 py-2 hover:border-blue-400 transition-colors duration-150 cursor-text"
      onClick={(e) =>
        (e.currentTarget.querySelector("input") as HTMLInputElement)?.focus()
      }
    >
      {label && (
        <span className="block text-[10px] font-semibold tracking-[1px] uppercase text-slate-400 mb-1 select-none">
          {label}
        </span>
      )}
      <input
        type={type}
        value={value ?? ""}
        min={min} // <-- APPLIED HERE
        onFocus={() => setIsOpen(true)}
        onBlur={() => window.setTimeout(() => setIsOpen(false), 120)}
        onChange={(e) => {
          onChange?.(e.target.value);
          setIsOpen(true);
        }}
        placeholder={placeholder ?? label ?? ""}
        required={required}
        autoComplete="off"
        className="w-full min-w-0 border-none outline-none bg-transparent text-[15px] font-semibold text-slate-800 placeholder:text-slate-300 placeholder:font-normal"
        style={{ colorScheme: "light" }}
      />

      {isOpen && filteredSuggestions.length > 0 && (
        <div className="absolute left-0 top-full z-[9999] mt-2 w-full min-w-[280px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
          {filteredSuggestions.map((suggestion) => (
            <button
              key={`${suggestion.code}-${suggestion.city}`}
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => handleSelect(suggestion)}
              className="w-full px-4 py-2.5 text-left hover:bg-blue-50"
            >
              <span className="block text-sm font-semibold text-slate-800">
                {suggestion.city} ({suggestion.code})
              </span>
              <span className="block truncate text-xs text-slate-500">
                {suggestion.airport}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const SwapButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center
      text-blue-500 hover:border-blue-400 hover:shadow-md transition-all duration-200 flex-shrink-0"
    aria-label="Swap origin and destination"
  >
    <SwapIcon />
  </button>
);

const SearchButton = ({ className = "" }: { className?: string }) => (
  <button
    type="submit"
    className={`flex h-16 items-center justify-center gap-2 px-7 rounded-xl bg-blue-600 hover:bg-blue-700
      active:scale-[.98] text-white text-[14px] font-semibold transition-all duration-200
      shadow-sm hover:shadow-md whitespace-nowrap ${className}`}
  >
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="6" cy="6" r="4.5" stroke="white" strokeWidth="1.4" />
      <path
        d="M10 10l2.5 2.5"
        stroke="white"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
    Search
  </button>
);

const FooterControls = ({ leftSlot }: { leftSlot?: ReactNode }) => (
  <div className="flex items-center gap-3 mt-3 flex-wrap">
    {leftSlot}
    <div className="flex-1" />
    <SearchButton className="w-full sm:h-12 sm:w-auto" />
  </div>
);

// ─────────────────────────────────────────────
// ONE-WAY
// ─────────────────────────────────────────────
const OneWayPane = ({
  initialValues,
  onSearch,
}: {
  initialValues?: FlightSearchValues;
  onSearch: (tripType: Tab, values: FlightSearchValues) => void;
}) => {
  const initial = emptyValues(initialValues);
  const [from, setFrom] = useState(initial.from);
  const [to, setTo] = useState(initial.to);
  const [depart, setDepart] = useState(initial.depart);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch("one-way", { from, to, depart });
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="relative grid grid-cols-1 gap-3 lg:grid-cols-4 lg:items-center">
        <div className="min-w-0">
          <FieldCard
            label="From"
            value={from}
            onChange={setFrom}
            placeholder="City or airport"
            required
            suggestions={FLIGHT_AIRPORT_SUGGESTIONS}
          />
        </div>
        <div className="hidden lg:block absolute left-[calc(25%_-_18px)] top-1/2 z-10 -translate-y-1/2">
          <SwapButton
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
          />
        </div>
        <div className="flex justify-center lg:hidden">
          <SwapButton
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
          />
        </div>
        <div className="min-w-0">
          <FieldCard
            label="To"
            value={to}
            onChange={setTo}
            placeholder="City or airport"
            required
            suggestions={FLIGHT_AIRPORT_SUGGESTIONS}
          />
        </div>
        <div className="min-w-0">
          {/* Today's date as minimum for depart */}
          <FieldCard
            label="Depart"
            value={depart}
            onChange={setDepart}
            type="date"
            placeholder="DD MMM YYYY"
            min={new Date().toISOString().split("T")[0]}
          />
        </div>
        <div className="min-w-0">
          <SearchButton className="w-full" />
        </div>
      </div>
    </form>
  );
};

// ─────────────────────────────────────────────
// ROUND-TRIP  ← Main fix is here
// ─────────────────────────────────────────────
const RoundTripPane = ({
  initialValues,
  onSearch,
}: {
  initialValues?: FlightSearchValues;
  onSearch: (tripType: Tab, values: FlightSearchValues) => void;
}) => {
  const initial = emptyValues(initialValues);
  const [from, setFrom] = useState(initial.from);
  const [to, setTo] = useState(initial.to);
  const [depart, setDepart] = useState(initial.depart);
  const [ret, setRet] = useState(initial.returnDate);

  const today = new Date().toISOString().split("T")[0];

  // When depart date changes:
  // 1. Update depart state
  // 2. If return date is before the new depart date, clear it
  const handleDepartChange = (value: string) => {
    setDepart(value);
    if (ret && value && ret < value) {
      setRet(""); // clear return if it's before new depart date
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch("round-trip", { from, to, depart, returnDate: ret });
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="relative grid grid-cols-1 gap-3 lg:grid-cols-5 lg:items-center">
        <div className="min-w-0">
          <FieldCard
            label="From"
            value={from}
            onChange={setFrom}
            placeholder="City or airport"
            required
            suggestions={FLIGHT_AIRPORT_SUGGESTIONS}
          />
        </div>
        <div className="hidden lg:block absolute left-[calc(20%_-_18px)] top-1/2 z-10 -translate-y-1/2">
          <SwapButton
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
          />
        </div>
        <div className="flex justify-center lg:hidden">
          <SwapButton
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
          />
        </div>
        <div className="min-w-0">
          <FieldCard
            label="To"
            value={to}
            onChange={setTo}
            placeholder="City or airport"
            required
            suggestions={FLIGHT_AIRPORT_SUGGESTIONS}
          />
        </div>
        <div className="min-w-0">
          {/* Depart: minimum is today */}
          <FieldCard
            label="Depart"
            value={depart}
            onChange={handleDepartChange}
            type="date"
            placeholder="DD MMM YYYY"
            min={today}
          />
        </div>
        <div className="min-w-0">
          {/*
            Return: minimum is the selected depart date (if any), else today.
            This disables all dates before the depart date in the return calendar.
          */}
          <FieldCard
            label="Return"
            value={ret}
            onChange={setRet}
            type="date"
            placeholder="DD MMM YYYY"
            min={depart || today}
          />
        </div>
        <div className="min-w-0">
          <SearchButton className="w-full" />
        </div>
      </div>
    </form>
  );
};

// ─────────────────────────────────────────────
// MULTI-CITY
// ─────────────────────────────────────────────
let nextId = 4;

const MultiCityPane = ({
  onSearch,
}: {
  onSearch: (tripType: Tab, values: FlightSearchValues) => void;
}) => {
  const [rows, setRows] = useState<FlightRow[]>([
    { id: 1, from: "", to: "", depart: "" },
    { id: 2, from: "", to: "", depart: "" },
    { id: 3, from: "", to: "", depart: "" },
  ]);

  const updateRow = (id: number, field: keyof FlightRow, value: string) =>
    setRows((r) =>
      r.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  const addRow = () =>
    setRows((r) => [...r, { id: nextId++, from: "", to: "", depart: "" }]);
  const removeRow = (id: number) =>
    setRows((r) => (r.length > 1 ? r.filter((x) => x.id !== id) : r));
  const swapRow = (id: number) =>
    setRows((r) =>
      r.map((row) =>
        row.id === id ? { ...row, from: row.to, to: row.from } : row,
      ),
    );

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const firstLeg = rows[0] ?? { from: "", to: "", depart: "" };
    onSearch("multi-city", {
      from: firstLeg.from,
      to: firstLeg.to,
      depart: firstLeg.depart,
    });
  };

  // For each row, min date = previous row's depart date (if filled), else today
  const today = new Date().toISOString().split("T")[0];
  const getMinDepart = (index: number) => {
    if (index === 0) return today;
    return rows[index - 1]?.depart || today;
  };

  return (
    <form onSubmit={submit} noValidate>
      {rows.map((row, index) => (
        <div
          key={row.id}
          className="grid grid-cols-1 gap-3 mb-3 lg:grid-cols-[minmax(320px,2.5fr)_minmax(160px,1fr)_32px] lg:items-center"
        >
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)] items-center gap-3">
            <div className="min-w-0">
              <FieldCard
                label="From"
                value={row.from}
                onChange={(v) => updateRow(row.id, "from", v)}
                placeholder="City or airport"
                suggestions={FLIGHT_AIRPORT_SUGGESTIONS}
              />
            </div>
            <SwapButton onClick={() => swapRow(row.id)} />
            <div className="min-w-0">
              <FieldCard
                label="To"
                value={row.to}
                onChange={(v) => updateRow(row.id, "to", v)}
                placeholder="City or airport"
                suggestions={FLIGHT_AIRPORT_SUGGESTIONS}
              />
            </div>
          </div>
          <div className="min-w-0">
            {/* Each leg's depart must be >= previous leg's depart */}
            <FieldCard
              label="Depart"
              value={row.depart}
              onChange={(v) => updateRow(row.id, "depart", v)}
              type="date"
              min={getMinDepart(index)}
            />
          </div>
          <button
            type="button"
            onClick={() => removeRow(row.id)}
            className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center
              text-slate-300 hover:border-red-300 hover:text-red-400 hover:bg-red-50 transition-all flex-shrink-0"
            aria-label="Remove flight"
          >
            <MinusCircleIcon />
          </button>
        </div>
      ))}
      <FooterControls
        leftSlot={
          <button
            type="button"
            onClick={addRow}
            className="flex items-center gap-2 text-[13px] font-medium text-blue-600
              hover:text-blue-800 transition-colors group"
          >
            <span
              className="w-[22px] h-[22px] rounded-full border-[1.5px] border-blue-500 flex items-center
              justify-center group-hover:border-blue-700 group-hover:bg-blue-50 transition-all text-blue-500 text-base leading-none"
            >
              +
            </span>
            Add flight
          </button>
        }
      />
    </form>
  );
};

// ─────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────
export default function FlightSearch({
  initialValues,
  initialTab = "round-trip",
}: FlightSearchProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>(initialTab);
  const [validationError, setValidationError] = useState("");

  const handleSearch = (tripType: Tab, values: FlightSearchValues) => {
    const requiredValues =
      tripType === "round-trip"
        ? [values.from, values.to, values.depart, values.returnDate]
        : [values.from, values.to, values.depart];

    if (requiredValues.some((value) => !value?.trim())) {
      setValidationError("Please fill all fields");
      return;
    }

    setValidationError("");

    const params = new URLSearchParams();
    const add = (key: string, value?: string) => {
      const trimmed = value?.trim();
      if (trimmed) params.set(key, trimmed);
    };

    params.set("tripType", tripType);
    add("from", values.from);
    add("to", values.to);
    add("date", values.depart);
    add("return", values.returnDate);

    router.push(`/flights/search?${params.toString()}`);
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "one-way", label: "One-way" },
    { id: "round-trip", label: "Round-trip" },
    { id: "multi-city", label: "Multi-city" },
  ];

  return (
    <div className="w-full font-sans">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/60 overflow-visible">
        <div className="flex items-center gap-2 px-4 pt-4 pb-0 overflow-x-auto scrollbar-hide">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setValidationError("");
                setActiveTab(t.id);
              }}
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

        <div className="border-t border-slate-100 mt-4" />

        <div className="p-4">
          {activeTab === "one-way" && (
            <OneWayPane initialValues={initialValues} onSearch={handleSearch} />
          )}
          {activeTab === "round-trip" && (
            <RoundTripPane
              initialValues={initialValues}
              onSearch={handleSearch}
            />
          )}
          {activeTab === "multi-city" && (
            <MultiCityPane onSearch={handleSearch} />
          )}
          {validationError && (
            <p
              className="mt-3 text-sm font-medium text-red-600"
              role="alert"
              aria-live="polite"
            >
              {validationError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
