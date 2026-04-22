// "use client";
// import { useState, Suspense } from "react";
// import { useSearchParams, useRouter } from "next/navigation";
// import HotelSearchBar from "@/components/hotels/HotelSearchBar";

// // ── Types ────────────────────────────────────────────────────────────────────
// export interface Hotel {
//   id: string;
//   name: string;
//   location: string;
//   city: string;
//   starRating: number;
//   userRating: number;
//   reviewCount: number;
//   reviewTag: string;
//   pricePerNight: number;
//   originalPrice: number;
//   discountPercent: number;
//   images: string[];
//   amenities: string[];
//   tags: string[];
//   propertyType: string;
//   distanceFromCenter: string;
//   taxInfo: string;
// }

// // ── Mock Data ────────────────────────────────────────────────────────────────
// const ALL_HOTELS: Hotel[] = [
//   {
//     id: "1", name: "The Taj Mahal Palace", location: "Apollo Bunder, Colaba", city: "Mumbai",
//     starRating: 5, userRating: 4.8, reviewCount: 8432, reviewTag: "Exceptional",
//     pricePerNight: 18500, originalPrice: 24000, discountPercent: 23,
//     images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600"],
//     amenities: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant", "Gym", "Room Service"],
//     tags: ["Free Cancellation", "Pay at Hotel"], propertyType: "Hotel",
//     distanceFromCenter: "0.5 km from Gateway of India", taxInfo: "+ ₹3,330 taxes & fees",
//   },
//   {
//     id: "2", name: "ITC Grand Central", location: "Dr. Babasaheb Ambedkar Road, Parel", city: "Mumbai",
//     starRating: 5, userRating: 4.6, reviewCount: 5210, reviewTag: "Excellent",
//     pricePerNight: 9800, originalPrice: 13000, discountPercent: 25,
//     images: ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600"],
//     amenities: ["Free WiFi", "Swimming Pool", "Gym", "Spa", "Restaurant"],
//     tags: ["Free Breakfast", "Free Cancellation"], propertyType: "Hotel",
//     distanceFromCenter: "3.2 km from Bandra-Worli Sea Link", taxInfo: "+ ₹1,764 taxes & fees",
//   },
//   {
//     id: "3", name: "Trident Nariman Point", location: "Nariman Point, South Mumbai", city: "Mumbai",
//     starRating: 5, userRating: 4.5, reviewCount: 4120, reviewTag: "Excellent",
//     pricePerNight: 8200, originalPrice: 11000, discountPercent: 25,
//     images: ["https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600"],
//     amenities: ["Free WiFi", "Swimming Pool", "Gym", "Restaurant", "Parking"],
//     tags: ["Free Cancellation"], propertyType: "Hotel",
//     distanceFromCenter: "1.2 km from Marine Drive", taxInfo: "+ ₹1,476 taxes & fees",
//   },
//   {
//     id: "4", name: "The Orchid Hotel", location: "Nehru Road, Vile Parle East", city: "Mumbai",
//     starRating: 4, userRating: 4.2, reviewCount: 3820, reviewTag: "Very Good",
//     pricePerNight: 4500, originalPrice: 6200, discountPercent: 27,
//     images: ["https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600"],
//     amenities: ["Free WiFi", "Restaurant", "Gym", "Parking", "Room Service"],
//     tags: ["Free Breakfast", "Near Airport"], propertyType: "Hotel",
//     distanceFromCenter: "1.0 km from Mumbai Airport", taxInfo: "+ ₹810 taxes & fees",
//   },
//   {
//     id: "5", name: "Novotel Juhu Beach", location: "Juhu Beach", city: "Mumbai",
//     starRating: 5, userRating: 4.4, reviewCount: 2950, reviewTag: "Excellent",
//     pricePerNight: 7800, originalPrice: 9500, discountPercent: 18,
//     images: ["https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"],
//     amenities: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant"],
//     tags: ["Free Cancellation", "Sea View"], propertyType: "Resort",
//     distanceFromCenter: "Juhu Beach", taxInfo: "+ ₹1,404 taxes & fees",
//   },
//   {
//     id: "6", name: "Zostel Mumbai", location: "Colaba", city: "Mumbai",
//     starRating: 2, userRating: 4.1, reviewCount: 1650, reviewTag: "Very Good",
//     pricePerNight: 1200, originalPrice: 1600, discountPercent: 25,
//     images: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600"],
//     amenities: ["Free WiFi", "Parking"],
//     tags: ["Free Cancellation", "Budget Friendly"], propertyType: "Hostel",
//     distanceFromCenter: "1.5 km from Gateway of India", taxInfo: "+ ₹216 taxes & fees",
//   },
// ];

