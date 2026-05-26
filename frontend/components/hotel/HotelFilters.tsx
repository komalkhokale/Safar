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
        <aside className="w-64 flex-shrink-0 bg-white rounded-xl border border-gray-200 p-4 space-y-5 h-fit sticky top-4">

            {/* HEADER */}
            <div>
                <h3 className="text-base font-semibold text-gray-900">Filter results</h3>
                <p className="text-xs text-gray-500 mt-1">{totalResults} stays</p>
            </div>

            <hr className="border-gray-200" />

            {/* POPULAR */}
            <div>
                <h4 className="text-sm font-semibold text-gray-800 mb-2">Popular filters</h4>

                <div className="space-y-2">
                    {[
                        { label: "Breakfast included" },
                        { label: "Free airport shuttle" },
                    ].map(({ label }) => (
                        <label key={label} className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                className="w-4 h-4 accent-blue-600"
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
                            <span className="text-sm text-gray-700">{label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <hr className="border-gray-200" />

            {/* PRICE */}
            <div>
                <h4 className="text-sm font-semibold text-gray-800 mb-2">Price per night</h4>

                <div className="space-y-2">
                    {[
                        { label: "Any price", min: 0, max: 100000 },
                        { label: "Under ₹7,500", min: 0, max: 7500 },
                        { label: "₹7,500 - ₹15,000", min: 7500, max: 15000 },
                        { label: "₹15,000 - ₹25,000", min: 15000, max: 25000 },
                        { label: "₹25,000+", min: 25000, max: 100000 },
                    ].map(({ label, min, max }) => {
                        const active =
                            localFilters.priceRange[0] === min &&
                            localFilters.priceRange[1] === max;

                        return (
                            <label key={label} className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="price"
                                    className="w-4 h-4 accent-blue-600"
                                    checked={active}
                                    onChange={() => update({ priceRange: [min, max] })}
                                />
                                <span className="text-sm text-gray-700">{label}</span>
                            </label>
                        );
                    })}
                </div>
            </div>

            <hr className="border-gray-200" />

            {/* RATING */}
            <div>
                <h4 className="text-sm font-semibold text-gray-800 mb-2">Guest rating</h4>

                <div className="space-y-2">
                    {["Any", "Excellent", "Very good", "Good"].map((r) => (
                        <label key={r} className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="rating"
                                className="w-4 h-4 accent-blue-600"
                                checked={localFilters.guestRating === r}
                                onChange={() => update({ guestRating: r })}
                            />
                            <span className="text-sm text-gray-700">{r}</span>
                        </label>
                    ))}
                </div>
            </div>

            <hr className="border-gray-200" />

            {/* PROPERTY CLASS */}
            <div>
                <h4 className="text-sm font-semibold text-gray-800 mb-2">Property class</h4>

                <div className="flex flex-wrap gap-2">
                    {["1★", "2★", "3★", "4★", "5★"].map((s) => (
                        <button
                            key={s}
                            onClick={() => toggleClass(s)}
                            className={`px-3 py-1 text-xs rounded-md border transition ${localFilters.propertyClass.includes(s)
                                    ? "bg-blue-600 text-white border-blue-600"
                                    : "border-gray-300 text-gray-700 hover:border-blue-500"
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* RESET */}
            <button
                onClick={() =>
                    update({
                        priceRange: [0, 100000],
                        guestRating: "Any",
                        propertyClass: [],
                        breakfastIncluded: false,
                        freeCancellation: false,
                        freeAirportShuttle: false,
                    })
                }
                className="w-full text-sm text-blue-600 hover:underline text-center"
            >
                Reset all filters
            </button>
        </aside>
    );
}
