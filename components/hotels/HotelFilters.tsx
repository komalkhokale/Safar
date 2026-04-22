// "use client";
// import { useState } from "react";

// export interface FilterState {
//   priceRange: [number, number];
//   starRatings: number[];
//   userRating: number;
//   amenities: string[];
//   propertyTypes: string[];
//   sortBy: string;
// }

// interface HotelFiltersProps {
//   filters: FilterState;
//   onChange: (filters: FilterState) => void;
// }

// const AMENITIES = [
//   "Free WiFi", "Swimming Pool", "Free Breakfast", "Parking",
//   "Gym", "Spa", "Restaurant", "Air Conditioning", "Room Service",
// ];

// const PROPERTY_TYPES = [
//   "Hotel", "Resort", "Villa", "Hostel", "Apartment", "Homestay",
// ];

// export default function HotelFilters({ filters, onChange }: HotelFiltersProps) {
//   const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

//   const toggle = (key: string) => setCollapsed((s) => ({ ...s, [key]: !s[key] }));

//   const toggleArray = (key: "starRatings" | "amenities" | "propertyTypes", value: any) => {
//     const arr = filters[key] as any[];
//     onChange({
//       ...filters,
//       [key]: arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value],
//     });
//   };

//   return (
//     <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
//       {/* Header */}
//       <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
//         <h3 className="font-bold text-gray-900">Filters</h3>
//         <button
//           onClick={() => onChange({
//             priceRange: [0, 20000],
//             starRatings: [],
//             userRating: 0,
//             amenities: [],
//             propertyTypes: [],
//             sortBy: "popularity",
//           })}
//           className="text-xs text-blue-500 font-semibold hover:underline"
//         >
//           Clear All
//         </button>
//       </div>

//       {/* Sort By */}
//       <FilterSection title="Sort By" collapsed={collapsed["sort"]} onToggle={() => toggle("sort")}>
//         {[
//           { value: "popularity", label: "Popularity" },
//           { value: "price_low", label: "Price: Low to High" },
//           { value: "price_high", label: "Price: High to Low" },
//           { value: "rating", label: "User Rating" },
//           { value: "stars", label: "Star Rating" },
//         ].map(({ value, label }) => (
//           <label key={value} className="flex items-center gap-2 py-1.5 cursor-pointer group">
//             <input
//               type="radio"
//               name="sortBy"
//               checked={filters.sortBy === value}
//               onChange={() => onChange({ ...filters, sortBy: value })}
//               className="accent-blue-600"
//             />
//             <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{label}</span>
//           </label>
//         ))}
//       </FilterSection>

//       {/* Price Range */}
//       <FilterSection title="Price Per Night" collapsed={collapsed["price"]} onToggle={() => toggle("price")}>
//         <div className="px-1">
//           <div className="flex items-center justify-between mb-2">
//             <span className="text-sm font-semibold text-blue-600">₹{filters.priceRange[0].toLocaleString()}</span>
//             <span className="text-sm font-semibold text-blue-600">₹{filters.priceRange[1].toLocaleString()}</span>
//           </div>
//           <input
//             type="range"
//             min={0}
//             max={20000}
//             step={500}
//             value={filters.priceRange[1]}
//             onChange={(e) => onChange({ ...filters, priceRange: [filters.priceRange[0], Number(e.target.value)] })}
//             className="w-full accent-blue-600"
//           />
//           <div className="flex gap-2 mt-3">
//             {[1000, 2500, 5000, 10000].map((p) => (
//               <button
//                 key={p}
//                 onClick={() => onChange({ ...filters, priceRange: [0, p] })}
//                 className={`flex-1 text-xs py-1.5 rounded-lg border font-medium transition-colors ${filters.priceRange[1] === p
//                     ? "bg-blue-600 border-blue-600 text-white"
//                     : "border-gray-200 text-gray-600 hover:border-blue-300"
//                   }`}
//               >
//                 ₹{p >= 1000 ? `${p / 1000}K` : p}
//               </button>
//             ))}
//           </div>
//         </div>
//       </FilterSection>

//       {/* Star Rating */}
//       <FilterSection title="Star Rating" collapsed={collapsed["stars"]} onToggle={() => toggle("stars")}>
//         <div className="flex flex-wrap gap-2">
//           {[5, 4, 3, 2, 1].map((star) => (
//             <button
//               key={star}
//               onClick={() => toggleArray("starRatings", star)}
//               className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border text-sm font-medium transition-colors ${filters.starRatings.includes(star)
//                   ? "bg-blue-600 border-blue-600 text-white"
//                   : "border-gray-200 text-gray-700 hover:border-blue-300"
//                 }`}
//             >
//               {star}
//               <svg className="w-3.5 h-3.5 text-yellow-400 fill-current" viewBox="0 0 20 20">
//                 <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//               </svg>
//             </button>
//           ))}
//         </div>
//       </FilterSection>

