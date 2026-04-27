// "use client";
// // ============================================================
// // app/hotels/[id]/book/page.tsx  — Booking form (Image 5)
// // ============================================================

// import { useParams, useSearchParams, useRouter } from "next/navigation";
// import { Suspense, useState } from "react";
// import Link from "next/link";
// import BookingForm from "@/components/hotel/BookingForm";
// import BookingSummary from "@/components/hotel/BookingSummary";
// import { getHotelById } from "@/data/hotelData";
// import { calculateNights, generateBookingRef } from "@/data/hotelCatalog";
// import { BookingDetails } from "@/data/hotelTypes";

// function BookPage() {
//     const params = useParams();
//     const searchParams = useSearchParams();
//     const router = useRouter();
//     const [isSubmitting, setIsSubmitting] = useState(false);

//     const hotelId = params.id as string;
//     const hotel = getHotelById(hotelId);

//     const roomId = searchParams.get("roomId") || "";
//     const checkIn = searchParams.get("checkIn") || "";
//     const checkOut = searchParams.get("checkOut") || "";
//     const guests = Number(searchParams.get("guests") || 2);

//     if (!hotel) {
//         return (
//             <div className="min-h-screen flex flex-col items-center justify-center gap-3">
//                 <p className="text-gray-500">Hotel not found.</p>
//                 <Link href="/hotels" className="text-blue-600 hover:underline text-sm">Back to Hotels</Link>
//             </div>
//         );
//     }

//     // const room = hotel.rooms.find((r) => r.id === roomId) || hotel.rooms[0];

//     const room =
//         hotel.rooms?.find((r) => r.id === roomId) ||
//         hotel.rooms?.[0] ||
//         null;

//     const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 5;

//     const roomTotal = room.pricePerNight * nights;
//     const cityTax = Math.round(roomTotal * 0.07);
//     const serviceFee = 20;
//     const totalPrice = roomTotal + cityTax + serviceFee;

//     async function handleBook(formData: Partial<BookingDetails>) {
//         setIsSubmitting(true);
//         // Simulate API call
//         await new Promise((res) => setTimeout(res, 1200));
//         const ref = generateBookingRef();
//         // Store in sessionStorage for confirmation page
//         if (typeof window !== "undefined") {
//             sessionStorage.setItem(
//                 "lastBooking",
//                 JSON.stringify({
//                     ...formData,
//                     hotelId,
//                     roomId: room.id,
//                     checkIn,
//                     checkOut,
//                     guests,
//                     nights,
//                     totalPrice,
//                     bookingRef: ref,
//                 })
//             );
//         }
//         router.push(`/hotels/${hotelId}/confirmation?ref=${ref}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}&roomId=${room.id}&total=${totalPrice}`);
//     }

//     return (
//         <div className="min-h-screen bg-gray-50">
//             {/* Header bar */}
//             <div className="bg-white border-b border-gray-200">
//                 <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
//                     <Link
//                         href={`/hotels/${hotelId}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
//                         className="text-gray-500 hover:text-gray-800"
//                     >
//                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                         </svg>
//                     </Link>
//                     <h1 className="font-bold text-gray-900">Book {hotel.name}</h1>
//                 </div>
//             </div>
            

//             <div className="max-w-5xl mx-auto px-4 py-6">
//                 <div className="grid grid-cols-3 gap-6">
//                     {/* Left: form (2/3 width) */}
//                     <div className="col-span-2">
//                         <BookingForm
//                             hotel={hotel}
//                             onSubmit={handleBook}
//                             isSubmitting={isSubmitting}
//                         />
//                     </div>

//                     {/* Right: summary (1/3 width) */}
//                     <div className="col-span-1">
//                         <BookingSummary
//                             hotel={hotel}
//                             room={room}
//                             checkIn={checkIn}
//                             checkOut={checkOut}
//                             nights={nights}
//                             onBook={() => {
//                                 // Trigger form submission from summary button too
//                                 const btn = document.getElementById("submit-booking-btn");
//                                 btn?.click();
//                             }}
//                             showBookButton={true}
//                             isSubmitting={isSubmitting}
//                         />

//                         {/* Hidden trigger button for summary's book button */}
//                         <button
//                             id="submit-booking-btn"
//                             className="hidden"
//                             onClick={() => handleBook({})}
//                         />
//                     </div>
//                 </div>

