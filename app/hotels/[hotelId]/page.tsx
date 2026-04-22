"use client";
import { useState, use } from "react";
import { useRouter } from "next/navigation";

// ── Same hotel data (ideally import from a shared data file) ─────────────────
const ALL_HOTELS = [
    {
        id: "1", name: "The Taj Mahal Palace", location: "Apollo Bunder, Colaba, Mumbai - 400001",
        city: "Mumbai", starRating: 5, userRating: 4.8, reviewCount: 8432, reviewTag: "Exceptional",
        pricePerNight: 18500, originalPrice: 24000, discountPercent: 23,
        images: [
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
        ],
        amenities: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant", "Gym", "Room Service", "Parking", "Bar", "Concierge", "Laundry"],
        tags: ["Free Cancellation", "Pay at Hotel"],
        propertyType: "Hotel",
        distanceFromCenter: "0.5 km from Gateway of India",
        taxInfo: "+ ₹3,330 taxes & fees",
        description: "The Taj Mahal Palace, Mumbai is a grand heritage hotel located near the Gateway of India. Built in 1903, this iconic hotel blends Moorish, Oriental and Florentine styles. Experience unmatched luxury with world-class dining, a stunning spa, and breathtaking views of the Arabian Sea.",
        checkInTime: "2:00 PM",
        checkOutTime: "12:00 PM",
        rooms: [
            { id: "r1", name: "Superior Room", size: "35 sq mt", maxOccupancy: 2, pricePerNight: 18500, originalPrice: 24000, images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"], amenities: ["King Bed", "Sea View", "Free WiFi", "Mini Bar", "AC"], tags: ["Free Cancellation", "Breakfast Included"] },
            { id: "r2", name: "Luxury Room", size: "45 sq mt", maxOccupancy: 2, pricePerNight: 24500, originalPrice: 30000, images: ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600"], amenities: ["King Bed", "Pool View", "Free WiFi", "Mini Bar", "Bathtub"], tags: ["Free Cancellation"] },
            { id: "r3", name: "Grand Suite", size: "90 sq mt", maxOccupancy: 4, pricePerNight: 48000, originalPrice: 60000, images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600"], amenities: ["2 Bedrooms", "Living Room", "Butler Service", "Jacuzzi", "Sea View"], tags: ["Free Cancellation", "Free Breakfast"] },
        ],
        reviews: [
            { name: "Priya S.", rating: 5, comment: "Absolutely stunning! The service was impeccable and the sea view from the room was breathtaking.", date: "March 2026", avatar: "P" },
            { name: "Rahul M.", rating: 4, comment: "Iconic hotel with great heritage. Food was excellent but a bit pricey. Overall a memorable experience.", date: "February 2026", avatar: "R" },
            { name: "Sneha K.", rating: 5, comment: "Perfect for a special occasion. Staff went above and beyond. The spa is world-class!", date: "January 2026", avatar: "S" },
        ],
        policies: [
            "Valid photo ID required at check-in",
            "Pets not allowed",
            "Smoking not allowed in rooms",
            "Credit/debit card required for incidentals",
        ],
    },
    {
        id: "2", name: "ITC Grand Central", location: "Dr. Babasaheb Ambedkar Road, Parel, Mumbai - 400012",
        city: "Mumbai", starRating: 5, userRating: 4.6, reviewCount: 5210, reviewTag: "Excellent",
        pricePerNight: 9800, originalPrice: 13000, discountPercent: 25,
        images: [
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
            "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
        ],
        amenities: ["Free WiFi", "Swimming Pool", "Gym", "Spa", "Restaurant", "Bar", "Business Center", "Room Service"],
        tags: ["Free Breakfast", "Free Cancellation"],
        propertyType: "Hotel",
        distanceFromCenter: "3.2 km from Bandra-Worli Sea Link",
        taxInfo: "+ ₹1,764 taxes & fees",
        description: "ITC Grand Central is a luxury business hotel in the heart of Parel. With its contemporary architecture and world-class amenities, it's the ideal choice for both business and leisure travelers seeking comfort and convenience in Mumbai.",
        checkInTime: "3:00 PM",
        checkOutTime: "12:00 PM",
        rooms: [
            { id: "r1", name: "Executive Room", size: "32 sq mt", maxOccupancy: 2, pricePerNight: 9800, originalPrice: 13000, images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"], amenities: ["King Bed", "City View", "Free WiFi", "Work Desk", "AC"], tags: ["Free Cancellation", "Free Breakfast"] },
            { id: "r2", name: "Club Room", size: "40 sq mt", maxOccupancy: 2, pricePerNight: 13500, originalPrice: 17000, images: ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600"], amenities: ["King Bed", "Club Lounge Access", "Free WiFi", "Mini Bar"], tags: ["Free Cancellation"] },
        ],
        reviews: [
            { name: "Amit P.", rating: 5, comment: "Excellent hotel with top-notch service. The breakfast spread was amazing!", date: "March 2026", avatar: "A" },
            { name: "Kavya R.", rating: 4, comment: "Great location and very comfortable rooms. Would definitely recommend for business trips.", date: "February 2026", avatar: "K" },
        ],
        policies: ["Valid photo ID required at check-in", "Pets not allowed", "Smoking not allowed"],
    },
];

export default function HotelDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const hotel = ALL_HOTELS.find(h => h.id === id) || ALL_HOTELS[0];

    const [activeImg, setActiveImg] = useState(0);
    const [showGallery, setShowGallery] = useState(false);
    const [activeTab, setActiveTab] = useState("overview");
    const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

    const ratingColor = hotel.userRating >= 4.5 ? "bg-emerald-600" : hotel.userRating >= 4.0 ? "bg-green-500" : "bg-yellow-500";

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Back Button */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
                    <button onClick={() => router.back()}
                        className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Results
                    </button>
                    <span className="text-gray-300">·</span>
                    <span className="text-sm text-gray-500 truncate">{hotel.name}</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">

                {/* ── Header ── */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-2.5 py-1 rounded-full border border-blue-100">{hotel.propertyType}</span>
                                {hotel.tags.map(tag => (
                                    <span key={tag} className="text-xs bg-green-50 text-green-600 font-semibold px-2.5 py-1 rounded-full border border-green-100">{tag}</span>
                                ))}
                            </div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-1">{hotel.name}</h1>
                            <div className="flex items-center gap-1 mb-2">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <svg key={i} className={`w-4 h-4 fill-current ${i < hotel.starRating ? "text-amber-400" : "text-gray-200"}`} viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                                <span className="text-sm text-gray-500 ml-1">{hotel.starRating} Star Hotel</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-gray-500">
                                <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                </svg>
                                {hotel.location}
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-center">
                                <div className={`${ratingColor} text-white text-xl font-extrabold px-4 py-2.5 rounded-xl`}>{hotel.userRating}</div>
                                <div className="text-sm font-semibold text-gray-700 mt-1">{hotel.reviewTag}</div>
                                <div className="text-xs text-gray-400">{hotel.reviewCount.toLocaleString()} reviews</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Photo Gallery ── */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="grid grid-cols-4 grid-rows-2 gap-1 h-80 md:h-96 cursor-pointer" onClick={() => setShowGallery(true)}>
                        <div className="col-span-2 row-span-2 overflow-hidden">
                            <img src={hotel.images[0]} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                        {hotel.images.slice(1, 5).map((img, i) => (
                            <div key={i} className="relative overflow-hidden">
                                <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                                {i === 3 && hotel.images.length > 5 && (
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">+{hotel.images.length - 5} photos</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="px-4 py-2 flex items-center justify-between border-t border-gray-100">
                        <div className="flex gap-1">
                            {hotel.images.map((_, i) => (
                                <button key={i} onClick={() => setActiveImg(i)}
                                    className={`w-2 h-2 rounded-full transition-all ${i === activeImg ? "bg-blue-600 w-4" : "bg-gray-300"}`} />
                            ))}
                        </div>
                        <button onClick={() => setShowGallery(true)} className="text-sm text-blue-600 font-semibold hover:underline">
                            View all {hotel.images.length} photos →
                        </button>
                    </div>
                </div>

                {/* ── Tabs ── */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="flex border-b border-gray-100 overflow-x-auto">
                        {["overview", "rooms", "amenities", "reviews", "policies"].map(tab => (
                            <button key={tab} onClick={() => setActiveTab(tab)}
                                className={`px-6 py-4 text-sm font-semibold capitalize whitespace-nowrap transition-colors border-b-2 ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}>
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="p-6">
                        {/* Overview */}
                        {activeTab === "overview" && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-3">About This Hotel</h3>
                                    <p className="text-gray-600 leading-relaxed">{hotel.description}</p>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {[
                                        { icon: "🕑", label: "Check-in", value: hotel.checkInTime },
                                        { icon: "🕛", label: "Check-out", value: hotel.checkOutTime },
                                        { icon: "📍", label: "Location", value: hotel.distanceFromCenter },
                                        { icon: "🏨", label: "Property Type", value: hotel.propertyType },
                                    ].map(({ icon, label, value }) => (
                                        <div key={label} className="bg-gray-50 rounded-xl p-4 text-center">
                                            <div className="text-2xl mb-1">{icon}</div>
                                            <div className="text-xs text-gray-400 font-medium">{label}</div>
                                            <div className="text-sm font-bold text-gray-800 mt-0.5">{value}</div>
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-3">Top Amenities</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {hotel.amenities.map(a => (
                                            <span key={a} className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1.5 rounded-full border border-blue-100">
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {a}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Rooms */}
                        {activeTab === "rooms" && (
                            <div className="space-y-4">
                                <h3 className="font-bold text-gray-900 text-lg">Select Your Room</h3>
                                {hotel.rooms.map(room => (
                                    <div key={room.id}
                                        className={`border-2 rounded-2xl overflow-hidden transition-all ${selectedRoom === room.id ? "border-blue-500 shadow-lg" : "border-gray-200 hover:border-blue-200"}`}>
                                        <div className="flex flex-col md:flex-row">
                                            <div className="md:w-56 h-40 md:h-auto overflow-hidden flex-shrink-0">
                                                <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                <div className="flex-1">
                                                    <h4 className="font-bold text-gray-900 text-base mb-1">{room.name}</h4>
                                                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                                                        <span className="flex items-center gap-1">📐 {room.size}</span>
                                                        <span className="flex items-center gap-1">👥 Max {room.maxOccupancy} guests</span>
                                                    </div>
                                                    <div className="flex flex-wrap gap-1.5 mb-3">
                                                        {room.amenities.map(a => (
                                                            <span key={a} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{a}</span>
                                                        ))}
                                                    </div>
                                                    <div className="flex gap-2">
                                                        {room.tags.map(tag => (
                                                            <span key={tag} className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                                </svg>
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-end gap-3 flex-shrink-0">
                                                    {room.originalPrice > room.pricePerNight && (
                                                        <span className="text-sm text-gray-400 line-through">₹{room.originalPrice.toLocaleString()}</span>
                                                    )}
                                                    <div className="text-right">
                                                        <div className="text-2xl font-extrabold text-gray-900">₹{room.pricePerNight.toLocaleString()}</div>
                                                        <div className="text-xs text-gray-400">per night + taxes</div>
                                                    </div>
                                                    <button
                                                        onClick={() => setSelectedRoom(room.id)}
                                                        className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${selectedRoom === room.id ? "bg-green-600 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"}`}>
                                                        {selectedRoom === room.id ? "✓ Selected" : "Select Room"}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {selectedRoom && (
                                    <div className="sticky bottom-4 bg-white border-2 border-blue-500 rounded-2xl p-4 shadow-2xl flex items-center justify-between">
                                        <div>
                                            <div className="font-bold text-gray-900">Room Selected!</div>
                                            <div className="text-sm text-gray-500">{hotel.rooms.find(r => r.id === selectedRoom)?.name}</div>
                                        </div>
                                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-colors shadow-md">
                                            Book Now →
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Amenities */}
                        {activeTab === "amenities" && (
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg mb-4">All Amenities</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {hotel.amenities.map(a => (
                                        <div key={a} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3.5">
                                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-sm font-medium text-gray-700">{a}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Reviews */}
                        {activeTab === "reviews" && (
                            <div>
                                <div className="flex items-center gap-4 mb-6 p-5 bg-gray-50 rounded-2xl">
                                    <div className={`${ratingColor} text-white text-4xl font-extrabold w-20 h-20 rounded-2xl flex items-center justify-center`}>
                                        {hotel.userRating}
                                    </div>
                                    <div>
                                        <div className="text-xl font-bold text-gray-900">{hotel.reviewTag}</div>
                                        <div className="text-gray-500 text-sm">Based on {hotel.reviewCount.toLocaleString()} reviews</div>
                                        <div className="flex items-center gap-1 mt-2">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <svg key={i} className={`w-4 h-4 fill-current ${i < Math.round(hotel.userRating) ? "text-amber-400" : "text-gray-200"}`} viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {hotel.reviews.map((review, i) => (
                                        <div key={i} className="bg-white border border-gray-200 rounded-2xl p-5">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                                                    {review.avatar}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-semibold text-gray-900">{review.name}</span>
                                                        <span className="text-xs text-gray-400">{review.date}</span>
                                                    </div>
                                                    <div className="flex items-center gap-0.5 my-1">
                                                        {Array.from({ length: 5 }).map((_, j) => (
                                                            <svg key={j} className={`w-3.5 h-3.5 fill-current ${j < review.rating ? "text-amber-400" : "text-gray-200"}`} viewBox="0 0 20 20">
                                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                            </svg>
                                                        ))}
                                                    </div>
                                                    <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Policies */}
                        {activeTab === "policies" && (
                            <div className="space-y-4">
                                <h3 className="font-bold text-gray-900 text-lg mb-4">Hotel Policies</h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="bg-gray-50 rounded-2xl p-5">
                                        <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">🕑 Check-in / Check-out</h4>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <div className="flex justify-between"><span>Check-in from</span><span className="font-semibold">{hotel.checkInTime}</span></div>
                                            <div className="flex justify-between"><span>Check-out by</span><span className="font-semibold">{hotel.checkOutTime}</span></div>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 rounded-2xl p-5">
                                        <h4 className="font-bold text-gray-800 mb-3">📋 General Rules</h4>
                                        <ul className="space-y-2">
                                            {hotel.policies.map((p, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                                    <svg className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    {p}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* ── Sticky Book Now Bar ── */}
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-40 px-4 py-3">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <div>
                            {hotel.originalPrice > hotel.pricePerNight && (
                                <span className="text-sm text-gray-400 line-through">₹{hotel.originalPrice.toLocaleString()}</span>
                            )}
                            <div className="flex items-baseline gap-1">
                                <span className="text-xl font-extrabold text-gray-900">₹{hotel.pricePerNight.toLocaleString()}</span>
                                <span className="text-xs text-gray-500">/ night</span>
                            </div>
                            <span className="text-xs text-gray-400">{hotel.taxInfo}</span>
                        </div>
                        <button
                            onClick={() => setActiveTab("rooms")}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-colors shadow-md">
                            Select Room & Book →
                        </button>
                    </div>
                </div>
                <div className="h-20" /> {/* Spacer for sticky bar */}
            </div>

            {/* ── Full Gallery Modal ── */}
            {showGallery && (
                <div className="fixed inset-0 z-50 bg-black/95 flex flex-col">
                    <div className="flex items-center justify-between p-4">
                        <span className="text-white font-semibold">{activeImg + 1} / {hotel.images.length}</span>
                        <button onClick={() => setShowGallery(false)} className="text-white hover:text-gray-300 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex-1 flex items-center justify-center px-4 gap-4">
                        <button onClick={() => setActiveImg(i => (i - 1 + hotel.images.length) % hotel.images.length)}
                            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                            ‹
                        </button>
                        <img src={hotel.images[activeImg]} alt="" className="max-h-[70vh] max-w-full rounded-xl object-contain" />
                        <button onClick={() => setActiveImg(i => (i + 1) % hotel.images.length)}
                            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                            ›
                        </button>
                    </div>
                    <div className="flex gap-2 justify-center p-4 overflow-x-auto">
                        {hotel.images.map((img, i) => (
                            <img key={i} src={img} alt="" onClick={() => setActiveImg(i)}
                                className={`w-16 h-12 object-cover rounded-lg cursor-pointer transition-all ${i === activeImg ? "ring-2 ring-white opacity-100" : "opacity-50 hover:opacity-75"}`} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}