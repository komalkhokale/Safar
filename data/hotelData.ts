// ─────────────────────────────────────────────────────────────
//  src/data/hotels.ts
//  Static mock data — swap fetchHotels() with real API later
// ─────────────────────────────────────────────────────────────

export interface HotelAmenity {
    icon: string;
    label: string;
}

export interface HotelReview {
    user: string;
    rating: number;
    comment: string;
    date: string;
}

export interface Hotel {
    id: string;
    name: string;
    location: string;
    city: string;
    country: string;
    stars: number;           // 1–5
    rating: number;          // e.g. 4.5
    reviewCount: number;
    pricePerNight: number;   // in INR
    currency: string;
    images: string[];        // array of image URLs
    amenities: HotelAmenity[];
    description: string;
    isFeatured: boolean;
    isAvailable: boolean;
    reviews: HotelReview[];
}

// ─────────────────────────────────────────────────────────────
//  MOCK DATA
// ─────────────────────────────────────────────────────────────

const mockHotels: Hotel[] = [
    {
        id: "hotel_001",
        name: "The Taj Mahal Palace",
        location: "Apollo Bunder, Colaba",
        city: "Mumbai",
        country: "India",
        stars: 5,
        rating: 4.8,
        reviewCount: 3240,
        pricePerNight: 18500,
        currency: "INR",
        images: ["/hotels/taj-1.jpg", "/hotels/taj-2.jpg", "/hotels/taj-3.jpg"],
        amenities: [
            { icon: "ri-wifi-line", label: "Free WiFi" },
            { icon: "ri-car-line", label: "Valet Parking" },
            { icon: "ri-restaurant-line", label: "Restaurant" },
            { icon: "ri-swimming-line", label: "Pool" },
            { icon: "ri-spa-line", label: "Spa" },
            { icon: "ri-24-hours-line", label: "24/7 Service" },
        ],
        description:
            "An iconic landmark overlooking the Arabian Sea, The Taj Mahal Palace offers world-class luxury in the heart of Mumbai.",
        isFeatured: true,
        isAvailable: true,
        reviews: [
            { user: "Rahul S.", rating: 5, comment: "Absolutely stunning property!", date: "2024-12-10" },
            { user: "Priya M.", rating: 4, comment: "Great service, a bit pricey.", date: "2024-11-22" },
        ],
    },
    {
        id: "hotel_002",
        name: "ITC Grand Chola",
        location: "Mount Road, Anna Salai",
        city: "Chennai",
        country: "India",
        stars: 5,
        rating: 4.7,
        reviewCount: 2105,
        pricePerNight: 14200,
        currency: "INR",
        images: ["/hotels/itc-1.jpg", "/hotels/itc-2.jpg"],
        amenities: [
            { icon: "ri-wifi-line", label: "Free WiFi" },
            { icon: "ri-restaurant-line", label: "Restaurant" },
            { icon: "ri-swimming-line", label: "Pool" },
            { icon: "ri-gym-line", label: "Gym" },
            { icon: "ri-spa-line", label: "Spa" },
        ],
        description:
            "A tribute to the grandeur of the Chola dynasty, ITC Grand Chola is a masterpiece of South Indian architecture and hospitality.",
        isFeatured: true,
        isAvailable: true,
        reviews: [
            { user: "Arun K.", rating: 5, comment: "Best hotel in Chennai by far.", date: "2025-01-05" },
        ],
    },
    {
        id: "hotel_003",
        name: "The Leela Palace",
        location: "Diplomatic Enclave, Chanakyapuri",
        city: "New Delhi",
        country: "India",
        stars: 5,
        rating: 4.6,
        reviewCount: 1876,
        pricePerNight: 16000,
        currency: "INR",
        images: ["/hotels/leela-1.jpg", "/hotels/leela-2.jpg"],
        amenities: [
            { icon: "ri-wifi-line", label: "Free WiFi" },
            { icon: "ri-car-line", label: "Parking" },
            { icon: "ri-restaurant-line", label: "Restaurant" },
            { icon: "ri-swimming-line", label: "Pool" },
            { icon: "ri-spa-line", label: "Spa" },
            { icon: "ri-briefcase-line", label: "Business Center" },
        ],
        description:
            "Set in New Delhi's diplomatic enclave, The Leela Palace is a sanctuary of luxury blending Mughal architecture with modern comforts.",
        isFeatured: false,
        isAvailable: true,
        reviews: [
            { user: "Sneha R.", rating: 5, comment: "Impeccable service every time.", date: "2025-02-14" },
            { user: "Vikram D.", rating: 4, comment: "Beautiful property, great food.", date: "2025-01-30" },
        ],
    },
    {
        id: "hotel_004",
        name: "Novotel Pune",
        location: "Nagar Road, Viman Nagar",
        city: "Pune",
        country: "India",
        stars: 4,
        rating: 4.3,
        reviewCount: 980,
        pricePerNight: 5800,
        currency: "INR",
        images: ["/hotels/novotel-1.jpg"],
        amenities: [
            { icon: "ri-wifi-line", label: "Free WiFi" },
            { icon: "ri-restaurant-line", label: "Restaurant" },
            { icon: "ri-swimming-line", label: "Pool" },
            { icon: "ri-gym-line", label: "Gym" },
        ],
        description:
            "Conveniently located near Pune Airport, Novotel Pune offers contemporary rooms and excellent dining for business and leisure travelers.",
        isFeatured: false,
        isAvailable: true,
        reviews: [],
    },
];