// // ── Hotel Card ───────────────────────────────────────────────────────────────
// function HotelCard({ hotel, nights }: { hotel: Hotel; nights: number }) {
//   const router = useRouter();
//   const [wishlisted, setWishlisted] = useState(false);
//   const [imgIdx, setImgIdx] = useState(0);
//   const totalPrice = hotel.pricePerNight * nights;
//   const ratingColor = hotel.userRating >= 4.5 ? "bg-emerald-600" : hotel.userRating >= 4.0 ? "bg-green-500" : hotel.userRating >= 3.5 ? "bg-yellow-500" : "bg-orange-500";

//   return (
//     <div
//       onClick={() => router.push(`/hotels/${hotel.id}`)}
//       className="bg-white rounded-2xl border border-gray-200 hover:border-blue-200 hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer group"
//     >
//       <div className="flex flex-col md:flex-row">
//         {/* Image */}
//         <div className="relative md:w-72 h-56 md:h-auto flex-shrink-0 overflow-hidden">
//           <img
//             src={hotel.images[imgIdx]}
//             alt={hotel.name}
//             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//           />
//           {hotel.images.length > 1 && (
//             <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
//               {hotel.images.map((_, i) => (
//                 <button key={i} onClick={(e) => { e.stopPropagation(); setImgIdx(i); }}
//                   className={`w-2 h-2 rounded-full transition-all ${i === imgIdx ? "bg-white scale-125" : "bg-white/50"}`} />
//               ))}
//             </div>
//           )}
//           <button onClick={(e) => { e.stopPropagation(); setWishlisted(!wishlisted); }}
//             className="absolute top-3 right-3 w-9 h-9 bg-white/95 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
//             <svg className={`w-4 h-4 ${wishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`} fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
//             </svg>
//           </button>
//           {hotel.discountPercent > 0 && (
//             <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow">
//               {hotel.discountPercent}% OFF
//             </div>
//           )}
//         </div>

//         {/* Details */}
//         <div className="flex-1 p-5 flex flex-col justify-between">
//           <div>
//             <div className="flex items-start justify-between gap-3 mb-2">
//               <div>
//                 <h3 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-blue-600 transition-colors">
//                   {hotel.name}
//                 </h3>
//                 <div className="flex items-center gap-1 mt-1">
//                   {Array.from({ length: 5 }).map((_, i) => (
//                     <svg key={i} className={`w-3.5 h-3.5 ${i < hotel.starRating ? "text-amber-400 fill-current" : "text-gray-200 fill-current"}`} viewBox="0 0 20 20">
//                       <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                     </svg>
//                   ))}
//                   <span className="text-xs text-gray-400 ml-1">{hotel.starRating} Star {hotel.propertyType}</span>
//                 </div>
//               </div>
//               <div className="flex flex-col items-end flex-shrink-0">
//                 <div className={`${ratingColor} text-white text-sm font-bold px-2.5 py-1 rounded-lg`}>{hotel.userRating}</div>
//                 <span className="text-xs font-medium text-gray-600 mt-1">{hotel.reviewTag}</span>
//                 <span className="text-xs text-gray-400">{hotel.reviewCount.toLocaleString()} reviews</span>
//               </div>
//             </div>

//             <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
//               <svg className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//               </svg>
//               <span>{hotel.location}</span>
//               <span className="text-gray-300">·</span>
//               <span className="text-blue-500 font-medium">{hotel.distanceFromCenter}</span>
//             </div>

//             <div className="flex flex-wrap gap-2 mb-3">
//               {hotel.amenities.slice(0, 5).map((a) => (
//                 <span key={a} className="text-xs bg-gray-50 border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full">{a}</span>
//               ))}
//               {hotel.amenities.length > 5 && (
//                 <span className="text-xs text-blue-500 font-semibold self-center">+{hotel.amenities.length - 5} more</span>
//               )}
//             </div>

