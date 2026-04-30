"use client";
import { useState } from "react";

interface Cab {
  id: number;
  name: string;
  rating: number;
  seats: number;
  type: "Sedan" | "SUV";
  model: string;
  fuel: "Electric" | "Petrol";
  price: number;
  tax: number;
  color: string;
  bodyColor: string;
  windowColor: string;
}
interface Duration {
  label: string;
  kms: number;
  hrs: number;
}
const DURATIONS: Duration[] = [
  { label: "1 Hour", kms: 10, hrs: 1 },
  { label: "2 Hour", kms: 20, hrs: 2 },
  { label: "3 Hour", kms: 30, hrs: 3 },
  { label: "4 Hour", kms: 40, hrs: 4 },
  { label: "5 Hour", kms: 50, hrs: 5 },
  { label: "6 Hour", kms: 60, hrs: 6 },
  { label: "7 Hour", kms: 70, hrs: 7 },
];
const CABS: Cab[] = [
  {
    id: 1,
    name: "Tigor",
    rating: 4.6,
    seats: 4,
    type: "Sedan",
    model: "Tigor",
    fuel: "Electric",
    price: 336,
    tax: 95,
    color: "#3b82f6",
    bodyColor: "#93c5fd",
    windowColor: "#dbeafe",
  },
  {
    id: 2,
    name: "MG ZS",
    rating: 4.2,
    seats: 4,
    type: "SUV",
    model: "MG ZS",
    fuel: "Electric",
    price: 473,
    tax: 95,
    color: "#22c55e",
    bodyColor: "#86efac",
    windowColor: "#dcfce7",
  },
  {
    id: 3,
    name: "BYD eMAX 7",
    rating: 4.5,
    seats: 7,
    type: "SUV",
    model: "BYD eMAX 7",
    fuel: "Electric",
    price: 612,
    tax: 95,
    color: "#f59e0b",
    bodyColor: "#fcd34d",
    windowColor: "#fef3c7",
  },
  {
    id: 4,
    name: "Innova Crysta",
    rating: 4.3,
    seats: 7,
    type: "SUV",
    model: "Innova Crysta",
    fuel: "Petrol",
    price: 780,
    tax: 95,
    color: "#6b7280",
    bodyColor: "#d1d5db",
    windowColor: "#f3f4f6",
  },
  {
    id: 5,
    name: "Toyota Innova Hycross",
    rating: 4.4,
    seats: 7,
    type: "SUV",
    model: "Toyota Innova Hycross",
    fuel: "Petrol",
    price: 890,
    tax: 95,
    color: "#ec4899",
    bodyColor: "#f9a8d4",
    windowColor: "#fce7f3",
  },
];

const CAB_TYPES = ["Sedan", "SUV"] as const;
const CAB_MODELS = [...new Set(CABS.map((c) => c.model))];
const FUEL_TYPES = ["Electric", "Petrol"] as const;

// ── Sub-components ─────────────────────────────────────────────────────────

