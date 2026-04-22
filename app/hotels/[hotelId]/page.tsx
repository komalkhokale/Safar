// "use client";
// import { useState, use } from "react";
// import { useRouter } from "next/navigation";

// // ── Same hotel data (ideally import from a shared data file) ─────────────────
// const ALL_HOTELS = [
//     {
//         id: "1", name: "The Taj Mahal Palace", location: "Apollo Bunder, Colaba, Mumbai - 400001",
//         city: "Mumbai", starRating: 5, userRating: 4.8, reviewCount: 8432, reviewTag: "Exceptional",
//         pricePerNight: 18500, originalPrice: 24000, discountPercent: 23,
//         images: [
//             "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
//             "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
//             "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
//             "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
//             "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
//         ],
//         amenities: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant", "Gym", "Room Service", "Parking", "Bar", "Concierge", "Laundry"],
//         tags: ["Free Cancellation", "Pay at Hotel"],
//         propertyType: "Hotel",
//         distanceFromCenter: "0.5 km from Gateway of India",
//         taxInfo: "+ ₹3,330 taxes & fees",
//         description: "The Taj Mahal Palace, Mumbai is a grand heritage hotel located near the Gateway of India. Built in 1903, this iconic hotel blends Moorish, Oriental and Florentine styles. Experience unmatched luxury with world-class dining, a stunning spa, and breathtaking views of the Arabian Sea.",
//         checkInTime: "2:00 PM",
//         checkOutTime: "12:00 PM",
//         rooms: [
//             { id: "r1", name: "Superior Room", size: "35 sq mt", maxOccupancy: 2, pricePerNight: 18500, originalPrice: 24000, images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"], amenities: ["King Bed", "Sea View", "Free WiFi", "Mini Bar", "AC"], tags: ["Free Cancellation", "Breakfast Included"] },
//             { id: "r2", name: "Luxury Room", size: "45 sq mt", maxOccupancy: 2, pricePerNight: 24500, originalPrice: 30000, images: ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600"], amenities: ["King Bed", "Pool View", "Free WiFi", "Mini Bar", "Bathtub"], tags: ["Free Cancellation"] },
//             { id: "r3", name: "Grand Suite", size: "90 sq mt", maxOccupancy: 4, pricePerNight: 48000, originalPrice: 60000, images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600"], amenities: ["2 Bedrooms", "Living Room", "Butler Service", "Jacuzzi", "Sea View"], tags: ["Free Cancellation", "Free Breakfast"] },
//         ],
//         reviews: [
//             { name: "Priya S.", rating: 5, comment: "Absolutely stunning! The service was impeccable and the sea view from the room was breathtaking.", date: "March 2026", avatar: "P" },
//             { name: "Rahul M.", rating: 4, comment: "Iconic hotel with great heritage. Food was excellent but a bit pricey. Overall a memorable experience.", date: "February 2026", avatar: "R" },
//             { name: "Sneha K.", rating: 5, comment: "Perfect for a special occasion. Staff went above and beyond. The spa is world-class!", date: "January 2026", avatar: "S" },
//         ],
//         policies: [
//             "Valid photo ID required at check-in",
//             "Pets not allowed",
//             "Smoking not allowed in rooms",
//             "Credit/debit card required for incidentals",
//         ],
//     },
//     {
//         id: "2", name: "ITC Grand Central", location: "Dr. Babasaheb Ambedkar Road, Parel, Mumbai - 400012",
//         city: "Mumbai", starRating: 5, userRating: 4.6, reviewCount: 5210, reviewTag: "Excellent",
//         pricePerNight: 9800, originalPrice: 13000, discountPercent: 25,
//         images: [
//             "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
//             "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800",
//             "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
//         ],
//         amenities: ["Free WiFi", "Swimming Pool", "Gym", "Spa", "Restaurant", "Bar", "Business Center", "Room Service"],
//         tags: ["Free Breakfast", "Free Cancellation"],
//         propertyType: "Hotel",
//         distanceFromCenter: "3.2 km from Bandra-Worli Sea Link",
//         taxInfo: "+ ₹1,764 taxes & fees",
//         description: "ITC Grand Central is a luxury business hotel in the heart of Parel. With its contemporary architecture and world-class amenities, it's the ideal choice for both business and leisure travelers seeking comfort and convenience in Mumbai.",
//         checkInTime: "3:00 PM",
//         checkOutTime: "12:00 PM",
//         rooms: [
//             { id: "r1", name: "Executive Room", size: "32 sq mt", maxOccupancy: 2, pricePerNight: 9800, originalPrice: 13000, images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"], amenities: ["King Bed", "City View", "Free WiFi", "Work Desk", "AC"], tags: ["Free Cancellation", "Free Breakfast"] },
//             { id: "r2", name: "Club Room", size: "40 sq mt", maxOccupancy: 2, pricePerNight: 13500, originalPrice: 17000, images: ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600"], amenities: ["King Bed", "Club Lounge Access", "Free WiFi", "Mini Bar"], tags: ["Free Cancellation"] },
//         ],
//         reviews: [
//             { name: "Amit P.", rating: 5, comment: "Excellent hotel with top-notch service. The breakfast spread was amazing!", date: "March 2026", avatar: "A" },
//             { name: "Kavya R.", rating: 4, comment: "Great location and very comfortable rooms. Would definitely recommend for business trips.", date: "February 2026", avatar: "K" },
//         ],
//         policies: ["Valid photo ID required at check-in", "Pets not allowed", "Smoking not allowed"],
//     },
// ];

