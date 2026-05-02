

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
import { FaRegClock } from "react-icons/fa";
import { MdLogin, MdLogout } from "react-icons/md";
import { IoCheckmarkCircleOutline } from "react-icons/io5";

const getRatingText = (rating: number) => {
  if (rating >= 9) return "Excellent";
  if (rating >= 8) return "Very Good";
  if (rating >= 7) return "Good";
  if (rating >= 6) return "Pleasant";
  return "Average";
};

const TABS = [
  "Overview",
  "Rooms",
  "Amenities",
  "Reviews",
  "Policies",
  "Location",
];

function HotelDetail() {
  const params = useParams();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState("overview");

  const hotelId = params.id as string;
  const hotel = getHotelById(hotelId);

  if (!hotel) notFound();

  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = Number(searchParams.get("guests") || 2);

  const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 1;

  return (
    <div className="min-h-screen bg-[#f9f9f9] mt-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/hotels">Hotels</Link>
          <span>›</span>
          <Link href={`/hotels/search?destination=${hotel.location.city}`}>
            {hotel.location.city}
          </Link>
          <span>›</span>
          <span className="text-gray-800 font-medium">{hotel.name}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* 🔥 HEADER WITH PRICE */}
        <div className="mt-5 flex items-start justify-between flex-wrap gap-4 mb-5">
          {/* LEFT */}
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900">{hotel.name}</h1>

              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: hotel.stars }).map((_, i) => (
                  <IoStar key={i} className="text-amber-500 text-lg" />
                ))}
              </div>

              {/* Rating Badge 🔥 */}
              <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-md">
                {getRatingText(hotel.rating)}
              </span>

              {/* Numeric Rating (optional premium touch) */}
              <span className="text-xs text-gray-500">({hotel.rating})</span>
            </div>

            <p className="text-gray-500 text-sm">{hotel.tagline}</p>

            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <FaLocationDot />
              <span>{hotel.location.address}</span>
            </div>
          </div>

          {/* RIGHT (PRICE BOX) */}
          <div className="border border-zinc-200 rounded-xl px-5 py-3 flex items-center gap-6">
            <div>
              <p className="text-xs text-gray-500">
                Per night, {guests} guests from
              </p>
              <p className="text-2xl font-bold text-gray-900">
                ₹{hotel.pricePerNight}
              </p>
            </div>

            <button
              onClick={() => {
                setActiveTab("rooms");

                setTimeout(() => {
                  const el = document.getElementById("rooms");
                  if (el) {
                    window.scrollTo({
                      top: el.offsetTop - 80,
                      behavior: "smooth",
                    });
                  }
                }, 100);
              }}
              className="bg-blue-500 hover:bg-blue-600 cursor-pointer text-white px-6 py-2 rounded-full font-semibold"
            >
              Choose Room
            </button>
          </div>
        </div>

        {/* Gallery */}
        <HotelGallery images={hotel.images} hotelName={hotel.name} />

        {/* Tabs */}
        <div className="mt-5 border-b border-gray-200">
          <div className="flex gap-6">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`pb-3 text-sm font-medium border-b-2 transition
                ${
                  activeTab === tab.toLowerCase()
                    ? "text-blue-600 border-blue-600"
                    : "text-gray-500 border-transparent hover:text-blue-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div className="mt-6 grid grid-cols-3 gap-6">
          {/* LEFT */}
          <div className="col-span-2">
            {activeTab === "overview" && (
              <section>
                <h2 className="text-lg font-bold mb-2">Property overview</h2>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  {hotel.amenities.map((a) => (
                    <div
                      key={a.label}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <TiTick className="text-2xl" /> {a.label}
                    </div>
                  ))}
                </div>

                <p className="text-sm text-gray-600">{hotel.description}</p>
              </section>
            )}

            {activeTab === "rooms" && (
              <section id="rooms">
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
                    <div
                      key={a.label}
                      className="bg-gray-50 px-3 py-2 rounded-lg text-sm"
                    >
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
                <h2 className="text-lg font-semibold mb-4 text-gray-900">
                  Policies
                </h2>

                <div className="bg-white border border-gray-200 rounded-xl p-5">
                  {/* Check-in */}
                  <div className="flex items-center justify-between py-3 border-b">
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-100 p-2 rounded-lg">
                        <MdLogin className="text-gray-600 text-lg" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          Check-in
                        </p>
                        <p className="text-xs text-gray-500">From</p>
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-gray-900">
                      {hotel.policies.checkIn}
                    </p>
                  </div>

                  {/* Check-out */}
                  <div className="flex items-center justify-between py-3 border-b">
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-100 p-2 rounded-lg">
                        <MdLogout className="text-gray-600 text-lg" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          Check-out
                        </p>
                        <p className="text-xs text-gray-500">Until</p>
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-gray-900">
                      {hotel.policies.checkOut}
                    </p>
                  </div>

                  {/* Divider Title */}
                  <div className="pt-4 pb-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      General Policies
                    </p>
                  </div>

                  {/* Policies List */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <IoCheckmarkCircleOutline className="text-green-500 mt-0.5" />
                      <p>Free cancellation available before check-in date</p>
                    </div>

                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <IoCheckmarkCircleOutline className="text-green-500 mt-0.5" />
                      <p>Guests must present valid ID proof at check-in</p>
                    </div>

                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <IoCheckmarkCircleOutline className="text-green-500 mt-0.5" />
                      <p>No pets allowed inside hotel premises</p>
                    </div>

                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <IoCheckmarkCircleOutline className="text-green-500 mt-0.5" />
                      <p>Extra charges may apply for early check-in</p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeTab === "location" && (
              <section>
                <h2 className="text-lg font-bold mb-3">Location</h2>

                <div className="rounded-xl overflow-hidden border">
                  <iframe
                    src={`https://www.google.com/maps?q=${encodeURIComponent(
                      hotel.location.address,
                    )}&output=embed`}
                    width="100%"
                    height="350"
                  ></iframe>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HotelDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <HotelDetail />
    </Suspense>
  );
}