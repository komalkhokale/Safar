// "use client";
// // ============================================================
// // app/hotels/[id]/page.tsx  — UPDATED (TAB BASED, NO SCROLL)
// // ============================================================

// import { useParams, useSearchParams } from "next/navigation";
// import { notFound } from "next/navigation";
// import Link from "next/link";
// import { Suspense, useState } from "react";
// import HotelGallery from "@/components/hotel/HotelGallery";
// import HotelRoomCard from "@/components/hotel/HotelRoomcard";
// import HotelReviews from "@/components/hotel/HotelReviews";
// import { getHotelById } from "@/data/hotelData";
// import { calculateNights, getRatingColor } from "@/data/hotelCatalog";
// import { FaLocationDot } from "react-icons/fa6";
// import { TiTick } from "react-icons/ti";
// import { IoStar } from "react-icons/io5";

// const TABS = ["Overview", "Rooms", "Amenities", "Reviews", "Policies", "Location"];

// function HotelDetail() {
//     const params = useParams();
//     const searchParams = useSearchParams();

//     const [activeTab, setActiveTab] = useState("overview");

//     const hotelId = params.id as string;
//     const hotel = getHotelById(hotelId);

//     if (!hotel) notFound();

//     const formattedCheckIn = checkIn
//         ? new Date(checkIn).toLocaleDateString()
//         : "-";

//     const formattedCheckOut = checkOut
//         ? new Date(checkOut).toLocaleDateString()
//         : "-";
//     const guests = Number(searchParams.get("guests") || 2);
//     const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 5;

//     return (
//         <div className="min-h-screen bg-[#f9f9f9]">

//             {/* Breadcrumb */}
//             <div className="bg-white border-b border-gray-200 cursor-pointer">
//                 <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-2 text-sm text-gray-500">
//                     <Link href="/hotels" className="hover:text-blue-600">Hotels</Link>
//                     <span>›</span>
//                     <Link href={`/hotels/search?destination=${hotel.location.city}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`} className="hover:text-blue-600">
//                         {hotel.location.city}
//                     </Link>
//                     <span>›</span>
//                     <span className="text-gray-800 font-medium">{hotel.name}</span>
//                 </div>
//             </div>

//             <div className="max-w-6xl mx-auto px-4 py-6">

//                 {/* Back */}
//                 <div className="mb-4">
//                     <Link
//                         href={`/hotels/search?destination=${hotel.location.city}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
//                         className="flex items-center gap-1 text-gray-500 hover:text-gray-800 text-sm"
//                     >
//                         ← Back to search
//                     </Link>
//                 </div>

//                 {/* Gallery */}
//                 <HotelGallery images={hotel.images} hotelName={hotel.name} />

//                 {/* Header */}
//                 <div className="mt-5 flex items-start justify-between flex-wrap gap-3">
//                     <div>
//                         <div className="flex items-center gap-2">
//                             <h1 className="text-2xl font-bold text-gray-900">{hotel.name}</h1>
//                             <div className="flex gap-0.5">
//                                 {Array.from({ length: hotel.stars }).map((_, i) => (
//                                     <span key={i}><IoStar className="text-amber-500 text-2xl"/></span>
//                                 ))}
//                             </div>
//                         </div>
//                         <p className="text-gray-500 text-sm">{hotel.tagline}</p>
//                         <div className="flex gap-2 items-center">
//                             <FaLocationDot className="text-gray-400"/>
//                             <p className="text-gray-400 text-xs mt-1"> {hotel.location.address}</p>
//                         </div>
                        
//                     </div>

//                     <div className="flex items-center gap-3">
//                         <div className="text-right">
//                             <p className="font-semibold text-gray-700">{hotel.ratingLabel}</p>
//                             <p className="text-xs text-gray-400">{hotel.reviewCount} reviews</p>
//                         </div>
//                         <span className={`${getRatingColor(hotel.rating)} text-white px-3 py-2 rounded-md`}>
//                             {hotel.rating}
//                         </span>
//                     </div>
//                 </div>

//                 {/* Tabs */}
//                 <div className="mt-5 border-b border-gray-200">
//                     <div className="flex gap-6">
//                         {TABS.map((tab) => (
//                             <button
//                                 key={tab}
//                                 onClick={() => setActiveTab(tab.toLowerCase())}
//                                 className={`pb-3 text-sm font-medium border-b-2 transition
//                                     ${activeTab === tab.toLowerCase()
//                                         ? "text-blue-600 border-blue-600"
//                                         : "text-gray-500 border-transparent hover:text-blue-600"}
//                                 `}
//                             >
//                                 {tab}
//                             </button>
//                         ))}
//                     </div>
//                 </div>

