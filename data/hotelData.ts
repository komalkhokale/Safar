// ============================================================
// data/hotelData.ts  — Complete dummy hotel data (replace with API later)
// ============================================================

import { Hotel, Destination } from "./hotelTypes";

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: "spain",
    name: "Spain",
    country: "Europe",
    image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=400&h=300&fit=crop",
    hotelCount: 2840,
  },
  {
    id: "london",
    name: "London",
    country: "United Kingdom",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop",
    hotelCount: 1920,
  },
  {
    id: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    image: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=400&h=300&fit=crop",
    hotelCount: 870,
  },
  {
    id: "croatia",
    name: "Croatia",
    country: "Europe",
    image: "https://images.unsplash.com/photo-1555990793-da11153b2473?w=400&h=300&fit=crop",
    hotelCount: 1150,
  },
  {
    id: "bratislava",
    name: "Bratislava",
    country: "Slovakia",
    image: "https://images.unsplash.com/photo-1620283110809-3ff3adfe057b?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    hotelCount: 340,
  },
  {
    id: "copenhagen",
    name: "Copenhagen",
    country: "Denmark",
    image: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=400&h=300&fit=crop",
    hotelCount: 620,
  },
];

export const HOTELS: Hotel[] = [
  {
    id: "hotel-norrebro",
    name: "Hotel Nørrebro",
    stars: 3,
    tagline: "3-star hotel located in the heart of Copenhagen",
    description:
      "Experience the vibrant Nørrebro neighborhood from our boutique hotel. Blending Scandinavian design with warm hospitality, we offer a perfect base for exploring Copenhagen's culture, cafes, and nightlife. Our stylish rooms feature modern amenities while preserving the historic charm of the building.",
    location: {
      city: "Copenhagen",
      country: "Denmark",
      address: "Nørrebrogade 9, 10115 Copenhagen, Denmark",
      distanceFromCenter: "0.6 km from city centre",
      coordinates: { lat: 55.6867, lng: 12.5559 },
    },
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop",
    ],
    rating: 9.5,
    ratingLabel: "Excellent",
    reviewCount: 1021,
    pricePerNight: 180,
    currency: "USD",
    breakfastIncluded: true,
    freeCancellation: true,
    amenities: [
      { icon: "wifi", label: "Free WiFi" },
      { icon: "parking", label: "Free parking" },
      { icon: "utensils", label: "Restaurant" },
      { icon: "coffee", label: "24-hour desk" },
    ],
    rooms: [
      {
        id: "double-standard",
        name: "Double Standard Room",
        type: "Standard",
        beds: "1 king size bed",
        guests: 2,
        size: "22 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom", "Flat-screen TV"],
        pricePerNight: 180,
        images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop"],
        available: true,
        tags: ["#Popular"],
      },
      {
        id: "comfort-single",
        name: "Comfort Single Room",
        type: "Comfort",
        beds: "1 queen size bed",
        guests: 1,
        size: "18 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom"],
        pricePerNight: 285,
        images: ["https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop"],
        available: true,
      },
      {
        id: "double-standard-2",
        name: "Double Standard Room",
        type: "Standard",
        beds: "2 twin beds",
        guests: 2,
        size: "24 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom", "City view"],
        pricePerNight: 360,
        images: ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&h=300&fit=crop"],
        available: true,
      },
      {
        id: "double-luxury",
        name: "Double Luxury Room",
        type: "Luxury",
        beds: "1 king size bed",
        guests: 2,
        size: "32 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom", "Minibar", "City view"],
        pricePerNight: 385,
        images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=300&fit=crop"],
        available: true,
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Copenhagen",
        country: "Denmark",
        rating: 9.0,
        title: "Excellent value for the price!",
        content:
          "We always say in this hotel. We will certainly come back! The staff were incredibly friendly and the rooms were spotlessly clean. The breakfast was amazing with plenty of options.",
        date: "September 2022",
        category: "Couple",
      },
      {
        id: "r2",
        author: "Rome",
        country: "Italy",
        rating: 8.4,
        title: "Good hotel but noisy location",
        content:
          "Next rooms lay the street and it was super noisy. Unfortunately we couldn't change rooms. However the bed was very comfortable and the bathroom was modern. Location is great for exploring the city.",
        date: "September 2022",
        category: "Average",
      },
    ],
    policies: {
      checkIn: "From 3 PM",
      checkOut: "Until 11 AM",
      cancellation: "Free cancellation",
      pets: false,
      smoking: false,
      parties: false,
    },
  },
  {
    id: "hotel-mitta",
    name: "Hotel Mitta",
    stars: 4,
    tagline: "Stylish 4-star hotel in central Copenhagen",
    description:
      "Hotel Mitta offers a premium stay in the heart of Copenhagen with stunning design and impeccable service. Our rooms blend modern Scandinavian aesthetics with all the comforts you need for a perfect trip.",
    location: {
      city: "Copenhagen",
      country: "Denmark",
      address: "Bredgade 25, 1260 Copenhagen, Denmark",
      distanceFromCenter: "1.0 km from city centre",
      coordinates: { lat: 55.6847, lng: 12.5913 },
    },
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",
        
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop",
        
    ],
    rating: 9.2,
    ratingLabel: "Very Good",
    reviewCount: 832,
    pricePerNight: 450,
    currency: "USD",
    freeCancellation: true,
    amenities: [
      { icon: "wifi", label: "Free WiFi" },
      { icon: "dumbbell", label: "Fitness centre" },
      { icon: "utensils", label: "Restaurant" },
      { icon: "concierge-bell", label: "Concierge" },
    ],
    rooms: [
      {
        id: "queen-standard",
        name: "Standard Room",
        type: "Standard",
        beds: "1 queen size bed",
        guests: 2,
        size: "28 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom", "Minibar"],
        pricePerNight: 450,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop"],
        available: true,
      },
    ],
    reviews: [],
    policies: {
      checkIn: "From 2 PM",
      checkOut: "Until 12 PM",
      cancellation: "Free cancellation",
      pets: true,
      smoking: false,
      parties: false,
    },
  },
  {
    id: "hotel-zoo-copenhagen",
    name: "Hotel ZOO Copenhagen",
    stars: 4,
    tagline: "Urban oasis near Copenhagen's famous zoo",
    description:
      "A unique urban retreat blending nature-inspired design with contemporary comfort. Ideally situated near the Frederiksberg Gardens and Copenhagen Zoo.",
    location: {
      city: "Copenhagen",
      country: "Denmark",
      address: "Vesterbrogade 43, 1620 Copenhagen, Denmark",
      distanceFromCenter: "2.0 km from city centre",
      coordinates: { lat: 55.6731, lng: 12.5394 },
    },
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",

        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop",
    ],
    rating: 8.0,
    ratingLabel: "Good",
    reviewCount: 2001,
    pricePerNight: 220,
    currency: "USD",
    tags: ["#Popular"],
    amenities: [
      { icon: "wifi", label: "Free WiFi" },
      { icon: "swimming-pool", label: "Pool" },
      { icon: "utensils", label: "Restaurant" },
      { icon: "car", label: "Parking" },
    ],
    rooms: [
      {
        id: "premium-room",
        name: "Premium Room",
        type: "Premium",
        beds: "1 king size bed",
        guests: 2,
        size: "30 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom", "Garden view"],
        pricePerNight: 220,
        images: [
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",

            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=500&fit=crop",
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop",
        ],
        available: true,
        tags: ["#Popular"],
      },
    ],
    reviews: [],
    policies: {
      checkIn: "From 3 PM",
      checkOut: "Until 11 AM",
      cancellation: "No refund",
      pets: false,
      smoking: false,
      parties: false,
    },
  },
  {
    id: "hotel-bonduel",
    name: "Hotel Bonduel",
    stars: 2,
    tagline: "Budget-friendly stay in central Copenhagen",
    description:
      "A comfortable and affordable hotel offering clean rooms and essential amenities in a great central location. Perfect for budget-conscious travelers exploring Copenhagen.",
    location: {
      city: "Copenhagen",
      country: "Denmark",
      address: "Istedgade 67, 1650 Copenhagen, Denmark",
      distanceFromCenter: "1.5 km from city centre",
      coordinates: { lat: 55.6712, lng: 12.554 },
    },
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1470019693664-1d202d2c0907?w=800&h=500&fit=crop",
    ],
    rating: 6.5,
    ratingLabel: "Average",
    reviewCount: 209,
    pricePerNight: 60,
    currency: "USD",
    amenities: [
      { icon: "wifi", label: "Free WiFi" },
      { icon: "coffee", label: "Common area" },
    ],
    rooms: [
      {
        id: "comfort-budget",
        name: "Comfort Room",
        type: "Comfort",
        beds: "1 king size bed",
        guests: 2,
        size: "16 m²",
        amenities: ["Free WiFi", "Shared bathroom"],
        pricePerNight: 60,
        images: ["https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400&h=300&fit=crop"],
        available: true,
      },
    ],
    reviews: [],
    policies: {
      checkIn: "From 2 PM",
      checkOut: "Until 10 AM",
      cancellation: "No refund",
      pets: false,
      smoking: false,
      parties: false,
    },
  },
  {
    id: "soho-hotel-london",
    name: "Soho Hotel London",
    stars: 5,
    tagline: "Iconic luxury in the heart of Soho",
    description:
      "One of London's most beloved boutique hotels, The Soho Hotel sits in the heart of London's most vibrant neighborhood. Featuring stunning design by Kit Kemp and exceptional dining.",
    location: {
      city: "London",
      country: "United Kingdom",
      address: "4 Richmond Mews, London W1D 3DH",
      distanceFromCenter: "0.3 km from city centre",
      coordinates: { lat: 51.5141, lng: -0.131 },
    },
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",

        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop",
    ],
    rating: 9.4,
    ratingLabel: "Excellent",
    reviewCount: 567,
    pricePerNight: 130,
    currency: "USD",
    amenities: [
      { icon: "wifi", label: "Free WiFi" },
      { icon: "dumbbell", label: "Gym" },
      { icon: "utensils", label: "Fine dining" },
      { icon: "glass-martini", label: "Bar" },
    ],
    rooms: [
      {
        id: "soho-deluxe",
        name: "Deluxe Room",
        type: "Deluxe",
        beds: "1 king size bed",
        guests: 2,
        size: "35 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom", "Minibar", "City view"],
        pricePerNight: 130,
        images: ["https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=300&fit=crop"],
        available: true,
      },
    ],
    reviews: [],
    policies: {
      checkIn: "From 3 PM",
      checkOut: "Until 12 PM",
      cancellation: "Free cancellation",
      pets: true,
      smoking: false,
      parties: false,
    },
  },
  {
    id: "sunset-plaza-hotel",
    name: "Sunset Plaza Hotel",
    stars: 4,
    tagline: "Breathtaking views on the Barcelona waterfront",
    description:
      "Experience Barcelona from our stunning waterfront property. Watch the sun set over the Mediterranean from your private balcony and enjoy world-class amenities.",
    location: {
      city: "Barcelona",
      country: "Spain",
      address: "Passeig de Colom 12, 08002 Barcelona, Spain",
      distanceFromCenter: "0.8 km from city centre",
      coordinates: { lat: 41.3784, lng: 2.1825 },
    },
    images: [
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1614649024145-7f847b1be5cf?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",

        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop",
    ],
    rating: 9.1,
    ratingLabel: "Excellent",
    reviewCount: 891,
    pricePerNight: 210,
    currency: "USD",
    amenities: [
      { icon: "wifi", label: "Free WiFi" },
      { icon: "swimming-pool", label: "Pool" },
      { icon: "utensils", label: "Restaurant" },
      { icon: "umbrella-beach", label: "Beach access" },
    ],
    rooms: [
      {
        id: "sea-view-room",
        name: "Sea View Room",
        type: "Deluxe",
        beds: "1 king size bed",
        guests: 2,
        size: "30 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom", "Sea view balcony"],
        pricePerNight: 210,
        images: ["https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop"],
        available: true,
      },
    ],
    reviews: [],
    policies: {
      checkIn: "From 2 PM",
      checkOut: "Until 11 AM",
      cancellation: "Free cancellation",
      pets: false,
      smoking: false,
      parties: false,
    },
  },
  {
    id: "three-quarters-hotel",
    name: "Three Quarters Hotel",
    stars: 4,
    tagline: "Contemporary design hotel in central Stockholm",
    description:
      "A modern Swedish design experience in the heart of Stockholm. Our hotel celebrates Nordic minimalism with warm textures and thoughtful details throughout.",
    location: {
      city: "Stockholm",
      country: "Sweden",
      address: "Mäster Samuelsgatan 36, 111 57 Stockholm",
      distanceFromCenter: "0.4 km from city centre",
      coordinates: { lat: 59.3328, lng: 18.0641 },
    },
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",

        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop",
    ],
    rating: 9.3,
    ratingLabel: "Excellent",
    reviewCount: 423,
    pricePerNight: 150,
    currency: "USD",
    amenities: [
      { icon: "wifi", label: "Free WiFi" },
      { icon: "dumbbell", label: "Spa & Wellness" },
      { icon: "utensils", label: "Restaurant" },
    ],
    rooms: [
      {
        id: "nordic-room",
        name: "Nordic Room",
        type: "Standard",
        beds: "1 queen size bed",
        guests: 2,
        size: "24 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom"],
        pricePerNight: 150,
        images: ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop"],
        available: true,
      },
    ],
    reviews: [],
    policies: {
      checkIn: "From 3 PM",
      checkOut: "Until 12 PM",
      cancellation: "Free cancellation",
      pets: false,
      smoking: false,
      parties: false,
    },
  },
  {
    id: "surfnturf-suites",
    name: "Surf'n'Turf Suites",
    stars: 3,
    tagline: "Relaxed coastal suites with ocean vibes",
    description:
      "A laid-back boutique property where the ocean meets culinary excellence. Perfect for travelers seeking a relaxed coastal atmosphere with excellent food.",
    location: {
      city: "Lisbon",
      country: "Portugal",
      address: "Rua das Flores 120, 1200-195 Lisbon, Portugal",
      distanceFromCenter: "1.2 km from city centre",
      coordinates: { lat: 38.7103, lng: -9.1405 },
    },
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",

        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop",
    ],
    rating: 8.8,
    ratingLabel: "Very Good",
    reviewCount: 312,
    pricePerNight: 70,
    currency: "USD",
    amenities: [
      { icon: "wifi", label: "Free WiFi" },
      { icon: "utensils", label: "Restaurant" },
      { icon: "umbrella-beach", label: "Beach nearby" },
    ],
    rooms: [
      {
        id: "surf-suite",
        name: "Surf Suite",
        type: "Suite",
        beds: "1 king size bed",
        guests: 2,
        size: "40 m²",
        amenities: ["Free WiFi", "Air conditioning", "Private bathroom", "Kitchenette"],
        pricePerNight: 70,
        images: ["https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop"],
        available: true,
      },
    ],
    reviews: [],
    policies: {
      checkIn: "From 2 PM",
      checkOut: "Until 11 AM",
      cancellation: "Free cancellation",
      pets: true,
      smoking: false,
      parties: false,
    },
  },

  
  {
    id: "hotel-delhi-1",
    name: "The Grand Delhi",
    stars: 5,
    tagline: "Luxury hotel in New Delhi",
    description: "Premium hotel with world-class amenities in Delhi.",
    location: {
      city: "Delhi",
      country: "India",
      address: "Connaught Place, New Delhi",
      distanceFromCenter: "1 km from centre",
      coordinates: { lat: 28.6139, lng: 77.2090 },
    },
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200"
    ],
    rating: 9.1,
    ratingLabel: "Excellent",
    reviewCount: 800,
    pricePerNight: 120,
    currency: "USD",
    amenities: [{ icon: "wifi", label: "Free WiFi" }],
    rooms: [],
    reviews: [],
    policies: {
      checkIn: "From 2 PM",
      checkOut: "Until 12 PM",
      cancellation: "Free cancellation",
      pets: false,
      smoking: false,
      parties: false,
    },
  },

  {
    id: "hotel-goa-1",
    name: "Goa Beach Resort",
    stars: 4,
    tagline: "Beachside resort in Goa",
    description: "Relaxing resort near beach.",
    location: {
      city: "Goa",
      country: "India",
      address: "Baga Beach, Goa",
      distanceFromCenter: "0.5 km",
      coordinates: { lat: 15.2993, lng: 74.1240 },
    },
    images: [
      "https://images.unsplash.com/photo-1744448365250-9b6aa1a7e4a3?q=80&w=876&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200",
      "https://images.unsplash.com/photo-1521783988139-89397d761dce?w=1200",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200"
    ],
    rating: 8.7,
    ratingLabel: "Very Good",
    reviewCount: 500,
    pricePerNight: 90,
    currency: "USD",
    amenities: [{ icon: "wifi", label: "Free WiFi" }],
    rooms: [],
    reviews: [],
    policies: {
      checkIn: "From 2 PM",
      checkOut: "Until 11 AM",
      cancellation: "Free cancellation",
      pets: false,
      smoking: false,
      parties: false,
    },
  }
];

