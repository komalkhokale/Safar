"use client";
// ============================================================
// components/hotel/FeaturedHotels.tsx
// ============================================================

import { Hotel } from "@/data/hotelTypes";
import HotelCard from "./HotelCard";

interface FeaturedHotelsProps {
    hotels: Hotel[];
}

export default function FeaturedHotels({ hotels }: FeaturedHotelsProps) {
    return (
        <section className="py-8">
            <h2 className="section-heading text-xl font-bold text-gray-800 mb-4">Hotels loved by guests</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {hotels.map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} variant="featured" />
                ))}
            </div>
        </section>
    );
}