//                 {/* Bottom Book Now button */}
//                 <div className="mt-6 flex justify-center">
//                     {/* <button
//                         onClick={() => handleBook({})}
//                         disabled={isSubmitting}
//                         className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold px-12 py-3.5 rounded-xl text-sm transition-colors"
//                     >
//                         {isSubmitting ? "Processing your booking..." : "Book now"}
//                     </button> */}
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default function HotelBookPage() {
//     return (
//         <Suspense fallback={
//             <div className="min-h-screen flex items-center justify-center">
//                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
//             </div>
//         }>
//             <BookPage />
//         </Suspense>
//     );
// }

"use client";
// ============================================================
// app/hotels/[id]/book/page.tsx  — FIXED VERSION
// ============================================================

import { useParams, useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import BookingForm from "@/components/hotel/BookingForm";
import BookingSummary from "@/components/hotel/BookingSummary";
import { getHotelById } from "@/data/hotelData";
import { calculateNights, generateBookingRef } from "@/data/hotelCatalog";
import { BookingDetails } from "@/data/hotelTypes";

function BookPage() {
    const params = useParams();
    const searchParams = useSearchParams();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const hotelId = params.id as string;
    const hotel = getHotelById(hotelId);

    const roomId = searchParams.get("roomId") || "";
    const checkIn = searchParams.get("checkIn") || "";
    const checkOut = searchParams.get("checkOut") || "";
    const guests = Number(searchParams.get("guests") || 2);

    // ❌ Hotel not found
    if (!hotel) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-3">
                <p className="text-gray-500">Hotel not found.</p>
                <Link href="/hotels" className="text-blue-600 hover:underline text-sm">
                    Back to Hotels
                </Link>
            </div>
        );
    }

    // ✅ SAFE ROOM LOGIC
    const room =
        hotel.rooms?.find((r) => r.id === roomId) ||
        hotel.rooms?.[0] ||
        null;

    // ❌ ROOM NOT FOUND (IMPORTANT FIX)
    if (!room) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-3">
                <p className="text-gray-500">Room not available.</p>
                <Link href="/hotels" className="text-blue-600 hover:underline text-sm">
                    Back to Hotels
                </Link>
            </div>
        );
    }

    // ✅ SAFE CALCULATIONS
    const nights =
        checkIn && checkOut ? calculateNights(checkIn, checkOut) : 5;

    const pricePerNight = room.pricePerNight ?? 0;
    const roomTotal = pricePerNight * nights;
    const cityTax = Math.round(roomTotal * 0.07);
    const serviceFee = 20;
    const totalPrice = roomTotal + cityTax + serviceFee;

    // ✅ BOOK HANDLER
    async function handleBook(formData: Partial<BookingDetails>) {
        setIsSubmitting(true);

        await new Promise((res) => setTimeout(res, 1200));

        const ref = generateBookingRef();

        if (typeof window !== "undefined") {
            sessionStorage.setItem(
                "lastBooking",
                JSON.stringify({
                    ...formData,
                    hotelId,
                    roomId: room?.id || "",
                    checkIn,
                    checkOut,
                    guests,
                    nights,
                    totalPrice,
                    bookingRef: ref,
                })
            );
        }

        router.push(
            `/hotels/${hotelId}/confirmation?ref=${ref}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}&roomId=${room?.id}&total=${totalPrice}`
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
                    <Link
                        href={`/hotels/${hotelId}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
                        className="text-gray-500 hover:text-gray-800"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                    </Link>
                    <h1 className="font-bold text-gray-900">
                        Book {hotel.name}
                    </h1>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-6">
                <div className="grid grid-cols-3 gap-6">

                    {/* LEFT FORM */}
                    <div className="col-span-2">
                        <BookingForm
                            hotel={hotel}
                            onSubmit={handleBook}
                            isSubmitting={isSubmitting}
                        />
                    </div>

                    {/* RIGHT SUMMARY */}
                    <div className="col-span-1">
                        <BookingSummary
                            hotel={hotel}
                            room={room}
                            checkIn={checkIn}
                            checkOut={checkOut}
                            nights={nights}
                            onBook={() => {
                                const btn = document.getElementById("submit-booking-btn");
                                btn?.click();
                            }}
                            showBookButton={true}
                            isSubmitting={isSubmitting}
                        />

                        <button
                            id="submit-booking-btn"
                            className="hidden"
                            onClick={() => handleBook({})}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function HotelBookPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
                </div>
            }
        >
            <BookPage />
        </Suspense>
    );
}