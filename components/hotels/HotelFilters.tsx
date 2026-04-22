"use client";
import { useState } from "react";

export interface FilterState {
  priceRange: [number, number];
  starRatings: number[];
  userRating: number;
  amenities: string[];
  propertyTypes: string[];
  sortBy: string;
}

interface HotelFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const AMENITIES = [
  "Free WiFi", "Swimming Pool", "Free Breakfast", "Parking",
  "Gym", "Spa", "Restaurant", "Air Conditioning", "Room Service",
];

const PROPERTY_TYPES = [
  "Hotel", "Resort", "Villa", "Hostel", "Apartment", "Homestay",
];

export default function HotelFilters({ filters, onChange }: HotelFiltersProps) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => setCollapsed((s) => ({ ...s, [key]: !s[key] }));

  const toggleArray = (key: "starRatings" | "amenities" | "propertyTypes", value: any) => {
    const arr = filters[key] as any[];
    onChange({
      ...filters,
      [key]: arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value],
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <h3 className="font-bold text-gray-900">Filters</h3>
        <button
          onClick={() => onChange({
            priceRange: [0, 20000],
            starRatings: [],
            userRating: 0,
            amenities: [],
            propertyTypes: [],
            sortBy: "popularity",
          })}
          className="text-xs text-blue-500 font-semibold hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Sort By */}
      <FilterSection title="Sort By" collapsed={collapsed["sort"]} onToggle={() => toggle("sort")}>
        {[
          { value: "popularity", label: "Popularity" },
          { value: "price_low", label: "Price: Low to High" },
          { value: "price_high", label: "Price: High to Low" },
          { value: "rating", label: "User Rating" },
          { value: "stars", label: "Star Rating" },
        ].map(({ value, label }) => (
          <label key={value} className="flex items-center gap-2 py-1.5 cursor-pointer group">
            <input
              type="radio"
              name="sortBy"
              checked={filters.sortBy === value}
              onChange={() => onChange({ ...filters, sortBy: value })}
              className="accent-blue-600"
            />
            <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{label}</span>
          </label>
        ))}
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Per Night" collapsed={collapsed["price"]} onToggle={() => toggle("price")}>
        <div className="px-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-blue-600">₹{filters.priceRange[0].toLocaleString()}</span>
            <span className="text-sm font-semibold text-blue-600">₹{filters.priceRange[1].toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={0}
            max={20000}
            step={500}
            value={filters.priceRange[1]}
            onChange={(e) => onChange({ ...filters, priceRange: [filters.priceRange[0], Number(e.target.value)] })}
            className="w-full accent-blue-600"
          />
          <div className="flex gap-2 mt-3">
            {[1000, 2500, 5000, 10000].map((p) => (
              <button
                key={p}
                onClick={() => onChange({ ...filters, priceRange: [0, p] })}
                className={`flex-1 text-xs py-1.5 rounded-lg border font-medium transition-colors ${filters.priceRange[1] === p
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "border-gray-200 text-gray-600 hover:border-blue-300"
                  }`}
              >
                ₹{p >= 1000 ? `${p / 1000}K` : p}
              </button>
            ))}
          </div>
        </div>
      </FilterSection>

      {/* Star Rating */}
      <FilterSection title="Star Rating" collapsed={collapsed["stars"]} onToggle={() => toggle("stars")}>
        <div className="flex flex-wrap gap-2">
          {[5, 4, 3, 2, 1].map((star) => (
            <button
              key={star}
              onClick={() => toggleArray("starRatings", star)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border text-sm font-medium transition-colors ${filters.starRatings.includes(star)
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "border-gray-200 text-gray-700 hover:border-blue-300"
                }`}
            >
              {star}
              <svg className="w-3.5 h-3.5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </button>
          ))}
        </div>
      </FilterSection>

      {/* User Rating */}
      <FilterSection title="User Rating" collapsed={collapsed["user_rating"]} onToggle={() => toggle("user_rating")}>
        {[
          { value: 4.5, label: "Exceptional 4.5+" },
          { value: 4.0, label: "Excellent 4.0+" },
          { value: 3.5, label: "Very Good 3.5+" },
          { value: 3.0, label: "Good 3.0+" },
        ].map(({ value, label }) => (
          <label key={value} className="flex items-center gap-2 py-1.5 cursor-pointer group">
            <input
              type="radio"
              name="userRating"
              checked={filters.userRating === value}
              onChange={() => onChange({ ...filters, userRating: value })}
              className="accent-blue-600"
            />
            <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{label}</span>
          </label>
        ))}
      </FilterSection>

      {/* Property Type */}
      <FilterSection title="Property Type" collapsed={collapsed["proptype"]} onToggle={() => toggle("proptype")}>
        <div className="space-y-1">
          {PROPERTY_TYPES.map((type) => (
            <label key={type} className="flex items-center gap-2 py-1 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.propertyTypes.includes(type)}
                onChange={() => toggleArray("propertyTypes", type)}
                className="accent-blue-600 rounded"
              />
              <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{type}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Amenities */}
      <FilterSection title="Amenities" collapsed={collapsed["amenities"]} onToggle={() => toggle("amenities")}>
        <div className="space-y-1">
          {AMENITIES.map((amenity) => (
            <label key={amenity} className="flex items-center gap-2 py-1 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => toggleArray("amenities", amenity)}
                className="accent-blue-600 rounded"
              />
              <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{amenity}</span>
            </label>
          ))}
        </div>
      </FilterSection>
    </div>
  );
}

function FilterSection({
  title,
  children,
  collapsed,
  onToggle,
}: {
  title: string;
  children: React.ReactNode;
  collapsed?: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
      >
        <span className="text-sm font-semibold text-gray-800">{title}</span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${collapsed ? "" : "rotate-180"}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {!collapsed && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}