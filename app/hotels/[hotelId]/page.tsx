"use client";



// "use client";
import { useState } from "react";

import { useRouter } from "next/navigation";
import { getHotelById } from "@/data/hotelCatalog";


function getRatingColor(rating: number) {
  if (rating >= 9) return "bg-green-500";
  if (rating >= 8) return "bg-lime-500";
  if (rating >= 7) return "bg-yellow-400";
  return "bg-orange-400";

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
    if (r >= 9) return "bg-blue-500";
    if (r >= 8) return "bg-lime-500";
    if (r >= 7) return "bg-yellow-400";
    return "bg-orange-400";

}

export default function HotelDetailPage({ params }: { params: Promise<{ hotelId: string }> }) {
  const router = useRouter();
  const { hotelId } = use(params);
  const hotel = getHotelById(hotelId);

  const [activeTab, setActiveTab] = useState("overview");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  if (!hotel) {
    return (

      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center max-w-md">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Hotel not found</h1>
          <p className="text-sm text-gray-500 mb-5">The hotel you were looking for is no longer available.</p>
          <button
            type="button"
            onClick={() => router.push("/hotels/search")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
          >
            Back to search
          </button>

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
                                                <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                                                            <svg className="w-3 h-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                            {a}
                                                        </div>
                                                    ))}
                                                </div>
                                                {room.freeCancellation && (
                                                    <p className="text-xs text-blue-600 font-medium mb-2">Free cancellation</p>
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
      </div>
    );
  }

  const ratingColor = getRatingColor(hotel.userRating);
  const tabs = ["overview", "rooms", "amenities", "policies"];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back</span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-5">
        <div
          className="grid grid-cols-4 grid-rows-2 gap-2 h-72 rounded-2xl overflow-hidden cursor-pointer"
          onClick={() => setGalleryOpen(true)}
        >
          <div className="col-span-2 row-span-2 overflow-hidden">
            <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          {hotel.images.slice(1, 5).map((image, index) => (
            <div key={image} className="relative overflow-hidden">
              <img src={image} alt={`${hotel.name} view ${index + 2}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 mb-0.5">{hotel.name}</h1>
              <p className="text-sm text-gray-400 mb-3">{hotel.tagline}</p>
              <div className="flex items-center gap-2 flex-wrap">
                {Array.from({ length: 5 }).map((_, index) => (
                  <svg key={index} className={`w-4 h-4 fill-current ${index < hotel.starRating ? "text-amber-400" : "text-gray-200"}`} viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm text-gray-400 ml-1">{hotel.location}</span>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  {hotel.propertyType}
                </span>
                {hotel.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full border border-gray-200">
                    {tag}
                  </span>
                ))}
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

        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="flex border-b border-gray-100">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab[0]?.toUpperCase()}
                {tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-bold text-gray-900 mb-3">Property overview</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{hotel.description}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Check-in", value: hotel.checkInTime },
                    { label: "Check-out", value: hotel.checkOutTime },
                    { label: "Location", value: hotel.distanceFromCenter },
                    { label: "Property Type", value: hotel.propertyType },
                  ].map((item) => (
                    <div key={item.label} className="bg-gray-50 rounded-xl p-4">
                      <div className="text-xs text-gray-400 font-medium">{item.label}</div>
                      <div className="text-sm font-bold text-gray-800 mt-1">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "rooms" && (
              <div>
                <h3 className="font-bold text-gray-900 mb-4">Rooms</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {hotel.rooms.map((room) => (
                    <div
                      key={room.id}
                      className={`border-2 rounded-2xl overflow-hidden transition-all cursor-pointer hover:shadow-md ${
                        selectedRoom === room.id ? "border-blue-500" : "border-gray-200 hover:border-blue-200"
                      }`}
                      onClick={() => setSelectedRoom(room.id)}
                    >
                      <div className="h-40 overflow-hidden">
                        <img src={room.image} alt={room.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="p-4">
                        <h4 className="text-sm font-bold text-gray-900 mb-1">{room.name}</h4>
                        <p className="text-xs text-gray-400 mb-1">{room.size}</p>
                        <p className="text-xs text-gray-500 mb-2">{room.beds}</p>
                        <p className="text-xs text-gray-500 mb-3">{room.bathrooms}</p>
                        <div className="space-y-1.5 mb-3">
                          {room.amenities.map((amenity) => (
                            <div key={amenity} className="flex items-center gap-1.5 text-xs text-gray-500">
                              <svg className="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                              {amenity}
                            </div>
                          ))}
                        </div>
                        {room.freeCancellation && (
                          <p className="text-xs text-green-600 font-medium mb-2">Free cancellation</p>
                        )}
                        <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-xs font-bold transition-colors">
                          Book now for ${room.price}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "amenities" && (
              <div>
                <h3 className="font-bold text-gray-900 mb-4">All amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {hotel.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                      <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700 font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "policies" && (
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-2xl p-5">
                  <h4 className="font-bold text-gray-800 mb-3">Check-in / Check-out</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between"><span>Check-in from</span><span className="font-semibold">{hotel.checkInTime}</span></div>
                    <div className="flex justify-between"><span>Check-out by</span><span className="font-semibold">{hotel.checkOutTime}</span></div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-5">
                  <h4 className="font-bold text-gray-800 mb-3">House rules</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {hotel.policies.map((policy) => (
                      <li key={policy} className="flex items-start gap-2">
                        <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {policy}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 text-lg mb-5">Reviews</h3>
          <div className="flex flex-col md:flex-row gap-8">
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
                {hotel.reviews.categories.map((category) => (
                  <div key={category.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">{category.name}</span>
                      <span className="text-xs font-bold text-gray-700">{category.score}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${getRatingColor(category.score)}`} style={{ width: `${(category.score / 10) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 space-y-4">
              {hotel.reviews.items.map((review) => (
                <div key={`${review.name}-${review.date}`} className="border border-gray-100 rounded-2xl p-4">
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

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <span className="text-xl font-extrabold text-gray-900">from ${hotel.rooms[0]?.price ?? 0}</span>
            <span className="text-xs text-gray-400 ml-1">/ night</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("rooms")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-colors shadow-md"
          >
            See booking options
          </button>
        </div>
      </div>
      <div className="h-20" />

      {galleryOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <span className="text-white/60 text-sm">
              {galleryIndex + 1} / {hotel.images.length}
            </span>
            <button type="button" onClick={() => setGalleryOpen(false)} className="text-white/60 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center gap-4 px-8">
            <button
              type="button"
              onClick={() => setGalleryIndex((value) => (value - 1 + hotel.images.length) % hotel.images.length)}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              Prev
            </button>
            <img src={hotel.images[galleryIndex]} alt={hotel.name} className="max-h-[70vh] max-w-full rounded-2xl object-contain" />
            <button
              type="button"
              onClick={() => setGalleryIndex((value) => (value + 1) % hotel.images.length)}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              Next
            </button>
          </div>
          <div className="flex gap-2 justify-center p-4 overflow-x-auto">
            {hotel.images.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`${hotel.name} thumbnail ${index + 1}`}
                onClick={() => setGalleryIndex(index)}
                className={`w-14 h-10 object-cover rounded-lg cursor-pointer transition-all ${index === galleryIndex ? "ring-2 ring-white" : "opacity-40 hover:opacity-70"}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
