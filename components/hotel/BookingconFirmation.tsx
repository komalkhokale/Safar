// "use client";
// // ============================================================
// // components/hotel/BookingConfirmation.tsx
// // ============================================================

// import Link from "next/link";
// import { Hotel, HotelRoom } from "@/data/hotelTypes";
// import { formatDate } from "@/data/hotelCatalog";
// import { LiaHotelSolid } from "react-icons/lia";
// import { FaRegCalendarAlt } from "react-icons/fa";
// import jsPDF from "jspdf";

// interface BookingConfirmationProps {
//     hotel: Hotel;
//     room: HotelRoom;
//     checkIn: string;
//     checkOut: string;
//     nights: number;
//     totalPrice: number;
//     bookingRef: string;
//     email?: string;
// }

// export default function BookingConfirmation({
//     hotel,
//     room,
//     checkIn,
//     checkOut,
//     nights,
//     totalPrice,
//     bookingRef,
//     email,
// }: BookingConfirmationProps) {
//     return (
//         <div className="max-w-3xl mx-auto">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                 {/* Left: booking info */}
//                 <div>
//                     {/* Hotel card */}
//                     <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-5">
//                         <div className="flex gap-3">
//                             <img
//                                 src={hotel.images[0]}
//                                 alt={hotel.name}
//                                 className="w-24 h-20 object-cover rounded-lg flex-shrink-0"
//                             />
//                             <div>
//                                 <h3 className="font-bold text-gray-900 text-sm">{hotel.name}</h3>
//                                 <div className="flex items-center gap-0.5 mt-0.5">
//                                     {Array.from({ length: hotel.stars }).map((_, i) => (
//                                         <svg key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
//                                             <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                                         </svg>
//                                     ))}
//                                 </div>
//                                 <p className="text-xs text-gray-500 mt-1">{hotel.tagline}</p>
//                             </div>
//                         </div>

//                         <hr className="border-gray-100 my-3" />

//                         <div className="space-y-2 text-sm">
//                             <div className="flex gap-3">
//                                 <span className="text-blue-500"><FaRegCalendarAlt /></span>
//                                 <div>
//                                     <p className="text-gray-500 text-xs">Check-in</p>
//                                     <p className="font-medium text-gray-800">{formatDate(checkIn)}, from {hotel.policies.checkIn.replace("From ", "")}</p>
//                                 </div>
//                             </div>
//                             <div className="flex gap-3">
//                                 <span className="text-blue-500"><FaRegCalendarAlt /></span>
//                                 <div>
//                                     <p className="text-gray-500 text-xs">Check-out</p>
//                                     <p className="font-medium text-gray-800">{formatDate(checkOut)}, until {hotel.policies.checkOut.replace("Until ", "")}</p>
//                                 </div>
//                             </div>
//                         </div>

//                         <hr className="border-gray-100 my-3" />

//                         <p className="text-sm text-gray-700 font-medium">{room.name}</p>
//                     </div>

