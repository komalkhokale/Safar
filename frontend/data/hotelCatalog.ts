// ============================================================
// data/hotelCatalog.ts  — Catalog helpers & city-based indexes
// ============================================================

import { HOTELS, POPULAR_DESTINATIONS } from "./hotelData";
import { Hotel } from "./hotelTypes";

// Group hotels by city for fast lookup
export const HOTELS_BY_CITY: Record<string, Hotel[]> = HOTELS.reduce(
  (acc, hotel) => {
    const city = hotel.location.city.toLowerCase();
    if (!acc[city]) acc[city] = [];
    acc[city].push(hotel);
    return acc;
  },
  {} as Record<string, Hotel[]>
);

// Get distinct cities
export const AVAILABLE_CITIES: string[] = [
  ...new Set(HOTELS.map((h) => h.location.city)),
];

// Get distinct countries
export const AVAILABLE_COUNTRIES: string[] = [
  ...new Set(HOTELS.map((h) => h.location.country)),
];

// Price range across all hotels
export const PRICE_RANGE = {
  min: Math.min(...HOTELS.map((h) => h.pricePerNight)),
  max: Math.max(...HOTELS.map((h) => h.pricePerNight)),
};

// Top-rated hotels
export const TOP_RATED_HOTELS = [...HOTELS]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 4);

// Budget hotels
export const BUDGET_HOTELS = [...HOTELS]
  .sort((a, b) => a.pricePerNight - b.pricePerNight)
  .slice(0, 4);

// Re-export destinations for convenience
export { POPULAR_DESTINATIONS };

// Autocomplete suggestions for search
export function getDestinationSuggestions(query: string): string[] {
  const q = query.toLowerCase();
  const cities = AVAILABLE_CITIES.filter((c) => c.toLowerCase().startsWith(q));
  const countries = AVAILABLE_COUNTRIES.filter((c) =>
    c.toLowerCase().startsWith(q)
  );
  return [...cities, ...countries].slice(0, 6);
}

// Calculate nights between two date strings
export function calculateNights(checkIn: string, checkOut: string): number {
  const a = new Date(checkIn);
  const b = new Date(checkOut);
  const diff = b.getTime() - a.getTime();
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

// Format a date string nicely
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

// Generate a booking reference
export function generateBookingRef(): string {
  return "TRP-" + Math.random().toString(36).substring(2, 9).toUpperCase();
}

// Rating label helper
export function getRatingLabel(rating: number): string {
  if (rating >= 9) return "Excellent";
  if (rating >= 8) return "Very Good";
  if (rating >= 7) return "Good";
  if (rating >= 6) return "Okay";
  return "Average";
}

// Rating color helper (returns Tailwind class)
export function getRatingColor(rating: number): string {
  if (rating >= 9) return "bg-green-600";
  if (rating >= 8) return "bg-green-500";
  if (rating >= 7) return "bg-yellow-500";
  if (rating >= 6) return "bg-orange-400";
  return "bg-red-400";
}