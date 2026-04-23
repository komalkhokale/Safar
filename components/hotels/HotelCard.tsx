"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { HotelSearchResult } from "@/data/hotelCatalog";


// ✅ KEEP ONLY ONE FUNCTION (FIXED)
function getRatingColor(r: number) {
  if (r >= 9) return "bg-blue-500";
  if (r >= 8) return "bg-lime-500";
  if (r >= 7) return "bg-yellow-400";
  return "bg-orange-400"; // ✅ missing return fixed
}


// ✅ YOUR INTERFACE (unchanged)
export interface Hotel {
  id: string;
  name: string;
  location: string;
  city: string;
  starRating: number;
  userRating: number;
  ratingLabel: string;
  reviewCount: number;
  pricePerNight: number;
  nights: number;
  totalGuests: number;
  image: string;
  roomType: string;
  bedInfo: string;
  bathrooms: string;
  tags: string[];
  breakfastIncluded: boolean;
  freeCancellation: boolean;
  propertyType: string;
}

export type HotelCardData = HotelSearchResult;


// ✅ MAIN COMPONENT (unchanged except fixes)
export default function HotelCard({ hotel }: { hotel: HotelCardData }) {
  const router = useRouter();
  const totalPrice = hotel.pricePerNight * hotel.nights;
  const ratingColor = getRatingColor(hotel.userRating);

  return (
    <article
      className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-gray-300 transition-all duration-200 flex cursor-pointer group"
      onClick={() => router.push(`/hotels/${hotel.id}`)}
    >
      <div className="relative w-52 flex-shrink-0 overflow-hidden">
        <Image
          fill
          src={hotel.image}
          alt={hotel.name}
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setWishlisted((value) => !value);
          }}
          className="absolute top-2.5 right-2.5 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
        >
          ❤️
        </button>
      </div>

      <div className="flex-1 p-5 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-4">

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-base mb-0.5 truncate">
              {hotel.name}
            </h3>

            <p className="text-xs text-gray-400 mb-3">{hotel.location}</p>

            <p className="text-sm font-semibold text-gray-700 mb-1.5">
              {hotel.roomType}
            </p>

            {/* ✅ FIXED perks section */}
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {hotel.freeCancellation && (
                <span className="text-xs text-blue-600 font-medium">
                  Free cancellation
                </span>
              )}

              {hotel.breakfastIncluded && (
                <span className="text-xs text-green-600 font-medium">
                  {hotel.freeCancellation && "· "}Breakfast included
                </span>
              )}
            </div>

          </div>

          <div className="flex flex-col items-end gap-3">
            <div className={`${ratingColor} text-white px-2 py-1 rounded`}>
              {hotel.userRating}
            </div>

            <div className="text-right">
              <p className="text-2xl font-bold">${totalPrice}</p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/hotels/${hotel.id}`);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              See booking options
            </button>
          </div>

        </div>
      </div>
    </article>
  );
}