function CabSVG({ cab, isSUV }: { cab: Cab; isSUV: boolean }) {
  return (
    <svg viewBox="0 0 88 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {isSUV ? (
        <>
          <rect x="4" y="18" width="80" height="22" rx="4" fill={cab.bodyColor} />
          <rect x="10" y="8" width="62" height="14" rx="5" fill={cab.color} opacity="0.85" />
          <rect x="14" y="10" width="15" height="10" rx="2" fill={cab.windowColor} opacity="0.8" />
          <rect x="36" y="10" width="15" height="10" rx="2" fill={cab.windowColor} opacity="0.8" />
          <circle cx="20" cy="41" r="7" fill="#374151" />
          <circle cx="20" cy="41" r="4" fill="#6b7280" />
          <circle cx="68" cy="41" r="7" fill="#374151" />
          <circle cx="68" cy="41" r="4" fill="#6b7280" />
          <rect x="4" y="30" width="6" height="4" rx="1" fill="#fbbf24" opacity="0.9" />
          <rect x="78" y="30" width="6" height="4" rx="1" fill="#f87171" opacity="0.9" />
        </>
      ) : (
        <>
          <rect x="6" y="22" width="76" height="18" rx="4" fill={cab.bodyColor} />
          <rect x="18" y="12" width="48" height="14" rx="5" fill={cab.color} opacity="0.85" />
          <rect x="21" y="14" width="13" height="9" rx="2" fill={cab.windowColor} opacity="0.8" />
          <rect x="40" y="14" width="13" height="9" rx="2" fill={cab.windowColor} opacity="0.8" />
          <circle cx="20" cy="41" r="7" fill="#374151" />
          <circle cx="20" cy="41" r="4" fill="#6b7280" />
          <circle cx="68" cy="41" r="7" fill="#374151" />
          <circle cx="68" cy="41" r="4" fill="#6b7280" />
          <rect x="6" y="30" width="6" height="4" rx="1" fill="#fbbf24" opacity="0.9" />
          <rect x="76" y="30" width="6" height="4" rx="1" fill="#f87171" opacity="0.9" />
        </>
      )}
    </svg>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-blue-600 text-white px-2 py-0.5 rounded-full">
      <svg className="w-3 h-3 fill-white" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      {rating}
    </span>
  );
}