//             <div className="flex flex-wrap gap-3">
//               {hotel.tags.map((tag) => (
//                 <span key={tag} className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
//                   <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
//                   </svg>
//                   {tag}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Price */}
//           <div className="flex items-end justify-between mt-4 pt-4 border-t border-gray-100">
//             <div>
//               {hotel.originalPrice > hotel.pricePerNight && (
//                 <span className="text-sm text-gray-400 line-through block">₹{(hotel.originalPrice * nights).toLocaleString()}</span>
//               )}
//               <div className="flex items-baseline gap-1.5">
//                 <span className="text-2xl font-extrabold text-gray-900">₹{totalPrice.toLocaleString()}</span>
//                 <span className="text-xs text-gray-500">{nights > 1 ? `for ${nights} night${nights > 1 ? "s" : ""}` : "/ night"}</span>
//               </div>
//               <span className="text-xs text-gray-400">{hotel.taxInfo}</span>
//             </div>
//             <button
//               onClick={(e) => { e.stopPropagation(); router.push(`/hotels/${hotel.id}`); }}
//               className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-lg"
//             >
//               View Rooms →
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ── Filters Sidebar ──────────────────────────────────────────────────────────
// interface FilterState {
//   priceMax: number;
//   starRatings: number[];
//   userRating: number;
//   amenities: string[];
//   propertyTypes: string[];
//   sortBy: string;
// }

// function FilterSidebar({ filters, onChange }: { filters: FilterState; onChange: (f: FilterState) => void }) {
//   const [open, setOpen] = useState<Record<string, boolean>>({ sort: true, price: true, stars: true, rating: true, proptype: true, amenities: true });
//   const toggle = (k: string) => setOpen(s => ({ ...s, [k]: !s[k] }));

//   const toggleArr = (key: "starRatings" | "amenities" | "propertyTypes", val: any) => {
//     const arr = filters[key] as any[];
//     onChange({ ...filters, [key]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] });
//   };

//   const clearAll = () => onChange({ priceMax: 20000, starRatings: [], userRating: 0, amenities: [], propertyTypes: [], sortBy: "popularity" });

//   const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
//     <div className="border-b border-gray-100 last:border-0">
//       <button onClick={() => toggle(id)} className="w-full flex items-center justify-between py-3 px-4 hover:bg-gray-50 transition-colors">
//         <span className="text-sm font-bold text-gray-800">{title}</span>
//         <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${open[id] ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//         </svg>
//       </button>
//       {open[id] && <div className="px-4 pb-4">{children}</div>}
//     </div>
//   );

//   return (
//     <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
//       <div className="flex items-center justify-between px-4 py-3.5 bg-gray-50 border-b border-gray-200">
//         <div className="flex items-center gap-2">
//           <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
//           </svg>
//           <h3 className="font-bold text-gray-900 text-sm">Filters</h3>
//         </div>
//         <button onClick={clearAll} className="text-xs text-blue-500 font-semibold hover:text-blue-700 transition-colors">Clear All</button>
//       </div>

//       {/* Sort By */}
//       <Section id="sort" title="Sort By">
//         <div className="space-y-1">
//           {[
//             { v: "popularity", l: "Popularity" },
//             { v: "price_low", l: "Price: Low to High" },
//             { v: "price_high", l: "Price: High to Low" },
//             { v: "rating", l: "User Rating" },
//             { v: "stars", l: "Star Rating" },
//           ].map(({ v, l }) => (
//             <label key={v} className="flex items-center gap-2.5 py-1.5 cursor-pointer group">
//               <input type="radio" name="sort" checked={filters.sortBy === v}
//                 onChange={() => onChange({ ...filters, sortBy: v })}
//                 className="w-3.5 h-3.5 accent-blue-600" />
//               <span className={`text-sm transition-colors ${filters.sortBy === v ? "text-blue-600 font-semibold" : "text-gray-700 group-hover:text-blue-500"}`}>{l}</span>
//             </label>
//           ))}
//         </div>
//       </Section>

