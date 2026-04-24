"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { getHotelById } from "@/data/hotelCatalog";

// ✅ rating color helper (fixed)
function getRatingColor(r: number) {
  if (r >= 9) return "bg-green-500";
  if (r >= 8) return "bg-lime-500";
  if (r >= 7) return "bg-yellow-400";
  return "bg-orange-400";
}

export default function HotelDetailPage({
  params,
}: { 
  params: { hotelId: string };
}) {
  const router = useRouter();
  const hotel = getHotelById(params.hotelId);

  const [activeTab, setActiveTab] = useState("overview");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  // ❌ hotel not found
  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h1 className="text-xl font-bold mb-2">Hotel not found</h1>
          <button
            onClick={() => router.push("/hotels/search")}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Back to search
          </button>
        </div>
      </div>
    );
  }

  const ratingColor = getRatingColor(hotel.userRating);
  const tabs = ["overview", "rooms", "amenities", "policies"];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <div className="bg-white border-b px-4 py-3 sticky top-0 z-40">
        <button
          onClick={() => router.back()}
          className="text-sm text-gray-600 hover:text-blue-600"
        >
          ← Back
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">

        {/* IMAGE GRID */}
        <div
          className="grid grid-cols-4 grid-rows-2 gap-2 h-72 rounded-xl overflow-hidden cursor-pointer"
          onClick={() => setGalleryOpen(true)}
        >
          <div className="col-span-2 row-span-2 relative">
            <Image fill src={hotel.images[0]} alt={`${hotel.name} main image`} className="object-cover" />
          </div>

          {hotel.images.slice(1, 5).map((img, i) => (
            <div key={i} className="relative">
              <Image fill src={img} alt={`${hotel.name} image ${i+2}`} className="object-cover" />
            </div>
          ))}
        </div>

        {/* HOTEL INFO */}
        <div className="bg-white p-5 rounded-xl border flex justify-between">
          <div>
            <h1 className="text-2xl font-bold">{hotel.name}</h1>
            <p className="text-gray-500">{hotel.location}</p>
          </div>

          <div className="text-right">
            <div className="text-sm font-bold">{hotel.ratingLabel}</div>
            <div
              className={`${ratingColor} text-white px-3 py-1 rounded mt-2`}
            >
              {hotel.userRating}
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="bg-white rounded-xl border">
          <div className="flex border-b">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm ${activeTab === tab
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-5">

            {/* OVERVIEW */}
            {activeTab === "overview" && (
              <div>
                <p className="text-gray-600">{hotel.tagline}</p>
              </div>
            )}

            {/* ROOMS */}
            {activeTab === "rooms" && (
              <div className="grid md:grid-cols-3 gap-4">
                {hotel.rooms.map((room) => (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoom(room.id)}
                    className={`border p-3 rounded cursor-pointer ${selectedRoom === room.id
                        ? "border-blue-500"
                        : "border-gray-200"
                      }`}
                  >
                    <div className="relative h-32 mb-2">
                      <Image fill src={room.image} alt={room.name} className="object-cover rounded" />
                    </div>
                    <h3 className="font-bold mt-2">{room.name}</h3>
                    <p className="text-sm text-gray-500">{room.size}</p>
                    <p className="text-sm text-gray-500">{room.beds}</p>
                    <p className="mt-2 font-semibold">${room.price}</p>
                  </div>
                ))}
              </div>
            )}

            {/* AMENITIES */}
            {activeTab === "amenities" && (
              <ul className="grid grid-cols-2 gap-2">
                {hotel.amenities.map((a) => (
                  <li key={a} className="text-gray-600">
                    ✔ {a}
                  </li>
                ))}
              </ul>
            )}

            {/* POLICIES */}
            {activeTab === "policies" && (
              <div>
                <p className="text-gray-600">
                  Standard hotel policies apply.
                </p>
              </div>
            )}

          </div>
        </div>

        {/* REVIEWS */}
        <div className="bg-white p-5 rounded-xl border">
          <h3 className="font-bold mb-4">Reviews</h3>

          {hotel.reviews.items.map((r, i) => (
            <div key={i} className="border-b py-3">
              <div className="flex justify-between">
                <span className="font-semibold">{r.name}</span>
                <span
                  className={`px-2 py-1 text-white rounded ${getRatingColor(
                    r.ratingNum
                  )}`}
                >
                  {r.ratingNum}
                </span>
              </div>
              <p className="text-sm text-gray-600">{r.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* STICKY BAR */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-between">
        <span className="font-bold">
          from ${hotel.rooms[0]?.price ?? 0}
        </span>
        <button
          onClick={() => setActiveTab("rooms")}
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Book now
        </button>
      </div>

      {/* GALLERY MODAL */}
      {galleryOpen && (
        <div className="fixed inset-0 bg-black flex items-center justify-center">
          <div className="relative max-h-[80vh] w-full">
            <Image fill src={hotel.images[galleryIndex]} alt={`${hotel.name} gallery image`} className="object-contain" />
          </div>

          <button
            onClick={() =>
              setGalleryIndex(
                (prev) => (prev + 1) % hotel.images.length
              )
            }
            className="absolute right-10 text-white"
          >
            Next
          </button>

          <button
            onClick={() => setGalleryOpen(false)}
            className="absolute top-5 right-5 text-white text-xl"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}