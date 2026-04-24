"use client";
// ============================================================
// components/hotel/HotelSearchBar.tsx
// ============================================================

import { useState } from "react";
import { useRouter } from "next/navigation";

interface HotelSearchBarProps {
    initialDestination?: string;
    initialCheckIn?: string;
    initialCheckOut?: string;
    initialGuests?: number;
    initialRooms?: number;
    variant?: "hero" | "compact"; // hero = white big bar, compact = inline
}

export default function HotelSearchBar({
    initialDestination = "",
    initialCheckIn = "",
    initialCheckOut = "",
    initialGuests = 2,
    initialRooms = 1,
    variant = "hero",
}: HotelSearchBarProps) {
    const router = useRouter();
    const [destination, setDestination] = useState(initialDestination);
    const [checkIn, setCheckIn] = useState(initialCheckIn);
    const [checkOut, setCheckOut] = useState(initialCheckOut);
    const [guests, setGuests] = useState(initialGuests);
    const [rooms, setRooms] = useState(initialRooms);

    // Get today's date in YYYY-MM-DD for min date
    const today = new Date().toISOString().split("T")[0];

    function handleSearch() {
        if (!destination.trim()) {
            alert("Please enter a destination");
            return;
        }
        const params = new URLSearchParams({
            destination,
            checkIn: checkIn || today,
            checkOut: checkOut || today,
            guests: String(guests),
            rooms: String(rooms),
        });
        router.push(`/hotels/search?${params.toString()}`);
    }

    if (variant === "compact") {
        return (
            <div className="bg-[#f9f9f9] rounded-xl shadow-md p-4 flex flex-wrap gap-3 items-end">
                <div className="flex-1 min-w-[160px]">
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Location</label>
                    <input
                        type="text"
                        value={destination}
                        required
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="Where are you going?"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="flex-1 min-w-[130px]">
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Check-in</label>
                    <input
                        type="date"
                        value={checkIn}
                        min={today}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="flex-1 min-w-[130px]">
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Check-out</label>
                    <input
                        type="date"
                        value={checkOut}
                        min={checkIn || today}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="min-w-[110px]">
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Guests</label>
                    <select
                        value={`${guests} guests, ${rooms} room`}
                        onChange={() => { }}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option>{guests} guests, {rooms} room</option>
                    </select>
                </div>
                <button
                    onClick={handleSearch}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg text-sm transition-colors"
                >
                    Search
                </button>
            </div>
        );
    }

    // Hero variant
    return (
        <div className="bg-white rounded-2xl shadow-2xl px-6 py-5 flex flex-wrap gap-4 items-end max-w-4xl mx-auto">
            {/* Location */}
            <div className="flex-1 min-w-[180px] border-r border-gray-200 pr-4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">
                    Location
                </label>
                <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Where are you going?"
                    className="w-full text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
            </div>

            {/* Check-in */}
            <div className="min-w-[130px] border-r border-gray-200 pr-4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">
                    Check-in
                </label>
                <input
                    type="date"
                    value={checkIn}
                    min={today}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full text-sm text-gray-800 focus:outline-none cursor-pointer"
                    placeholder="Add date"
                />
            </div>

            {/* Check-out */}
            <div className="min-w-[130px] border-r border-gray-200 pr-4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">
                    Check-out
                </label>
                <input
                    type="date"
                    value={checkOut}
                    min={checkIn || today}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full text-sm text-gray-800 focus:outline-none cursor-pointer"
                    placeholder="Add date"
                />
            </div>

            {/* Guests */}
            <div className="min-w-[140px] border-r border-gray-200 pr-4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">
                    Guests
                </label>
                <div className="flex items-center gap-2">
                    <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="text-sm text-gray-800 focus:outline-none cursor-pointer"
                    >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                                {n} guest{n > 1 ? "s" : ""}
                            </option>
                        ))}
                    </select>
                    <span className="text-gray-300">·</span>
                    <select
                        value={rooms}
                        onChange={(e) => setRooms(Number(e.target.value))}
                        className="text-sm text-gray-800 focus:outline-none cursor-pointer"
                    >
                        {[1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>
                                {n} room{n > 1 ? "s" : ""}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Search button */}
            <button
                onClick={handleSearch}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-11 h-11 flex items-center justify-center shadow-lg transition-all hover:scale-105 active:scale-95 flex-shrink-0"
                aria-label="Search"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </button>
        </div>
    );
}