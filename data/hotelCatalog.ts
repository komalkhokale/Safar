export interface HotelRoom {
  id: string;
  name: string;
  image: string;
  size: string;
  beds: string;
  bathrooms: string;
  amenities: string[];
  price: number;
  freeCancellation: boolean;
  breakfastIncluded: boolean;
}

export interface HotelReviewCategory {
  name: string;
  score: number;
}

export interface HotelReviewItem {
  name: string;
  date: string;
  rating: string;
  ratingNum: number;
  title: string;
  text: string;
  avatar: string;
}

export interface HotelDetails {
  id: string;
  name: string;
  tagline: string;
  city: string;
  location: string;
  distanceFromCenter: string;
  propertyType: string;
  starRating: number;
  userRating: number;
  ratingLabel: string;
  reviewCount: number;
  images: string[];
  amenities: string[];
  tags: string[];
  description: string;
  rooms: HotelRoom[];
  reviews: {
    overall: number;
    label: string;
    count: number;
    categories: HotelReviewCategory[];
    items: HotelReviewItem[];
  };
  policies: string[];
  checkInTime: string;
  checkOutTime: string;
}

export interface HotelSearchResult {
  id: string;
  name: string;
  location: string;
  city: string;
  starRating: number;
  userRating: number;
  ratingLabel: string;
  reviewCount: number;
  pricePerNight: number;
  nights: number;
  totalGuests: number;
  image: string;
  roomType: string;
  bedInfo: string;
  bathrooms: string;
  tags: string[];
  breakfastIncluded: boolean;
  freeCancellation: boolean;
  propertyType: string;
}

const HOTEL_CATALOG: HotelDetails[] = [
  {
    id: "1",
    name: "Hotel Norrebro",
    tagline: "3 star hotel in the heart of Copenhagen",
    city: "Copenhagen",
    location: "Copenhagen, Denmark",
    distanceFromCenter: "0.4 km from city centre",
    propertyType: "Hotel",
    starRating: 3,
    userRating: 9.6,
    ratingLabel: "Excellent",
    reviewCount: 1170,
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
    ],
    amenities: ["Free parking", "Private bathroom", "Free WiFi", "Desk", "Breakfast available"],
    tags: ["after deal", "popular"],
    description:
      "A bright, well-connected stay in central Copenhagen with comfortable rooms, great breakfast, and easy access to the city.",
    rooms: [
      {
        id: "r1",
        name: "Double standard room",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400",
        size: "18 m2",
        beds: "1x double bed or 1x queen bed",
        bathrooms: "1x bathroom",
        amenities: ["Free WiFi", "Breakfast included"],
        price: 180,
        freeCancellation: true,
        breakfastIncluded: true,
      },
      {
        id: "r2",
        name: "Comfort single room",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400",
        size: "14 m2",
        beds: "1x single bed",
        bathrooms: "1x bathroom",
        amenities: ["Free WiFi"],
        price: 140,
        freeCancellation: true,
        breakfastIncluded: false,
      },
      {
        id: "r3",
        name: "Double luxury room",
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400",
        size: "24 m2",
        beds: "1x king size bed",
        bathrooms: "1x bathroom",
        amenities: ["Free WiFi", "Mini Bar", "Breakfast"],
        price: 220,
        freeCancellation: true,
        breakfastIncluded: true,
      },
    ],
    reviews: {
      overall: 9.6,
      label: "Excellent",
      count: 1170,
      categories: [
        { name: "Location", score: 9.5 },
        { name: "Cleanliness", score: 9.8 },
        { name: "Comfort", score: 9.7 },
        { name: "Facilities", score: 9.3 },
        { name: "Value for money", score: 9.6 },
      ],
      items: [
        {
          name: "Sarah M.",
          date: "22 September 2022",
          rating: "Excellent",
          ratingNum: 9.8,
          title: "Excellent value for the price!",
          text: "Great stay at this hotel. We will definitely come back. The breakfasts were great, with fresh fruit and plenty of options.",
          avatar: "S",
        },
        {
          name: "Thomas K.",
          date: "19 September 2022",
          rating: "Good hotel, noisy location",
          ratingNum: 7.4,
          title: "Good hotel, noisy location",
          text: "The hotel itself was nice, but the street outside was noisy late into the evening.",
          avatar: "T",
        },
      ],
    },
    policies: ["Valid ID required at check-in", "No smoking", "No pets", "Quiet hours after 10 PM"],
    checkInTime: "2:00 PM",
    checkOutTime: "11:00 AM",
  },
  {
    id: "2",
    name: "Hotel Mitte",
    tagline: "4 star hotel in central Copenhagen",
    city: "Copenhagen",
    location: "Copenhagen, Denmark",
    distanceFromCenter: "1.7 km from city centre",
    propertyType: "Hotel",
    starRating: 4,
    userRating: 9.2,
    ratingLabel: "Very good",
    reviewCount: 800,
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    ],
    amenities: ["Free WiFi", "Restaurant", "Gym", "Spa", "Room service"],
    tags: ["after deal"],
    description:
      "A polished city hotel with generous rooms, wellness amenities, and a strong location for both work and leisure stays.",
    rooms: [
      {
        id: "r1",
        name: "Standard room",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400",
        size: "22 m2",
        beds: "1x queen size bed",
        bathrooms: "1x bathroom",
        amenities: ["Free WiFi", "AC"],
        price: 90,
        freeCancellation: true,
        breakfastIncluded: false,
      },
    ],
    reviews: {
      overall: 9.2,
      label: "Very good",
      count: 800,
      categories: [
        { name: "Location", score: 9.0 },
        { name: "Cleanliness", score: 9.4 },
        { name: "Comfort", score: 9.1 },
        { name: "Facilities", score: 8.9 },
        { name: "Value for money", score: 9.2 },
      ],
      items: [
        {
          name: "Anna P.",
          date: "10 October 2022",
          rating: "Very good",
          ratingNum: 9.2,
          title: "Great central location",
          text: "Loved the location and the friendly staff. We would definitely stay here again.",
          avatar: "A",
        },
      ],
    },
    policies: ["Valid ID required at check-in", "No smoking", "Pets on request"],
    checkInTime: "3:00 PM",
    checkOutTime: "12:00 PM",
  },
  {
    id: "3",
    name: "Hotel Zoo Copenhagen",
    tagline: "4 star hotel near the zoo",
    city: "Copenhagen",
    location: "Copenhagen, Denmark",
    distanceFromCenter: "2.0 km from city centre",
    propertyType: "Hotel",
    starRating: 4,
    userRating: 8,
    ratingLabel: "Good",
    reviewCount: 1200,
    images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"],
    amenities: ["Free WiFi", "Pool", "Restaurant"],
    tags: ["popular"],
    description:
      "A reliable choice near family attractions with practical rooms and good value for short city breaks.",
    rooms: [
      {
        id: "r1",
        name: "Premium room",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
        size: "28 m2",
        beds: "1x king size bed",
        bathrooms: "1x bathroom",
        amenities: ["Free WiFi", "City View"],
        price: 44,
        freeCancellation: false,
        breakfastIncluded: false,
      },
    ],
    reviews: {
      overall: 8,
      label: "Good",
      count: 1200,
      categories: [
        { name: "Location", score: 8.2 },
        { name: "Cleanliness", score: 8.0 },
        { name: "Comfort", score: 7.9 },
        { name: "Facilities", score: 7.8 },
        { name: "Value for money", score: 8.1 },
      ],
      items: [
        {
          name: "Mike L.",
          date: "5 November 2022",
          rating: "Good",
          ratingNum: 8,
          title: "Good value",
          text: "Nice hotel with useful facilities and a straightforward check-in experience.",
          avatar: "M",
        },
      ],
    },
    policies: ["Valid ID required at check-in", "No smoking", "No pets"],
    checkInTime: "2:00 PM",
    checkOutTime: "11:00 AM",
  },
  {
    id: "4",
    name: "Hotel Bonduel",
    tagline: "2 star budget hotel",
    city: "Copenhagen",
    location: "Copenhagen, Denmark",
    distanceFromCenter: "3.1 km from city centre",
    propertyType: "Budget hotel",
    starRating: 2,
    userRating: 6.3,
    ratingLabel: "Average",
    reviewCount: 950,
    images: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800"],
    amenities: ["Free WiFi"],
    tags: ["after deal", "popular"],
    description:
      "A simple budget-friendly option for travelers who want a clean room and easy public transport access.",
    rooms: [
      {
        id: "r1",
        name: "Comfort room",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400",
        size: "14 m2",
        beds: "1x king size bed",
        bathrooms: "1x bathroom",
        amenities: ["Free WiFi"],
        price: 12,
        freeCancellation: false,
        breakfastIncluded: false,
      },
    ],
    reviews: {
      overall: 6.3,
      label: "Average",
      count: 950,
      categories: [
        { name: "Location", score: 6.0 },
        { name: "Cleanliness", score: 6.5 },
        { name: "Comfort", score: 6.2 },
        { name: "Facilities", score: 6.0 },
        { name: "Value for money", score: 6.8 },
      ],
      items: [
        {
          name: "Joe B.",
          date: "1 December 2022",
          rating: "Average",
          ratingNum: 6.3,
          title: "Okay for the price",
          text: "Basic but clean. It does the job if you mostly need a place to sleep.",
          avatar: "J",
        },
      ],
    },
    policies: ["Valid ID required at check-in", "No smoking", "No pets"],
    checkInTime: "2:00 PM",
    checkOutTime: "11:00 AM",
  },
];