function FuelBadge({ fuel }: { fuel: string }) {
  const isElectric = fuel === "Electric";
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full ${
        isElectric
          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
          : "bg-orange-50 text-orange-700 border border-orange-200"
      }`}
    >
      {isElectric ? (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
        </svg>
      ) : (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
        </svg>
      )}
      {fuel}
    </span>
  );
}

function CheckboxFilter({
  label,
  checked,
  onChange,
  count,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  count?: number;
}) {
  return (
    <label className="flex items-center justify-between py-1.5 cursor-pointer group">
      <div className="flex items-center gap-2.5">
        <div
          onClick={onChange}
          className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all cursor-pointer ${
            checked
              ? "bg-blue-600 border-blue-600"
              : "border-gray-300 bg-white group-hover:border-blue-400"
          }`}
        >
          {checked && (
            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <span
          onClick={onChange}
          className={`text-sm select-none ${checked ? "text-gray-900 font-medium" : "text-gray-600"}`}
        >
          {label}
        </span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-400">({count})</span>
      )}
    </label>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function CabResult() {
  const [activeDuration, setActiveDuration] = useState(0);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [selectedFuels, setSelectedFuels] = useState<string[]>([]);

  const toggleItem = (
    list: string[],
    setList: (v: string[]) => void,
    item: string
  ) => {
    setList(
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item]
    );
  };

  const clearAll = () => {
    setSelectedTypes([]);
    setSelectedModels([]);
    setSelectedFuels([]);
  };

  const filteredCabs = CABS.filter((cab) => {
    const typeOk = selectedTypes.length === 0 || selectedTypes.includes(cab.type);
    const modelOk = selectedModels.length === 0 || selectedModels.includes(cab.model);
    const fuelOk = selectedFuels.length === 0 || selectedFuels.includes(cab.fuel);
    return typeOk && modelOk && fuelOk;
  });

  const hasFilters =
    selectedTypes.length > 0 ||
    selectedModels.length > 0 ||
    selectedFuels.length > 0;

  const dur = DURATIONS[activeDuration];

  return (
    <div className="flex h-[680px] bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm font-sans">
      {/* ── Sidebar ── */}
      <aside className="w-56 flex-shrink-0 flex flex-col border-r border-gray-100 bg-gray-50/60">
        {/* Sidebar header */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
          <span className="text-sm font-semibold text-gray-800 tracking-wide">Filters</span>
          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-5">
          {/* Cab Type */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Cab Type
              </span>
              {selectedTypes.length > 0 && (
                <button
                  onClick={() => setSelectedTypes([])}
                  className="text-xs text-blue-500 hover:text-blue-700"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="divide-y divide-gray-100">
              {CAB_TYPES.map((type) => (
                <CheckboxFilter
                  key={type}
                  label={type}
                  checked={selectedTypes.includes(type)}
                  onChange={() => toggleItem(selectedTypes, setSelectedTypes, type)}
                  count={CABS.filter((c) => c.type === type).length}
                />
              ))}
            </div>
          </div>

          {/* Cab Model */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Cab Model
              </span>
              {selectedModels.length > 0 && (
                <button
                  onClick={() => setSelectedModels([])}
                  className="text-xs text-blue-500 hover:text-blue-700"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="divide-y divide-gray-100">
              {CAB_MODELS.map((model) => (
                <CheckboxFilter
                  key={model}
                  label={model}
                  checked={selectedModels.includes(model)}
                  onChange={() => toggleItem(selectedModels, setSelectedModels, model)}
                  count={1}
                />
              ))}
            </div>
          </div>

          {/* Fuel Type */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Fuel Type
              </span>
              {selectedFuels.length > 0 && (
                <button
                  onClick={() => setSelectedFuels([])}
                  className="text-xs text-blue-500 hover:text-blue-700"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="divide-y divide-gray-100">
              {FUEL_TYPES.map((fuel) => (
                <CheckboxFilter
                  key={fuel}
                  label={fuel}
                  checked={selectedFuels.includes(fuel)}
                  onChange={() => toggleItem(selectedFuels, setSelectedFuels, fuel)}
                  count={CABS.filter((c) => c.fuel === fuel).length}
                />
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main panel ── */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Duration tabs */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-gray-100 overflow-x-auto scrollbar-hide bg-white">
          {DURATIONS.map((d, i) => (
            <button
              key={i}
              onClick={() => setActiveDuration(i)}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                activeDuration === i
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                  : "text-gray-500 hover:text-gray-800 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {d.label}–{d.kms} Kms
            </button>
          ))}
        </div>

        {/* Rate info */}
        <div className="px-4 py-2.5 bg-blue-50/60 border-b border-blue-100">
          <p className="text-xs text-gray-500">
            Rates for{" "}
            <span className="font-semibold text-gray-700">{dur.kms} Kms</span>{" "}
            approx distance &nbsp;|&nbsp;{" "}
            <span className="font-semibold text-gray-700">
              {dur.hrs} hr{dur.hrs > 1 ? "s" : ""}
            </span>{" "}
            approx time
          </p>
        </div>

        {/* Cab cards */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {filteredCabs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <svg className="w-12 h-12 text-gray-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm font-medium text-gray-400">No cabs match your filters</p>
              <button
                onClick={clearAll}
                className="mt-3 text-xs text-blue-600 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            filteredCabs.map((cab) => (
              <div
                key={cab.id}
                className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-xl hover:border-blue-200 hover:shadow-sm transition-all duration-200 group"
              >
                {/* Car illustration */}
                <div className="w-24 h-16 flex-shrink-0 bg-gray-50 rounded-lg flex items-center justify-center p-1.5 border border-gray-100">
                  <CabSVG cab={cab} isSUV={cab.type === "SUV"} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-semibold text-gray-900">{cab.name}</h3>
                    <StarRating rating={cab.rating} />
                    <span className="text-xs text-gray-400">or similar</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <svg className="w-3.5 h-3.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1" />
                      </svg>
                      AC
                    </span>
                    <span className="text-gray-200">·</span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <svg className="w-3.5 h-3.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {cab.seats} Seats
                    </span>
                  </div>
                  <div className="mt-2">
                    <FuelBadge fuel={cab.fuel} />
                  </div>
                </div>

                {/* Price + CTA */}
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">₹{cab.price}</p>
                    <p className="text-xs text-gray-400">+ ₹{cab.tax} taxes & charges</p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold rounded-lg transition-all duration-150 shadow-sm shadow-blue-200 whitespace-nowrap">
                    Select Cab
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        
      </div>
    </div>
  );
}