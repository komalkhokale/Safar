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

interface CounterSelectorProps {
    value: number;
    label: string;
    onChange: (value: number) => void;
    className?: string;
}

function CounterSelector({ value, label, onChange, className = "" }: CounterSelectorProps) {
    const [open, setOpen] = useState(false);
    const safeValue = Math.max(1, value);

    function updateValue(nextValue: number) {
        onChange(Math.max(1, nextValue));
    }

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-expanded={open}
                className={className}
            >
                <span>{safeValue} {label}</span>
                <span aria-hidden="true">▾</span>
            </button>

            {open && (
                <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-md p-2 flex items-center gap-3 z-[9999]">
                    <button
                        type="button"
                        onClick={() => updateValue(safeValue - 1)}
                        disabled={safeValue <= 1}
                        className="border border-gray-200 rounded px-2 disabled:opacity-40"
                    >
                        -
                    </button>
                    <span className="min-w-6 text-center text-sm">{safeValue}</span>
                    <button
                        type="button"
                        onClick={() => updateValue(safeValue + 1)}
                        className="border border-gray-200 rounded px-2"
                    >
                        +
                    </button>
                </div>
            )}
        </div>
    );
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
    const [guests, setGuests] = useState(Math.max(1, initialGuests));
    const [rooms, setRooms] = useState(Math.max(1, initialRooms));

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
        if (!checkIn) {
            alert("Please enter check-in date");
            return;
        }
        if (!checkOut) {
            alert("Please enter check-out date");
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
                    <CounterSelector
                        value={guests}
                        label="guests"
                        onChange={setGuests}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                    />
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
        <div
            className="hotel-search-bar-card bg-white rounded-2xl border border-[#e0e0e0] shadow-[0_4px_12px_rgba(0,0,0,0.08)] !border !border-[#cccccc] !shadow-[0_2px_8px_rgba(0,0,0,0.08)] px-6 py-5 flex flex-wrap gap-4 items-end max-w-4xl mx-auto relative z-[999]"
            style={{ border: "1px solid #cccccc", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}
        >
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
                    <CounterSelector value={guests} label="guests" onChange={setGuests} className="flex items-center gap-1" />
                    <CounterSelector value={rooms} label="rooms" onChange={setRooms} className="flex items-center gap-1" />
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
