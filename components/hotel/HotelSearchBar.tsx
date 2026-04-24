
"use client";
// ============================================================
// components/hotel/HotelSearchBar.tsx
// ============================================================

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CiLocationOn } from "react-icons/ci";
import { HiArrowSmRight } from "react-icons/hi";

interface HotelSearchBarProps {
    initialDestination?: string;
    initialCheckIn?: string;
    initialCheckOut?: string;
    initialGuests?: number;
    initialRooms?: number;
    variant?: "hero" | "compact";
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

    const [suggestions, setSuggestions] = useState<string[]>([]);

    const today = new Date().toISOString().split("T")[0];

    // 🔥 CITY LIST
    const cities = [
        "Goa",
        "Gurgaon",
        "Gwalior",
        "Gangtok",
        "Gujarat",
        "Mumbai",
        "Delhi",
        "Pune",
        "Bangalore"
    ];

    // 🔥 HANDLE INPUT
    function handleDestinationChange(value: string) {
        setDestination(value);

        if (!value) {
            setSuggestions([]);
            return;
        }

        const filtered = cities.filter((city) =>
            city.toLowerCase().startsWith(value.toLowerCase())
        );

        setSuggestions(filtered);
    }

    // 🔥 SELECT CITY
    function handleSelect(city: string) {
        setDestination(city);
        setSuggestions([]);
    }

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

    // ================= COMPACT =================
    if (variant === "compact") {
        return (
            <div className="bg-[#f9f9f9] rounded-xl shadow-md p-4 flex flex-wrap gap-3 items-end">

                {/* LOCATION */}
                <div className="flex-1 min-w-[160px] relative">
                    <label className="block text-md font-semibold text-gray-500 mb-1">Location</label>

                    <input
                        type="text"
                        value={destination}
                        onChange={(e) => handleDestinationChange(e.target.value)}
                        placeholder="Where are you going?"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* DROPDOWN */}
                    {suggestions.length > 0 && (
                        <div className="absolute w-full bg-white border border-gray-200 rounded-lg mt-1 shadow-md z-[999]">
                            {suggestions.map((city, i) => (
                                <div
                                    key={i}
                                    onClick={() => handleSelect(city)}
                                    className="px-3 py-2 text-sm hover:bg-blue-50 cursor-pointer"
                                >
                                    <div className="flex items-center gap-2">
                                        <CiLocationOn /> {city}
                                    </div>
                                    
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* CHECK-IN */}
                <div className="flex-1 min-w-[130px]">
                    <label className="block text-md font-semibold text-gray-500 mb-1">Check-in</label>
                    <input
                        type="date"
                        value={checkIn}
                        min={today}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* CHECK-OUT */}
                <div className="flex-1 min-w-[130px]">
                    <label className="block text-md font-semibold text-gray-500 mb-1">Check-out</label>
                    <input
                        type="date"
                        value={checkOut}
                        min={checkIn || today}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* GUESTS */}
                <div className="min-w-[110px]">
                    <label className="block text-md font-semibold text-gray-500 mb-1">Guests</label>
                    <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                    >
                        {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>
                                {n} guests
                            </option>
                        ))}
                    </select>
                </div>

                {/* BUTTON */}
                <button
                    onClick={handleSearch}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg text-sm transition-colors"
                >
                    Search
                </button>
            </div>
        );
    }

    // ================= HERO =================
    return (
        <div className="bg-white rounded-2xl shadow-2xl px-6 py-5 flex flex-wrap gap-4 items-end max-w-4xl mx-auto relative z-[999]">
            {/* LOCATION */}
            <div className="flex-1 min-w-[180px] border-r border-gray-200 pr-4 relative">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Location
                </label>

                <input
                    type="text"
                    value={destination}
                    onChange={(e) => handleDestinationChange(e.target.value)}
                    placeholder="Where are you going?"
                    className="w-full text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />

                {/* DROPDOWN */}
                {suggestions.length > 0 && (
                    <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-xl mt-2 shadow-lg z-9999">
                        {suggestions.map((city, i) => (
                            <div
                                key={i}
                                onClick={() => handleSelect(city)}
                                className="px-4 py-2 text-sm hover:bg-blue-50 cursor-pointer"
                            >
                                <div className="flex items-center gap-2 z-50">
                                    <CiLocationOn />
                                    {city}
                                </div>
                                </div>
                            
                        ))}
                    </div>
                )}
            </div>

            {/* CHECK-IN */}
            <div className="min-w-[130px] border-r border-gray-200 pr-4">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Check-in</label>
                <input
                    type="date"
                    value={checkIn}
                    min={today}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full text-sm focus:outline-none"
                />
            </div>

            {/* CHECK-OUT */}
            <div className="min-w-[130px] border-r border-gray-200 pr-4">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Check-out</label>
                <input
                    type="date"
                    value={checkOut}
                    min={checkIn || today}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full text-sm focus:outline-none"
                />
            </div>

            {/* GUESTS */}
            <div className="min-w-[140px] border-r border-gray-200 pr-4">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Guests</label>
                <div className="flex gap-2">
                    <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                        {[1, 2, 3, 4, 5].map(n => (
                            <option key={n} value={n}>{n} guests</option>
                        ))}
                    </select>
                    <select value={rooms} onChange={(e) => setRooms(Number(e.target.value))}>
                        {[1, 2, 3].map(n => (
                            <option key={n} value={n}>{n} rooms</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* BUTTON */}
            <button
                onClick={handleSearch}
                className="bg-blue-600 cursor-pointer text-white rounded-full w-11 h-11 flex items-center justify-center"
            >
                <HiArrowSmRight  className="text-2xl"/>
            </button>
        </div>
    );
}