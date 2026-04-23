"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import HotelCard from "@/components/hotels/HotelCard";
import HotelFilters, { DEFAULT_FILTERS, type HotelFilterState } from "@/components/hotels/HotelFilters";
import HotelSearchBar from "@/components/hotels/HotelSearchBar";
import { formatStayDate, getStayNights } from "@/components/hotels/dateUtils";
import { getHotelSearchResults, type HotelSearchResult } from "@/data/hotelCatalog";

function applyFilters(hotels: HotelSearchResult[], filters: HotelFilterState) {
  return hotels.filter((hotel) => {
    if (filters.breakfastIncluded && !hotel.breakfastIncluded) return false;
    if (filters.budgetHotel && hotel.pricePerNight > 50) return false;
    if (filters.guestRating === "Excellent" && hotel.userRating < 9) return false;
    if (filters.guestRating === "Very good" && hotel.userRating < 8) return false;
    if (filters.guestRating === "Good" && hotel.userRating < 7) return false;
    if (filters.propertyClass.length > 0 && !filters.propertyClass.includes(hotel.starRating)) return false;
    if (filters.priceRange === "under50" && hotel.pricePerNight >= 50) return false;
    if (filters.priceRange === "50to100" && (hotel.pricePerNight < 50 || hotel.pricePerNight > 100)) return false;
    if (filters.priceRange === "100to150" && (hotel.pricePerNight < 100 || hotel.pricePerNight > 150)) return false;
    if (filters.priceRange === "150plus" && hotel.pricePerNight < 150) return false;
    return true;
  });
}

function sortHotels(hotels: HotelSearchResult[], sortBy: string) {
  const sortedHotels = [...hotels];

  if (sortBy === "Price: Low to High") {
    sortedHotels.sort((first, second) => first.pricePerNight - second.pricePerNight);
  } else if (sortBy === "Price: High to Low") {
    sortedHotels.sort((first, second) => second.pricePerNight - first.pricePerNight);
  } else if (sortBy === "Guest Rating") {
    sortedHotels.sort((first, second) => second.userRating - first.userRating);
  } else {
    sortedHotels.sort((first, second) => second.reviewCount - first.reviewCount);
  }

  return sortedHotels;
}

function SearchContent() {
  const searchParams = useSearchParams();
  const city = searchParams.get("city") ?? "Copenhagen";
  const checkIn = searchParams.get("checkIn") ?? "";
  const checkOut = searchParams.get("checkOut") ?? "";
  const rooms = Number(searchParams.get("rooms") ?? 1);
  const adults = Number(searchParams.get("adults") ?? 2);
  const nights = getStayNights(checkIn, checkOut);

  const [filters, setFilters] = useState<HotelFilterState>(DEFAULT_FILTERS);
  const [sortOpen, setSortOpen] = useState(false);

  const results = getHotelSearchResults(nights, adults, city);
  const filteredHotels = sortHotels(applyFilters(results, filters), filters.sortBy);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-5">
        <HotelSearchBar initialData={{ city, checkIn, checkOut, rooms, adults, children: 0 }} />

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">{filteredHotels.length * 25} search results for</p>
            <h1 className="text-xl font-bold text-gray-900">
              {city},{" "}
              {formatStayDate(checkIn, { day: "numeric", month: "short" })} - {formatStayDate(checkOut, { day: "numeric", month: "short" })},{" "}
              {adults} guest{adults > 1 ? "s" : ""}, {rooms} room{rooms > 1 ? "s" : ""}
            </h1>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setSortOpen((value) => !value)}
              className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-medium text-gray-700 hover:border-blue-300 transition-colors"
            >
              Sort by
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 w-44 overflow-hidden">
                {["Popularity", "Price: Low to High", "Price: High to Low", "Guest Rating"].map((sortBy) => (
                  <button
                    key={sortBy}
                    type="button"
                    onClick={() => {
                      setFilters((currentFilters) => ({ ...currentFilters, sortBy }));
                      setSortOpen(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    {sortBy}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-5 items-start">
          <aside className="w-56 flex-shrink-0">
            <HotelFilters
              city={city}
              checkIn={checkIn}
              checkOut={checkOut}
              adults={adults}
              rooms={rooms}
              filters={filters}
              onChange={setFilters}
            />
          </aside>

          <section className="flex-1 space-y-4">
            {filteredHotels.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <div className="text-4xl mb-3">No stays found</div>
                <h3 className="font-bold text-gray-700 mb-1">No hotels match your filters</h3>
                <p className="text-sm text-gray-400 mb-4">Try adjusting your search criteria.</p>
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              filteredHotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default function HotelsSearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <SearchContent />
    </Suspense>
  );
}
