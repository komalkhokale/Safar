"use client";

import Link from "next/link";

interface HotelRoomCardProps {
  room: {
    id: string;
    type?: string;
    name?: string;
    guests?: number;
    maxOccupancy?: number;
    beds?: string;
    size?: string;
    amenities?: string[];
    images?: string[];
    tags?: string[];
    pricePerNight?: number;
  };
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
  const roomName = room.name ?? room.type;
  const roomGuests = room.guests ?? room.maxOccupancy ?? 1;
  const roomBeds = room.beds ?? "Standard bed";
  const roomSize = room.size ?? "Room";
  const roomAmenities = room.amenities ?? [];
  const roomImages = room.images ?? [];
  const totalPrice = (room.pricePerNight ?? 0) * Math.max(nights, 1);
  const formattedTotalPrice = totalPrice.toLocaleString("en-IN");
  const formattedNightlyPrice = (room.pricePerNight ?? 0).toLocaleString("en-IN");
  const bookingUrl = `/hotels/${hotelId}/book?${new URLSearchParams({
    roomId: room.id,
    checkIn,
    checkOut,
    guests: String(guests),
    nights: String(nights),
    roomPrice: String(room.pricePerNight ?? 0),
  }).toString()}`;

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden flex gap-4 p-4 hover:border-blue-300 transition-colors">
      <div className="w-36 h-28 flex-shrink-0 rounded-lg overflow-hidden">
        <img
          src={roomImages[0] || "/media/hotels/taj.png"}
          alt={roomName}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">{roomName}</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {roomGuests} person{roomGuests > 1 ? "s" : ""} · {roomBeds} · {roomSize}
            </p>
          </div>
          {room.tags?.map((t: string) => (
            <span key={t} className="text-xs bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
          {roomAmenities.slice(0, 4).map((a: string) => (
            <span key={a} className="flex items-center gap-1 text-xs text-gray-500">
              <svg className="w-3 h-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {a}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-end justify-between flex-shrink-0 min-w-[130px]">
        <div className="text-right">
          <p className="text-xs text-gray-400">{Math.max(nights, 1)} night{nights > 1 ? "s" : ""}</p>
          <p className="text-xl font-bold text-gray-900">₹{formattedTotalPrice}</p>
          <p className="text-xs text-gray-400">₹{formattedNightlyPrice}/night</p>
        </div>
        <Link
          href={bookingUrl}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
        >
          Book now for ₹{formattedTotalPrice}
        </Link>
      </div>
    </div>
  );
}
