"use client";
// ============================================================
// app/hotels/search/page.tsx  — Search results page (Image 3)
// ============================================================

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import HotelCard from "@/components/hotel/HotelCard";
import HotelFilters from "@/components/hotel/HotelFilters";
import HotelSearchBar from "@/components/hotel/HotelSearchBar";
import { searchHotels } from "@/data/hotelData";
import { calculateNights } from "@/data/hotelCatalog";
import { Hotel, SearchFilters } from "@/data/hotelTypes";
import { LiaHotelSolid } from "react-icons/lia";

const DEFAULT_FILTERS: SearchFilters = {
  priceRange: [0, 9999],
  guestRating: "Any",
  propertyClass: [],
  amenities: [],
  breakfastIncluded: false,
  freeCancellation: false,
  freeAirportShuttle: false,
};

function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const destination = searchParams.get("destination") || "";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = Number(searchParams.get("guests") || 2);
  const rooms = Number(searchParams.get("rooms") || 1);

  const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 1;

  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState("recommended");
  const [allHotels, setAllHotels] = useState<Hotel[]>([]);
  const [displayedHotels, setDisplayedHotels] = useState<Hotel[]>([]);

  // Load hotels
  useEffect(() => {
    const results = searchHotels(destination);
    setAllHotels(results);
  }, [destination]);

  // Apply filters + sorting
  useEffect(() => {
    let results = searchHotels(destination, {
      priceMin: filters.priceRange[0],
      priceMax: filters.priceRange[1],
      guestRating: filters.guestRating,
      breakfastIncluded: filters.breakfastIncluded,
      freeCancellation: filters.freeCancellation,
    });

    // Sort
    if (sortBy === "price-asc") results = [...results].sort((a, b) => a.pricePerNight - b.pricePerNight);
    else if (sortBy === "price-desc") results = [...results].sort((a, b) => b.pricePerNight - a.pricePerNight);
    else if (sortBy === "rating") results = [...results].sort((a, b) => b.rating - a.rating);

    setDisplayedHotels(results);
  }, [destination, filters, sortBy]);

  // Format header text like "Copenhagen, Dec 9-12, 2 guests, 1 room"
  const headerText = [
    destination,
    checkIn && checkOut
      ? `${new Date(checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${new Date(checkOut).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
      : "",
    `${guests} guest${guests > 1 ? "s" : ""}`,
    `${rooms} room${rooms > 1 ? "s" : ""}`,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="min-h-screen bg-gray-50 mt-18">
      {/* Top search bar */}
      <div className="bg-white border-b border-gray-200 py-3 px-4">
        <div className="max-w-7xl mt-3 border rounded-xl border-gray-200 mx-auto">
          <HotelSearchBar
            variant="compact"
            initialDestination={destination}
            initialCheckIn={checkIn}
            initialCheckOut={checkOut}
            initialGuests={guests}
            initialRooms={rooms}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Back button + header */}
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => router.back()} className="text-gray-500 hover:text-gray-800">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <p className="text-xs text-gray-500">{displayedHotels.length} search results for</p>
            <h1 className="font-bold text-gray-900">{headerText}</h1>
          </div>
        </div>

        <div className="flex gap-5">
          {/* Sidebar filters */}
          <HotelFilters
            filters={filters}
            onChange={setFilters}
            totalResults={displayedHotels.length}
          />

          {/* Results */}
          <div className="flex-1 min-w-0">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-500">
                {displayedHotels.length} properties found
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Sort by</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Guest Rating</option>
                </select>
              </div>
            </div>

            {/* Hotel cards */}
            <div className="space-y-4">
              {displayedHotels.length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <div className="text-4xl mb-3 flex items-center justify-center"><LiaHotelSolid className="text-center"/></div>
                  <p className="font-semibold">No hotels found</p>
                  <p className="text-sm mt-1">Try a different destination or adjust your filters.</p>
                  <Link href="/hotels" className="mt-4 inline-block text-blue-600 hover:underline text-sm">
                    Back to Hotels
                  </Link>
                </div>
              ) : (
                displayedHotels.map((hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    nights={nights}
                    guests={guests}
                    checkIn={checkIn}
                    checkOut={checkOut}
                    variant="search"
                  />
                ))
              )}
            </div>

            {/* Pagination placeholder */}
            {displayedHotels.length > 0 && (
              <div className="flex justify-center gap-1 mt-8">
                {[1, 2, 3, 4, "...", 25].map((page, i) => (
                  <button
                    key={i}
                    className={`w-8 h-8 rounded text-sm font-medium transition-colors ${page === 1
                        ? "bg-blue-600 text-white"
                        : "text-gray-600 hover:bg-gray-100"
                      }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HotelSearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    }>
      <SearchResults />
    </Suspense>
  );
}