//                 <div className="mt-6 grid grid-cols-3 gap-6">

//                     {/* LEFT CONTENT */}
//                     <div className="col-span-2">

//                         {/* Overview */}
//                         {activeTab === "overview" && (
//                             <section>
//                                 <h2 className="text-lg font-bold mb-2">Property overview</h2>

//                                 <div className="grid grid-cols-2 gap-3 mb-4">
//                                     {hotel.amenities.map((a) => (
//                                         <div key={a.label} className="flex items-center gap-2 text-sm text-gray-600">
//                                             <TiTick className="text-2xl" /> {a.label}
//                                         </div>
//                                     ))}
//                                 </div>

//                                 <p className="text-sm text-gray-600">{hotel.description}</p>
//                             </section>
//                         )}

//                         {/* Rooms */}
//                         {activeTab === "rooms" && (
//                             <section>
//                                 <h2 className="text-lg font-bold mb-3">Rooms</h2>

//                                 <div className="space-y-3">
//                                     {hotel.rooms.map((room) => (
//                                         <HotelRoomCard
//                                             key={room.id}
//                                             room={room}
//                                             hotelId={hotel.id}
//                                             nights={nights}
//                                             checkIn={checkIn}
//                                             checkOut={checkOut}
//                                             guests={guests}
//                                         />
//                                     ))}
//                                 </div>
//                             </section>
//                         )}

//                         {/* Amenities */}
//                         {activeTab === "amenities" && (
//                             <section>
//                                 <h2 className="text-lg font-bold mb-3">Amenities</h2>

//                                 <div className="grid grid-cols-3 gap-3">
//                                     {hotel.amenities.map((a) => (
//                                         <div key={a.label} className="bg-gray-50 px-3 py-2 rounded-lg text-sm">
//                                            <div className="flex gap-2 items-center">
//                                                 <TiTick className="text-2xl"/> {a.label}
//                                            </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </section>
//                         )}

//                         {/* Reviews */}
//                         {activeTab === "reviews" && (
//                             <HotelReviews
//                                 reviews={hotel.reviews}
//                                 overallRating={hotel.rating}
//                                 ratingLabel={hotel.ratingLabel}
//                                 reviewCount={hotel.reviewCount}
//                             />
//                         )}

//                         {/* Policies */}
//                         {activeTab === "policies" && (
//                             <section>
//                                 <h2 className="text-lg font-semibold text-gray-800 mb-4">Policies</h2>

//                                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4 text-sm">

//                                     <div className="flex justify-between items-center">
//                                         <span className="text-gray-500">Check-in</span>
//                                         <span className="text-gray-800 font-medium">{hotel.policies.checkIn}</span>
//                                     </div>

//                                     <div className="flex justify-between items-center">
//                                         <span className="text-gray-500">Check-out</span>
//                                         <span className="text-gray-800 font-medium">{hotel.policies.checkOut}</span>
//                                     </div>

//                                     <div className="flex justify-between items-center">
//                                         <span className="text-gray-500">Cancellation</span>
//                                         <span className={`font-medium ${hotel.policies.cancellation === "Free cancellation"
//                                                 ? "text-green-600"
//                                                 : "text-red-500"
//                                             }`}>
//                                             {hotel.policies.cancellation}
//                                         </span>
//                                     </div>

//                                     <div className="flex justify-between items-center">
//                                         <span className="text-gray-500">Pets</span>
//                                         <span className={`font-medium ${hotel.policies.pets ? "text-green-600" : "text-red-500"
//                                             }`}>
//                                             {hotel.policies.pets ? "Allowed" : "Not allowed"}
//                                         </span>
//                                     </div>

//                                     <div className="flex justify-between items-center">
//                                         <span className="text-gray-500">Smoking</span>
//                                         <span className={`font-medium ${hotel.policies.smoking ? "text-green-600" : "text-red-500"
//                                             }`}>
//                                             {hotel.policies.smoking ? "Allowed" : "Not allowed"}
//                                         </span>
//                                     </div>

