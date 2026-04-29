"use client";
import React, { useState } from "react";

export interface FilterState {
  stops: string[];
  maxPrice: number;
  departureTimes: string[];
  airlines: string[];
}

interface FlightFilterPanelProps {
  airlines: string[];            // unique airline names from data
  maxPriceLimit?: number;
  onChange: (filters: FilterState) => void;
}

const STOP_OPTIONS = ["Non stop", "Direct", "1 stop", "2 stops"];
const TIME_SLOTS = [
  { label: "Early morning (12–6 AM)", value: "early" },
  { label: "Morning (6 AM–12 PM)", value: "morning" },
  { label: "Afternoon (12–6 PM)", value: "afternoon" },
  { label: "Evening (6 PM–12 AM)", value: "evening" },
];

export default function FlightFilterPanel({
  airlines,
  maxPriceLimit = 25000,
  onChange,
}: FlightFilterPanelProps) {
  const [stops, setStops] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(maxPriceLimit);
  const [departureTimes, setDepartureTimes] = useState<string[]>([]);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);

  const toggle = <T,>(arr: T[], item: T): T[] =>
    arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

  const emit = (patch: Partial<FilterState>) => {
    onChange({
      stops,
      maxPrice,
      departureTimes,
      airlines: selectedAirlines,
      ...patch,
    });
  };

  const handleStop = (val: string) => {
    const next = toggle(stops, val);
    setStops(next);
    emit({ stops: next });
  };

  const handleTime = (val: string) => {
    const next = toggle(departureTimes, val);
    setDepartureTimes(next);
    emit({ departureTimes: next });
  };

  const handleAirline = (val: string) => {
    const next = toggle(selectedAirlines, val);
    setSelectedAirlines(next);
    emit({ airlines: next });
  };

  const handlePrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setMaxPrice(val);
    emit({ maxPrice: val });
  };

  const resetAll = () => {
    setStops([]);
    setMaxPrice(maxPriceLimit);
    setDepartureTimes([]);
    setSelectedAirlines([]);
    onChange({ stops: [], maxPrice: maxPriceLimit, departureTimes: [], airlines: [] });
  };

  return (
    <aside className="filter-panel">
      <div className="filter-header">
        <span>Filters</span>
        <button className="filter-reset" onClick={resetAll}>Reset</button>
      </div>

      {/* Stops */}
      <div className="filter-section">
        <p className="filter-label">Stops</p>
        {STOP_OPTIONS.map((s) => (
          <label key={s} className="filter-checkbox">
            <input type="checkbox" checked={stops.includes(s)} onChange={() => handleStop(s)} />
            {s}
          </label>
        ))}
      </div>

      {/* Price */}
      <div className="filter-section">
        <p className="filter-label">Max price</p>
        <div className="filter-price-row">
          <span>₹3,000</span>
          <span>₹{maxPrice.toLocaleString("en-IN")}</span>
        </div>
        <input type="range" min={3000} max={maxPriceLimit} step={500}
          value={maxPrice} onChange={handlePrice} className="filter-range" />
      </div>

      {/* Departure time */}
      <div className="filter-section">
        <p className="filter-label">Departure time</p>
        {TIME_SLOTS.map(({ label, value }) => (
          <label key={value} className="filter-checkbox">
            <input type="checkbox" checked={departureTimes.includes(value)}
              onChange={() => handleTime(value)} />
            {label}
          </label>
        ))}
      </div>

      {/* Airlines */}
      <div className="filter-section">
        <p className="filter-label">Airlines</p>
        {airlines.map((a) => (
          <label key={a} className="filter-checkbox">
            <input type="checkbox" checked={selectedAirlines.includes(a)}
              onChange={() => handleAirline(a)} />
            {a}
          </label>
        ))}
      </div>
    </aside>
  );
}