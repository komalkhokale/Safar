// ─── Booking / Search ────────────────────────────────────────────────────────

export const BOOKING_TABS = [
    "Book Train Tickets",
    "Check PNR Status",
    "Live Train Status",
] as const;

export const TRIP_MODES = ["One-way", "Round-trip", "Multi-city"] as const;

export const TRAVELLER_OPTIONS = [
    "1 Adult",
    "2 Adults",
    "3 Adults",
    "4 Adults",
    "5 Adults",
    "6 Adults",
] as const;

export const PAYMENT_OPTIONS = [
    "UPI",
    "Card",
    "Net Banking",
    "Wallet",
    "EMI",
    "Pay Later",
] as const;

export const STATION_OPTIONS = [
    "New Delhi (NDLS)",
    "Old Delhi (DLI)",
    "Hazrat Nizamuddin (NZM)",
    "Kanpur Central (CNB)",
    "Lucknow Charbagh (LKO)",
    "Varanasi Junction (BSB)",
    "Prayagraj Junction (PRYJ)",
    "Patna Junction (PNBE)",
    "Howrah Junction (HWH)",
    "Sealdah (SDAH)",
    "Mumbai Central (MMCT)",
    "Bandra Terminus (BDTS)",
    "Ahmedabad Junction (ADI)",
    "Jaipur Junction (JP)",
    "Chandigarh Junction (CDG)",
    "Bhopal Junction (BPL)",
    "Nagpur Junction (NGP)",
    "Pune Junction (PUNE)",
    "Chennai Central (MAS)",
    "Bengaluru City (SBC)",
    "Secunderabad Junction (SC)",
    "Ernakulam Junction (ERS)",
] as const;

export const TRAIN_CLASSES = [
    { code: "ALL", label: "All Classes" },
    { code: "SL", label: "Sleeper Class" },
    { code: "3A", label: "Third AC" },
    { code: "2A", label: "Second AC" },
    { code: "1A", label: "First AC" },
    { code: "2S", label: "Second Seating" },
    { code: "EV", label: "Vistadome AC" },
    { code: "CC", label: "AC Chair Car" },
] as const;

export const OFFER_TABS = [
    "Trains",
    "All Offers",
    "Holidays",
    "Weekend",
    "Scenic",
    "Premium",
] as const;

// ─── Train Offers ─────────────────────────────────────────────────────────────

export const TRAIN_OFFERS = [
    {
        id: "summer-shimla",
        title: "Himalayan Holiday Escape",
        description: "Save up to 35% on Delhi to Shimla rail holidays with hotel add-ons.",
        route: "New Delhi to Kalka",
        location: "Himachal Pradesh",
        category: "Holidays",
        cta: "Book Holiday",
        image:
            "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "goa-weekend",
        title: "Weekend Beach Train Deal",
        description: "Short-break fares and seat offers for coastal weekend routes.",
        route: "Mumbai to Goa",
        location: "Goa",
        category: "Weekend",
        cta: "View Weekend Deal",
        image:
            "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "kerala-scenic",
        title: "Scenic Kerala Rail Journey",
        description: "Extra savings on lush route bookings with scenic window-seat options.",
        route: "Ernakulam to Alappuzha",
        location: "Kerala",
        category: "Scenic",
        cta: "Explore Route",
        image:
            "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "jaipur-premium",
        title: "Royal Rajasthan Premium Run",
        description: "Premium class deals for elegant city-to-city Rajasthan rail journeys.",
        route: "Jaipur to Udaipur",
        location: "Rajasthan",
        category: "Premium",
        cta: "View Premium Fare",
        image:
            "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "varanasi-holiday",
        title: "Spiritual Circuit Offer",
        description: "Festival-season train discounts across holy-city travel routes.",
        route: "Varanasi to Prayagraj",
        location: "Uttar Pradesh",
        category: "Holidays",
        cta: "See Festival Offer",
        image:
            "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "ooty-weekend",
        title: "Hill Weekend Rail Saver",
        description: "Get special fares for quick mountain breaks and weekend departures.",
        route: "Mettupalayam to Ooty",
        location: "Tamil Nadu",
        category: "Weekend",
        cta: "Check Seats",
        image:
            "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "kashmir-scenic",
        title: "Valley View Scenic Special",
        description: "Panoramic train journeys with seasonal fare drops for mountain travel lovers.",
        route: "Banihal to Srinagar",
        location: "Jammu & Kashmir",
        category: "Scenic",
        cta: "View Scenic Fares",
        image:
            "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "amritsar-holiday",
        title: "Golden Temple Holiday Route",
        description: "Save on festive trips and family rail breaks to Punjab heritage destinations.",
        route: "New Delhi to Amritsar",
        location: "Punjab",
        category: "Holidays",
        cta: "See Holiday Fares",
        image:
            "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "konkan-weekend",
        title: "Konkan Weekend Escape",
        description: "Special weekend seats with coastal views and lower fares on popular train routes.",
        route: "Ratnagiri to Madgaon",
        location: "Konkan Coast",
        category: "Weekend",
        cta: "Grab Weekend Deal",
        image:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "deccan-premium",
        title: "Deccan Premium Comfort Deal",
        description: "Premium train class savings for business and comfort-first intercity travel.",
        route: "Hyderabad to Bengaluru",
        location: "South India",
        category: "Premium",
        cta: "Check Premium Offer",
        image:
            "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "darjeeling-scenic",
        title: "Darjeeling Toy Train Experience",
        description: "Special scenic fares for iconic hill routes and curated travel add-ons.",
        route: "New Jalpaiguri to Darjeeling",
        location: "West Bengal",
        category: "Scenic",
        cta: "Explore Toy Train",
        image:
            "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "ayodhya-holiday",
        title: "Ayodhya Pilgrimage Rail Offer",
        description: "Reduced fares and packaged rail journeys for faith-based destination travel.",
        route: "Lucknow to Ayodhya",
        location: "Uttar Pradesh",
        category: "Holidays",
        cta: "Plan Pilgrimage",
        image:
            "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?auto=format&fit=crop&w=900&q=80",
    },
] as const;

