"use client";

import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import HotelGallery from "@/components/hotel/HotelGallery";
import HotelRoomCard from "@/components/hotel/HotelRoomcard";
import HotelReviews from "@/components/hotel/HotelReviews";
import { calculateNights } from "@/data/hotelCatalog";
import { getFallbackHotelById, getFallbackRooms } from "@/data/hotelFallbackCatalog";
import { FaLocationDot } from "react-icons/fa6";
import { TiTick } from "react-icons/ti";
import { IoStar, IoCheckmarkCircleOutline } from "react-icons/io5";
import { MdLogin, MdLogout } from "react-icons/md";
import { getHotel, getHotelReviews, getHotelRooms } from "@/src/api";

type HotelDetails = {
  id: string;
  name: string;
  city: string;
  address: string;
  description: string;
  starRating: number;
  amenities: string[];
  images: string[];
};

type HotelRoom = {
  id: string;
  type: string;
  pricePerNight: number;
  maxOccupancy: number;
  amenities: string[];
  images: string[];
};

type ReviewItem = {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  user?: {
    name?: string;
  };
};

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
  const [hotel, setHotel] = useState<HotelDetails | null>(null);
  const [rooms, setRooms] = useState<HotelRoom[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const hotelId = params.id as string;
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = Number(searchParams.get("guests") || 2);
  const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 1;

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const [hotelData, roomData, reviewData] = await Promise.all([
          getHotel<HotelDetails>(hotelId),
          getHotelRooms<HotelRoom[]>(hotelId),
          getHotelReviews<ReviewItem[]>(hotelId),
        ]);

        if (!active) return;
        setHotel(hotelData);
        setRooms(roomData);
        setReviews(reviewData);
      } catch (err) {
        if (!active) return;
        const fallbackHotel = getFallbackHotelById(hotelId);

        if (fallbackHotel) {
          setHotel(fallbackHotel);
          setRooms(getFallbackRooms(hotelId));
          setReviews([]);
          setError("");
          return;
        }

        setError(err instanceof Error ? err.message : "Failed to load hotel details.");
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();

    return () => {
      active = false;
    };
  }, [hotelId]);

  if (loading) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }

  if (error || !hotel) {
    return <div className="h-screen flex items-center justify-center text-red-500">{error || "Hotel not found"}</div>;
  }

  const overallRating =
    reviews.length > 0
      ? reviews.reduce((sum, item) => sum + Number(item.rating || 0), 0) / reviews.length
      : Math.max(Number(hotel.starRating || 0), 0);

  return (

    <div className="min-h-screen bg-[#f9f9f9]">
      
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/hotels">Hotels</Link>
          <span>›</span>
          <Link href={`/hotels/search?destination=${hotel.city}`}>
            {hotel.city}
          </Link>
          <span>›</span>
          <span className="text-gray-800 font-medium">{hotel.name}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="mt-5 flex items-start justify-between flex-wrap gap-4 mb-5">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900">{hotel.name}</h1>

              <div className="flex gap-0.5">
                {Array.from({ length: hotel.starRating || 0 }).map((_, i) => (
                  <IoStar key={i} className="text-amber-500 text-lg" />
                ))}
              </div>

              <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-md">
                {getRatingText(overallRating)}
              </span>

              <span className="text-xs text-gray-500">({overallRating.toFixed(1)})</span>
            </div>

            <p className="text-gray-500 text-sm">{hotel.description}</p>

            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <FaLocationDot />
              <span>{hotel.address}</span>
            </div>
          </div>

          <div className="border border-zinc-200 rounded-xl px-5 py-3 flex items-center gap-6">
            <div>
              <p className="text-xs text-gray-500">
                Per night, {guests} guests from
              </p>
              <p className="text-2xl font-bold text-gray-900">
                ₹{rooms[0]?.pricePerNight ?? 0}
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

        <HotelGallery images={hotel.images ?? []} hotelName={hotel.name} />

        <div className="mt-5 border-b border-gray-200">
          <div className="flex gap-6">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`pb-3 text-sm font-medium border-b-2 transition ${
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

        <div className="mt-6 grid grid-cols-3 gap-6">
          <div className="col-span-2">
            {activeTab === "overview" && (
              <section>
                <h2 className="text-lg font-bold mb-2">Property overview</h2>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  {(hotel.amenities ?? []).map((a: string) => (
                    <div
                      key={a}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <TiTick className="text-2xl" /> {a}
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
                  {rooms.map((room: HotelRoom) => (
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
                  {(hotel.amenities ?? []).map((a: string) => (
                    <div
                      key={a}
                      className="bg-gray-50 px-3 py-2 rounded-lg text-sm"
                    >
                      <div className="flex gap-2 items-center">
                        <TiTick className="text-2xl" /> {a}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "reviews" && (
              <HotelReviews
                reviews={reviews}
                overallRating={overallRating || 0}
                ratingLabel={getRatingText(overallRating)}
                reviewCount={reviews.length}
              />
            )}

            {activeTab === "policies" && (
              <section>
                <h2 className="text-lg font-semibold mb-4 text-gray-900">
                  Policies
                </h2>

                <div className="bg-white border border-gray-200 rounded-xl p-5">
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
                      02:00 PM
                    </p>
                  </div>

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
                      11:00 AM
                    </p>
                  </div>

                  <div className="pt-4 pb-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      General Policies
                    </p>
                  </div>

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
                      hotel.address,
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
