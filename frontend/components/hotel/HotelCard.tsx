"use client";

import Link from "next/link";
import { useState } from "react";

const FALLBACK_HOTEL_IMAGE =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=800&fit=crop&q=80";
const LOCAL_FALLBACK_HOTEL_IMAGE = "/media/hotels/taj.png";

function isPlaceholderImage(image?: string) {
  const normalizedImage = image?.trim().toLowerCase() ?? "";

  return (
    normalizedImage.length === 0 ||
    normalizedImage.includes("placehold.co") ||
    normalizedImage.includes("placeholder.com") ||
    normalizedImage.includes("via.placeholder.com")
  );
}

function getHotelImage(image?: string) {
  return isPlaceholderImage(image) ? FALLBACK_HOTEL_IMAGE : image;
}

interface HotelCardProps {
  hotel: {
    id: string;
    name: string;
    images?: string[];
    rating?: number;
    ratingLabel?: string;
    reviewCount?: number;
    starRating?: number;
    freeCancellation?: boolean;
    breakfastIncluded?: boolean;
    location?: {
      distanceFromCenter?: string;
    };
    rooms?: Array<{
      pricePerNight?: number;
    }>;
    pricePerNight?: number;
    reviews?: unknown[];
  };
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
const [liked, setLiked] = useState(false);

  const detailUrl = `/hotels/${hotel.id}?${params.toString()}`;
  const pricePerNight = hotel.pricePerNight ?? hotel.rooms?.[0]?.pricePerNight ?? 0;
  const formattedPrice = pricePerNight.toLocaleString("en-IN");
  const hotelImage = getHotelImage(hotel.images?.[0]);
  const ratingValue = hotel.rating ?? hotel.starRating ?? 9.5;
  const ratingLabel = hotel.ratingLabel || `${hotel.starRating || 0} star hotel`;
  const reviewCount = hotel.reviewCount ?? hotel.reviews?.length ?? 1900;
  const distanceFromCenter = hotel.location?.distanceFromCenter || "0.4 km from city centre";
  const freeCancellation = hotel.freeCancellation ?? false;
  const breakfastIncluded = hotel.breakfastIncluded ?? false;
  const cardHoverClass =
    variant === "search"
      ? "transition-all duration-200 ease-[ease] hover:border-2 hover:border-[#008CFF] hover:shadow-[0_4px_20px_rgba(0,140,255,0.15)] hover:-translate-y-0.5"
      : "transition hover:shadow-md";

  if (variant === "featured" || variant === "search") {
    return (
      <Link href={detailUrl}>
        <div
          className={`bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex mb-5 gap-4 ${cardHoverClass}`}
        >
          <div className="relative w-[180px] h-[180px] rounded-xl overflow-hidden shrink-0">
            {/* WISHLIST */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                setLiked((v) => !v);
              }}
              className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-2xl border backdrop-blur transition-all duration-200
  ${
    liked
      ? "border-red-200 bg-red-50"
      : "border-white/30 bg-white/90 hover:bg-white"
  }`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill={liked ? "#ef4444" : "none"}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 21s-6.716-4.35-9.192-8.192C.331 9.295 2.12 4.5 6.75 4.5c2.008 0 3.354 1.022 4.25 2.09C11.896 5.522 13.242 4.5 15.25 4.5c4.63 0 6.419 4.795 3.942 8.308C18.716 16.65 12 21 12 21z"
                  stroke={liked ? "#ef4444" : "#64748b"}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <img
              src={hotelImage}
              alt={hotel.name}
              className="w-full h-full object-cover"
              onError={(event) => {
                if (
                  event.currentTarget.src.endsWith(LOCAL_FALLBACK_HOTEL_IMAGE)
                ) {
                  return;
                }

                event.currentTarget.src = LOCAL_FALLBACK_HOTEL_IMAGE;
              }}
            />
          </div>

          <div className="flex-1">
            <h3 className="text-[18px] font-semibold text-gray-900">
              {hotel.name}
            </h3>

            <p className="text-sm text-gray-500 mt-1">{distanceFromCenter}</p>

            <p className="text-sm text-gray-500 mt-1">
              {freeCancellation ? "Free cancellation · " : ""}
              {breakfastIncluded ? "Breakfast included" : ""}
            </p>

            <div className="mt-3 text-sm">
              <p className="font-medium text-gray-800">Comfort room</p>
              <p className="text-gray-500 text-xs">
                1x king size bed <br /> 1x bathroom
              </p>
            </div>

            <div className="flex gap-2 mt-3">
              <span className="text-xs border border-blue-500 text-blue-600 px-3 py-1 rounded-full">
                #Hot deal
              </span>
              <span className="text-xs border border-blue-500 text-blue-600 px-3 py-1 rounded-full">
                #Popular
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between items-end min-w-[160px]">
            <div className="text-right">
              <p className="text-green-600 text-sm font-semibold">
                {ratingLabel}
              </p>

              <div className="flex items-center justify-end gap-2 mt-1">
                <span className="text-xs text-gray-400">
                  {reviewCount} reviews
                </span>

                <span className="bg-green-500 text-white text-sm font-bold px-2 py-1 rounded-md">
                  {ratingValue}
                </span>
              </div>
            </div>

            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900">
                ₹{formattedPrice}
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