// export default function HotelDetailPage({ params }: { params: Promise<{ id: string }> }) {
//     const { id } = use(params);
//     const router = useRouter();
//     const hotel = ALL_HOTELS.find(h => h.id === id) || ALL_HOTELS[0];

//     const [activeImg, setActiveImg] = useState(0);
//     const [showGallery, setShowGallery] = useState(false);
//     const [activeTab, setActiveTab] = useState("overview");
//     const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

//     const ratingColor = hotel.userRating >= 4.5 ? "bg-emerald-600" : hotel.userRating >= 4.0 ? "bg-green-500" : "bg-yellow-500";

//     return (
//         <div className="min-h-screen bg-gray-50">

//             {/* Back Button */}
//             <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
//                 <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
//                     <button onClick={() => router.back()}
//                         className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium">
//                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                         </svg>
//                         Back to Results
//                     </button>
//                     <span className="text-gray-300">·</span>
//                     <span className="text-sm text-gray-500 truncate">{hotel.name}</span>
//                 </div>
//             </div>

//             <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">

//                 {/* ── Header ── */}
//                 <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
//                     <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
//                         <div>
//                             <div className="flex items-center gap-2 mb-1">
//                                 <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-2.5 py-1 rounded-full border border-blue-100">{hotel.propertyType}</span>
//                                 {hotel.tags.map(tag => (
//                                     <span key={tag} className="text-xs bg-green-50 text-green-600 font-semibold px-2.5 py-1 rounded-full border border-green-100">{tag}</span>
//                                 ))}
//                             </div>
//                             <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-1">{hotel.name}</h1>
//                             <div className="flex items-center gap-1 mb-2">
//                                 {Array.from({ length: 5 }).map((_, i) => (
//                                     <svg key={i} className={`w-4 h-4 fill-current ${i < hotel.starRating ? "text-amber-400" : "text-gray-200"}`} viewBox="0 0 20 20">
//                                         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                                     </svg>
//                                 ))}
//                                 <span className="text-sm text-gray-500 ml-1">{hotel.starRating} Star Hotel</span>
//                             </div>
//                             <div className="flex items-center gap-1.5 text-sm text-gray-500">
//                                 <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                                 </svg>
//                                 {hotel.location}
//                             </div>
//                         </div>
//                         <div className="flex items-center gap-4">
//                             <div className="text-center">
//                                 <div className={`${ratingColor} text-white text-xl font-extrabold px-4 py-2.5 rounded-xl`}>{hotel.userRating}</div>
//                                 <div className="text-sm font-semibold text-gray-700 mt-1">{hotel.reviewTag}</div>
//                                 <div className="text-xs text-gray-400">{hotel.reviewCount.toLocaleString()} reviews</div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* ── Photo Gallery ── */}
//                 <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
//                     <div className="grid grid-cols-4 grid-rows-2 gap-1 h-80 md:h-96 cursor-pointer" onClick={() => setShowGallery(true)}>
//                         <div className="col-span-2 row-span-2 overflow-hidden">
//                             <img src={hotel.images[0]} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
//                         </div>
//                         {hotel.images.slice(1, 5).map((img, i) => (
//                             <div key={i} className="relative overflow-hidden">
//                                 <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
//                                 {i === 3 && hotel.images.length > 5 && (
//                                     <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
//                                         <span className="text-white font-bold text-lg">+{hotel.images.length - 5} photos</span>
//                                     </div>
//                                 )}
//                             </div>
//                         ))}
//                     </div>
//                     <div className="px-4 py-2 flex items-center justify-between border-t border-gray-100">
//                         <div className="flex gap-1">
//                             {hotel.images.map((_, i) => (
//                                 <button key={i} onClick={() => setActiveImg(i)}
//                                     className={`w-2 h-2 rounded-full transition-all ${i === activeImg ? "bg-blue-600 w-4" : "bg-gray-300"}`} />
//                             ))}
//                         </div>
//                         <button onClick={() => setShowGallery(true)} className="text-sm text-blue-600 font-semibold hover:underline">
//                             View all {hotel.images.length} photos →
//                         </button>
//                     </div>
//                 </div>