//       {/* Price Range */}
//       <Section id="price" title="Price Per Night">
//         <div className="space-y-3">
//           <div className="flex justify-between items-center">
//             <span className="text-xs text-gray-500">₹0</span>
//             <span className="text-sm font-bold text-blue-600">Up to ₹{filters.priceMax.toLocaleString()}</span>
//           </div>
//           <input type="range" min={500} max={20000} step={500} value={filters.priceMax}
//             onChange={(e) => onChange({ ...filters, priceMax: Number(e.target.value) })}
//             className="w-full h-2 accent-blue-600 cursor-pointer" />
//           <div className="grid grid-cols-4 gap-1.5">
//             {[2000, 5000, 10000, 20000].map(p => (
//               <button key={p} onClick={() => onChange({ ...filters, priceMax: p })}
//                 className={`text-xs py-1.5 rounded-lg border font-medium transition-all ${filters.priceMax === p ? "bg-blue-600 border-blue-600 text-white" : "border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-600"}`}>
//                 ₹{p >= 1000 ? `${p / 1000}K` : p}
//               </button>
//             ))}
//           </div>
//         </div>
//       </Section>

//       {/* Star Rating */}
//       <Section id="stars" title="Star Rating">
//         <div className="flex flex-wrap gap-2">
//           {[5, 4, 3, 2, 1].map(star => (
//             <button key={star} onClick={() => toggleArr("starRatings", star)}
//               className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border text-sm font-semibold transition-all ${filters.starRatings.includes(star) ? "bg-blue-600 border-blue-600 text-white shadow-md" : "border-gray-200 text-gray-700 hover:border-blue-300"}`}>
//               {star}
//               <svg className={`w-3.5 h-3.5 fill-current ${filters.starRatings.includes(star) ? "text-yellow-300" : "text-yellow-400"}`} viewBox="0 0 20 20">
//                 <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//               </svg>
//             </button>
//           ))}
//         </div>
//       </Section>

//       {/* User Rating */}
//       <Section id="rating" title="User Rating">
//         <div className="space-y-1">
//           {[{ v: 4.5, l: "Exceptional 4.5+" }, { v: 4.0, l: "Excellent 4.0+" }, { v: 3.5, l: "Very Good 3.5+" }, { v: 3.0, l: "Good 3.0+" }].map(({ v, l }) => (
//             <label key={v} className="flex items-center gap-2.5 py-1.5 cursor-pointer group">
//               <input type="radio" name="userRating" checked={filters.userRating === v}
//                 onChange={() => onChange({ ...filters, userRating: filters.userRating === v ? 0 : v })}
//                 className="w-3.5 h-3.5 accent-blue-600" />
//               <span className={`text-sm transition-colors ${filters.userRating === v ? "text-blue-600 font-semibold" : "text-gray-700 group-hover:text-blue-500"}`}>{l}</span>
//             </label>
//           ))}
//         </div>
//       </Section>

//       {/* Property Type */}
//       <Section id="proptype" title="Property Type">
//         <div className="space-y-1">
//           {["Hotel", "Resort", "Villa", "Hostel", "Apartment"].map(type => (
//             <label key={type} className="flex items-center gap-2.5 py-1.5 cursor-pointer group">
//               <input type="checkbox" checked={filters.propertyTypes.includes(type)}
//                 onChange={() => toggleArr("propertyTypes", type)}
//                 className="w-3.5 h-3.5 accent-blue-600 rounded" />
//               <span className={`text-sm transition-colors ${filters.propertyTypes.includes(type) ? "text-blue-600 font-semibold" : "text-gray-700 group-hover:text-blue-500"}`}>{type}</span>
//             </label>
//           ))}
//         </div>
//       </Section>

//       {/* Amenities */}
//       <Section id="amenities" title="Amenities">
//         <div className="space-y-1">
//           {["Free WiFi", "Swimming Pool", "Free Breakfast", "Parking", "Gym", "Spa", "Restaurant", "Room Service"].map(a => (
//             <label key={a} className="flex items-center gap-2.5 py-1.5 cursor-pointer group">
//               <input type="checkbox" checked={filters.amenities.includes(a)}
//                 onChange={() => toggleArr("amenities", a)}
//                 className="w-3.5 h-3.5 accent-blue-600 rounded" />
//               <span className={`text-sm transition-colors ${filters.amenities.includes(a) ? "text-blue-600 font-semibold" : "text-gray-700 group-hover:text-blue-500"}`}>{a}</span>
//             </label>
//           ))}
//         </div>
//       </Section>
//     </div>
//   );
// }