// ─────────────────────────────────────────────────────────────
//  DATA ACCESS FUNCTIONS
//  Replace these with real API calls when backend is ready.
//  Just swap the function body — callers stay the same.
// ─────────────────────────────────────────────────────────────

/**
 * Get all hotels (optionally filter by city)
 * TODO: replace with → GET /api/hotels?city=...
 */
export async function fetchHotels(city?: string): Promise<Hotel[]> {
    // --- swap with API later ---
    // const res = await fetch(`/api/hotels${city ? `?city=${city}` : ""}`);
    // return res.json();

    await new Promise((r) => setTimeout(r, 300)); // simulate network delay
    if (city) {
        return mockHotels.filter(
            (h) => h.city.toLowerCase() === city.toLowerCase()
        );
    }
    return mockHotels;
}

/**
 * Get a single hotel by ID
 * TODO: replace with → GET /api/hotels/:id
 */
export async function fetchHotelById(id: string): Promise<Hotel | null> {
    // --- swap with API later ---
    // const res = await fetch(`/api/hotels/${id}`);
    // return res.json();

    await new Promise((r) => setTimeout(r, 200));
    return mockHotels.find((h) => h.id === id) ?? null;
}

/**
 * Get featured hotels for homepage
 * TODO: replace with → GET /api/hotels?featured=true
 */
export async function fetchFeaturedHotels(): Promise<Hotel[]> {
    // --- swap with API later ---
    // const res = await fetch(`/api/hotels?featured=true`);
    // return res.json();

    await new Promise((r) => setTimeout(r, 200));
    return mockHotels.filter((h) => h.isFeatured);
}

/**
 * Search hotels by name or location
 * TODO: replace with → GET /api/hotels/search?q=...
 */
export async function searchHotels(query: string): Promise<Hotel[]> {
    // --- swap with API later ---
    // const res = await fetch(`/api/hotels/search?q=${encodeURIComponent(query)}`);
    // return res.json();

    await new Promise((r) => setTimeout(r, 300));
    const q = query.toLowerCase();
    return mockHotels.filter(
        (h) =>
            h.name.toLowerCase().includes(q) ||
            h.city.toLowerCase().includes(q) ||
            h.location.toLowerCase().includes(q)
    );
}