//                 {/* ── Tabs ── */}
//                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
//                     <div className="flex border-b border-gray-100 overflow-x-auto">
//                         {["overview", "rooms", "amenities", "reviews", "policies"].map(tab => (
//                             <button key={tab} onClick={() => setActiveTab(tab)}
//                                 className={`px-6 py-4 text-sm font-semibold capitalize whitespace-nowrap transition-colors border-b-2 ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}>
//                                 {tab}
//                             </button>
//                         ))}
//                     </div>

//                     <div className="p-6">
//                         {/* Overview */}
//                         {activeTab === "overview" && (
//                             <div className="space-y-6">
//                                 <div>
//                                     <h3 className="font-bold text-gray-900 text-lg mb-3">About This Hotel</h3>
//                                     <p className="text-gray-600 leading-relaxed">{hotel.description}</p>
//                                 </div>
//                                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                                     {[
//                                         { icon: "🕑", label: "Check-in", value: hotel.checkInTime },
//                                         { icon: "🕛", label: "Check-out", value: hotel.checkOutTime },
//                                         { icon: "📍", label: "Location", value: hotel.distanceFromCenter },
//                                         { icon: "🏨", label: "Property Type", value: hotel.propertyType },
//                                     ].map(({ icon, label, value }) => (
//                                         <div key={label} className="bg-gray-50 rounded-xl p-4 text-center">
//                                             <div className="text-2xl mb-1">{icon}</div>
//                                             <div className="text-xs text-gray-400 font-medium">{label}</div>
//                                             <div className="text-sm font-bold text-gray-800 mt-0.5">{value}</div>
//                                         </div>
//                                     ))}
//                                 </div>
//                                 <div>
//                                     <h3 className="font-bold text-gray-900 mb-3">Top Amenities</h3>
//                                     <div className="flex flex-wrap gap-2">
//                                         {hotel.amenities.map(a => (
//                                             <span key={a} className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1.5 rounded-full border border-blue-100">
//                                                 <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
//                                                 </svg>
//                                                 {a}
//                                             </span>
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>
//                         )}

//                         {/* Rooms */}
//                         {activeTab === "rooms" && (
//                             <div className="space-y-4">
//                                 <h3 className="font-bold text-gray-900 text-lg">Select Your Room</h3>
//                                 {hotel.rooms.map(room => (
//                                     <div key={room.id}
//                                         className={`border-2 rounded-2xl overflow-hidden transition-all ${selectedRoom === room.id ? "border-blue-500 shadow-lg" : "border-gray-200 hover:border-blue-200"}`}>
//                                         <div className="flex flex-col md:flex-row">
//                                             <div className="md:w-56 h-40 md:h-auto overflow-hidden flex-shrink-0">
//                                                 <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
//                                             </div>
//                                             <div className="flex-1 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
//                                                 <div className="flex-1">
//                                                     <h4 className="font-bold text-gray-900 text-base mb-1">{room.name}</h4>
//                                                     <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
//                                                         <span className="flex items-center gap-1">📐 {room.size}</span>
//                                                         <span className="flex items-center gap-1">👥 Max {room.maxOccupancy} guests</span>
//                                                     </div>
//                                                     <div className="flex flex-wrap gap-1.5 mb-3">
//                                                         {room.amenities.map(a => (
//                                                             <span key={a} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{a}</span>
//                                                         ))}
//                                                     </div>
//                                                     <div className="flex gap-2">
//                                                         {room.tags.map(tag => (
//                                                             <span key={tag} className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
//                                                                 <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
//                                                                 </svg>
//                                                                 {tag}
//                                                             </span>
//                                                         ))}
//                                                     </div>
//                                                 </div>
//                                                 <div className="flex flex-col items-end gap-3 flex-shrink-0">
//                                                     {room.originalPrice > room.pricePerNight && (
//                                                         <span className="text-sm text-gray-400 line-through">₹{room.originalPrice.toLocaleString()}</span>
//                                                     )}
//                                                     <div className="text-right">
//                                                         <div className="text-2xl font-extrabold text-gray-900">₹{room.pricePerNight.toLocaleString()}</div>
//                                                         <div className="text-xs text-gray-400">per night + taxes</div>
//                                                     </div>
//                                                     <button
//                                                         onClick={() => setSelectedRoom(room.id)}
//                                                         className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${selectedRoom === room.id ? "bg-green-600 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"}`}>
//                                                         {selectedRoom === room.id ? "✓ Selected" : "Select Room"}
//                                                     </button>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 ))}
//                                 {selectedRoom && (
//                                     <div className="sticky bottom-4 bg-white border-2 border-blue-500 rounded-2xl p-4 shadow-2xl flex items-center justify-between">
//                                         <div>
//                                             <div className="font-bold text-gray-900">Room Selected!</div>
//                                             <div className="text-sm text-gray-500">{hotel.rooms.find(r => r.id === selectedRoom)?.name}</div>
//                                         </div>
//                                         <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-colors shadow-md">
//                                             Book Now →
//                                         </button>
//                                     </div>
//                                 )}
//                             </div>
//                         )}