// // ── Main Page ────────────────────────────────────────────────────────────────
// function SearchContent() {
//   const searchParams = useSearchParams();
//   const city = searchParams.get("city") || "Mumbai";
//   const checkIn = searchParams.get("checkIn") || "";
//   const checkOut = searchParams.get("checkOut") || "";
//   const rooms = Number(searchParams.get("rooms") || 1);
//   const adults = Number(searchParams.get("adults") || 2);
//   const children = Number(searchParams.get("children") || 0);

//   const nights = checkIn && checkOut
//     ? Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000))
//     : 1;

//   const [filters, setFilters] = useState<FilterState>({
//     priceMax: 20000, starRatings: [], userRating: 0,
//     amenities: [], propertyTypes: [], sortBy: "popularity",
//   });
//   const [showMobileFilters, setShowMobileFilters] = useState(false);

//   // ── Apply Filters ──
//   let hotels = ALL_HOTELS.filter(h => {
//     if (h.pricePerNight > filters.priceMax) return false;
//     if (filters.starRatings.length > 0 && !filters.starRatings.includes(h.starRating)) return false;
//     if (filters.userRating > 0 && h.userRating < filters.userRating) return false;
//     if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(h.propertyType)) return false;
//     if (filters.amenities.length > 0 && !filters.amenities.every(a => h.amenities.includes(a))) return false;
//     return true;
//   });

//   // ── Apply Sort ──
//   hotels = [...hotels].sort((a, b) => {
//     if (filters.sortBy === "price_low") return a.pricePerNight - b.pricePerNight;
//     if (filters.sortBy === "price_high") return b.pricePerNight - a.pricePerNight;
//     if (filters.sortBy === "rating") return b.userRating - a.userRating;
//     if (filters.sortBy === "stars") return b.starRating - a.starRating;
//     return b.reviewCount - a.reviewCount;
//   });

//   const activeFilterCount = filters.starRatings.length + filters.amenities.length + filters.propertyTypes.length
//     + (filters.userRating > 0 ? 1 : 0) + (filters.priceMax < 20000 ? 1 : 0);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Sticky Search Bar */}
//       <div className="bg-blue-700 py-4 px-4 shadow-md sticky top-0 z-40">
//         <HotelSearchBar initialData={{ city, checkIn, checkOut, rooms, adults, children }} />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 py-6">
//         {/* Result Header */}
//         <div className="flex items-center justify-between mb-5">
//           <div>
//             <h1 className="text-2xl font-extrabold text-gray-900">
//               Hotels in <span className="text-blue-600">{city}</span>
//             </h1>
//             <p className="text-sm text-gray-500 mt-1 flex flex-wrap items-center gap-1.5">
//               <span>{checkIn} – {checkOut}</span>
//               <span className="text-gray-300">·</span>
//               <span>{rooms} Room{rooms > 1 ? "s" : ""}</span>
//               <span className="text-gray-300">·</span>
//               <span>{adults} Adult{adults > 1 ? "s" : ""}{children > 0 ? ` · ${children} Child` : ""}</span>
//               <span className="text-gray-300">·</span>
//               <span className="text-blue-600 font-semibold">{hotels.length} hotels found</span>
//             </p>
//           </div>

//           {/* Mobile filter btn */}
//           <button onClick={() => setShowMobileFilters(true)}
//             className="md:hidden flex items-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm hover:border-blue-300 transition-colors">
//             <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
//             </svg>
//             Filters {activeFilterCount > 0 && <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{activeFilterCount}</span>}
//           </button>
//         </div>

//         <div className="flex gap-6">
//           {/* Desktop Sidebar */}
//           <div className="hidden md:block w-72 flex-shrink-0">
//             <div className="sticky top-24">
//               <FilterSidebar filters={filters} onChange={setFilters} />
//             </div>
//           </div>

