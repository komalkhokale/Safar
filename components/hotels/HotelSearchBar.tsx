"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getDefaultStayDates, getNextStayDate, getStayNights } from "@/components/hotels/dateUtils";

interface HotelSearchBarProps {
  initialData?: {
    city?: string;
    checkIn?: string;
    checkOut?: string;
    rooms?: number;
    adults?: number;
    children?: number;
  };
}

const CITY_SUGGESTIONS = [
  "Mumbai",
  "Delhi",
  "Goa",
  "Jaipur",
  "Bangalore",
  "Copenhagen",
  "London",
  "Barcelona",
  "Lisbon",
  "Stockholm",
];

export default function HotelSearchBar({ initialData }: HotelSearchBarProps) {
  const router = useRouter();
  const [defaultDates] = useState(getDefaultStayDates);

  const [city, setCity] = useState(initialData?.city ?? "");
  const [checkIn, setCheckIn] = useState(initialData?.checkIn ?? defaultDates.today);
  const [checkOut, setCheckOut] = useState(initialData?.checkOut ?? defaultDates.tomorrow);
  const [guests, setGuests] = useState(`${initialData?.adults ?? 2} adults, ${initialData?.rooms ?? 1} room`);
  const [filtered, setFiltered] = useState<string[]>([]);

  const nights = getStayNights(checkIn, checkOut);

  const handleCityChange = (value: string) => {
    setCity(value);
    setFiltered(
      value
        ? CITY_SUGGESTIONS.filter((suggestion) => suggestion.toLowerCase().includes(value.toLowerCase()))
        : [],
    );
  };

  const handleSearch = () => {
    if (!city.trim()) {
      return;
    }

    router.push(
      `/hotels/search?city=${encodeURIComponent(city)}&checkIn=${checkIn}&checkOut=${checkOut}&rooms=1&adults=2&children=0`,
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-visible">
      <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-100">
        <div className="relative flex-1 min-w-0">
          <div className="px-5 py-3.5">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Location</label>
            <input
              type="text"
              placeholder="Where are you going?"
              value={city}
              onChange={(event) => handleCityChange(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && handleSearch()}
              className="w-full text-sm text-gray-800 placeholder-gray-300 outline-none bg-transparent font-medium"
            />
          </div>
          {filtered.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl z-50 mt-1 overflow-hidden">
              {filtered.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setCity(suggestion);
                    setFiltered([]);
                  }}
                  className="w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
                >
                  <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-shrink-0">
          <div className="px-5 py-3.5">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Check-in</label>
            <input
              type="date"
              value={checkIn}
              min={defaultDates.today}
              onChange={(event) => {
                const nextCheckIn = event.target.value;
                setCheckIn(nextCheckIn);
                if (nextCheckIn >= checkOut) {
                  setCheckOut(getNextStayDate(nextCheckIn));
                }
              }}
              className="text-sm text-gray-800 outline-none bg-transparent font-medium cursor-pointer"
            />
          </div>
        </div>

        <div className="flex-shrink-0">
          <div className="px-5 py-3.5">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
              Check-out <span className="text-blue-500 normal-case font-bold">{nights}N</span>
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(event) => setCheckOut(event.target.value)}
              className="text-sm text-gray-800 outline-none bg-transparent font-medium cursor-pointer"
            />
          </div>
        </div>

        <div className="flex-shrink-0">
          <div className="px-5 py-3.5">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Guests</label>
            <input
              type="text"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
              className="text-sm text-gray-800 outline-none bg-transparent font-medium w-36"
            />
          </div>
        </div>

        <div className="flex items-center justify-center px-4 py-3">
          <button
            type="button"
            onClick={handleSearch}
            className="w-11 h-11 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-full flex items-center justify-center transition-all shadow-md hover:shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
