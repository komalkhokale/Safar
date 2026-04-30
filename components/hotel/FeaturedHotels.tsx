"use client";
// ============================================================
// components/hotel/FeaturedHotels.tsx
// ============================================================

import { Hotel } from "@/data/hotelTypes";
import PremiumHotelCard from "./PremiumHotelCard";  

interface FeaturedHotelsProps {
    hotels: Hotel[];
}

export default function FeaturedHotels({ hotels }: FeaturedHotelsProps) {
    return (
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="text-center text-3xl font-bold text-orange-500 mb-8">
          Hotels loved by guests
        </h2>

        <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-2">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="min-w-[260px]">
              <PremiumHotelCard hotel={hotel} />
            </div>
          ))}
        </div>
      </div>
    );
}

