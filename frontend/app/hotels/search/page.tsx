"use client";

import { useState, useEffect, Suspense, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import HotelCard from "@/components/hotel/HotelCard";
import HotelFilters from "@/components/hotel/HotelFilters";
import HotelSearchBar from "@/components/hotel/HotelSearchBar";
import { calculateNights } from "@/data/hotelCatalog";
import { searchFallbackHotels } from "@/data/hotelFallbackCatalog";
import { SearchFilters } from "@/data/hotelTypes";
import { LiaHotelSolid } from "react-icons/lia";
import { searchHotels } from "@/src/api";

type HotelRoom = {
  id: string;
  pricePerNight: number;
  maxOccupancy: number;
};

type HotelResult = {
  id: string;
  name: string;
  city: string;
  address: string;
  starRating: number;
  rating?: number;
  reviewCount?: number;
  pricePerNight?: number;
  amenities: string[];
  images: string[];
  rooms?: HotelRoom[];
};

type SortOption = {
  value: string;
  label: string;
};

const SORT_OPTIONS: SortOption[] = [
  { value: "recommended", label: "Popularity" },
  { value: "price-asc", label: "Price (Low to High)" },
  { value: "price-desc", label: "Price (High to Low)" },
  { value: "rating", label: "User Rating (Highest)" },
  { value: "best-value", label: "Lowest Price & Best Rated" },
];

const DEFAULT_FILTERS: SearchFilters = {
  priceRange: [0, 100000],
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
  const sortTabsRef = useRef<HTMLDivElement>(null);
  const destination = searchParams.get("destination") || searchParams.get("city") || "";
  const checkIn = searchParams.get("checkIn") || searchParams.get("checkin") || "";
  const checkOut = searchParams.get("checkOut") || searchParams.get("checkout") || "";
  const guests = Number(searchParams.get("guests") || 2);
  const rooms = Number(searchParams.get("rooms") || 1);
  const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 1;

  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState("recommended");
  const [allHotels, setAllHotels] = useState<HotelResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const hotelSearchQuery = new URLSearchParams({
    destination,
    city: destination,
    checkIn,
    checkOut,
    guests: String(guests),
    rooms: String(rooms),
  }).toString();

  useEffect(() => {
    let active = true;

    const loadHotels = async () => {
      setLoading(true);
      setError("");

      try {
        const results = await searchHotels<HotelResult[]>(hotelSearchQuery);
        if (!active) return;
        setAllHotels(
          results.length > 0
            ? results
            : searchFallbackHotels({ destination, guests, rooms })
        );
      } catch (err) {
        if (!active) return;
        const fallbackHotels = searchFallbackHotels({ destination, guests, rooms });
        setAllHotels(fallbackHotels);
        setError(
          fallbackHotels.length > 0
            ? ""
            : err instanceof Error
              ? err.message
              : "Failed to load hotels."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadHotels();

    return () => {
      active = false;
    };
  }, [hotelSearchQuery]);

  const getHotelPrice = (hotel: HotelResult) => {
    const roomPrices = (hotel.rooms ?? [])
      .map((room) => room.pricePerNight)
      .filter((price) => Number.isFinite(price));

    return roomPrices.length ? Math.min(...roomPrices) : hotel.pricePerNight ?? 0;
  };

  const getHotelRating = (hotel: HotelResult) => hotel.rating ?? hotel.starRating ?? 0;

  const scrollSortTabs = (direction: "left" | "right") => {
    sortTabsRef.current?.scrollBy({
      left: direction === "left" ? -260 : 260,
      behavior: "smooth",
    });
  };

  const displayedHotels = allHotels
    .filter((hotel) => {
      const basePrice = getHotelPrice(hotel);
      const matchesPrice = basePrice >= filters.priceRange[0] && basePrice <= filters.priceRange[1];
      return matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") {
        return getHotelPrice(a) - getHotelPrice(b);
      }

      if (sortBy === "price-desc") {
        return getHotelPrice(b) - getHotelPrice(a);
      }

      if (sortBy === "rating") {
        return getHotelRating(b) - getHotelRating(a);
      }

      if (sortBy === "best-value") {
        return getHotelPrice(a) - getHotelPrice(b) || getHotelRating(b) - getHotelRating(a);
      }

      return 0;
    });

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
      <div className="bg-white border-b border-gray-200 py-6 px-4">
        <div className="max-w-5xl mx-auto px-3 sm:px-6">
          <HotelSearchBar
            variant="hero"
            initialDestination={destination}
            initialCheckIn={checkIn}
            initialCheckOut={checkOut}
            initialGuests={guests}
            initialRooms={rooms}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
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
          <HotelFilters filters={filters} onChange={setFilters} totalResults={displayedHotels.length} />

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-500">
                {loading ? "Loading properties..." : `${displayedHotels.length} properties found`}
              </p>
            </div>

            <div className="mb-4 flex items-center overflow-hidden rounded-sm border border-gray-100 bg-white shadow-sm">
              <button
                type="button"
                aria-label="Scroll sort options left"
                onClick={() => scrollSortTabs("left")}
                className="flex h-12 w-10 shrink-0 items-center justify-center text-xl font-semibold text-gray-700 hover:text-blue-600"
              >
                &lt;
              </button>
              <div
                ref={sortTabsRef}
                className="no-scrollbar flex flex-1 items-center overflow-x-auto whitespace-nowrap scroll-smooth"
              >
                {SORT_OPTIONS.map((option, index) => (
                  <div key={option.value} className="flex shrink-0 items-center">
                    <button
                      type="button"
                      onClick={() => setSortBy(option.value)}
                      className={`px-7 py-4 text-sm font-medium transition-colors ${
                        sortBy === option.value
                          ? "text-blue-600"
                          : "text-gray-700 hover:text-blue-600"
                      }`}
                    >
                      {option.label}
                    </button>
                    {index < SORT_OPTIONS.length - 1 ? (
                      <span aria-hidden="true" className="h-5 w-px bg-gray-200" />
                    ) : null}
                  </div>
                ))}
              </div>
              <button
                type="button"
                aria-label="Scroll sort options right"
                onClick={() => scrollSortTabs("right")}
                className="flex h-12 w-10 shrink-0 items-center justify-center text-xl font-semibold text-gray-700 hover:text-blue-600"
              >
                &gt;
              </button>
            </div>

            <div className="space-y-4">
              {error ? (
                <div className="text-sm text-red-500 py-8">{error}</div>
              ) : loading ? (
                <div className="text-sm text-gray-500 py-8">Loading hotels...</div>
              ) : displayedHotels.length === 0 ? (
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
