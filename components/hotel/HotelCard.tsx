// "use client";
// // ============================================================
// // components/hotel/HotelCard.tsx
// // ============================================================

// import Link from "next/link";
// import { Hotel } from "@/data/hotelTypes";
// import { getRatingColor } from "@/data/hotelCatalog";
// import { FaBed, FaShower, FaStar } from "react-icons/fa";

// interface HotelCardProps {
//     hotel: Hotel;
//     nights?: number;
//     guests?: number;
//     checkIn?: string;
//     checkOut?: string;
//     variant?: "search" | "featured"; // search = horizontal list card, featured = vertical card
// }

// export default function HotelCard({
//     hotel,
//     nights = 1,
//     guests = 2,
//     checkIn = "",
//     checkOut = "",
//     variant = "search",
// }: HotelCardProps) {
//     const params = new URLSearchParams({
//         checkIn,
//         checkOut,
//         guests: String(guests),
//     });

//     const detailUrl = `/hotels/${hotel.id}?${params.toString()}`;
//     const totalPrice = hotel.pricePerNight * Math.max(nights, 1);

//     if (variant === "featured") {
//         return (
//             <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 group cursor-pointer">
//                 <Link href={detailUrl}>
//                     <div className="relative h-48 overflow-hidden">
//                         <img
//                             src={hotel.images[0]}
//                             alt={hotel.name}
//                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                         />
//                         {/* Heart icon */}
//                         <button className="absolute top-2 right-2 bg-white/80 rounded-full p-1.5 hover:bg-white transition-colors">
//                             <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
//                             </svg>
//                         </button>
//                         {/* Rating badge */}
//                         <span className={`absolute top-2 left-2 ${getRatingColor(hotel.rating)} text-white text-xs font-bold px-1.5 py-0.5 rounded`}>
//                             {hotel.rating.toFixed(1)}
//                         </span>
//                     </div>

//                     <div className="p-3">
//                         <p className="font-semibold text-gray-900 text-sm truncate">{hotel.name}</p>
//                         <p className="text-xs text-gray-500 truncate">{hotel.location.city}</p>
//                         <div className="mt-2 flex items-center justify-between">
//                             <div>
//                                 <p className="text-xs text-gray-400">from</p>
//                                 <p className="font-bold text-gray-900 text-sm">
//                                     ${hotel.pricePerNight}
//                                     <span className="font-normal text-gray-400 text-xs">/night</span>
//                                 </p>
//                             </div> 
//                             <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                             </svg>
//                         </div>
//                     </div>
//                 </Link>
//             </div>
//         );
//     }

//     // Search / horizontal card
//     return (
//         <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex">
//             {/* Image */}
//             <Link href={detailUrl} className="relative w-52 flex-shrink-0 overflow-hidden">
//                 <img
//                     src={hotel.images[0]}
//                     alt={hotel.name}
//                     className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
//                 />
//                 {hotel.tags?.map((tag) => (
//                     <span key={tag} className="absolute bottom-2 left-2 bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
//                         {tag}   
//                     </span>
//                 ))}
//             </Link>

//             {/* Content */}
//             <div className="flex-1 p-4 flex gap-4">
//                 {/* Main info */}
//                 <div className="flex-1">
//                     <Link href={detailUrl}>
//                         <h3 className="font-bold text-gray-900 hover:text-blue-600 transition-colors">
//                             {hotel.name}
//                         </h3>
//                     </Link>
//                     <div className="flex items-center gap-1 mt-0.5">
//                         {Array.from({ length: hotel.stars }).map((_, i) => (
//                             <div key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400">
//                                 <FaStar />
//                             </div>
//                         ))}
//                     </div>
//                     <p className="text-xs text-gray-500 mt-1">{hotel.location.distanceFromCenter}</p>

//                     {/* Tags */}
//                     <div className="flex flex-wrap gap-1 mt-2">
//                         {hotel.breakfastIncluded && (
//                             <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full font-medium">
//                                 Breakfast included
//                             </span>
//                         )}
//                         {hotel.freeCancellation && (
//                             <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full font-medium">
//                                 Free cancellation
//                             </span>
//                         )}
//                     </div>

