"use client";

import { useRouter } from "next/navigation";
import { flightDestinations, FlightDestination } from "@/data/flights/flightDestinations";
import FlightDestinationCard from "./FlightDestinationCard";

export default function FlightDestinations() {
  const router = useRouter();

  const handleDestinationClick = (destination: FlightDestination) => {
    // Current date as default depart date
    const today = new Date().toISOString().split("T")[0];

    // Flight search URL — tumcha search page params praman adjust kara
    const params = new URLSearchParams({
      to: destination.iataCode,
      toCity: destination.name,
      date: today,
    });

    router.push(`/flights?${params.toString()}`);
  };

  return (
    <section className="w-full py-10 px-4 max-w-6xl mx-auto">

      {/* Heading */}
      <h2 className="text-xl font-bold text-gray-900 mb-5">
        Popular destinations
      </h2>

     
      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: "2fr 1.2fr 2fr 1.2fr",
          gridTemplateRows: "180px 180px",
        }}
      >
        {flightDestinations.map((destination) => (
          <FlightDestinationCard
            key={destination.id}
            destination={destination}
            onClick={handleDestinationClick}
          />
        ))}
      </div>
    </section>
  );
}