//           {/* Hotel List */}
//           <div className="flex-1 space-y-4">
//             {hotels.length === 0 ? (
//               <div className="bg-white rounded-2xl p-16 text-center border border-gray-200">
//                 <div className="text-6xl mb-4">🏨</div>
//                 <h3 className="text-lg font-bold text-gray-700 mb-2">No hotels found</h3>
//                 <p className="text-gray-400 text-sm mb-4">Try adjusting your filters</p>
//                 <button onClick={() => setFilters({ priceMax: 20000, starRatings: [], userRating: 0, amenities: [], propertyTypes: [], sortBy: "popularity" })}
//                   className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">
//                   Clear All Filters
//                 </button>
//               </div>
//             ) : (
//               hotels.map(hotel => <HotelCard key={hotel.id} hotel={hotel} nights={nights} />)
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Mobile Filter Drawer */}
//       {showMobileFilters && (
//         <div className="fixed inset-0 z-50 flex">
//           <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)} />
//           <div className="relative ml-auto w-80 bg-white h-full overflow-y-auto shadow-2xl">
//             <div className="flex items-center justify-between p-4 border-b bg-gray-50">
//               <h3 className="font-bold text-gray-900">Filters</h3>
//               <button onClick={() => setShowMobileFilters(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors">
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>
//             </div>
//             <FilterSidebar filters={filters} onChange={(f) => { setFilters(f); }} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default function HotelSearchPage() {
//   return (
//     <Suspense fallback={
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
//           <p className="text-gray-500 font-medium">Finding best hotels...</p>
//         </div>
//       </div>
//     }>
//       <SearchContent />
//     </Suspense>
//   );
// }




"use client";
import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// ── Types ────────────────────────────────────────────────────────────────────
interface Hotel {
  id: string;
  name: string;
  location: string;
  city: string;
  starRating: number;
  userRating: number;
  ratingLabel: string;
  reviewCount: number;
  pricePerNight: number;
  nights: number;
  totalGuests: number;
  image: string;
  roomType: string;
  bedInfo: string;
  bathrooms: string;
  distanceFromCenter: string;
  tags: string[];
  amenityTags: string[];
  breakfastIncluded: boolean;
  freeCancellation: boolean;
}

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
  if (r >= 9) return "bg-green-500";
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
                <span className="text-xs text-green-600 font-medium">Free cancellation</span>
              )}
              {hotel.breakfastIncluded && (
                <span className="text-xs text-green-600 font-medium">· Breakfast included</span>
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Result count + sort */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">{hotels.length * 25} search results for</p>
            <h1 className="text-xl font-bold text-gray-900">
              {city}, {checkIn ? new Date(checkIn).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : ""} –{" "}
              {checkOut ? new Date(checkOut).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : ""},{" "}
              {adults} guest{adults > 1 ? "s" : ""}, {rooms} room
            </h1>
          </div>
          <div className="relative">
            <button onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-medium text-gray-700 hover:border-blue-300 transition-colors">
              Sort by
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 w-44 overflow-hidden">
                {["Popularity", "Price: Low to High", "Price: High to Low", "Guest Rating"].map(s => (
                  <button key={s} onClick={() => { setFilters(f => ({ ...f, sortBy: s })); setSortOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-5">
          {/* Left sidebar */}
          <LeftSidebar
            city={city} checkIn={checkIn} checkOut={checkOut}
            guests={`${adults} adults, ${rooms} room`}
            filters={filters} onChange={setFilters}
          />

          {/* Hotel list */}
          <div className="flex-1 space-y-4">
            {hotels.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <div className="text-4xl mb-3">🏨</div>
                <h3 className="font-bold text-gray-700 mb-1">No hotels match your filters</h3>
                <p className="text-sm text-gray-400 mb-4">Try adjusting your search criteria</p>
                <button onClick={() => setFilters({ budgetHotel: false, breakfastIncluded: false, freeAirportShuttle: false, hostelBackpacker: false, priceRange: "", guestRating: "Any", propertyClass: [], sortBy: "popularity" })}
                  className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold">Clear filters</button>
              </div>
            ) : (
              <>
                {hotels.map(h => <HotelResultCard key={h.id} hotel={h} />)}
                {/* Pagination */}
                <div className="flex items-center justify-center gap-1 pt-2">
                  {[1, 2, 3, "...", 25].map((p, i) => (
                    <button key={i}
                      className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${p === 1 ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}>
                      {p}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HotelSearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <SearchContent />
    </Suspense>
  );
}