//                         {/* Amenities */}
//                         {activeTab === "amenities" && (
//                             <div>
//                                 <h3 className="font-bold text-gray-900 text-lg mb-4">All Amenities</h3>
//                                 <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//                                     {hotel.amenities.map(a => (
//                                         <div key={a} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3.5">
//                                             <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
//                                                 <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
//                                                 </svg>
//                                             </div>
//                                             <span className="text-sm font-medium text-gray-700">{a}</span>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         )}

//                         {/* Reviews */}
//                         {activeTab === "reviews" && (
//                             <div>
//                                 <div className="flex items-center gap-4 mb-6 p-5 bg-gray-50 rounded-2xl">
//                                     <div className={`${ratingColor} text-white text-4xl font-extrabold w-20 h-20 rounded-2xl flex items-center justify-center`}>
//                                         {hotel.userRating}
//                                     </div>
//                                     <div>
//                                         <div className="text-xl font-bold text-gray-900">{hotel.reviewTag}</div>
//                                         <div className="text-gray-500 text-sm">Based on {hotel.reviewCount.toLocaleString()} reviews</div>
//                                         <div className="flex items-center gap-1 mt-2">
//                                             {Array.from({ length: 5 }).map((_, i) => (
//                                                 <svg key={i} className={`w-4 h-4 fill-current ${i < Math.round(hotel.userRating) ? "text-amber-400" : "text-gray-200"}`} viewBox="0 0 20 20">
//                                                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                                                 </svg>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="space-y-4">
//                                     {hotel.reviews.map((review, i) => (
//                                         <div key={i} className="bg-white border border-gray-200 rounded-2xl p-5">
//                                             <div className="flex items-start gap-3">
//                                                 <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
//                                                     {review.avatar}
//                                                 </div>
//                                                 <div className="flex-1">
//                                                     <div className="flex items-center justify-between">
//                                                         <span className="font-semibold text-gray-900">{review.name}</span>
//                                                         <span className="text-xs text-gray-400">{review.date}</span>
//                                                     </div>
//                                                     <div className="flex items-center gap-0.5 my-1">
//                                                         {Array.from({ length: 5 }).map((_, j) => (
//                                                             <svg key={j} className={`w-3.5 h-3.5 fill-current ${j < review.rating ? "text-amber-400" : "text-gray-200"}`} viewBox="0 0 20 20">
//                                                                 <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                                                             </svg>
//                                                         ))}
//                                                     </div>
//                                                     <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         )}

