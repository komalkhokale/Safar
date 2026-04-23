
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
// ── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_HOTELS: Hotel[] = [
  {
    id: "1", name: "Hotel Nørrebro", location: "0.4 km from city centre", city: "Copenhagen",
    starRating: 3, userRating: 9.6, ratingLabel: "Excellent", reviewCount: 1400,
    pricePerNight: 36, nights: 5, totalGuests: 2, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600",
    roomType: "Comfort room", bedInfo: "1x king size bed", bathrooms: "1x bathroom",
    distanceFromCenter: "0.4 km from city centre", tags: ["after deal", "popular"],
    amenityTags: [], breakfastIncluded: true, freeCancellation: true,
  },
  {
    id: "2", name: "Hotel Mitte", location: "1.7 km from city centre", city: "Copenhagen",
    starRating: 4, userRating: 9.2, ratingLabel: "Very good", reviewCount: 800,
    pricePerNight: 90, nights: 5, totalGuests: 2, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600",
    roomType: "Standard room", bedInfo: "1x queen size bed", bathrooms: "1x bathroom",
    distanceFromCenter: "1.7 km from city centre", tags: ["after deal"],
    amenityTags: [], breakfastIncluded: false, freeCancellation: true,
  },
  {
    id: "3", name: "Hotel ZOO Copenhagen", location: "2.0 km from city centre", city: "Copenhagen",
    starRating: 4, userRating: 8.0, ratingLabel: "Good", reviewCount: 1200,
    pricePerNight: 44, nights: 3, totalGuests: 2, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
    roomType: "Premium room", bedInfo: "1x king size bed", bathrooms: "1x bathroom",
    distanceFromCenter: "2.0 km from city centre", tags: ["popular"],
    amenityTags: [], breakfastIncluded: false, freeCancellation: false,
  },
  {
    id: "4", name: "Hotel Bonduel", location: "3.1 km from city centre", city: "Copenhagen",
    starRating: 2, userRating: 6.3, ratingLabel: "Average", reviewCount: 950,
    pricePerNight: 12, nights: 5, totalGuests: 2, image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600",
    roomType: "Comfort room", bedInfo: "1x king size bed", bathrooms: "1x bathroom",
    distanceFromCenter: "3.1 km from city centre", tags: ["after deal", "popular"],
    amenityTags: [], breakfastIncluded: false, freeCancellation: false,
  },
];

// ── Rating color ─────────────────────────────────────────────────────────────
function getRatingColor(r: number) {
  if (r >= 9) return "bg-blue-500";
  if (r >= 8) return "bg-lime-500";
  if (r >= 7) return "bg-yellow-400";
  return "bg-orange-400";
}

