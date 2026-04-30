"use client";

import Link from "next/link";
import { Hotel } from "@/data/hotelTypes";
import { Heart } from "lucide-react";

interface Props {
  hotel: Hotel;
}

export default function PremiumHotelCard({ hotel }: Props) {
  if (!hotel) return null;

  return (  
    <Link href={`/hotels/${hotel.id}`}>
      <div className="relative w-[260px] h-[320px] rounded-2xl overflow-hidden group cursor-pointer">
        {/* IMAGE */}
        <img
          src={hotel.images?.[0]}
          alt={hotel.name}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* DARK GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* TOP BADGES */}
        <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
          <Heart className="w-4 h-4 text-white" />
        </div>

        <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
          ${hotel.pricePerNight}/Per day
        </div>

        {/* BOTTOM CONTENT */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-3 flex items-center justify-between">
            {/* TEXT */}
            <div>
              <p className="text-[11px] text-white/80 mb-1">
                Hotel in {hotel.location.city}
              </p>

              <p className="text-white font-semibold text-sm leading-tight line-clamp-2">
                {hotel.name}
              </p>
            </div>

            {/* ARROW BUTTON */}
            <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M17 7H7M17 7V17"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
