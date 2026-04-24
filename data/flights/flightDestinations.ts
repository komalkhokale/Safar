export interface FlightDestination {
  id: string;
  name: string;
  country: string;
  iataCode: string;
  image: string;
  tagline?: string;
  size: "large" | "small"; // large = row-span-2
}

export const flightDestinations: FlightDestination[] = [
  {
    id: "spain",
    name: "Spain",
    country: "Spain",
    iataCode: "MAD",
    image: "/media/destinations/spain.jpg",
    tagline: "From ₹28,000",
    size: "large",
  },
  {
    id: "london",
    name: "London",
    country: "United Kingdom",
    iataCode: "LHR",
    image: "/media/destinations/london.jpg",
    tagline: "From ₹42,000",
    size: "small",
  },
  {
    id: "bratislava",
    name: "Bratislava",
    country: "Slovakia",
    iataCode: "BTS",
    image: "/media/destinations/bratislava.jpg",
    tagline: "From ₹35,000",
    size: "small",
  },
  {
    id: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    iataCode: "LIS",
    image: "/media/destinations/lisbon.jpg",
    tagline: "From ₹31,000",
    size: "large",
  },
  {
    id: "croatia",
    name: "Croatia",
    country: "Croatia",
    iataCode: "DBV",
    image: "/media/destinations/croatia.jpg",
    tagline: "From ₹38,000",
    size: "small",
  },
  {
    id: "copenhagen",
    name: "Copenhagen",
    country: "Denmark",
    iataCode: "CPH",
    image: "/media/destinations/copenhagen.jpg",
    tagline: "From ₹44,000",
    size: "small",
  },
];