//                     {/* Trip starts */}
//                     <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-5">
//                         <h3 className="font-bold text-gray-900 mb-3">
//                             Your trip starts {formatDate(checkIn)}
//                         </h3>
//                         <div className="space-y-2 text-sm">
//                             <div className="flex gap-3">
//                                 <span><LiaHotelSolid /></span>
//                                 <div>
//                                     <p className="text-gray-500 text-xs">Check-in</p>
//                                     <p className="text-gray-800">{formatDate(checkIn)}, from {hotel.policies.checkIn.replace("From ", "")}</p>
//                                 </div>
//                             </div>
//                             <div className="flex gap-3">
//                                 <span><LiaHotelSolid /></span>
//                                 <div>
//                                     <p className="text-gray-500 text-xs">Check-out</p>
//                                     <p className="text-gray-800">{formatDate(checkOut)}, until {hotel.policies.checkOut.replace("Until ", "")}</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Contact info */}
//                     <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-5">
//                         <div className="space-y-2 text-sm">
//                             <div className="flex justify-between">
//                                 <span className="text-gray-500">Hotel address</span>
//                                 <span className="text-gray-800 text-right max-w-[55%] text-xs">{hotel.location.address}</span>
//                             </div>
//                             <div className="flex justify-between">
//                                 <span className="text-gray-500">E-mail</span>
//                                 <span className="text-blue-600 text-xs">desk@hotel{hotel.id}.dk</span>
//                             </div>
//                             <div className="flex justify-between">
//                                 <span className="text-gray-500">Telephone</span>
//                                 <span className="text-gray-800 text-xs">+49 001 001 030</span>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Total */}
//                     <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-5">
//                         <div className="flex justify-between items-center">
//                             <span className="font-bold text-gray-900">Total price</span>
//                             <div className="flex items-center gap-2">
//                                 <span className="text-xl font-bold text-gray-900">${totalPrice}</span>
//                                 <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">paid</span>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Actions */}
//                     <div className="flex gap-3">
//                         <Link
//                             href={`/hotels/${hotel.id}`}
//                             className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 rounded-xl text-center transition-colors"
//                         >
//                             Contact property
//                         </Link>
//                         <button className="flex-1 border border-gray-300 hover:border-red-400 text-gray-700 hover:text-red-600 font-semibold text-sm py-3 rounded-xl transition-colors">
//                             Cancel reservation
//                         </button>
//                     </div>
//                 </div>

//                 {/* Right: Confirmation badge */}
//                 <div className="flex flex-col items-center justify-start pt-8">
//                     <div className="flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
//                         <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
//                         </svg>
//                     </div>
//                     <h2 className="text-xl font-bold text-gray-900 text-center">
//                         Your booking is now confirmed!
//                     </h2>
//                     <p className="text-sm text-gray-500 mt-2 text-center">
//                         Booking reference: <span className="font-mono font-bold text-gray-800">{bookingRef}</span>
//                     </p>
//                     {email && (
//                         <p className="text-sm text-gray-400 mt-1 text-center">
//                             Confirmation sent to {email}
//                         </p>
//                     )}
//                     <Link
//                         href="/hotels"
//                         className="mt-6 text-blue-600 hover:underline text-sm"
//                     >
//                         ← Search more hotels
//                     </Link>
//                 </div>
//             </div>
//         </div>
//     );
// }


"use client";
// ============================================================
// components/hotel/BookingConfirmation.tsx
// ============================================================

import Link from "next/link";
import { Hotel, HotelRoom } from "@/data/hotelTypes";
import { formatDate } from "@/data/hotelCatalog";
import { LiaHotelSolid } from "react-icons/lia";
import { FaRegCalendarAlt } from "react-icons/fa";
import jsPDF from "jspdf";

interface BookingConfirmationProps {
    hotel: Hotel;
    room: HotelRoom;
    checkIn: string;
    checkOut: string;
    nights: number;
    totalPrice: number;
    bookingRef: string;
    email?: string;
    customerName?: string;
}