// ── Hotel Card ───────────────────────────────────────────────────────────────
function HotelResultCard({ hotel }: { hotel: Hotel }) {
  const router = useRouter();
  const totalPrice = hotel.pricePerNight * hotel.nights;
  const ratingColor = getRatingColor(hotel.userRating);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-200 flex">
      {/* Image */}
      <div className="w-52 flex-shrink-0 overflow-hidden">
        <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
      </div>

      {/* Content */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {/* Name + distance */}
            <div className="flex items-start gap-2 mb-0.5">
              <h3 className="font-bold text-gray-900 text-base hover:text-blue-600 cursor-pointer transition-colors"
                onClick={() => router.push(`/hotels/${hotel.id}`)}>
                {hotel.name}
              </h3>
            </div>
            <p className="text-xs text-gray-400 mb-2">{hotel.location}</p>

            {/* Room info */}
            <p className="text-sm font-semibold text-gray-700 mb-1">{hotel.roomType}</p>
            <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M8 6v12M16 6v12" />
                </svg>
                {hotel.bedInfo}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {hotel.bathrooms}
              </span>
            </div>

            {/* Perks */}
            <div className="flex flex-wrap gap-1.5">
              {hotel.freeCancellation && (
                <span className="text-xs text-blue-600 font-medium">Free cancellation</span>
              )}
              {hotel.breakfastIncluded && (
                <span className="text-xs text-blue-600 font-medium">· Breakfast included</span>
              )}
            </div>

            {/* Tags */}
            {hotel.tags.length > 0 && (
              <div className="flex gap-1.5 mt-2">
                {hotel.tags.map(tag => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full border border-gray-200">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right: Rating + Price */}
          <div className="flex flex-col items-end gap-3 flex-shrink-0">
            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="text-right">
                <div className="text-sm font-bold text-gray-800">{hotel.ratingLabel}</div>
                <div className="text-xs text-gray-400">{hotel.reviewCount.toLocaleString()} reviews</div>
              </div>
              <div className={`${ratingColor} text-white font-extrabold text-sm w-9 h-9 rounded-lg flex items-center justify-center`}>
                {hotel.userRating}
              </div>
            </div>

            {/* Price */}
            <div className="text-right">
              <div className="text-2xl font-extrabold text-gray-900">${totalPrice}</div>
              <div className="text-xs text-gray-400">{hotel.nights} nights, {hotel.totalGuests} guests</div>
            </div>

            {/* Book Button */}
            <button
              onClick={() => router.push(`/hotels/${hotel.id}`)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap">
              See booking options
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Left Sidebar ─────────────────────────────────────────────────────────────
interface Filters {
  budgetHotel: boolean;
  breakfastIncluded: boolean;
  freeAirportShuttle: boolean;
  hostelBackpacker: boolean;
  priceRange: string;
  guestRating: string;
  propertyClass: number[];
  sortBy: string;
}

function LeftSidebar({ city, checkIn, checkOut, guests, filters, onChange }:
  { city: string; checkIn: string; checkOut: string; guests: string; filters: Filters; onChange: (f: Filters) => void }) {
  const router = useRouter();
  const [localCity, setLocalCity] = useState(city);

  const toggle = (key: keyof Filters) => onChange({ ...filters, [key]: !filters[key as keyof Filters] });
  const toggleClass = (n: number) => {
    const arr = filters.propertyClass;
    onChange({ ...filters, propertyClass: arr.includes(n) ? arr.filter(x => x !== n) : [...arr, n] });
  };

  return (
    <div className="w-56 flex-shrink-0 space-y-5">
      {/* Your Search */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3">
        <h3 className="font-bold text-gray-900 text-sm">Your search</h3>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Destination</label>
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span className="text-xs text-gray-700 font-medium">{city}</span>
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Check-in date</label>
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-700">{checkIn ? new Date(checkIn).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : "Add date"}</span>
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Check-out date</label>
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-700">{checkOut ? new Date(checkOut).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : "Add date"}</span>
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Guests</label>
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs text-gray-700">{guests}</span>
          </div>
        </div>

        <button
          onClick={() => router.push(`/hotels/search?city=${city}&checkIn=${checkIn}&checkOut=${checkOut}&rooms=1&adults=2&children=0`)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-sm font-bold transition-colors">
          Search
        </button>
      </div>

      {/* Popular Filters */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4">
        <h3 className="font-bold text-gray-900 text-sm mb-3">Popular filters</h3>
        <div className="space-y-2">
          {[
            { key: "budgetHotel", label: "Budget hotel" },
            { key: "breakfastIncluded", label: "Breakfast included" },
            { key: "freeAirportShuttle", label: "Free airport shuttle" },
            { key: "hostelBackpacker", label: "Hostel/Backpacker" },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="checkbox" checked={(filters as any)[key]}
                onChange={() => toggle(key as keyof Filters)}
                className="w-3.5 h-3.5 accent-blue-600 rounded" />
              <span className="text-xs text-gray-700 group-hover:text-blue-600 transition-colors">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price per night */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4">
        <h3 className="font-bold text-gray-900 text-sm mb-3">Price per night</h3>
        <div className="space-y-2">
          {[
            { key: "under50", label: "Less than $50" },
            { key: "50to100", label: "$50 to $100" },
            { key: "100to150", label: "$100 to $150" },
            { key: "150plus", label: "$150 and more" },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="radio" name="price" checked={filters.priceRange === key}
                onChange={() => onChange({ ...filters, priceRange: key })}
                className="w-3.5 h-3.5 accent-blue-600" />
              <span className="text-xs text-gray-700 group-hover:text-blue-600 transition-colors">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Guest rating */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4">
        <h3 className="font-bold text-gray-900 text-sm mb-3">Guest rating</h3>
        <div className="space-y-2">
          {["Any", "Excellent", "Very good", "Good"].map(r => (
            <label key={r} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="radio" name="rating" checked={filters.guestRating === r}
                onChange={() => onChange({ ...filters, guestRating: r })}
                className="w-3.5 h-3.5 accent-blue-600" />
              <span className="text-xs text-gray-700 group-hover:text-blue-600 transition-colors">{r}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Property class */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4">
        <h3 className="font-bold text-gray-900 text-sm mb-3">Property class</h3>
        <div className="flex gap-1.5 flex-wrap">
          {[1, 2, 3, 4, 5].map(n => (
            <button key={n} onClick={() => toggleClass(n)}
              className={`flex items-center gap-0.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all ${filters.propertyClass.includes(n) ? "bg-blue-600 border-blue-600 text-white" : "border-gray-200 text-gray-600 hover:border-blue-300"}`}>
              {n}
              <svg className={`w-3 h-3 fill-current ${filters.propertyClass.includes(n) ? "text-yellow-300" : "text-yellow-400"}`} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main Search Page ─────────────────────────────────────────────────────────
function SearchContent() {
  const searchParams = useSearchParams();
  const city = searchParams.get("city") || "Copenhagen";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const rooms = Number(searchParams.get("rooms") || 1);
  const adults = Number(searchParams.get("adults") || 2);

  const nights = checkIn && checkOut
    ? Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000))
    : 5;

  const [filters, setFilters] = useState<Filters>({
    budgetHotel: false, breakfastIncluded: false, freeAirportShuttle: false,
    hostelBackpacker: false, priceRange: "", guestRating: "Any",
    propertyClass: [], sortBy: "popularity",
  });
  const [sortOpen, setSortOpen] = useState(false);

  // Apply filters
  let hotels = MOCK_HOTELS.filter(h => {
    if (filters.breakfastIncluded && !h.breakfastIncluded) return false;
    if (filters.budgetHotel && h.pricePerNight > 50) return false;
    if (filters.guestRating === "Excellent" && h.userRating < 9) return false;
    if (filters.guestRating === "Very good" && h.userRating < 8) return false;
    if (filters.guestRating === "Good" && h.userRating < 7) return false;
    if (filters.propertyClass.length > 0 && !filters.propertyClass.includes(h.starRating)) return false;
    if (filters.priceRange === "under50" && h.pricePerNight >= 50) return false;
    if (filters.priceRange === "50to100" && (h.pricePerNight < 50 || h.pricePerNight > 100)) return false;
    if (filters.priceRange === "100to150" && (h.pricePerNight < 100 || h.pricePerNight > 150)) return false;
    if (filters.priceRange === "150plus" && h.pricePerNight < 150) return false;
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