//                                 </div>
//                             </section>
//                         )}
//                         {/* Location */}
//                         {activeTab === "location" && (
//                             <section>
//                                 <h2 className="text-lg font-bold text-gray-800 mb-3">Location</h2>

//                                 {/* Address */}
//                                 <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
//                                     <FaLocationDot className="text-gray-400" />
//                                     {hotel.location.address}
//                                 </div>

//                                 {/* Map */}
//                                 <div className="rounded-xl overflow-hidden border border-gray-200">
//                                     <iframe
//                                         src={`https://www.google.com/maps?q=${encodeURIComponent(
//                                             hotel.location.address
//                                         )}&output=embed`}
//                                         width="100%"
//                                         height="350"
//                                         loading="lazy"
//                                         className="w-full"
//                                     ></iframe>
//                                 </div>
//                             </section>
//                         )}

//                     </div>

//                     {/* RIGHT SIDEBAR */}
//                     <aside>
                        
//                         <div className="bg-white p-4 rounded-xl border-zinc-300 border sticky top-4">
//                             <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop" alt="" className="rounded-md"/>
//                             <p className="text-xs text-gray-500">Starting from</p>
//                             <p className="text-3xl font-bold">${hotel.pricePerNight}</p>
//                             <p className="text-xs text-gray-400 mb-4">/night</p>

//                             <Link
//                                 href={`/hotels/${hotel.id}/book`}
//                                 className="block w-full bg-blue-600 text-white text-center py-3 rounded-xl"
//                             >
//                                 Book now
//                             </Link>

//                             <p className="text-xs text-center mt-2">
//                                 {hotel.freeCancellation ? "✓ Free cancellation" : "No refund"}
//                             </p>
//                         </div>
//                     </aside>

//                 </div>
//             </div>
//         </div>
//     );
// }

// export default function HotelDetailPage() {
//     return (
//         <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
//             <HotelDetail />
//         </Suspense>
//     );
// }



"use client";

import { useParams, useSearchParams } from "next/navigation";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense, useState } from "react";
import HotelGallery from "@/components/hotel/HotelGallery";
import HotelRoomCard from "@/components/hotel/HotelRoomcard";
import HotelReviews from "@/components/hotel/HotelReviews";
import { getHotelById } from "@/data/hotelData";
import { calculateNights, getRatingColor } from "@/data/hotelCatalog";
import { FaLocationDot } from "react-icons/fa6";
import { TiTick } from "react-icons/ti";
import { IoStar } from "react-icons/io5";

const TABS = ["Overview", "Rooms", "Amenities", "Reviews", "Policies", "Location"];