//       {/* User Rating */}
//       <FilterSection title="User Rating" collapsed={collapsed["user_rating"]} onToggle={() => toggle("user_rating")}>
//         {[
//           { value: 4.5, label: "Exceptional 4.5+" },
//           { value: 4.0, label: "Excellent 4.0+" },
//           { value: 3.5, label: "Very Good 3.5+" },
//           { value: 3.0, label: "Good 3.0+" },
//         ].map(({ value, label }) => (
//           <label key={value} className="flex items-center gap-2 py-1.5 cursor-pointer group">
//             <input
//               type="radio"
//               name="userRating"
//               checked={filters.userRating === value}
//               onChange={() => onChange({ ...filters, userRating: value })}
//               className="accent-blue-600"
//             />
//             <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{label}</span>
//           </label>
//         ))}
//       </FilterSection>

//       {/* Property Type */}
//       <FilterSection title="Property Type" collapsed={collapsed["proptype"]} onToggle={() => toggle("proptype")}>
//         <div className="space-y-1">
//           {PROPERTY_TYPES.map((type) => (
//             <label key={type} className="flex items-center gap-2 py-1 cursor-pointer group">
//               <input
//                 type="checkbox"
//                 checked={filters.propertyTypes.includes(type)}
//                 onChange={() => toggleArray("propertyTypes", type)}
//                 className="accent-blue-600 rounded"
//               />
//               <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{type}</span>
//             </label>
//           ))}
//         </div>
//       </FilterSection>

//       {/* Amenities */}
//       <FilterSection title="Amenities" collapsed={collapsed["amenities"]} onToggle={() => toggle("amenities")}>
//         <div className="space-y-1">
//           {AMENITIES.map((amenity) => (
//             <label key={amenity} className="flex items-center gap-2 py-1 cursor-pointer group">
//               <input
//                 type="checkbox"
//                 checked={filters.amenities.includes(amenity)}
//                 onChange={() => toggleArray("amenities", amenity)}
//                 className="accent-blue-600 rounded"
//               />
//               <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{amenity}</span>
//             </label>
//           ))}
//         </div>
//       </FilterSection>
//     </div>
//   );
// }

// function FilterSection({
//   title,
//   children,
//   collapsed,
//   onToggle,
// }: {
//   title: string;
//   children: React.ReactNode;
//   collapsed?: boolean;
//   onToggle: () => void;
// }) {
//   return (
//     <div className="border-b border-gray-100 last:border-0">
//       <button
//         onClick={onToggle}
//         className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
//       >
//         <span className="text-sm font-semibold text-gray-800">{title}</span>
//         <svg
//           className={`w-4 h-4 text-gray-400 transition-transform ${collapsed ? "" : "rotate-180"}`}
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//         </svg>
//       </button>
//       {!collapsed && <div className="px-4 pb-4">{children}</div>}
//     </div>
//   );
// }


"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export interface HotelFilterState {
  // Popular filters
  budgetHotel: boolean;
  breakfastIncluded: boolean;
  freeAirportShuttle: boolean;
  hostelBackpacker: boolean;
  // Price
  priceRange: "" | "under50" | "50to100" | "100to150" | "150plus";
  // Guest rating
  guestRating: "Any" | "Excellent" | "Very good" | "Good";
  // Stars
  propertyClass: number[];
  // Sort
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
  // Search context (to show "Your search" box)
  city: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  rooms: number;
  // Filter state
  filters: HotelFilterState;
  onChange: (filters: HotelFilterState) => void;
}