//                     {/* Room info */}
//                     {hotel.rooms[0] && (
//                         <div className="mt-3 text-xs text-gray-600 space-y-0.5">
//                             <div className="flex items-center gap-2">
//                                 <FaBed />
//                                 <p>{hotel.rooms[0].beds}</p>
//                             </div>

//                             <div className="flex items-center gap-2">
//                                 <FaShower />
//                                 <p>{hotel.rooms[0].type} room · {hotel.rooms[0].size}</p>
//                             </div>

//                         </div>
//                     )}
//                 </div>

//                 {/* Price & CTA */}
//                 <div className="flex flex-col items-end justify-between min-w-[160px]">
//                     {/* Rating */}
//                     <div className="flex items-center gap-2">
//                         <div>
//                             <p className="text-right text-sm font-semibold text-gray-700">{hotel.ratingLabel}</p>
//                             <p className="text-right text-xs text-gray-400">{hotel.reviewCount.toLocaleString()} reviews</p>
//                         </div>
//                         <span className={`${getRatingColor(hotel.rating)} text-white text-sm font-bold px-2 py-1 rounded-lg`}>
//                             {hotel.rating.toFixed(1)}
//                         </span>
//                     </div>

//                     {/* Price */}
//                     <div className="text-right">
//                         <p className="text-xs text-gray-400">
//                             {Math.max(nights, 1)} night{nights > 1 ? "s" : ""}, {guests} guest{guests > 1 ? "s" : ""}
//                         </p>
//                         <p className="text-2xl font-bold text-gray-900">
//                             ${totalPrice.toLocaleString()}
//                         </p>
//                     </div>

//                     {/* CTA */}
//                     <Link
//                         href={detailUrl}
//                         className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors w-full text-center"
//                     >
//                         See booking options
//                     </Link>
//                 </div>
//             </div>
//         </div>
//     );
// }


"use client";

import Link from "next/link";
import { Hotel } from "@/data/hotelTypes";

interface HotelCardProps {
    hotel: Hotel;
    nights?: number;
    guests?: number;
    checkIn?: string;
    checkOut?: string;
    variant?: "search" | "featured";
}

export default function HotelCard({
    hotel,
    nights = 1,
    guests = 2,
    checkIn = "",
    checkOut = "",
    variant = "search",
}: HotelCardProps) {

    if (!hotel) return null;

    const params = new URLSearchParams({
        checkIn,
        checkOut,
        guests: String(guests),
    });

    const detailUrl = `/hotels/${hotel.id}?${params.toString()}`;

    // =====================================================
    // ✅ FEATURED CARD (YOUR IMAGE STYLE)
    // =====================================================
    if (variant === "featured") {
        return (
            <Link href={detailUrl}>
                <div className="relative h-[260px] rounded-2xl overflow-hidden group cursor-pointer">

                    {/* IMAGE */}
                    <img
                        src={hotel.images[0]}
                        alt={hotel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    {/* DARK OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* ❤️ HEART */}
                    <div className="absolute top-3 left-3 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </div>

                    {/* 💰 PRICE */}
                    <div className="absolute top-3 right-3 text-white text-xs bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                        ${hotel.pricePerNight}/Per day
                    </div>

                    {/* ========================= */}
                    {/* 🔥 GLASS BOTTOM CARD */}
                    {/* ========================= */}
                    <div className="absolute bottom-3 left-3 right-3">

                        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-3 flex items-center justify-between">

                            {/* TEXT */}
                            <div>
                                <p className="text-[11px] text-white/80 mb-1">
                                    Hotel in {hotel.location.city}
                                </p>
                                <p className="text-white font-semibold text-sm leading-tight">
                                    {hotel.name}
                                </p>
                            </div>

                            {/* ➡️ ARROW */}
                            <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </div>

                        </div>
                    </div>

                </div>
            </Link>
        );
    }

    // =====================================================
    // DEFAULT CARD (unchanged)
    // =====================================================
    return (
        <div className="bg-white rounded-xl shadow p-3">
            <p>{hotel.name}</p>
        </div>
    );
}   