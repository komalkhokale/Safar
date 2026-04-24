"use client";
// ============================================================
// components/hotel/HotelRoomCard.tsx
// ============================================================

import Link from "next/link";
import { HotelRoom } from "@/data/hotelTypes";

interface HotelRoomCardProps {
    room: HotelRoom;
    hotelId: string;
    nights: number;
    checkIn: string;
    checkOut: string;
    guests: number;
}

export default function HotelRoomCard({
    room,
    hotelId,
    nights,
    checkIn,
    checkOut,
    guests,
}: HotelRoomCardProps) {
    const totalPrice = room.pricePerNight * Math.max(nights, 1);
    const bookingUrl = `/hotels/${hotelId}/book?roomId=${room.id}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}&nights=${nights}`;

    return (
        <div className="border border-gray-200 rounded-xl overflow-hidden flex gap-4 p-4 hover:border-blue-300 transition-colors">
            {/* Room image */}
            <div className="w-36 h-28 flex-shrink-0 rounded-lg overflow-hidden">
                <img
                    src={room.images[0]}
                    alt={room.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Room details */}
            <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="font-semibold text-gray-900 text-sm">{room.name}</h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                            {room.guests} person{room.guests > 1 ? "s" : ""} · {room.beds} · {room.size}
                        </p>
                    </div>
                    {room.tags?.map((t) => (
                        <span key={t} className="text-xs bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0">
                            {t}
                        </span>
                    ))}
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
                    {room.amenities.slice(0, 4).map((a) => (
                        <span key={a} className="flex items-center gap-1 text-xs text-gray-500">
                            <svg className="w-3 h-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                            {a}
                        </span>
                    ))}
                </div>
            </div>

            {/* Price & Book */}
            <div className="flex flex-col items-end justify-between flex-shrink-0 min-w-[130px]">
                <div className="text-right">
                    <p className="text-xs text-gray-400">{Math.max(nights, 1)} night{nights > 1 ? "s" : ""}</p>
                    <p className="text-xl font-bold text-gray-900">${totalPrice.toLocaleString()}</p>
                    <p className="text-xs text-gray-400">${room.pricePerNight}/night</p>
                </div>
                <Link
                    href={bookingUrl}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                >
                    Book now for ${totalPrice}
                </Link>
            </div>
        </div>
    );
}