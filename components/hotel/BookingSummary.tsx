"use client";
// ============================================================
// components/hotel/BookingSummary.tsx
// ============================================================

import { Hotel, HotelRoom } from "@/data/hotelTypes";
import { formatDate } from "@/data/hotelCatalog";

interface BookingSummaryProps {
    hotel: Hotel;
    room: HotelRoom;
    checkIn: string;
    checkOut: string;
    nights: number;
    onBook?: () => void;
    showBookButton?: boolean;
    isSubmitting?: boolean;
}

export default function BookingSummary({
    hotel,
    room,
    checkIn,
    checkOut,
    nights,
    onBook,
    showBookButton = true,
    isSubmitting = false,
}: BookingSummaryProps) {
    const roomTotal = room.pricePerNight * nights;
    const cityTax = Math.round(roomTotal * 0.07);
    const serviceFee = 20;
    const totalPrice = roomTotal + cityTax + serviceFee;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-4 mt-7">
            {/* Hotel image */}
            <div className="relative h-40">
                <img
                    src={hotel.images[0]}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-4 space-y-3">
                {/* Hotel info */}
                <div>
                    <h3 className="font-bold text-gray-900">{hotel.name}</h3>
                    <div className="flex items-center gap-1">
                        {Array.from({ length: hotel.stars }).map((_, i) => (
                            <svg key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{hotel.tagline}</p>
                </div>

                <hr className="border-gray-100" />

                {/* Dates */}
                <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-500">Check-in</span>
                        <span className="font-medium text-gray-800 text-xs text-right max-w-[55%]">
                            {checkIn ? formatDate(checkIn) : "—"}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Check-out</span>
                        <span className="font-medium text-gray-800 text-xs text-right max-w-[55%]">
                            {checkOut ? formatDate(checkOut) : "—"}
                        </span>
                    </div>
                </div>

                <hr className="border-gray-100" />

                {/* Room */}
                <div>
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Room</p>
                    <p className="text-sm text-gray-800">{room.name}</p>
                </div>

                <hr className="border-gray-100" />

                {/* Price breakdown */}
                <div className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">
                            Price per night
                        </span>
                        <span className="text-gray-800">${room.pricePerNight}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">{nights} night{nights > 1 ? "s" : ""}</span>
                        <span className="text-gray-800">${roomTotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">City tax</span>
                        <span className="text-gray-800">${cityTax}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Service fee</span>
                        <span className="text-gray-800">${serviceFee}</span>
                    </div>
                    <hr className="border-gray-100 my-1" />
                    <div className="flex justify-between font-bold">
                        <span className="text-gray-900">TOTAL</span>
                        <span className="text-gray-900 text-lg">${totalPrice}</span>
                    </div>
                </div>

                {/* Book button */}
                {showBookButton && onBook && (
                    <button
                        onClick={onBook}
                        disabled={isSubmitting}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3 rounded-xl transition-colors text-sm"
                    >
                        {isSubmitting ? "Processing..." : "Book now"}
                    </button>
                )}
            </div>
        </div>
    );
}