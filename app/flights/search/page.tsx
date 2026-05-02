"use client";
import React, { useState, useMemo } from "react";
import FlightCard from "@/components/flight/FlightCard";
import FlightFilterPanel, { FilterState } from "@/components/flight/FlightFilter";
import { flightsData } from "@/data/FlightData";
import Flightsearch from '@/components/flight/FlightSearch';
// departure time slot helper
function getTimeSlot(time: string): string {
  const [h] = time.split(":").map(Number);
  if (h >= 0 && h < 6) return "early";
  if (h >= 6 && h < 12) return "morning";
  if (h >= 12 && h < 18) return "afternoon";
  return "evening";
}

const uniqueAirlines = [...new Set(flightsData.map((f) => f.airlineName))];

export default function Page() {
  const [filters, setFilters] = useState<FilterState>({
    stops: [],
    maxPrice: 25000,
    departureTimes: [],
    airlines: [],
  });

  const filtered = useMemo(() => {
    return flightsData.filter((f) => {
      const price = Number(f.price.replace(/,/g, ""));

      if (filters.stops.length && !filters.stops.includes(f.stops)) return false;
      if (price > filters.maxPrice) return false;
      if (filters.departureTimes.length &&
          !filters.departureTimes.includes(getTimeSlot(f.departureTime))) return false;
      if (filters.airlines.length && !filters.airlines.includes(f.airlineName)) return false;

      return true;
    });
  }, [filters]);

  return (<>


  <div className="w-full bg-slate-50 min-h-screen py-6">
        
        {/* Main centered wrapper */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
             <Flightsearch />
  <div className="flights-page">
      <FlightFilterPanel
        airlines={uniqueAirlines}
        maxPriceLimit={25000}
        onChange={setFilters}
      />

      <div className="flights-list">
        {filtered.length === 0 ? (
          <div className="no-results">No flights match your filters.</div>
        ) : (
          filtered.map((flight) => (
            <FlightCard
              key={flight.id}
              {...flight}
              onViewPrices={() => console.log("View →", flight.id)}
              onLockPrice={() => console.log("Lock →", flight.id)}
              onAddToCompare={() => console.log("Compare →", flight.id)}
            />
          ))
        )}
      </div>
    </div>
  
        </div>
      </div>

  </>
    
  );
}