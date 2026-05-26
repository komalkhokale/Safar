export type FallbackHotelRoom = {
  id: string;
  type: string;
  pricePerNight: number;
  maxOccupancy: number;
  amenities: string[];
  images: string[];
  isActive: boolean;
};

export type FallbackHotel = {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  country: string;
  starRating: number;
  amenities: string[];
  images: string[];
  rooms: FallbackHotelRoom[];
  rating: number;
  ratingLabel: string;
  reviewCount: number;
  pricePerNight: number;
  freeCancellation: boolean;
  breakfastIncluded: boolean;
  location: {
    distanceFromCenter: string;
  };
};

const HOTEL_IMAGES = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&h=800&fit=crop&q=80",
];

const ROOM_IMAGES = [
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&h=800&fit=crop&q=80",
];

const BASE_AMENITIES = ["WiFi", "Pool", "Gym", "Restaurant", "Parking", "AC"];

function rooms(hotelId: string, basePrice: number): FallbackHotelRoom[] {
  return [
    {
      id: `${hotelId}-standard`,
      type: "Standard",
      pricePerNight: basePrice,
      maxOccupancy: 2,
      amenities: ["WiFi", "AC", "Restaurant"],
      images: [ROOM_IMAGES[0]],
      isActive: true,
    },
    {
      id: `${hotelId}-deluxe`,
      type: "Deluxe",
      pricePerNight: basePrice + 2500,
      maxOccupancy: 3,
      amenities: ["WiFi", "AC", "Gym", "Restaurant"],
      images: [ROOM_IMAGES[1]],
      isActive: true,
    },
    {
      id: `${hotelId}-suite`,
      type: "Suite",
      pricePerNight: basePrice + 7000,
      maxOccupancy: 4,
      amenities: ["WiFi", "Pool", "Gym", "Restaurant", "Parking", "AC"],
      images: [ROOM_IMAGES[2]],
      isActive: true,
    },
  ];
}

function hotel(params: {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  starRating: number;
  basePrice: number;
  imageOffset?: number;
  distanceFromCenter: string;
}): FallbackHotel {
  const offset = params.imageOffset ?? 0;
  const images = [...HOTEL_IMAGES.slice(offset), ...HOTEL_IMAGES.slice(0, offset)];
  const hotelRooms = rooms(params.id, params.basePrice);

  return {
    id: params.id,
    name: params.name,
    description: params.description,
    address: params.address,
    city: params.city,
    state: params.state,
    country: "India",
    starRating: params.starRating,
    amenities: BASE_AMENITIES,
    images,
    rooms: hotelRooms,
    rating: Number((7.6 + Math.max(params.starRating, 3) * 0.35).toFixed(1)),
    ratingLabel: `${params.starRating}-star hotel`,
    reviewCount: 650 + params.name.length * 27,
    pricePerNight: hotelRooms[0].pricePerNight,
    freeCancellation: true,
    breakfastIncluded: true,
    location: {
      distanceFromCenter: params.distanceFromCenter,
    },
  };
}

export const FALLBACK_HOTELS: FallbackHotel[] = [
  hotel({
    id: "fallback-mumbai-taj-mahal-palace",
    name: "Taj Mahal Palace",
    description: "A landmark Colaba luxury hotel facing the Gateway of India and Mumbai harbour.",
    address: "Apollo Bandar, Colaba, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    starRating: 5,
    basePrice: 28500,
    distanceFromCenter: "0.5 km from city centre",
  }),
  hotel({
    id: "fallback-mumbai-oberoi",
    name: "The Oberoi Mumbai",
    description: "A polished Nariman Point hotel with sea-facing rooms, fine dining, and business amenities.",
    address: "Nariman Point, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    starRating: 5,
    basePrice: 22000,
    imageOffset: 1,
    distanceFromCenter: "1.1 km from city centre",
  }),
  hotel({
    id: "fallback-mumbai-trident",
    name: "Trident Nariman Point",
    description: "A premium Marine Drive stay with harbour views, restaurants, pool, and central access.",
    address: "Nariman Point, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    starRating: 5,
    basePrice: 15000,
    imageOffset: 2,
    distanceFromCenter: "1.3 km from city centre",
  }),
  hotel({
    id: "fallback-mumbai-itc-grand-central",
    name: "ITC Grand Central",
    description: "A refined Parel hotel with classic architecture, restaurants, wellness spaces, and city access.",
    address: "Dr Babasaheb Ambedkar Road, Parel, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    starRating: 5,
    basePrice: 13500,
    imageOffset: 3,
    distanceFromCenter: "2.2 km from city centre",
  }),
  hotel({
    id: "fallback-mumbai-radisson-powai",
    name: "Radisson Blu Powai",
    description: "A comfortable Powai hotel near business districts, lake areas, restaurants, and airport routes.",
    address: "Saki Vihar Road, Powai, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    starRating: 4,
    basePrice: 8200,
    imageOffset: 4,
    distanceFromCenter: "3.0 km from city centre",
  }),
  hotel({
    id: "fallback-delhi-imperial",
    name: "The Imperial",
    description: "A heritage Connaught Place hotel with colonial-era design, gardens, dining, and spa facilities.",
    address: "Janpath, Connaught Place, New Delhi",
    city: "Delhi",
    state: "Delhi",
    starRating: 5,
    basePrice: 19000,
    distanceFromCenter: "0.8 km from city centre",
  }),
  hotel({
    id: "fallback-goa-beach-resort",
    name: "Goa Beach Resort",
    description: "A relaxed beachside resort with pool, dining, and easy access to North Goa beaches.",
    address: "Baga Beach, Goa",
    city: "Goa",
    state: "Goa",
    starRating: 4,
    basePrice: 9000,
    imageOffset: 2,
    distanceFromCenter: "0.5 km from beach",
  }),
];

export function searchFallbackHotels(params: {
  destination?: string;
  guests?: number;
  rooms?: number;
}) {
  const destination = params.destination?.trim().toLowerCase() ?? "";
  const requestedGuests = Math.max(params.guests ?? 1, 1);
  const requestedRooms = Math.max(params.rooms ?? 1, 1);

  return FALLBACK_HOTELS.filter((hotel) => {
    const matchesDestination =
      !destination ||
      hotel.city.toLowerCase().includes(destination) ||
      hotel.state.toLowerCase().includes(destination) ||
      hotel.country.toLowerCase().includes(destination) ||
      hotel.name.toLowerCase().includes(destination);

    if (!matchesDestination || hotel.rooms.length < requestedRooms) {
      return false;
    }

    const selectedRooms = [...hotel.rooms]
      .sort((a, b) => b.maxOccupancy - a.maxOccupancy)
      .slice(0, requestedRooms);

    return (
      selectedRooms.reduce((total, room) => total + room.maxOccupancy, 0) >=
      requestedGuests
    );
  });
}

export function getFallbackHotelById(id: string) {
  return FALLBACK_HOTELS.find((hotel) => hotel.id === id);
}

export function getFallbackRooms(id: string) {
  return getFallbackHotelById(id)?.rooms ?? [];
}