// ── Helpers ──────────────────────────────────────────────────

export function getHotelById(id: string): Hotel | undefined {
  return HOTELS.find((h) => h && h.id === id);
}

export function searchHotels(
  destination: string,
  filters?: {
    priceMax?: number;
    priceMin?: number;
    guestRating?: string;
    propertyClass?: string[];
    breakfastIncluded?: boolean;
    freeCancellation?: boolean;
  }
): Hotel[] {
  let results = HOTELS.filter(
    (h) =>
      h.location.city.toLowerCase().includes(destination.toLowerCase()) ||
      h.location.country.toLowerCase().includes(destination.toLowerCase()) ||
      h.name.toLowerCase().includes(destination.toLowerCase())
  );

  if (filters) {
    if (filters.priceMin !== undefined)
      results = results.filter((h) => h.pricePerNight >= filters.priceMin!);
    if (filters.priceMax !== undefined)
      results = results.filter((h) => h.pricePerNight <= filters.priceMax!);
    if (filters.breakfastIncluded)
      results = results.filter((h) => h.breakfastIncluded);
    if (filters.freeCancellation)
      results = results.filter((h) => h.freeCancellation);
    if (filters.guestRating && filters.guestRating !== "Any") {
      const minRating =
        filters.guestRating === "Excellent"
          ? 9
          : filters.guestRating === "Very good"
          ? 8
          : 7;
      results = results.filter((h) => h.rating >= minRating);
    }
  }

  return results;
}

export const FEATURED_HOTELS = HOTELS.slice(0, 5);