function HotelDetail() {
    const params = useParams();
    const searchParams = useSearchParams();

    const [activeTab, setActiveTab] = useState("overview");

    const hotelId = params.id as string;
    const hotel = getHotelById(hotelId);

    if (!hotel) notFound();

    // ✅ FIX (IMPORTANT)
    const checkIn = searchParams.get("checkIn") || "";
    const checkOut = searchParams.get("checkOut") || "";

    const formattedCheckIn = checkIn
        ? new Date(checkIn).toLocaleDateString()
        : "-";

    const formattedCheckOut = checkOut
        ? new Date(checkOut).toLocaleDateString()
        : "-";

    const guests = Number(searchParams.get("guests") || 2);
    const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 5;

    return (
        <div className="min-h-screen bg-[#f9f9f9] -mt-8">

            {/* Breadcrumb */}
            <div className="bg-white border-b border-gray-200 cursor-pointer">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-2 text-sm text-gray-500">
                    <Link href="/hotels" className="hover:text-blue-600">Hotels</Link>
                    <span>›</span>
                    <Link href={`/hotels/search?destination=${hotel.location.city}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`} className="hover:text-blue-600">
                        {hotel.location.city}
                    </Link>
                    <span>›</span>
                    <span className="text-gray-800 font-medium">{hotel.name}</span>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-6">

                {/* Back */}
                {/* <div className="mb-4">
                    <Link
                        href={`/hotels/search?destination=${hotel.location.city}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
                        className="flex items-center gap-1 text-gray-500 hover:text-gray-800 text-sm"
                    >
                        ← Back to search
                    </Link>
                </div> */}

                {/* Gallery */}
                <HotelGallery images={hotel.images} hotelName={hotel.name} />

                {/* Header */}
                <div className="mt-5 flex items-start justify-between flex-wrap gap-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold text-gray-900">{hotel.name}</h1>
                            <div className="flex gap-0.5">
                                {Array.from({ length: hotel.stars }).map((_, i) => (
                                    <span key={i}><IoStar className="text-amber-500 text-2xl" /></span>
                                ))}
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm">{hotel.tagline}</p>
                        <div className="flex gap-2 items-center">
                            <FaLocationDot className="text-gray-400" />
                            <p className="text-gray-400 text-xs mt-1">{hotel.location.address}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="font-semibold text-gray-700">{hotel.ratingLabel}</p>
                            <p className="text-xs text-gray-400">{hotel.reviewCount} reviews</p>
                        </div>
                        <span className={`${getRatingColor(hotel.rating)} text-white px-3 py-2 rounded-md`}>
                            {hotel.rating}
                        </span>
                    </div>
                </div>

                {/* Tabs */}
                <div className="mt-5 border-b border-gray-200">
                    <div className="flex gap-6">
                        {TABS.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab.toLowerCase())}
                                className={`pb-3 text-sm font-medium border-b-2 transition
                                    ${activeTab === tab.toLowerCase()
                                        ? "text-blue-600 border-blue-600"
                                        : "text-gray-500 border-transparent hover:text-blue-600"}
                                `}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-6">

                    {/* LEFT */}
                    <div className="col-span-2">

                        {activeTab === "overview" && (
                            <section>
                                <h2 className="text-lg font-bold mb-2">Property overview</h2>

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    {hotel.amenities.map((a) => (
                                        <div key={a.label} className="flex items-center gap-2 text-sm text-gray-600">
                                            <TiTick className="text-2xl" /> {a.label}
                                        </div>
                                    ))}
                                </div>

                                <p className="text-sm text-gray-600">{hotel.description}</p>
                            </section>
                        )}

                        {activeTab === "rooms" && (
                            <section>
                                <h2 className="text-lg font-bold mb-3">Rooms</h2>

                                <div className="space-y-3">
                                    {hotel.rooms.map((room) => (
                                        <HotelRoomCard
                                            key={room.id}
                                            room={room}
                                            hotelId={hotel.id}
                                            nights={nights}
                                            checkIn={checkIn}
                                            checkOut={checkOut}
                                            guests={guests}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeTab === "amenities" && (
                            <section>
                                <h2 className="text-lg font-bold mb-3">Amenities</h2>

                                <div className="grid grid-cols-3 gap-3">
                                    {hotel.amenities.map((a) => (
                                        <div key={a.label} className="bg-gray-50 px-3 py-2 rounded-lg text-sm">
                                            <div className="flex gap-2 items-center">
                                                <TiTick className="text-2xl" /> {a.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeTab === "reviews" && (
                            <HotelReviews
                                reviews={hotel.reviews}
                                overallRating={hotel.rating}
                                ratingLabel={hotel.ratingLabel}
                                reviewCount={hotel.reviewCount}
                            />
                        )}

                        {activeTab === "policies" && (
                            <section>
                                <h2 className="text-lg font-semibold mb-4">Policies</h2>
                                <div className="bg-white rounded-xl border p-4 space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span>Check-in</span>
                                        <span>{hotel.policies.checkIn}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Check-out</span>
                                        <span>{hotel.policies.checkOut}</span>
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === "location" && (
                            <section>
                                <h2 className="text-lg font-bold mb-3">Location</h2>

                                <div className="rounded-xl overflow-hidden border">
                                    <iframe
                                        src={`https://www.google.com/maps?q=${encodeURIComponent(hotel.location.address)}&output=embed`}
                                        width="100%"
                                        height="350"
                                    ></iframe>
                                </div>
                            </section>
                        )}
                    </div>

                    {/* RIGHT */}
                    <aside>
                        <div className="bg-white p-4 rounded-xl border border-zinc-300 sticky top-4">
                            {/* <img src="" alt="" /> */}
                            <p className="text-3xl font-bold">${hotel.pricePerNight}</p>

                            <Link
                                href={`/hotels/${hotel.id}/book`}
                                className="block w-full bg-blue-600 text-white text-center py-3 rounded-xl mt-3"
                            >
                                Book now
                            </Link>
                        </div>
                    </aside>
 
                </div>
            </div>
        </div>
    );
} 

export default function HotelDetailPage() {
    return (
        <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
            <HotelDetail />
        </Suspense>
    );
}