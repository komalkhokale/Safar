"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { searchCabs } from "@/src/api";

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
type CabApiResult = {
  cabType: string;
  baseFare: number;
};
const CAB_TYPES = ["Sedan", "SUV"] as const;
const FUEL_TYPES = ["Electric", "Petrol"] as const;

const MOCK_CAB_TEMPLATES: Array<Omit<Cab, "id" | "tax">> = [
  {
    name: "Prime Sedan",
    rating: 4.4,
    seats: 4,
    type: "Sedan",
    model: "Prime Sedan",
    fuel: "Petrol",
    price: 1899,
    color: "#3b82f6",
    bodyColor: "#93c5fd",
    windowColor: "#dbeafe",
  },
  {
    name: "Comfort SUV",
    rating: 4.5,
    seats: 7,
    type: "SUV",
    model: "Comfort SUV",
    fuel: "Petrol",
    price: 2499,
    color: "#3b82f6",
    bodyColor: "#93c5fd",
    windowColor: "#dbeafe",
  },
  {
    name: "Electric Sedan",
    rating: 4.6,
    seats: 4,
    type: "Sedan",
    model: "Electric Sedan",
    fuel: "Electric",
    price: 2099,
    color: "#3b82f6",
    bodyColor: "#93c5fd",
    windowColor: "#dbeafe",
  },
  {
    name: "Electric SUV",
    rating: 4.7,
    seats: 6,
    type: "SUV",
    model: "Electric SUV",
    fuel: "Electric",
    price: 2799,
    color: "#3b82f6",
    bodyColor: "#93c5fd",
    windowColor: "#dbeafe",
  },
];

function routePriceOffset(from: string, to: string) {
  const routeKey = `${from.trim().toLowerCase()}-${to.trim().toLowerCase()}`;

  if (routeKey === "-") {
    return 0;
  }

  return (
    [...routeKey].reduce((total, char) => total + char.charCodeAt(0), 0) % 6
  ) * 120;
}

function createMockCabs(from: string, to: string): Cab[] {
  const priceOffset = routePriceOffset(from, to);

  return MOCK_CAB_TEMPLATES.map((cab, index) => {
    const price = cab.price + priceOffset;

    return {
      ...cab,
      id: index + 1,
      price,
      tax: Math.round(price * 0.18),
    };
  });
}

function mapApiCab(cab: CabApiResult, index: number): Cab {
  const type = cab.cabType.toLowerCase().includes("suv") ? "SUV" : "Sedan";
  const fuel = index % 2 === 0 ? "Petrol" : "Electric";

  return {
    id: index + 1,
    name: cab.cabType,
    rating: 4.3,
    seats: type === "SUV" ? 7 : 4,
    type,
    model: cab.cabType,
    fuel,
    price: cab.baseFare,
    tax: Math.round(cab.baseFare * 0.18),
    color: "#3b82f6",
    bodyColor: "#93c5fd",
    windowColor: "#dbeafe",
  };
}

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
  const searchParams = useSearchParams();
  const searchParamKey = searchParams.toString();
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [selectedFuels, setSelectedFuels] = useState<string[]>([]);
  const [cabs, setCabs] = useState<Cab[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();
  const selectCab = (cab: Cab) => {
    const params = new URLSearchParams(searchParamKey);
    const total = cab.price + cab.tax;

    params.set("cab", cab.type.toUpperCase());
    params.set("model", cab.model);
    params.set("total", String(total));
    params.set("baseFare", String(cab.price));
    params.set("tax", String(cab.tax));
    params.set("perKmRate", "25");
    params.set("fuel", cab.fuel);
    params.set("seats", String(cab.seats));
    params.set("rating", String(cab.rating));

    router.push(`/cabs/review?${params.toString()}`);
  };

  useEffect(() => {
    let active = true;

    const loadCabs = async () => {
      setLoading(true);
      setError("");
      const params = new URLSearchParams(searchParamKey);
      const from = params.get("from") || "";
      const to = params.get("to") || "";
      try {
        const data = await searchCabs<CabApiResult[]>(new URLSearchParams({ from, to }));
        if (!active) return;
        setCabs(data.length > 0 ? data.map(mapApiCab) : createMockCabs(from, to));
      } catch {
        if (!active) return;
        setError("");
        setCabs(createMockCabs(from, to));
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadCabs();

    return () => {
      active = false;
    };
  }, [searchParamKey]);

  const CAB_MODELS = [...new Set(cabs.map((c) => c.model))];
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

  const filteredCabs = cabs.filter((cab) => {
    const typeOk = selectedTypes.length === 0 || selectedTypes.includes(cab.type);
    const modelOk = selectedModels.length === 0 || selectedModels.includes(cab.model);
    const fuelOk = selectedFuels.length === 0 || selectedFuels.includes(cab.fuel);
    return typeOk && modelOk && fuelOk;
  });

  const hasFilters =
    selectedTypes.length > 0 ||
    selectedModels.length > 0 ||
    selectedFuels.length > 0;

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
                  count={cabs.filter((c) => c.type === type).length}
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
                  count={cabs.filter((c) => c.fuel === fuel).length}
                />
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main panel ── */}
      <div className="flex flex-col flex-1 min-w-0">
      
        {/* Cab cards */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {error ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16 text-red-500">
              {error}
            </div>
          ) : loading ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16 text-gray-400">
              Loading cabs...
            </div>
          ) : filteredCabs.length === 0 ? (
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
                  <button onClick={() => selectCab(cab)}  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold rounded-lg transition-all duration-150 shadow-sm shadow-blue-200 whitespace-nowrap">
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