// ─── Results Page ─────────────────────────────────────────────────────────────

export const SORT_OPTIONS = ["Cheapest", "Fastest", "Departure", "Arrival"] as const;

export const QUOTA_OPTIONS = [
    "General Quota",
    "Ladies Quota",
    "Senior Citizen",
    "Defence",
] as const;

export const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"] as const;

export interface ResultSection {
    key: string;
    label: string;
    description: string;
    start: number;
    end: number;
}

export const DEPARTURE_SECTIONS: ResultSection[] = [
    { key: "early-morning", label: "Early Morning Departures", description: "12:00am to 5:59am", start: 0, end: 359 },
    { key: "morning", label: "Morning Departures", description: "6:00am to 11:59am", start: 360, end: 719 },
    { key: "afternoon", label: "Afternoon Departures", description: "12:00pm to 4:59pm", start: 720, end: 1019 },
    { key: "evening", label: "Evening Departures", description: "5:00pm to 8:59pm", start: 1020, end: 1259 },
    { key: "night", label: "Night Departures", description: "9:00pm to 11:59pm", start: 1260, end: 1439 },
];

export const ARRIVAL_SECTIONS: ResultSection[] = [
    { key: "arrival-early-morning", label: "Early Morning Arrivals", description: "12:00am to 5:59am", start: 0, end: 359 },
    { key: "arrival-morning", label: "Morning Arrivals", description: "6:00am to 11:59am", start: 360, end: 719 },
    { key: "arrival-afternoon", label: "Afternoon Arrivals", description: "12:00pm to 4:59pm", start: 720, end: 1019 },
    { key: "arrival-evening", label: "Evening Arrivals", description: "5:00pm to 8:59pm", start: 1020, end: 1259 },
    { key: "arrival-night", label: "Night Arrivals", description: "9:00pm to 11:59pm", start: 1260, end: 1439 },
];

export const CHEAPEST_SECTIONS: ResultSection[] = [
    { key: "budget-fares", label: "Budget Friendly Trains", description: "Lowest fares up to Rs 1200", start: 0, end: 1200 },
    { key: "value-fares", label: "Value Comfort Trains", description: "Smart fares from Rs 1201 to Rs 2200", start: 1201, end: 2200 },
    { key: "premium-fares", label: "Premium Fare Trains", description: "Higher comfort fares above Rs 2200", start: 2201, end: 10000 },
];

export const FASTEST_SECTIONS: ResultSection[] = [
    { key: "superfast-duration", label: "Fastest Trains", description: "Journeys up to 6h 40m", start: 0, end: 400 },
    { key: "balanced-duration", label: "Balanced Duration Trains", description: "Journeys from 6h 41m to 12h", start: 401, end: 720 },
    { key: "long-route-duration", label: "Long Route Trains", description: "Journeys above 12h", start: 721, end: 3000 },
];

// ─── Detail / Booking Page ────────────────────────────────────────────────────

export const DETAIL_DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"] as const;

export const STATES = [
    "Maharashtra",
    "Delhi",
    "Uttar Pradesh",
    "Rajasthan",
    "Gujarat",
    "Karnataka",
    "Tamil Nadu",
    "West Bengal",
] as const;

export const BERTH_OPTIONS = [
    "No Preference",
    "Lower",
    "Middle",
    "Upper",
    "Side Lower",
    "Side Upper",
] as const;

export const FOOD_OPTIONS = [
    "Regular",
    "Veg",
    "Jain",
    "Diabetic Friendly",
] as const;

// ─── Hero ─────────────────────────────────────────────────────────────────────

export const TRAIN_HERO_BG =
    "linear-gradient(135deg, rgba(15,23,42,0.52), rgba(15,23,42,0.22)), url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1600&q=80')";