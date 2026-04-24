// "use client";
// // ============================================================
// // app/hotels/[id]/confirmation/page.tsx  — Booking confirmed (Image 6)
// // ============================================================

// import { useParams, useSearchParams } from "next/navigation";
// import { Suspense } from "react";
// import Link from "next/link";
// import BookingConfirmation from "@/components/hotel/BookingconFirmation";
// import { getHotelById } from "@/data/hotelData";
// import { calculateNights } from "@/data/hotelCatalog";

// function ConfirmationContent() {
//     const params = useParams();
//     const searchParams = useSearchParams();

//     const hotelId = params.id as string;
//     const hotel = getHotelById(hotelId);

//     const roomId = searchParams.get("roomId") || "";
//     const checkIn = searchParams.get("checkIn") || "";
//     const checkOut = searchParams.get("checkOut") || "";
//     const guests = Number(searchParams.get("guests") || 2);
//     const total = Number(searchParams.get("total") || 0);
//     const bookingRef = searchParams.get("ref") || "TRP-XXXXXXX";

//     if (!hotel) {
//         return (
//             <div className="min-h-screen flex flex-col items-center justify-center gap-3">
//                 <p className="text-gray-500">Booking not found.</p>
//                 <Link href="/hotels" className="text-blue-600 hover:underline text-sm">
//                     Back to Hotels
//                 </Link>
//             </div>
//         );
//     }

//     const room = hotel.rooms.find((r) => r.id === roomId) || hotel.rooms[0];
//     const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 5;

//     const customerName = `${data.firstName || ""} ${data.lastName || ""}`;

//     return (
//         <div className="min-h-screen bg-gray-50">
//             {/* Top bar */}
//             <div className="bg-white border-b border-gray-200">
//                 <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
//                     <Link href="/hotels" className="font-bold text-blue-600 text-lg tracking-tight">
//                         Tripster
//                     </Link>
//                     <span className="text-sm text-gray-500">Booking confirmed ✓</span>
//                 </div>
//             </div>

//             <div className="max-w-5xl mx-auto px-4 py-8">
//                 {/* Page title */}
//                 <div className="mb-6">
//                     <h1 className="text-2xl font-bold text-gray-900">Booking Confirmation</h1>
//                     <p className="text-sm text-gray-500 mt-0.5">
//                         Reference: <span className="font-mono font-bold text-gray-800">{bookingRef}</span>
//                     </p>
//                 </div>

//                 <BookingConfirmation
//                     hotel={hotel}
//                     room={room}
//                     checkIn={checkIn}
//                     checkOut={checkOut}
//                     nights={nights}
//                     totalPrice={total}
//                     bookingRef={bookingRef}
//                     customerName={customerName} 
//                 />
//             </div>
//         </div>
//     );
// }

// export default function HotelConfirmationPage() {
//     return (
//         <Suspense
//             fallback={
//                 <div className="min-h-screen flex items-center justify-center">
//                     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
//                 </div>
//             }
//         >
//             <ConfirmationContent />
//         </Suspense>
//     );
// }

"use client";
// ============================================================
// app/hotels/[id]/confirmation/page.tsx
// ============================================================

import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import BookingConfirmation from "@/components/hotel/BookingconFirmation";
import { getHotelById } from "@/data/hotelData";
import { calculateNights } from "@/data/hotelCatalog";

function ConfirmationContent() {
    const params = useParams();
    const searchParams = useSearchParams();

    const [data, setData] = useState<any>(null); // ✅ ADD

    // ✅ LOAD sessionStorage DATA
    useEffect(() => {
        const stored = sessionStorage.getItem("lastBooking");
        if (stored) {
            setData(JSON.parse(stored));
        }
    }, []);

    const hotelId = params.id as string;
    const hotel = getHotelById(hotelId);

    const roomId = searchParams.get("roomId") || "";
    const checkIn = searchParams.get("checkIn") || "";
    const checkOut = searchParams.get("checkOut") || "";
    const guests = Number(searchParams.get("guests") || 2);
    const total = Number(searchParams.get("total") || 0);
    const bookingRef = searchParams.get("ref") || "TRP-XXXXXXX";

    if (!hotel) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-3">
                <p className="text-gray-500">Booking not found.</p>
                <Link href="/hotels" className="text-blue-600 hover:underline text-sm">
                    Back to Hotels
                </Link>
            </div>
        );
    }

    // ⛔ WAIT till data loads
    if (!data) {
        return <p className="text-center mt-10">Loading...</p>;
    }

    const room = hotel.rooms.find((r) => r.id === roomId) || hotel.rooms[0];
    const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 5;

    // ✅ FIXED NAME
    const customerName = `${data.firstName || ""} ${data.lastName || ""}`;

    return (
        <div className="min-h-screen bg-gray-50">
            

            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* Page title */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">Booking Confirmation</h1>
                    <p className="text-sm text-gray-500 mt-0.5">
                        Reference: <span className="font-mono font-bold text-gray-800">{bookingRef}</span>
                    </p>
                </div>

                <BookingConfirmation
                    hotel={hotel}
                    room={room}
                    checkIn={checkIn}
                    checkOut={checkOut}
                    nights={nights}
                    totalPrice={total}
                    bookingRef={bookingRef}
                    customerName={customerName}   // ✅ NOW WORKS
                />
            </div>
        </div>
    );
}

export default function HotelConfirmationPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
                </div>
            }
        >
            <ConfirmationContent />
        </Suspense>
    );
}