//                         {/* Policies */}
//                         {activeTab === "policies" && (
//                             <div className="space-y-4">
//                                 <h3 className="font-bold text-gray-900 text-lg mb-4">Hotel Policies</h3>
//                                 <div className="grid md:grid-cols-2 gap-4">
//                                     <div className="bg-gray-50 rounded-2xl p-5">
//                                         <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">🕑 Check-in / Check-out</h4>
//                                         <div className="space-y-2 text-sm text-gray-600">
//                                             <div className="flex justify-between"><span>Check-in from</span><span className="font-semibold">{hotel.checkInTime}</span></div>
//                                             <div className="flex justify-between"><span>Check-out by</span><span className="font-semibold">{hotel.checkOutTime}</span></div>
//                                         </div>
//                                     </div>
//                                     <div className="bg-gray-50 rounded-2xl p-5">
//                                         <h4 className="font-bold text-gray-800 mb-3">📋 General Rules</h4>
//                                         <ul className="space-y-2">
//                                             {hotel.policies.map((p, i) => (
//                                                 <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
//                                                     <svg className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                                                     </svg>
//                                                     {p}
//                                                 </li>
//                                             ))}
//                                         </ul>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </div>

//                 {/* ── Sticky Book Now Bar ── */}
//                 <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-40 px-4 py-3">
//                     <div className="max-w-7xl mx-auto flex items-center justify-between">
//                         <div>
//                             {hotel.originalPrice > hotel.pricePerNight && (
//                                 <span className="text-sm text-gray-400 line-through">₹{hotel.originalPrice.toLocaleString()}</span>
//                             )}
//                             <div className="flex items-baseline gap-1">
//                                 <span className="text-xl font-extrabold text-gray-900">₹{hotel.pricePerNight.toLocaleString()}</span>
//                                 <span className="text-xs text-gray-500">/ night</span>
//                             </div>
//                             <span className="text-xs text-gray-400">{hotel.taxInfo}</span>
//                         </div>
//                         <button
//                             onClick={() => setActiveTab("rooms")}
//                             className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-colors shadow-md">
//                             Select Room & Book →
//                         </button>
//                     </div>
//                 </div>
//                 <div className="h-20" /> {/* Spacer for sticky bar */}
//             </div>

//             {/* ── Full Gallery Modal ── */}
//             {showGallery && (
//                 <div className="fixed inset-0 z-50 bg-black/95 flex flex-col">
//                     <div className="flex items-center justify-between p-4">
//                         <span className="text-white font-semibold">{activeImg + 1} / {hotel.images.length}</span>
//                         <button onClick={() => setShowGallery(false)} className="text-white hover:text-gray-300 transition-colors">
//                             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                             </svg>
//                         </button>
//                     </div>
//                     <div className="flex-1 flex items-center justify-center px-4 gap-4">
//                         <button onClick={() => setActiveImg(i => (i - 1 + hotel.images.length) % hotel.images.length)}
//                             className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
//                             ‹
//                         </button>
//                         <img src={hotel.images[activeImg]} alt="" className="max-h-[70vh] max-w-full rounded-xl object-contain" />
//                         <button onClick={() => setActiveImg(i => (i + 1) % hotel.images.length)}
//                             className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
//                             ›
//                         </button>
//                     </div>
//                     <div className="flex gap-2 justify-center p-4 overflow-x-auto">
//                         {hotel.images.map((img, i) => (
//                             <img key={i} src={img} alt="" onClick={() => setActiveImg(i)}
//                                 className={`w-16 h-12 object-cover rounded-lg cursor-pointer transition-all ${i === activeImg ? "ring-2 ring-white opacity-100" : "opacity-50 hover:opacity-75"}`} />
//                         ))}
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }



