export type StopType = "Non stop" | "Direct" | "1 stop" | "2 stops";
export type CurrencyType = "INR" | "USD" | "EUR" | "GBP";
export type BadgeVariant = "best-value" | "cheapest" | "on-time" | "promo";

export interface FlightBadge {
  label: string;
  variant: BadgeVariant;
}

export interface FlightData {
  id: string; // unique key for map()
  airlineLogo?: string;
  airlineName: string;
  flightNumber: string;
  aircraft?: string;
  departureTime: string;
  departureCode: string;
  departureCity?: string;
  arrivalTime: string;
  arrivalCode?: string;
  arrivalCity?: string;
  arrivalNextDay?: boolean;
  duration: string;
  stops: StopType;
  price: string;
  currency?: CurrencyType;
  priceNote?: string;
  perPerson?: boolean;
  badges?: FlightBadge[];
  onTimePercent?: number;
  promoCode?: string;
  promoDiscount?: string;
  showCompare?: boolean;
  lockPriceAmount?: string;
  freeSeats?: string;
}

export interface FlightLocationSuggestion {
  city: string;
  code: string;
  airport: string;
  aliases?: string[];
}

export const FLIGHT_AIRPORT_SUGGESTIONS: FlightLocationSuggestion[] = [
  {
    city: "Mumbai",
    code: "BOM",
    airport: "Chhatrapati Shivaji Maharaj International Airport",
    aliases: ["Bombay"],
  },
  {
    city: "Goa",
    code: "GOI",
    airport: "Dabolim Airport",
    aliases: ["Mopa", "GOX"],
  },
  {
    city: "New Delhi",
    code: "DEL",
    airport: "Indira Gandhi International Airport",
    aliases: ["Delhi"],
  },
  {
    city: "Bengaluru",
    code: "BLR",
    airport: "Kempegowda International Airport",
    aliases: ["Bangalore"],
  },
  {
    city: "Riyadh",
    code: "RUH",
    airport: "King Khalid International Airport",
  },
  {
    city: "Hyderabad",
    code: "HYD",
    airport: "Rajiv Gandhi International Airport",
  },
  {
    city: "Chennai",
    code: "MAA",
    airport: "Chennai International Airport",
  },
  {
    city: "Kolkata",
    code: "CCU",
    airport: "Netaji Subhas Chandra Bose International Airport",
  },
  {
    city: "Pune",
    code: "PNQ",
    airport: "Pune Airport",
  },
  {
    city: "Dubai",
    code: "DXB",
    airport: "Dubai International Airport",
  },
];

export const flightsData: FlightData[] = [
  {
    id: "AI-101",
    airlineLogo: "/media/flights/airindia.png",
    airlineName: "Air India",
    flightNumber: "AI 101",
    aircraft: "A320 Neo",
    departureTime: "04:20",
    departureCode: "BOM",
    departureCity: "Mumbai",
    arrivalTime: "06:15",
    arrivalCode: "RUH",
    arrivalCity: "Riyadh",
    duration: "4h 25m",
    stops: "Direct",
    price: "19,143",
    currency: "INR",
    priceNote: "Includes ₹0.00 payment fee",
    perPerson: true,
    badges: [
      { label: "Best Value", variant: "best-value" },
      { label: "Cheapest", variant: "cheapest" },
    ],
  },
  {
    id: "QP-1812",
    airlineName: "Akasa Air",
    airlineLogo: "/media/flights/akasa.png",
    flightNumber: "QP 1812",
    departureTime: "22:55",
    departureCode: "",
    departureCity: "New Delhi",
    arrivalTime: "01:50",
    arrivalCity: "Bengaluru",
    arrivalNextDay: true,
    duration: "02h 55m",
    stops: "Non stop",
    price: "94",
    currency: "USD",
    perPerson: true,
    onTimePercent: 86,
    promoCode: "MMTA2A",
    promoDiscount: "USD 2.80",
    showCompare: true,
    freeSeats: "Free Seat with VISA Signature*",
    badges: [],
  },
  {
    id: "6E-505",
    airlineName: "IndiGo",
    airlineLogo: "/media/flights/indigo.png",
    flightNumber: "6E 505",
    aircraft: "A321",
    departureTime: "09:45",
    departureCode: "DEL",
    departureCity: "New Delhi",
    arrivalTime: "12:10",
    arrivalCode: "BOM",
    arrivalCity: "Mumbai",
    duration: "2h 25m",
    stops: "Non stop",
    price: "4,299",
    currency: "INR",
    perPerson: true,
    onTimePercent: 91,
    badges: [{ label: "Best Value", variant: "best-value" }],
    showCompare: true,
  }, 
  {
    id: "SG-301",
    airlineName: "SpiceJet",
    airlineLogo: "/media/flights/spiceget.png",
    flightNumber: "SG 301",
    aircraft: "B737",
    departureTime: "14:30",
    departureCode: "BOM",
    departureCity: "Mumbai",
    arrivalCity: "Goa",
    arrivalTime: "15:50",
    arrivalCode: "GOI",
    duration: "1h 20m",
    stops: "Non stop",
    price: "3,899",
    currency: "INR",
    perPerson: true,
    promoCode: "SPICE20",
    promoDiscount: "₹200",
    badges: [{ label: "Cheapest", variant: "cheapest" }],
    showCompare: true,
  },
  {
    id: "SG-302",
    airlineName: "SpiceJet",
    airlineLogo: "/media/flights/spiceget.png",
    flightNumber: "SG 302",
    aircraft: "B737",
    departureTime: "17:10",
    departureCode: "GOI",
    departureCity: "Goa",
    arrivalTime: "18:30",
    arrivalCode: "BOM",
    arrivalCity: "Mumbai",
    duration: "1h 20m",
    stops: "Non stop",
    price: "4,199",
    currency: "INR",
    perPerson: true,
    badges: [{ label: "Cheapest", variant: "cheapest" }],
    showCompare: true,
  },
];