export default function BookingConfirmation({
    hotel,
    room,
    checkIn,
    checkOut,
    nights,
    totalPrice,
    bookingRef,
    email,
    customerName,
}: BookingConfirmationProps) {

    // ✅ PDF FUNCTION (ADDED)
    function downloadInvoice() {
        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.text("Hotel Booking Invoice", 20, 20);

        doc.setFontSize(12);
        doc.text(`Guest: ${customerName || "Guest"}`, 20, 30); // ✅ NAME

        doc.setFontSize(12);
        doc.text(`Hotel: ${hotel.name}`, 20, 40);
        doc.text(`Room: ${room.name}`, 20, 50);
        doc.text(`Check-in: ${formatDate(checkIn)}`, 20, 60);
        doc.text(`Check-out: ${formatDate(checkOut)}`, 20, 70);
        doc.text(`Nights: ${nights}`, 20, 80);
        doc.text(`Total Paid: $${totalPrice}`, 20, 90);
        doc.text(`Booking Ref: ${bookingRef}`, 20, 100);

        doc.save(`invoice-${bookingRef}.pdf`);
    }

    return (
        <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left: booking info */}
                <div>
                    {/* Hotel card */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-5">
                        <div className="flex gap-3">
                            <img
                                src={hotel.images[0]}
                                alt={hotel.name}
                                className="w-24 h-20 object-cover rounded-lg flex-shrink-0"
                            />
                            <div>
                                <h3 className="font-bold text-gray-900 text-sm">{hotel.name}</h3>
                                <div className="flex items-center gap-0.5 mt-0.5">
                                    {Array.from({ length: hotel.stars }).map((_, i) => (
                                        <svg key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="text-xs text-gray-500 mt-1">{hotel.tagline}</p>
                            </div>
                        </div>

                        <hr className="border-gray-100 my-3" />

                        <div className="space-y-2 text-sm">
                            <div className="flex gap-3">
                                <span className="text-blue-500"><FaRegCalendarAlt /></span>
                                <div>
                                    <p className="text-gray-500 text-xs">Check-in</p>
                                    <p className="font-medium text-gray-800">{formatDate(checkIn)}, from {hotel.policies.checkIn.replace("From ", "")}</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <span className="text-blue-500"><FaRegCalendarAlt /></span>
                                <div>
                                    <p className="text-gray-500 text-xs">Check-out</p>
                                    <p className="font-medium text-gray-800">{formatDate(checkOut)}, until {hotel.policies.checkOut.replace("Until ", "")}</p>
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100 my-3" />

                        <p className="text-sm text-gray-700 font-medium">{room.name}</p>
                    </div>

                    {/* Trip starts */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-5">
                        <h3 className="font-bold text-gray-900 mb-3">
                            Your trip starts {formatDate(checkIn)}
                        </h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex gap-3">
                                <span><LiaHotelSolid /></span>
                                <div>
                                    <p className="text-gray-500 text-xs">Check-in</p>
                                    <p className="text-gray-800">{formatDate(checkIn)}, from {hotel.policies.checkIn.replace("From ", "")}</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <span><LiaHotelSolid /></span>
                                <div>
                                    <p className="text-gray-500 text-xs">Check-out</p>
                                    <p className="text-gray-800">{formatDate(checkOut)}, until {hotel.policies.checkOut.replace("Until ", "")}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact info */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-5">
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Hotel address</span>
                                <span className="text-gray-800 text-right max-w-[55%] text-xs">{hotel.location.address}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">E-mail</span>
                                <span className="text-blue-600 text-xs">desk@hotel{hotel.id}.dk</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Telephone</span>
                                <span className="text-gray-800 text-xs">+49 001 001 030</span>
                            </div>
                        </div>
                    </div>

                    {/* Total */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-5">
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-gray-900">Total price</span>
                            <div className="flex items-center gap-2">
                                <span className="text-xl font-bold text-gray-900">${totalPrice}</span>
                                <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">paid</span>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                        <button
                            onClick={downloadInvoice}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 rounded-xl text-center transition-colors cursor-pointer"
                        >
                            Downlaod Inovice
                        </button>

                        <button className="flex-1 border border-gray-300 hover:border-red-400 text-gray-700 hover:text-red-600 font-semibold text-sm py-3 rounded-xl transition-colors cursor-pointer">
                            Cancel reservation
                        </button>
                    </div>
                </div>

                {/* Right */}
                <div className="flex flex-col items-center justify-start pt-8">
                    <div className="flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
                        <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 text-center">
                        Your booking is now confirmed!
                    </h2>
                    <p className="text-sm text-gray-500 mt-2 text-center">
                        Booking reference: <span className="font-mono font-bold text-gray-800">{bookingRef}</span>
                    </p>
                    {email && (
                        <p className="text-sm text-gray-400 mt-1 text-center">
                            Confirmation sent to {email}
                        </p>
                    )}
                    <Link href="/hotels" className="mt-6 text-blue-600 hover:underline text-sm">
                        ← Search more hotels
                    </Link>
                </div>
            </div>
        </div>
    );
}