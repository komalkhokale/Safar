// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// interface SearchData {
//   city: string;
//   checkIn: string;
//   checkOut: string;
//   rooms: number;
//   adults: number;
//   children: number;
// }

// export default function HotelSearchBar({ initialData }: { initialData?: Partial<SearchData> }) {
//   const router = useRouter();
//   const today = new Date().toISOString().split("T")[0];
//   const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

//   const [search, setSearch] = useState<SearchData>({
//     city: initialData?.city || "",
//     checkIn: initialData?.checkIn || today,
//     checkOut: initialData?.checkOut || tomorrow,
//     rooms: initialData?.rooms || 1,
//     adults: initialData?.adults || 2,
//     children: initialData?.children || 0,
//   });

//   const [showGuests, setShowGuests] = useState(false);
//   const [citySuggestions] = useState([
//     "Mumbai", "Delhi", "Goa", "Jaipur", "Bangalore",
//     "Chennai", "Kolkata", "Hyderabad", "Agra", "Udaipur",
//   ]);
//   const [filteredCities, setFilteredCities] = useState<string[]>([]);

//   const handleCityInput = (val: string) => {
//     setSearch((s) => ({ ...s, city: val }));
//     setFilteredCities(
//       val.length > 0
//         ? citySuggestions.filter((c) => c.toLowerCase().startsWith(val.toLowerCase()))
//         : []
//     );
//   };

//   const handleSearch = () => {
//     if (!search.city) return alert("Please enter a city");
//     const params = new URLSearchParams({
//       city: search.city,
//       checkIn: search.checkIn,
//       checkOut: search.checkOut,
//       rooms: String(search.rooms),
//       adults: String(search.adults),
//       children: String(search.children),
//     });
//     router.push(`/hotels/search?${params.toString()}`);
//   };

//   const nights =
//     Math.max(
//       1,
//       Math.round(
//         (new Date(search.checkOut).getTime() - new Date(search.checkIn).getTime()) /
//         86400000
//       )
//     );

//   return (
//     <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 w-full max-w-5xl mx-auto border border-gray-100">
//       <div className="flex flex-col md:flex-row gap-3 items-end">

//         {/* City Input */}
//         <div className="relative flex-1 min-w-0">
//           <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
//             City, Hotel or Area
//           </label>
//           <div className="relative">
//             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//               </svg>
//             </span>
//             <input
//               type="text"
//               placeholder="Where are you going?"
//               value={search.city}
//               onChange={(e) => handleCityInput(e.target.value)}
//               className="w-full pl-9 pr-3 py-3 border-2 border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-500 transition-colors"
//             />
//             {filteredCities.length > 0 && (
//               <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg z-50 mt-1 overflow-hidden">
//                 {filteredCities.map((city) => (
//                   <button
//                     key={city}
//                     onClick={() => { setSearch((s) => ({ ...s, city })); setFilteredCities([]); }}
//                     className="w-full text-left px-4 py-2.5 hover:bg-blue-50 text-sm flex items-center gap-2 transition-colors"
//                   >
//                     <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                     </svg>
//                     {city}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Check-In */}
//         <div className="flex-shrink-0">
//           <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
//             Check-In
//           </label>
//           <input
//             type="date"
//             min={today}
//             value={search.checkIn}
//             onChange={(e) => {
//               setSearch((s) => ({
//                 ...s,
//                 checkIn: e.target.value,
//                 checkOut: e.target.value >= s.checkOut ?
//                   new Date(new Date(e.target.value).getTime() + 86400000).toISOString().split("T")[0]
//                   : s.checkOut
//               }));
//             }}
//             className="px-3 py-3 border-2 border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
//           />
//         </div>

//         {/* Check-Out */}
//         <div className="flex-shrink-0">
//           <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
//             Check-Out <span className="text-blue-500 font-bold ml-1">{nights}N</span>
//           </label>
//           <input
//             type="date"
//             min={search.checkIn}
//             value={search.checkOut}
//             onChange={(e) => setSearch((s) => ({ ...s, checkOut: e.target.value }))}
//             className="px-3 py-3 border-2 border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
//           />
//         </div>

//         {/* Guests */}
//         <div className="relative flex-shrink-0">
//           <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
//             Rooms & Guests
//           </label>
//           <button
//             onClick={() => setShowGuests(!showGuests)}
//             className="px-3 py-3 border-2 border-gray-200 rounded-xl text-sm font-medium focus:outline-none hover:border-blue-500 transition-colors whitespace-nowrap flex items-center gap-2"
//           >
//             <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
//             </svg>
//             {search.rooms}R · {search.adults}A · {search.children}C
//           </button>