// "use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// ── Data ─────────────────────────────────────────────────────────────────────
const HOTELS = [
    {
        id: "1",
        name: "Hotel Nørrebro",
        tagline: "3 star hotel in the heart of Copenhagen",
        location: "Copenhagen, Denmark",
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
        amenities: ["Free parking", "Air-rated parking", "Private bathrooms", "Free Wifi", "Free street desk"],
        rooms: [
            { id: "r1", name: "Double standard room", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400", size: "18 m²", beds: "1x double bed or 1x queen bed", amenities: ["Free WiFi", "Breakfast included"], price: 180, freeCancellation: true },
            { id: "r2", name: "Comfort single room", image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400", size: "14 m²", beds: "1x single bed", amenities: ["Free WiFi"], price: 140, freeCancellation: true },
            { id: "r3", name: "Double standard room", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400", size: "18 m²", beds: "1x double bed or 1x queen bed", amenities: ["Free WiFi", "Breakfast included"], price: 190, freeCancellation: false },
            { id: "r4", name: "Double luxury room", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400", size: "24 m²", beds: "1x king size bed", amenities: ["Free WiFi", "Mini Bar", "Breakfast"], price: 220, freeCancellation: true },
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
                { name: "Sarah M.", date: "22 September 2022", rating: "Excellent", ratingNum: 9.8, title: "Excellent value for the price!", text: "Great stay at this hotel! We will definitely come back. The breakfasts were great, fresh fruit and a variety of dishes.", avatar: "S" },
                { name: "Thomas K.", date: "19 September 2022", rating: "Good hotel, noisy location", ratingNum: 7.4, title: "Good hotel, noisy location", text: "Hotel itself was nice, but super noisy (Nørrebrogade), we couldn't change rooms.", avatar: "T" },
            ],
        },
    },
    {
        id: "2",
        name: "Hotel Mitte",
        tagline: "4 star hotel in central Copenhagen",
        location: "Copenhagen, Denmark",
        starRating: 4,
        userRating: 9.2,
        ratingLabel: "Very good",
        reviewCount: 800,
        images: [
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800",
            "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
        ],
        amenities: ["Free WiFi", "Restaurant", "Gym", "Spa", "Room Service"],
        rooms: [
            { id: "r1", name: "Standard Room", image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400", size: "22 m²", beds: "1x queen size bed", amenities: ["Free WiFi", "AC"], price: 90, freeCancellation: true },
        ],
        reviews: {
            overall: 9.2, label: "Very good", count: 800,
            categories: [{ name: "Location", score: 9.0 }, { name: "Cleanliness", score: 9.4 }, { name: "Comfort", score: 9.1 }, { name: "Facilities", score: 8.9 }, { name: "Value for money", score: 9.2 }],
            items: [{ name: "Anna P.", date: "10 October 2022", rating: "Very good", ratingNum: 9.2, title: "Great central location", text: "Loved the location and the friendly staff. Will come again!", avatar: "A" }],
        },
    },
    {
        id: "3", name: "Hotel ZOO Copenhagen", tagline: "4 star hotel near the zoo", location: "Copenhagen, Denmark",
        starRating: 4, userRating: 8.0, ratingLabel: "Good", reviewCount: 1200,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"],
        amenities: ["Free WiFi", "Pool", "Restaurant"],
        rooms: [{ id: "r1", name: "Premium room", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400", size: "28 m²", beds: "1x king size bed", amenities: ["Free WiFi", "City View"], price: 44, freeCancellation: false }],
        reviews: {
            overall: 8.0, label: "Good", count: 1200,
            categories: [{ name: "Location", score: 8.2 }, { name: "Cleanliness", score: 8.0 }, { name: "Comfort", score: 7.9 }, { name: "Facilities", score: 7.8 }, { name: "Value for money", score: 8.1 }],
            items: [{ name: "Mike L.", date: "5 Nov 2022", rating: "Good", ratingNum: 8.0, title: "Good value", text: "Nice hotel with good facilities.", avatar: "M" }]
        }
    },
    {
        id: "4", name: "Hotel Bonduel", tagline: "2 star budget hotel", location: "Copenhagen, Denmark",
        starRating: 2, userRating: 6.3, ratingLabel: "Average", reviewCount: 950,
        images: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800"],
        amenities: ["Free WiFi"],
        rooms: [{ id: "r1", name: "Comfort room", image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400", size: "14 m²", beds: "1x king size bed", amenities: ["Free WiFi"], price: 12, freeCancellation: false }],
        reviews: {
            overall: 6.3, label: "Average", count: 950,
            categories: [{ name: "Location", score: 6.0 }, { name: "Cleanliness", score: 6.5 }, { name: "Comfort", score: 6.2 }, { name: "Facilities", score: 6.0 }, { name: "Value for money", score: 6.8 }],
            items: [{ name: "Joe B.", date: "1 Dec 2022", rating: "Average", ratingNum: 6.3, title: "Okay for the price", text: "Basic but clean. Gets the job done.", avatar: "J" }]
        }
    },
];

function getRatingColor(r: number) {
    if (r >= 9) return "bg-green-500";
    if (r >= 8) return "bg-lime-500";
    if (r >= 7) return "bg-yellow-400";
    return "bg-orange-400";
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function HotelDetailPage({ params }: { params: { hotelid: string } }) {
    const router = useRouter();
    const hotel = HOTELS.find(h => h.id === params.hotelid) || HOTELS[0];

    const [activeTab, setActiveTab] = useState("overview");
    const [galleryOpen, setGalleryOpen] = useState(false);
    const [galleryIdx, setGalleryIdx] = useState(0);
    const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
    const ratingColor = getRatingColor(hotel.userRating);
    const TABS = ["Overview", "Rooms", "Amenities", "Policies"];

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Back */}
            <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
                <div className="max-w-6xl mx-auto flex items-center gap-3">
                    <button onClick={() => router.back()} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        <span>Back</span>
                    </button>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-6 space-y-5">

                {/* ── Photo Grid ── */}
                <div className="grid grid-cols-4 grid-rows-2 gap-2 h-72 rounded-2xl overflow-hidden cursor-pointer"
                    onClick={() => setGalleryOpen(true)}>
                    <div className="col-span-2 row-span-2 overflow-hidden">
                        <img src={hotel.images[0]} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                    {hotel.images.slice(1, 5).map((img, i) => (
                        <div key={i} className="relative overflow-hidden">
                            <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                            {i === 3 && hotel.images.length > 5 && (
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                    <span className="text-white text-sm font-bold">+{hotel.images.length - 5}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* ── Hotel Header ── */}
                <div className="bg-white rounded-2xl border border-gray-200 p-5">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-extrabold text-gray-900 mb-0.5">{hotel.name}</h1>
                            <p className="text-sm text-gray-400 mb-3">{hotel.tagline}</p>
                            <div className="flex items-center gap-2">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <svg key={i} className={`w-4 h-4 fill-current ${i < hotel.starRating ? "text-amber-400" : "text-gray-200"}`} viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                                <span className="text-sm text-gray-400 ml-1">{hotel.location}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                            <div className="text-right">
                                <div className="text-sm font-bold text-gray-700">{hotel.ratingLabel}</div>
                                <div className="text-xs text-gray-400">{hotel.reviewCount.toLocaleString()} reviews</div>
                            </div>
                            <div className={`${ratingColor} text-white font-extrabold text-lg w-12 h-12 rounded-xl flex items-center justify-center`}>
                                {hotel.userRating}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Tabs ── */}
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                    <div className="flex border-b border-gray-100">
                        {TABS.map(tab => (
                            <button key={tab} onClick={() => setActiveTab(tab.toLowerCase())}
                                className={`px-6 py-4 text-sm font-semibold transition-colors border-b-2 ${activeTab === tab.toLowerCase() ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}>
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="p-6">

                        {/* Overview */}
                        {activeTab === "overview" && (
                            <div className="space-y-5">
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-3">Property overview</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                        {hotel.amenities.map(a => (
                                            <div key={a} className="flex items-center gap-2 text-sm text-gray-600">
                                                <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {a}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Rooms */}
                        {activeTab === "rooms" && (
                            <div>
                                <h3 className="font-bold text-gray-900 mb-4">Rooms</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {hotel.rooms.map(room => (
                                        <div key={room.id}
                                            className={`border-2 rounded-2xl overflow-hidden transition-all cursor-pointer hover:shadow-md ${selectedRoom === room.id ? "border-blue-500" : "border-gray-200 hover:border-blue-200"}`}
                                            onClick={() => setSelectedRoom(room.id)}>
                                            <div className="h-32 overflow-hidden">
                                                <img src={room.image} alt={room.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                                            </div>
                                            <div className="p-3">
                                                <h4 className="text-xs font-bold text-gray-900 mb-1 leading-tight">{room.name}</h4>
                                                <p className="text-xs text-gray-400 mb-1">{room.size}</p>
                                                <p className="text-xs text-gray-500 mb-2 leading-tight">{room.beds}</p>
                                                <div className="mb-3">
                                                    {room.amenities.map(a => (
                                                        <div key={a} className="flex items-center gap-1 text-xs text-gray-500">
                                                            <svg className="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                            {a}
                                                        </div>
                                                    ))}
                                                </div>
                                                {room.freeCancellation && (
                                                    <p className="text-xs text-green-600 font-medium mb-2">Free cancellation</p>
                                                )}
                                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-xs font-bold transition-colors">
                                                    Book now for ${room.price}
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Amenities */}
                        {activeTab === "amenities" && (
                            <div>
                                <h3 className="font-bold text-gray-900 mb-4">All amenities</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {hotel.amenities.map(a => (
                                        <div key={a} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                                            <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                <svg className="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-sm text-gray-700 font-medium">{a}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Policies */}
                        {activeTab === "policies" && (
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-gray-50 rounded-2xl p-5">
                                    <h4 className="font-bold text-gray-800 mb-3">🕑 Check-in / Check-out</h4>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div className="flex justify-between"><span>Check-in from</span><span className="font-semibold">2:00 PM</span></div>
                                        <div className="flex justify-between"><span>Check-out by</span><span className="font-semibold">11:00 AM</span></div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 rounded-2xl p-5">
                                    <h4 className="font-bold text-gray-800 mb-3">📋 House Rules</h4>
                                    <ul className="space-y-2 text-sm text-gray-600">
                                        {["Valid ID required at check-in", "No smoking", "No pets", "Quiet hours after 10 PM"].map(r => (
                                            <li key={r} className="flex items-start gap-2">
                                                <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                {r}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* ── Reviews Section ── */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <h3 className="font-bold text-gray-900 text-lg mb-5">Reviews</h3>
                    <div className="flex flex-col md:flex-row gap-8">
                        {/* Score bars */}
                        <div className="md:w-64 flex-shrink-0">
                            <div className="flex items-center gap-3 mb-5">
                                <div className={`${ratingColor} text-white font-extrabold text-3xl w-16 h-16 rounded-2xl flex items-center justify-center`}>
                                    {hotel.reviews.overall}
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900 text-lg">{hotel.reviews.label}</div>
                                    <div className="text-xs text-gray-400">{hotel.reviews.count.toLocaleString()} reviews</div>
                                </div>
                            </div>
                            <div className="space-y-2.5">
                                {hotel.reviews.categories.map(cat => (
                                    <div key={cat.name}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-xs text-gray-500">{cat.name}</span>
                                            <span className="text-xs font-bold text-gray-700">{cat.score}</span>
                                        </div>
                                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div className={`h-full rounded-full ${getRatingColor(cat.score)}`}
                                                style={{ width: `${(cat.score / 10) * 100}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Review items */}
                        <div className="flex-1 space-y-4">
                            {hotel.reviews.items.map((review, i) => (
                                <div key={i} className="border border-gray-100 rounded-2xl p-4">
                                    <div className="flex items-start justify-between gap-3 mb-2">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                                                {review.avatar}
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900 text-sm">{review.name}</div>
                                                <div className="text-xs text-gray-400">Reviewed {review.date}</div>
                                            </div>
                                        </div>
                                        <div className={`${getRatingColor(review.ratingNum)} text-white font-bold text-sm px-2.5 py-1 rounded-lg flex-shrink-0`}>
                                            {review.ratingNum}
                                        </div>
                                    </div>
                                    <p className="font-semibold text-sm text-gray-800 mb-1">{review.title}</p>
                                    <p className="text-sm text-gray-600 leading-relaxed">{review.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Sticky Book Bar ── */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
                <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                    <div>
                        <span className="text-xl font-extrabold text-gray-900">from ${hotel.rooms[0]?.price}</span>
                        <span className="text-xs text-gray-400 ml-1">/ night</span>
                    </div>
                    <button onClick={() => setActiveTab("rooms")}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-colors shadow-md">
                        See booking options
                    </button>
                </div>
            </div>
            <div className="h-20" />

            {/* ── Gallery Modal ── */}
            {galleryOpen && (
                <div className="fixed inset-0 z-50 bg-black/95 flex flex-col">
                    <div className="flex items-center justify-between p-4 border-b border-white/10">
                        <span className="text-white/60 text-sm">{galleryIdx + 1} / {hotel.images.length}</span>
                        <button onClick={() => setGalleryOpen(false)} className="text-white/60 hover:text-white transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex-1 flex items-center justify-center gap-4 px-8">
                        <button onClick={() => setGalleryIdx(i => (i - 1 + hotel.images.length) % hotel.images.length)}
                            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white text-xl transition-colors">‹</button>
                        <img src={hotel.images[galleryIdx]} alt="" className="max-h-[70vh] max-w-full rounded-2xl object-contain" />
                        <button onClick={() => setGalleryIdx(i => (i + 1) % hotel.images.length)}
                            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white text-xl transition-colors">›</button>
                    </div>
                    <div className="flex gap-2 justify-center p-4 overflow-x-auto">
                        {hotel.images.map((img, i) => (
                            <img key={i} src={img} alt="" onClick={() => setGalleryIdx(i)}
                                className={`w-14 h-10 object-cover rounded-lg cursor-pointer transition-all ${i === galleryIdx ? "ring-2 ring-white" : "opacity-40 hover:opacity-70"}`} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}