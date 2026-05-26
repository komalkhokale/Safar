"use client";
// ============================================================
// components/hotel/PopularDestinations.tsx
// ============================================================

import { useRouter } from "next/navigation";
import { Destination } from "@/data/hotelTypes";

interface PopularDestinationsProps {
    destinations: Destination[];
}

export default function PopularDestinations({ destinations }: PopularDestinationsProps) {
    const router = useRouter();

    function handleClick(dest: Destination) {
        const today = new Date();
        const checkIn = today.toISOString().split("T")[0];
        const checkOut = new Date(today.setDate(today.getDate() + 3))
            .toISOString()
            .split("T")[0];
        router.push(
            `/hotels/search?destination=${encodeURIComponent(dest.name)}&checkIn=${checkIn}&checkOut=${checkOut}&guests=2&rooms=1`
        );
    }

    // Layout: first card is large, rest are smaller — mirrors the MakeMyTrip grid
    const [first, second, third, ...rest] = destinations;

    return (
        <section className="py-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 section-heading">Popular destinations</h2>

            <div className="grid grid-cols-4 grid-rows-2 gap-3 h-72">
                {/* Large card - col 1, spans 2 rows */}
                {first && (
                    <div
                        className="col-span-1 row-span-2 relative rounded-xl overflow-hidden cursor-pointer group"
                        onClick={() => handleClick(first)}
                    >
                        <img
                            src={first.image}
                            alt={first.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <span className="absolute bottom-3 left-3 text-white font-semibold text-sm bg-black/30 px-2 py-0.5 rounded-full">
                            {first.name}
                        </span>
                    </div>
                )}

                {/* Medium card - col 2, row 1 */}
                {second && (
                    <div
                        className="col-span-1 row-span-1 relative rounded-xl overflow-hidden cursor-pointer group"
                        onClick={() => handleClick(second)}
                    >
                        <img
                            src={second.image}
                            alt={second.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <span className="absolute bottom-2 left-2 text-white font-semibold text-xs bg-black/30 px-2 py-0.5 rounded-full">
                            {second.name}
                        </span>
                    </div>
                )}

                {/* Large center card - col 3, spans 2 rows */}
                {third && (
                    <div
                        className="col-span-1 row-span-2 relative rounded-xl overflow-hidden cursor-pointer group"
                        onClick={() => handleClick(third)}
                    >
                        <img
                            src={third.image}
                            alt={third.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <span className="absolute bottom-3 left-3 text-white font-semibold text-sm bg-black/30 px-2 py-0.5 rounded-full">
                            {third.name}
                        </span>
                    </div>
                )}

                {/* Remaining small cards - col 2 row 2, col 4 rows 1&2 */}
                {rest.map((dest, i) => (
                    <div
                        key={dest.id}
                        className="col-span-1 row-span-1 relative rounded-xl overflow-hidden cursor-pointer group"
                        onClick={() => handleClick(dest)}
                    >
                        <img
                            src={dest.image}
                            alt={dest.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <span className="absolute bottom-2 left-2 text-white font-semibold text-xs bg-black/30 px-2 py-0.5 rounded-full">
                            {dest.name}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}