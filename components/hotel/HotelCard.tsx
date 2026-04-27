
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

    // =====================================================
    // ✅ FEATURED CARD (YOUR IMAGE STYLE)
    // =====================================================
    if (variant === "featured") {
        return (
            <Link href={detailUrl}>
                <div className="relative h-[260px] rounded-2xl overflow-hidden group cursor-pointer">

                    {/* IMAGE */}
                    <img
                        src={hotel.images[0]}
                        alt={hotel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    {/* DARK OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* ❤️ HEART */}
                    <div className="absolute top-3 left-3 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </div>

                    {/* 💰 PRICE */}
                    <div className="absolute top-3 right-3 text-white text-xs bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                        ${hotel.pricePerNight}/Per day
                    </div>

                    {/* ========================= */}
                    {/* 🔥 GLASS BOTTOM CARD */}
                    {/* ========================= */}
                    <div className="absolute bottom-3 left-3 right-3">

                        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-3 flex items-center justify-between">

                            {/* TEXT */}
                            <div>
                                <p className="text-[11px] text-white/80 mb-1">
                                    Hotel in {hotel.location.city}
                                </p>
                                <p className="text-white font-semibold text-sm leading-tight">
                                    {hotel.name}
                                </p>
                            </div>

                            {/* ➡️ ARROW */}
                            <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </div>

                        </div>
                    </div>

                </div>
            </Link>
        );
    }

    // =====================================================
    // DEFAULT CARD (unchanged)
    // =====================================================
    return (
        <div className="bg-white rounded-xl shadow p-3">
            <p>{hotel.name}</p>
        </div>
    );
}   