"use client";

import { FlightDestination } from "@/data/flights/flightDestinations";

interface FlightDestinationCardProps {
  destination: FlightDestination;
  onClick: (destination: FlightDestination) => void;
}

export default function FlightDestinationCard({
  destination,
  onClick,
}: FlightDestinationCardProps) {
  return (
    <div
      onClick={() => onClick(destination)}
      className={`
        relative overflow-hidden rounded-2xl cursor-pointer group
        ${destination.size === "large" ? "row-span-2" : "row-span-1"}
      `}
    >
      {/* Image */}
      <img
        src={destination.image}
        alt={destination.name}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      />

      {/* Gradient overlay — always visible at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

      {/* Hover overlay — dark tint on hover */}
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-white font-bold text-lg leading-tight drop-shadow">
          {destination.name}
        </h3>

        {/* Tagline — slides in on hover */}
        {destination.tagline && (
          <p className="text-white/80 text-sm mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
            {destination.tagline}
          </p>
        )}
      </div>

      {/* Search icon badge — appears on hover */}
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#111"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </div>
    </div>
  );
}