export default function HotelFilters({
  city, checkIn, checkOut, adults, rooms, filters, onChange,
}: HotelFiltersProps) {
  const router = useRouter();

  const toggle = (key: keyof HotelFilterState) =>
    onChange({ ...filters, [key]: !filters[key as keyof HotelFilterState] });

  const toggleClass = (n: number) => {
    const arr = filters.propertyClass;
    onChange({ ...filters, propertyClass: arr.includes(n) ? arr.filter(x => x !== n) : [...arr, n] });
  };

  const formatDate = (d: string) =>
    d ? new Date(d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : "Add date";

  return (
    <div className="space-y-4">

      {/* ── Your Search ── */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3">
        <h3 className="font-bold text-gray-900 text-sm">Your search</h3>

        {/* Destination */}
        <div>
          <p className="text-xs text-gray-400 mb-1">Destination</p>
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
            <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span className="text-xs text-gray-700 font-medium truncate">{city}</span>
          </div>
        </div>

        {/* Check-in */}
        <div>
          <p className="text-xs text-gray-400 mb-1">Check-in date</p>
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
            <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-700">{formatDate(checkIn)}</span>
          </div>
        </div>

        {/* Check-out */}
        <div>
          <p className="text-xs text-gray-400 mb-1">Check-out date</p>
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
            <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-700">{formatDate(checkOut)}</span>
          </div>
        </div>

        {/* Guests */}
        <div>
          <p className="text-xs text-gray-400 mb-1">Guests</p>
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
            <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs text-gray-700">{adults} adults, {rooms} room</span>
          </div>
        </div>

        <button
          onClick={() => router.push(`/hotels/search?city=${city}&checkIn=${checkIn}&checkOut=${checkOut}&rooms=${rooms}&adults=${adults}&children=0`)}
          className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white py-2.5 rounded-xl text-sm font-bold transition-all"
        >
          Search
        </button>
      </div>

      {/* ── Popular Filters ── */}
      <FilterCard title="Popular filters">
        <div className="space-y-2">
          {[
            { key: "budgetHotel", label: "Budget hotel" },
            { key: "breakfastIncluded", label: "Breakfast included" },
            { key: "freeAirportShuttle", label: "Free airport shuttle" },
            { key: "hostelBackpacker", label: "Hostel/Backpacker" },
          ].map(({ key, label }) => (
            <CheckRow
              key={key}
              label={label}
              checked={(filters as any)[key]}
              onChange={() => toggle(key as keyof HotelFilterState)}
            />
          ))}
        </div>
      </FilterCard>

      {/* ── Price Per Night ── */}
      <FilterCard title="Price per night">
        <div className="space-y-2">
          {[
            { key: "under50", label: "Less than $50" },
            { key: "50to100", label: "$50 to $100" },
            { key: "100to150", label: "$100 to $150" },
            { key: "150plus", label: "$150 and more" },
          ].map(({ key, label }) => (
            <RadioRow
              key={key}
              name="price"
              label={label}
              checked={filters.priceRange === key}
              onChange={() => onChange({ ...filters, priceRange: filters.priceRange === key ? "" : key as any })}
            />
          ))}
        </div>
      </FilterCard>

      {/* ── Guest Rating ── */}
      <FilterCard title="Guest rating">
        <div className="space-y-2">
          {(["Any", "Excellent", "Very good", "Good"] as const).map(r => (
            <RadioRow
              key={r}
              name="rating"
              label={r}
              checked={filters.guestRating === r}
              onChange={() => onChange({ ...filters, guestRating: r })}
            />
          ))}
        </div>
      </FilterCard>

      {/* ── Property Class ── */}
      <FilterCard title="Property class">
        <div className="flex gap-1.5 flex-wrap">
          {[1, 2, 3, 4, 5].map(n => (
            <button
              key={n}
              onClick={() => toggleClass(n)}
              className={`flex items-center gap-0.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-all ${filters.propertyClass.includes(n)
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "border-gray-200 text-gray-600 hover:border-blue-300"
                }`}
            >
              {n}
              <svg className={`w-3 h-3 fill-current ${filters.propertyClass.includes(n) ? "text-yellow-300" : "text-yellow-400"}`} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </button>
          ))}
        </div>
      </FilterCard>

    </div>
  );
}

// ── Reusable sub-components ──────────────────────────────────────────────────

function FilterCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4">
      <h3 className="font-bold text-gray-900 text-sm mb-3">{title}</h3>
      {children}
    </div>
  );
}

function CheckRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <input type="checkbox" checked={checked} onChange={onChange}
        className="w-3.5 h-3.5 accent-blue-600 rounded" />
      <span className={`text-xs transition-colors ${checked ? "text-blue-600 font-semibold" : "text-gray-700 group-hover:text-blue-500"}`}>
        {label}
      </span>
    </label>
  );
}

function RadioRow({ name, label, checked, onChange }: { name: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <input type="radio" name={name} checked={checked} onChange={onChange}
        className="w-3.5 h-3.5 accent-blue-600" />
      <span className={`text-xs transition-colors ${checked ? "text-blue-600 font-semibold" : "text-gray-700 group-hover:text-blue-500"}`}>
        {label}
      </span>
    </label>
  );
}