
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { HotelSearchResult } from "@/data/hotelCatalog";

HEAD
function getRatingColor(rating: number) {
  if (rating >= 9) return "bg-green-500";
  if (rating >= 8) return "bg-lime-500";
  if (rating >= 7) return "bg-yellow-400";

export interface Hotel {
  id: string;
  name: string;
  location: string;         // e.g. "0.4 km from city centre"
  city: string;
  starRating: number;
  userRating: number;       // out of 10
  ratingLabel: string;      // "Excellent", "Very good", etc.
  reviewCount: number;
  pricePerNight: number;    // in USD/INR
  nights: number;
  totalGuests: number;
  image: string;
  roomType: string;         // "Comfort room"
  bedInfo: string;          // "1x king size bed"
  bathrooms: string;        // "1x bathroom"
  tags: string[];           // ["after deal", "popular"]
  breakfastIncluded: boolean;
  freeCancellation: boolean;
  propertyType: string;
}

function getRatingColor(r: number) {
  if (r >= 9) return "bg-blue-500";
  if (r >= 8) return "bg-lime-500";
  if (r >= 7) return "bg-yellow-400";

  return "bg-orange-400";
}

export type HotelCardData = HotelSearchResult;

export default function HotelCard({ hotel }: { hotel: HotelCardData }) {
  const router = useRouter();
  const [wishlisted, setWishlisted] = useState(false);
  const totalPrice = hotel.pricePerNight * hotel.nights;
  const ratingColor = getRatingColor(hotel.userRating);

  return (
    <article
      className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-gray-300 transition-all duration-200 flex cursor-pointer group"
      onClick={() => router.push(`/hotels/${hotel.id}`)}
    >
      <div className="relative w-52 flex-shrink-0 overflow-hidden">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setWishlisted((value) => !value);
          }}
          className="absolute top-2.5 right-2.5 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg
            className={`w-3.5 h-3.5 ${wishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`}
            fill={wishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      <div className="flex-1 p-5 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-base group-hover:text-blue-600 transition-colors mb-0.5 truncate">
              {hotel.name}
            </h3>
            <p className="text-xs text-gray-400 mb-3">{hotel.location}</p>

            <p className="text-sm font-semibold text-gray-700 mb-1.5">{hotel.roomType}</p>

            <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 6h18M3 14h18M3 18h18" />
                </svg>
                {hotel.bedInfo}
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8-9h1M3 12H2m15.364 6.364l.707.707M5.636 5.636l-.707-.707M18.364 5.636l.707-.707M5.636 18.364l-.707.707" />
                </svg>
                {hotel.bathrooms}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-2">
              {hotel.freeCancellation && (
                <span className="text-xs text-blue-600 font-medium">Free cancellation</span>
              )}
              {hotel.breakfastIncluded && (

                <span className="text-xs text-green-600 font-medium">Breakfast included</span>

                <span className="text-xs text-blue-600 font-medium">
                  {hotel.freeCancellation && "· "}Breakfast included
                </span>

              )}
            </div>

            {hotel.tags.length > 0 && (
              <div className="flex gap-1.5 flex-wrap">
                {hotel.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-gray-400 border border-gray-200 bg-gray-50 px-2 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col items-end gap-3 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="text-right">
                <p className="text-sm font-bold text-gray-800 leading-tight">{hotel.ratingLabel}</p>
                <p className="text-xs text-gray-400">{hotel.reviewCount.toLocaleString()} reviews</p>
              </div>
              <div className={`${ratingColor} text-white font-extrabold text-sm w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0`}>
                {hotel.userRating}
              </div>
            </div>

            <div className="text-right">
              <p className="text-2xl font-extrabold text-gray-900">${totalPrice}</p>
              <p className="text-xs text-gray-400">
                {hotel.nights} night{hotel.nights > 1 ? "s" : ""}, {hotel.totalGuests} guest{hotel.totalGuests > 1 ? "s" : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                router.push(`/hotels/${hotel.id}`);
              }}
              className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap"
            >
              See booking options
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