export function getHotelCatalog() {
  return HOTEL_CATALOG;
}

export function getHotelById(id: string) {
  return HOTEL_CATALOG.find((hotel) => hotel.id === id) ?? null;
}

export function getHotelSearchResults(nights: number, totalGuests: number, city?: string): HotelSearchResult[] {
  const normalizedCity = city?.trim().toLowerCase();
  const matchingHotels = normalizedCity
    ? HOTEL_CATALOG.filter((hotel) => hotel.city.toLowerCase() === normalizedCity)
    : HOTEL_CATALOG;

  const source = matchingHotels.length > 0 ? matchingHotels : HOTEL_CATALOG;

  return source.map((hotel) => {
    const primaryRoom = hotel.rooms[0];

    return {
      id: hotel.id,
      name: hotel.name,
      location: hotel.distanceFromCenter,
      city: hotel.city,
      starRating: hotel.starRating,
      userRating: hotel.userRating,
      ratingLabel: hotel.ratingLabel,
      reviewCount: hotel.reviewCount,
      pricePerNight: primaryRoom?.price ?? 0,
      nights,
      totalGuests,
      image: hotel.images[0] ?? "",
      roomType: primaryRoom?.name ?? "Standard room",
      bedInfo: primaryRoom?.beds ?? "1x bed",
      bathrooms: primaryRoom?.bathrooms ?? "1x bathroom",
      tags: hotel.tags,
      breakfastIncluded: primaryRoom?.breakfastIncluded ?? false,
      freeCancellation: primaryRoom?.freeCancellation ?? false,
      propertyType: hotel.propertyType,
    };
  });
}
