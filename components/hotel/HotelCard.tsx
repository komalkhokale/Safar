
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

 
    if (variant === "featured" || variant === "search") {
      return (
        <Link href={detailUrl}>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition p-4 flex gap-4">
            {/* IMAGE */}
            <div className="w-[180px] h-[180px] rounded-xl overflow-hidden shrink-0">
              <img
                src={hotel.images[0]}
                alt={hotel.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* MIDDLE */}
            <div className="flex-1">
              {/* TITLE */}
              <h3 className="text-[18px] font-semibold text-gray-900">
                {hotel.name}
              </h3>

              {/* LOCATION + DISTANCE */}
              <p className="text-sm text-gray-500 mt-1">
                {hotel.location.distanceFromCenter || "0.4 km from city centre"}
              </p>

              {/* FEATURES */}
              <p className="text-sm text-gray-500 mt-1">
                {hotel.freeCancellation && "Free cancellation · "}
                {hotel.breakfastIncluded && "Breakfast included"}
              </p>

              {/* ROOM */}
              <div className="mt-3 text-sm">
                <p className="font-medium text-gray-800">Comfort room</p>
                <p className="text-gray-500 text-xs">
                  1x king size bed <br /> 1x bathroom
                </p>
              </div>

              {/* TAGS */}
              <div className="flex gap-2 mt-3">
                <span className="text-xs border border-blue-500 text-blue-600 px-3 py-1 rounded-full">
                  #Hot deal
                </span>
                <span className="text-xs border border-blue-500 text-blue-600 px-3 py-1 rounded-full">
                  #Popular
                </span>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex flex-col justify-between items-end min-w-[160px]">
              {/* RATING */}
              <div className="text-right">
                <p className="text-green-600 text-sm font-semibold">
                  {hotel.ratingLabel || "Excellent"}
                </p>

                <div className="flex items-center justify-end gap-2 mt-1">
                  <span className="text-xs text-gray-400">
                    {hotel.reviewCount || 1900} reviews
                  </span>

                  <span className="bg-green-500 text-white text-sm font-bold px-2 py-1 rounded-md">
                    {hotel.rating || 9.5}
                  </span>
                </div>
              </div>

              {/* PRICE + BUTTON */}
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">
                  ${hotel.pricePerNight}
                </p>

                <p className="text-xs text-gray-500">
                  {nights} nights, {guests} guests
                </p>

                <button className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold">
                  View Booking
                </button>
              </div>
            </div>
          </div>
        </Link>
      );
    }

    return (
        <div className="bg-white rounded-xl shadow p-3">
            <p>{hotel.name}</p>
        </div>
    );
}   