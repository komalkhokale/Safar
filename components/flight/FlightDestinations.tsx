"use client";

import { useRouter } from "next/navigation";
import { flightDestinations, FlightDestination } from "@/data/flights/flightDestinations";
import FlightDestinationCard from "./FlightDestinationCard";

export default function FlightDestinations() {
  const router = useRouter();

  const handleDestinationClick = (destination: FlightDestination) => {
    const today = new Date().toISOString().split("T")[0];
    const params = new URLSearchParams({
      to: destination.iataCode,
      toCity: destination.name,
      date: today,
    });
    router.push(`/flights?${params.toString()}`);
  };

  // Bento layout साठी पहिल्या 5 destinations घेतो
  // index 0 → tall (2 rows), index 3 → wide (2 cols)
  const [tall, ...rest] = flightDestinations;
  const [a, b, wide, extra] = rest;

  return (
    <section className="w-full py-10 px-4 max-w-6xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-5">
        Popular destinations
      </h2>

      {/* Bento Grid */}
      <div className="
        grid gap-2.5
        grid-cols-[2fr_1.2fr_1.2fr]
        grid-rows-[200px_160px]
        sm:grid-cols-[2fr_1.2fr_1.2fr]
        max-sm:grid-cols-2
        max-sm:grid-rows-none
        max-xs:grid-cols-1
      ">
        {/* Card 1 — Tall (spans 2 rows) */}
        <FlightDestinationCard
          destination={tall}
          onClick={handleDestinationClick}
          className="row-span-2 max-sm:row-span-1 max-sm:h-44"
        />

        {/* Card 2 */}
        <FlightDestinationCard
          destination={a}
          onClick={handleDestinationClick}
          className="h-full max-sm:h-40"
        />

        {/* Card 3 */}
        <FlightDestinationCard
          destination={b}
          onClick={handleDestinationClick}
          className="h-full max-sm:h-40"
        />

        {/* Card 4 — Wide (spans 2 cols) */}
        <FlightDestinationCard
          destination={wide}
          onClick={handleDestinationClick}
          className="h-full max-sm:h-40"
        />
         <FlightDestinationCard
          destination={wide}
          onClick={handleDestinationClick}
          className="h-full max-sm:h-80, max-sm:w-80"
        />
      </div>
    </section>
  );
}