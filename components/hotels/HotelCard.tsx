"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export interface Hotel {
  id: string;
  name: string;
  location: string;
  city: string;
  starRating: number;
  userRating: number;
  reviewCount: number;
  reviewTag: string; // "Excellent", "Very Good", etc.
  pricePerNight: number;
  originalPrice: number;
  discountPercent: number;
  images: string[];
  amenities: string[];
  tags: string[]; // "Free Breakfast", "Free Cancellation"
  isWishlisted?: boolean;
  distanceFromCenter: string;
  taxInfo: string;
}

export default function HotelCard({ hotel, nights = 1 }: { hotel: Hotel; nights?: number }) {
  const router = useRouter();
  const [wishlisted, setWishlisted] = useState(hotel.isWishlisted || false);
  const [imgIndex, setImgIndex] = useState(0);

  const totalPrice = hotel.pricePerNight * nights;

  const ratingColor =
    hotel.userRating >= 4.5 ? "bg-green-600" :
      hotel.userRating >= 4.0 ? "bg-green-500" :
        hotel.userRating >= 3.5 ? "bg-yellow-500" : "bg-orange-500";

  return (
    <div
      className="bg-white rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
      onClick={() => router.push(`/hotels/${hotel.id}`)}
    >
      <div className="flex flex-col md:flex-row">

        {/* Image Section */}
        <div className="relative md:w-72 h-52 md:h-auto flex-shrink-0 overflow-hidden">
          <img
            src={hotel.images[imgIndex] || `https://source.unsplash.com/400x300/?hotel,${hotel.city}`}
            alt={hotel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Thumbnail dots */}
          {hotel.images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {hotel.images.slice(0, 4).map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setImgIndex(i); }}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${i === imgIndex ? "bg-white" : "bg-white/50"}`}
                />
              ))}
            </div>
          )}

          {/* Wishlist */}
          <button
            onClick={(e) => { e.stopPropagation(); setWishlisted(!wishlisted); }}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
          >
            <svg className={`w-4 h-4 ${wishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`} fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Discount badge */}
          {hotel.discountPercent > 0 && (
            <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
              {hotel.discountPercent}% OFF
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="flex-1 p-4 flex flex-col justify-between">
          <div>
            {/* Name + Stars */}
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <h3 className="font-bold text-gray-900 text-base leading-tight group-hover:text-blue-600 transition-colors">
                  {hotel.name}
                </h3>
                <div className="flex items-center gap-1 mt-0.5">
                  {Array.from({ length: hotel.starRating }).map((_, i) => (
                    <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-xs text-gray-400 ml-1">{hotel.starRating} Star Hotel</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex flex-col items-end flex-shrink-0">
                <div className={`${ratingColor} text-white text-sm font-bold px-2 py-1 rounded-lg`}>
                  {hotel.userRating}
                </div>
                <span className="text-xs text-gray-500 mt-0.5">{hotel.reviewTag}</span>
                <span className="text-xs text-gray-400">{hotel.reviewCount.toLocaleString()} reviews</span>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
              <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span>{hotel.location}</span>
              <span className="text-gray-300">·</span>
              <span className="text-blue-500">{hotel.distanceFromCenter}</span>
            </div>

            {/* Amenities */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {hotel.amenities.slice(0, 4).map((a) => (
                <span key={a} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                  {a}
                </span>
              ))}
              {hotel.amenities.length > 4 && (
                <span className="text-xs text-blue-500 font-medium">+{hotel.amenities.length - 4} more</span>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {hotel.tags.map((tag) => (
                <span key={tag} className="text-xs text-green-600 font-semibold flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Price Section */}
          <div className="flex items-end justify-between mt-3 pt-3 border-t border-gray-100">
            <div>
              {hotel.originalPrice > hotel.pricePerNight && (
                <span className="text-xs text-gray-400 line-through block">
                  ₹{(hotel.originalPrice * nights).toLocaleString()}
                </span>
              )}
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900">₹{totalPrice.toLocaleString()}</span>
                <span className="text-xs text-gray-500">
                  {nights > 1 ? `for ${nights} nights` : "per night"}
                </span>
              </div>
              <span className="text-xs text-gray-400">{hotel.taxInfo}</span>
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); router.push(`/hotels/${hotel.id}`); }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-sm hover:shadow-md"
            >
              View Rooms →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}