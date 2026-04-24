"use client";
// ============================================================
// components/hotel/HotelFilters.tsx
// ============================================================

import { useState } from "react";
import { SearchFilters } from "@/data/hotelTypes";

interface HotelFiltersProps {
    filters: SearchFilters;
    onChange: (filters: SearchFilters) => void;
    totalResults: number;
}

export default function HotelFilters({ filters, onChange, totalResults }: HotelFiltersProps) {
    const [localFilters, setLocalFilters] = useState<SearchFilters>(filters);

    function update(partial: Partial<SearchFilters>) {
        const updated = { ...localFilters, ...partial };
        setLocalFilters(updated);
        onChange(updated);
    }

    function toggleClass(cls: string) {
        const current = localFilters.propertyClass;
        const updated = current.includes(cls)
            ? current.filter((c) => c !== cls)
            : [...current, cls];
        update({ propertyClass: updated });
    }

    return (
        <aside className="w-60 flex-shrink-0 bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-5 h-fit sticky top-4">
            {/* Your Search summary */}
            <div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">Your search</h3>
                <p className="text-xs text-gray-500">{totalResults} search results</p>
            </div>

            <hr className="border-gray-100" />

            {/* Popular filters */}
            <div>
                <h4 className="font-semibold text-gray-700 text-sm mb-2">Popular filters</h4>
                <div className="space-y-2">
                    {[
                        { label: "Budget hotel", key: "budget" },
                        { label: "Breakfast included", key: "breakfast" },
                        { label: "Free airport shuttle", key: "shuttle" },
                        { label: "Hostel/Backpacker", key: "hostel" },
                    ].map(({ label }) => (
                        <label key={label} className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                checked={
                                    label === "Breakfast included"
                                        ? localFilters.breakfastIncluded
                                        : label === "Free airport shuttle"
                                            ? localFilters.freeAirportShuttle
                                            : false
                                }
                                onChange={(e) => {
                                    if (label === "Breakfast included") update({ breakfastIncluded: e.target.checked });
                                    if (label === "Free airport shuttle") update({ freeAirportShuttle: e.target.checked });
                                }}
                            />
                            <span className="text-sm text-gray-600">{label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <hr className="border-gray-100" />

            {/* Price per night */}
            <div>
                <h4 className="font-semibold text-gray-700 text-sm mb-2">Price per night</h4>
                <div className="space-y-1.5">
                    {[
                        { label: "Less than $55", min: 0, max: 55 },
                        { label: "$50 to $100", min: 50, max: 100 },
                        { label: "$100 to $150", min: 100, max: 150 },
                        { label: "$150 and more", min: 150, max: 9999 },
                    ].map(({ label, min, max }) => {
                        const active =
                            localFilters.priceRange[0] === min &&
                            localFilters.priceRange[1] === max;
                        return (
                            <label key={label} className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="price"
                                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                    checked={active}
                                    onChange={() => update({ priceRange: [min, max] })}
                                />
                                <span className="text-sm text-gray-600">{label}</span>
                            </label>
                        );
                    })}
                </div>
            </div>

            <hr className="border-gray-100" />

            {/* Guest rating */}
            <div>
                <h4 className="font-semibold text-gray-700 text-sm mb-2">Guest rating</h4>
                <div className="space-y-1.5">
                    {["Any", "Excellent", "Very good", "Good"].map((r) => (
                        <label key={r} className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="rating"
                                className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                checked={localFilters.guestRating === r}
                                onChange={() => update({ guestRating: r })}
                            />
                            <span className="text-sm text-gray-600">{r}</span>
                        </label>
                    ))}
                </div>
            </div>

            <hr className="border-gray-100" />

            {/* Property class */}
            <div>
                <h4 className="font-semibold text-gray-700 text-sm mb-2">Property class</h4>
                <div className="flex flex-wrap gap-1">
                    {["1★", "2★", "3★", "4★", "5★"].map((s) => (
                        <button
                            key={s}
                            onClick={() => toggleClass(s)}
                            className={`text-xs border rounded px-2 py-1 transition-colors ${localFilters.propertyClass.includes(s)
                                    ? "bg-blue-600 text-white border-blue-600"
                                    : "border-gray-300 text-gray-600 hover:border-blue-400"
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Reset */}
            <button
                onClick={() =>
                    update({
                        priceRange: [0, 9999],
                        guestRating: "Any",
                        propertyClass: [],
                        breakfastIncluded: false,
                        freeCancellation: false,
                        freeAirportShuttle: false,
                    })
                }
                className="w-full text-xs text-blue-600 hover:underline text-center py-1"
            >
                Reset all filters
            </button>
        </aside>
    );
}