//           {showGuests && (
//             <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-4 w-64">
//               {[
//                 { label: "Rooms", key: "rooms", min: 1, max: 9 },
//                 { label: "Adults", key: "adults", min: 1, max: 9 },
//                 { label: "Children (0-12)", key: "children", min: 0, max: 6 },
//               ].map(({ label, key, min, max }) => (
//                 <div key={key} className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
//                   <span className="text-sm font-medium text-gray-700">{label}</span>
//                   <div className="flex items-center gap-3">
//                     <button
//                       onClick={() => setSearch((s) => ({ ...s, [key]: Math.max(min, (s as any)[key] - 1) }))}
//                       className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-600 hover:border-blue-500 hover:text-blue-500 transition-colors font-bold"
//                     >−</button>
//                     <span className="w-6 text-center text-sm font-semibold">{(search as any)[key]}</span>
//                     <button
//                       onClick={() => setSearch((s) => ({ ...s, [key]: Math.min(max, (s as any)[key] + 1) }))}
//                       className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-600 hover:border-blue-500 hover:text-blue-500 transition-colors font-bold"
//                     >+</button>
//                   </div>
//                 </div>
//               ))}
//               <button
//                 onClick={() => setShowGuests(false)}
//                 className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
//               >
//                 Apply
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Search Button */}
//         <button
//           onClick={handleSearch}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-colors shadow-md hover:shadow-lg flex items-center gap-2 flex-shrink-0"
//         >
//           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//           </svg>
//           Search
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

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
  "Mumbai", "Delhi", "Goa", "Jaipur", "Bangalore",
  "Copenhagen", "London", "Barcelona", "Lisbon", "Stockholm",
];

export default function HotelSearchBar({ initialData }: HotelSearchBarProps) {
  const router = useRouter();
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [city, setCity] = useState(initialData?.city || "");
  const [checkIn, setCheckIn] = useState(initialData?.checkIn || today);
  const [checkOut, setCheckOut] = useState(initialData?.checkOut || tomorrow);
  const [guests, setGuests] = useState(`${initialData?.adults ?? 2} adults, ${initialData?.rooms ?? 1} room`);
  const [filtered, setFiltered] = useState<string[]>([]);

  const nights = checkIn && checkOut
    ? Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000))
    : 1;

  const handleCityChange = (val: string) => {
    setCity(val);
    setFiltered(val.length > 0
      ? CITY_SUGGESTIONS.filter(s => s.toLowerCase().includes(val.toLowerCase()))
      : []);
  };

  const handleSearch = () => {
    if (!city.trim()) return;
    router.push(`/hotels/search?city=${encodeURIComponent(city)}&checkIn=${checkIn}&checkOut=${checkOut}&rooms=1&adults=2&children=0`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-visible">
      <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-100">

        {/* ── Location ── */}
        <div className="relative flex-1 min-w-0">
          <div className="px-5 py-3.5">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
              Location
            </label>
            <input
              type="text"
              placeholder="Where are you going?"
              value={city}
              onChange={e => handleCityChange(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
              className="w-full text-sm text-gray-800 placeholder-gray-300 outline-none bg-transparent font-medium"
            />
          </div>
          {filtered.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl z-50 mt-1 overflow-hidden">
              {filtered.map(s => (
                <button key={s} onClick={() => { setCity(s); setFiltered([]); }}
                  className="w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
                  <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Check-in ── */}
        <div className="flex-shrink-0">
          <div className="px-5 py-3.5">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
              Check-in
            </label>
            <input type="date" value={checkIn} min={today}
              onChange={e => {
                setCheckIn(e.target.value);
                if (e.target.value >= checkOut)
                  setCheckOut(new Date(new Date(e.target.value).getTime() + 86400000).toISOString().split("T")[0]);
              }}
              className="text-sm text-gray-800 outline-none bg-transparent font-medium cursor-pointer" />
          </div>
        </div>

        {/* ── Check-out ── */}
        <div className="flex-shrink-0">
          <div className="px-5 py-3.5">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
              Check-out{" "}
              <span className="text-blue-500 normal-case font-bold">{nights}N</span>
            </label>
            <input type="date" value={checkOut} min={checkIn}
              onChange={e => setCheckOut(e.target.value)}
              className="text-sm text-gray-800 outline-none bg-transparent font-medium cursor-pointer" />
          </div>
        </div>

        {/* ── Guests ── */}
        <div className="flex-shrink-0">
          <div className="px-5 py-3.5">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
              Guests
            </label>
            <input type="text" value={guests} onChange={e => setGuests(e.target.value)}
              className="text-sm text-gray-800 outline-none bg-transparent font-medium w-36" />
          </div>
        </div>

        {/* ── Search Button ── */}
        <div className="flex items-center justify-center px-4 py-3">
          <button onClick={handleSearch}
            className="w-11 h-11 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-full flex items-center justify-center transition-all shadow-md hover:shadow-lg">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}