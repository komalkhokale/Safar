"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { formatStayDate } from "@/components/hotels/dateUtils";

export interface HotelFilterState {
  budgetHotel: boolean;
  breakfastIncluded: boolean;
  freeAirportShuttle: boolean;
  hostelBackpacker: boolean;
  priceRange: "" | "under50" | "50to100" | "100to150" | "150plus";
  guestRating: "Any" | "Excellent" | "Very good" | "Good";
  propertyClass: number[];
  sortBy: string;
}

export const DEFAULT_FILTERS: HotelFilterState = {
  budgetHotel: false,
  breakfastIncluded: false,
  freeAirportShuttle: false,
  hostelBackpacker: false,
  priceRange: "",
  guestRating: "Any",
  propertyClass: [],
  sortBy: "popularity",
};

interface HotelFiltersProps {
  city: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  rooms: number;
  filters: HotelFilterState;
  onChange: (filters: HotelFilterState) => void;
}

const TOGGLE_FILTERS: Array<{ key: keyof Pick<HotelFilterState, "budgetHotel" | "breakfastIncluded" | "freeAirportShuttle" | "hostelBackpacker">; label: string }> = [
  { key: "budgetHotel", label: "Budget hotel" },
  { key: "breakfastIncluded", label: "Breakfast included" },
  { key: "freeAirportShuttle", label: "Free airport shuttle" },
  { key: "hostelBackpacker", label: "Hostel/Backpacker" },
];

const PRICE_FILTERS: Array<{ key: HotelFilterState["priceRange"]; label: string }> = [
  { key: "under50", label: "Less than $50" },
  { key: "50to100", label: "$50 to $100" },
  { key: "100to150", label: "$100 to $150" },
  { key: "150plus", label: "$150 and more" },
];

const GUEST_RATINGS: HotelFilterState["guestRating"][] = ["Any", "Excellent", "Very good", "Good"];

export default function HotelFilters({
  city,
  checkIn,
  checkOut,
  adults,
  rooms,
  filters,
  onChange,
}: HotelFiltersProps) {
  const router = useRouter();

  const toggle = (key: (typeof TOGGLE_FILTERS)[number]["key"]) => {
    onChange({ ...filters, [key]: !filters[key] });
  };

  const toggleClass = (propertyClass: number) => {
    const nextPropertyClass = filters.propertyClass.includes(propertyClass)
      ? filters.propertyClass.filter((value) => value !== propertyClass)
      : [...filters.propertyClass, propertyClass];

    onChange({ ...filters, propertyClass: nextPropertyClass });
  };

  return (
    <div className="space-y-4">
      <FilterCard title="Your search">
        <div className="space-y-3">
          <SearchRow label="Destination" value={city} iconPath="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <SearchRow
            label="Check-in date"
            value={formatStayDate(checkIn, { weekday: "short", day: "numeric", month: "long", year: "numeric" })}
            iconPath="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
          <SearchRow
            label="Check-out date"
            value={formatStayDate(checkOut, { weekday: "short", day: "numeric", month: "long", year: "numeric" })}
            iconPath="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
          <SearchRow
            label="Guests"
            value={`${adults} adults, ${rooms} room${rooms > 1 ? "s" : ""}`}
            iconPath="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />

          <button
            type="button"
            onClick={() =>
              router.push(
                `/hotels/search?city=${encodeURIComponent(city)}&checkIn=${checkIn}&checkOut=${checkOut}&rooms=${rooms}&adults=${adults}&children=0`,
              )
            }
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white py-2.5 rounded-xl text-sm font-bold transition-all"
          >
            Search
          </button>
        </div>
      </FilterCard>

      <FilterCard title="Popular filters">
        <div className="space-y-2">
          {TOGGLE_FILTERS.map(({ key, label }) => (
            <CheckRow key={key} label={label} checked={filters[key]} onChange={() => toggle(key)} />
          ))}
        </div>
      </FilterCard>

      <FilterCard title="Price per night">
        <div className="space-y-2">
          {PRICE_FILTERS.map(({ key, label }) => (
            <RadioRow
              key={key}
              name="price"
              label={label}
              checked={filters.priceRange === key}
              onChange={() => onChange({ ...filters, priceRange: filters.priceRange === key ? "" : key })}
            />
          ))}
        </div>
      </FilterCard>

      <FilterCard title="Guest rating">
        <div className="space-y-2">
          {GUEST_RATINGS.map((rating) => (
            <RadioRow
              key={rating}
              name="rating"
              label={rating}
              checked={filters.guestRating === rating}
              onChange={() => onChange({ ...filters, guestRating: rating })}
            />
          ))}
        </div>
      </FilterCard>

      <FilterCard title="Property class">
        <div className="flex gap-1.5 flex-wrap">
          {[1, 2, 3, 4, 5].map((propertyClass) => (
            <button
              key={propertyClass}
              type="button"
              onClick={() => toggleClass(propertyClass)}
              className={`flex items-center gap-0.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                filters.propertyClass.includes(propertyClass)
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "border-gray-200 text-gray-600 hover:border-blue-300"
              }`}
            >
              {propertyClass}
              <svg
                className={`w-3 h-3 fill-current ${filters.propertyClass.includes(propertyClass) ? "text-yellow-300" : "text-yellow-400"}`}
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </button>
          ))}
        </div>
      </FilterCard>
    </div>
  );
}

function FilterCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4">
      <h3 className="font-bold text-gray-900 text-sm mb-3">{title}</h3>
      {children}
    </div>
  );
}

function SearchRow({ label, value, iconPath }: { label: string; value: string; iconPath: string }) {
  return (
    <div>
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
        <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
        </svg>
        <span className="text-xs text-gray-700 font-medium truncate">{value}</span>
      </div>
    </div>
  );
}

function CheckRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <input type="checkbox" checked={checked} onChange={onChange} className="w-3.5 h-3.5 accent-blue-600 rounded" />
      <span className={`text-xs transition-colors ${checked ? "text-blue-600 font-semibold" : "text-gray-700 group-hover:text-blue-500"}`}>
        {label}
      </span>
    </label>
  );
}

function RadioRow({ name, label, checked, onChange }: { name: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="w-3.5 h-3.5 accent-blue-600" />
      <span className={`text-xs transition-colors ${checked ? "text-blue-600 font-semibold" : "text-gray-700 group-hover:text-blue-500"}`}>
        {label}
      </span>
    </label>
  );
}
