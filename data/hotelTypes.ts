// ============================================================
// data/hotelTypes.ts  — All TypeScript interfaces for hotels
// ============================================================

export interface HotelRoom {
    id: string;
    name: string;
    type: string;
    beds: string;
    guests: number;
    size: string;
    amenities: string[];
    pricePerNight: number;
    images: string[];
    available: boolean;
    tags?: string[];
}

export interface HotelReview {
    id: string;
    author: string;
    country: string;
    rating: number;
    title: string;
    content: string;
    date: string;
    category: string;
}

export interface HotelAmenity {
    icon: string;
    label: string;
}

export interface Hotel {
    id: string;
    name: string;
    stars: number;
    tagline: string;
    description: string;
    location: {
        city: string;
        country: string;
        address: string;
        distanceFromCenter: string;
        coordinates: { lat: number; lng: number };
    };
    images: string[];
    rating: number;
    ratingLabel: string;
    reviewCount: number;
    pricePerNight: number;
    currency: string;
    amenities: HotelAmenity[];
    rooms: HotelRoom[];
    reviews: HotelReview[];
    policies: {
        checkIn: string;
        checkOut: string;
        cancellation: string;
        pets: boolean;
        smoking: boolean;
        parties: boolean;
    };
    tags?: string[];
    breakfastIncluded?: boolean;
    freeCancellation?: boolean;
}

export interface Destination {
    id: string;
    name: string;
    country: string;
    image: string;
    hotelCount: number;
}

export interface SearchFilters {
    priceRange: [number, number];
    guestRating: string;
    propertyClass: string[];
    amenities: string[];
    breakfastIncluded: boolean;
    freeCancellation: boolean;
    freeAirportShuttle: boolean;
}

export interface SearchParams {
    destination: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    rooms: number;
}

export interface BookingDetails {
    hotelId: string;
    roomId: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    rooms: number;
    bedOption: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    cardName: string;
    cardNumber: string;
    cardExpiry: string;
    cardCvc: string;
}