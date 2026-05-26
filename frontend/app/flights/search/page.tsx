"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import FlightCard from "@/components/flight/FlightCard";
import FlightFilterPanel, { FilterState } from "@/components/flight/FlightFilter";
import Flightsearch, { FlightSearchValues } from "@/components/flight/FlightSearch";
import { FLIGHT_AIRPORT_SUGGESTIONS, flightsData } from "@/data/FlightData";
import type { StopType } from "@/data/FlightData";
import { searchFlights } from "@/src/api";

type FlightResult = {
  id: string;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  stops?: StopType;
};

type InitialTab = "one-way" | "round-trip" | "multi-city";

function getTimeSlot(time: string): string {
  const [h] = time.split(":").map(Number);
  if (h >= 0 && h < 6) return "early";
  if (h >= 6 && h < 12) return "morning";
  if (h >= 12 && h < 18) return "afternoon";
  return "evening";
}

function normalizeLocation(value?: string) {
  return (value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getLocationAliases(city?: string, code?: string) {
  const aliases = new Set<string>();
  if (city) aliases.add(city);
  if (code) aliases.add(code);

  FLIGHT_AIRPORT_SUGGESTIONS.forEach((suggestion) => {
    const normalizedCity = normalizeLocation(suggestion.city);
    const normalizedCode = normalizeLocation(suggestion.code);

    if (
      (city && normalizeLocation(city) === normalizedCity) ||
      (code && normalizeLocation(code) === normalizedCode)
    ) {
      aliases.add(suggestion.city);
      aliases.add(suggestion.code);
      aliases.add(suggestion.airport);
      suggestion.aliases?.forEach((alias) => aliases.add(alias));
    }
  });

  return [...aliases].map(normalizeLocation).filter(Boolean);
}

function locationMatches(query: string, city?: string, code?: string) {
  const normalizedQuery = normalizeLocation(query);
  if (!normalizedQuery) return true;

  return getLocationAliases(city, code).some(
    (alias) => alias.includes(normalizedQuery) || normalizedQuery.includes(alias)
  );
}

function parsePrice(price: string) {
  return Number(price.replace(/[^\d.]/g, "")) || 0;
}

function buildFlightDateTime(date: string, time: string, nextDay = false) {
  const searchDate = date || new Date().toISOString().slice(0, 10);
  const value = new Date(`${searchDate}T${time}:00`);

  if (nextDay) {
    value.setDate(value.getDate() + 1);
  }

  return value.toISOString();
}

function getLocalFlightResults(search: { from: string; to: string; date: string }): FlightResult[] {
  return flightsData
    .filter((flight) => {
      const matchesOrigin = locationMatches(search.from, flight.departureCity, flight.departureCode);
      const matchesDestination = locationMatches(search.to, flight.arrivalCity, flight.arrivalCode);

      return matchesOrigin && matchesDestination;
    })
    .map((flight) => ({
      id: flight.id,
      airline: flight.airlineName,
      flightNumber: flight.flightNumber,
      origin: flight.departureCity ?? flight.departureCode,
      destination: flight.arrivalCity ?? flight.arrivalCode ?? "",
      departureTime: buildFlightDateTime(search.date, flight.departureTime),
      arrivalTime: buildFlightDateTime(search.date, flight.arrivalTime, flight.arrivalNextDay),
      price: parsePrice(flight.price),
      stops: flight.stops,
    }));
}

function FlightSearchResults() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<FilterState>({
    stops: [],
    maxPrice: 25000,
    departureTimes: [],
    airlines: [],
  });
  const [flights, setFlights] = useState<FlightResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const initialSearchValues = useMemo<FlightSearchValues>(() => ({
    from: searchParams.get("from") ?? "",
    to: searchParams.get("to") ?? "",
    depart: searchParams.get("date") ?? "",
    returnDate: searchParams.get("return") ?? "",
  }), [searchParams]);
  const initialTab = useMemo<InitialTab>(() => {
    const tripType = searchParams.get("tripType");
    return tripType === "one-way" || tripType === "multi-city" ? tripType : "round-trip";
  }, [searchParams]);
  const searchFormKey = searchParams.toString();

  useEffect(() => {
    let active = true;

    const loadFlights = async () => {
      setLoading(true);
      setError("");

      try {
        const search = {
          from: searchParams.get("from") || "",
          to: searchParams.get("to") || "",
          date: searchParams.get("date") || "",
        };
        const params = new URLSearchParams({
          from: search.from,
          to: search.to,
          date: search.date,
          passengers: searchParams.get("passengers") || "1",
        });
        const data = await searchFlights<FlightResult[]>(params);
        if (!active) return;
        setFlights(data.length ? data : getLocalFlightResults(search));
      } catch (err) {
        if (!active) return;
        const fallbackFlights = getLocalFlightResults({
          from: searchParams.get("from") || "",
          to: searchParams.get("to") || "",
          date: searchParams.get("date") || "",
        });

        if (fallbackFlights.length) {
          setFlights(fallbackFlights);
        } else {
          setError(err instanceof Error ? err.message : "Failed to load flights.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadFlights();

    return () => {
      active = false;
    };
  }, [searchParams]);

  const uniqueAirlines = [...new Set(flights.map((f) => f.airline))];

  const filtered = useMemo(() => {
    return flights.filter((f) => {
      const price = Number(f.price);
      const departureTime = new Date(f.departureTime).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

      if (price > filters.maxPrice) return false;
      if (filters.stops.length && !filters.stops.includes(f.stops ?? "Non stop")) return false;
      if (filters.departureTimes.length && !filters.departureTimes.includes(getTimeSlot(departureTime))) return false;
      if (filters.airlines.length && !filters.airlines.includes(f.airline)) return false;

      return true;
    });
  }, [filters, flights]);

  return (
    <>
      <div className="w-full bg-slate-50 min-h-screen py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Flightsearch key={searchFormKey} initialValues={initialSearchValues} initialTab={initialTab} />
          <div className="flights-page">
            <FlightFilterPanel
              airlines={uniqueAirlines}
              maxPriceLimit={25000}
              onChange={setFilters}
            />

            <div className="flights-list">
              {error ? (
                <div className="no-results">{error}</div>
              ) : loading ? (
                <div className="no-results">Loading flights...</div>
              ) : filtered.length === 0 ? (
                <div className="no-results">No flights match your filters.</div>
              ) : (
                filtered.map((flight) => {
                  const departure = new Date(flight.departureTime);
                  const arrival = new Date(flight.arrivalTime);

                  return (
                    <FlightCard
                      key={flight.id}
                      airlineName={flight.airline}
                      flightNumber={flight.flightNumber}
                      departureTime={departure.toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      })}
                      departureCode={flight.origin.slice(0, 3).toUpperCase()}
                      departureCity={flight.origin}
                      arrivalTime={arrival.toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      })}
                      arrivalCode={flight.destination.slice(0, 3).toUpperCase()}
                      arrivalCity={flight.destination}
                      duration={`${Math.max(
                        Math.round(
                          (arrival.getTime() - departure.getTime()) / 3600000,
                        ),
                        1,
                      )}h`}
                      stops={flight.stops ?? "Non stop"}
                      price={String(flight.price)}
                      bookingHref={`/flights/booking?${new URLSearchParams({
                        flightId: flight.id,
                        airline: flight.airline,
                        flightNumber: flight.flightNumber,
                        origin: flight.origin,
                        destination: flight.destination,
                        departureTime: flight.departureTime,
                        arrivalTime: flight.arrivalTime,
                        amount: String(flight.price),
                        currency: "INR",
                      }).toString()}`}
                      onViewPrices={() => console.log("View →", flight.id)}
                      showCompare={true}
                    />
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function FlightSearchFallback() {
  return <div className="w-full bg-slate-50 min-h-screen py-6" />;
}

export default function Page() {
  return (
    <Suspense fallback={<FlightSearchFallback />}>
      <FlightSearchResults />
    </Suspense>
  );
}
