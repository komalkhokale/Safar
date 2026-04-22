// "use client";

// import Link from "next/link";
// import HotelSearchBar from "@/components/hotels/HotelSearchBar";

// const POPULAR_CITIES = [
//     { name: "Goa", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400", hotels: "1,240 hotels" },
//     { name: "Mumbai", image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=400", hotels: "3,850 hotels" },
//     { name: "Delhi", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400", hotels: "4,200 hotels" },
//     { name: "Jaipur", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400", hotels: "980 hotels" },
//     { name: "Udaipur", image: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=400", hotels: "620 hotels" },
//     { name: "Manali", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400", hotels: "450 hotels" },
// ];

// const DEALS = [
//     { tag: "COUPLE SPECIAL", title: "Romantic Getaways", desc: "Handpicked hotels for couples", color: "from-pink-500 to-rose-600", icon: "❤️" },
//     { tag: "WEEKEND DEAL", title: "Last Minute Deals", desc: "Up to 50% off on weekend stays", color: "from-orange-500 to-amber-600", icon: "⚡" },
//     { tag: "FAMILY FUN", title: "Family Packages", desc: "Free breakfast & kids stay free", color: "from-green-500 to-teal-600", icon: "👨‍👩‍👧" },
//     { tag: "LUXURY STAYS", title: "5 Star at 3 Star Price", desc: "Premium hotels at unbeatable rates", color: "from-purple-500 to-indigo-600", icon: "✨" },
// ];

// export default function HotelsPage() {
//     const today = new Date().toISOString().split("T")[0];
//     const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

//     return (
//         <div className="min-h-screen bg-gray-50">

//             {/* Hero Section */}
//             <div
//                 className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-indigo-800 py-16 px-4"
//                 style={{
//                     backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600')",
//                     backgroundSize: "cover",
//                     backgroundPosition: "center",
//                 }}
//             >
//                 <div className="absolute inset-0 bg-blue-900/70" />

//                 <div className="relative max-w-5xl mx-auto text-center mb-8">
//                     <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
//                         Find Perfect Hotels
//                     </h1>
//                     <p className="text-blue-200 text-base md:text-lg">
//                         Over 10 lakh hotels worldwide · Best prices guaranteed
//                     </p>
//                 </div>

//                 <div className="relative">
//                     <HotelSearchBar />
//                 </div>

//                 {/* Stats */}
//                 <div className="relative max-w-3xl mx-auto mt-8 flex items-center justify-center gap-8 md:gap-16">
//                     {[
//                         { num: "10L+", label: "Hotels" },
//                         { num: "500+", label: "Destinations" },
//                         { num: "4Cr+", label: "Happy Travellers" },
//                     ].map(({ num, label }) => (
//                         <div key={label} className="text-center">
//                             <div className="text-2xl md:text-3xl font-extrabold text-white">{num}</div>
//                             <div className="text-blue-200 text-xs md:text-sm">{label}</div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">

//                 {/* Deals */}
//                 <section>
//                     <h2 className="text-xl font-bold text-gray-900 mb-4">Special Deals For You</h2>
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                         {DEALS.map((deal) => (
//                             <div
//                                 key={deal.tag}
//                                 className={`bg-gradient-to-br ${deal.color} rounded-2xl p-5 text-white cursor-pointer hover:scale-105 transition-transform shadow-lg`}
//                             >
//                                 <div className="text-3xl mb-2">{deal.icon}</div>
//                                 <div className="text-xs font-semibold opacity-80 mb-1">{deal.tag}</div>
//                                 <div className="font-bold text-sm md:text-base">{deal.title}</div>
//                                 <div className="text-xs opacity-80 mt-1">{deal.desc}</div>
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//                 {/* Popular Destinations */}
//                 <section>
//                     <h2 className="text-xl font-bold text-gray-900 mb-1">Popular Destinations</h2>
//                     <p className="text-gray-500 text-sm mb-4">Trending hotels in top cities</p>

//                     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//                         {POPULAR_CITIES.map((city) => (
//                             <Link
//                                 key={city.name}
//                                 href={`/hotels/search?city=${city.name}&checkIn=${today}&checkOut=${tomorrow}&rooms=1&adults=2&children=0`}
//                                 className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
//                             >
//                                 <div className="relative h-36 overflow-hidden">
//                                     <img
//                                         src={city.image}
//                                         alt={city.name}
//                                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                                     />
//                                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
//                                     <div className="absolute bottom-2 left-3">
//                                         <div className="text-white font-bold text-sm">{city.name}</div>
//                                         <div className="text-white/70 text-xs">{city.hotels}</div>
//                                     </div>
//                                 </div>
//                             </Link>
//                         ))}
//                     </div>
//                 </section>

//                 {/* Why Book */}
//                 <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
//                     <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
//                         Why Book With Us?
//                     </h2>

//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//                         {[
//                             { icon: "🔒", title: "Safe & Secure", desc: "100% secure payments" },
//                             { icon: "💰", title: "Best Price", desc: "Lowest price guarantee" },
//                             { icon: "📞", title: "24/7 Support", desc: "Always here to help" },
//                             { icon: "✅", title: "Free Cancellation", desc: "On most bookings" },
//                         ].map(({ icon, title, desc }) => (
//                             <div key={title} className="text-center">
//                                 <div className="text-3xl mb-2">{icon}</div>
//                                 <div className="font-semibold text-gray-800 text-sm">{title}</div>
//                                 <div className="text-gray-500 text-xs mt-0.5">{desc}</div>
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//             </div>
//         </div>
//     );
// }



"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// ── Search Bar Component ─────────────────────────────────────────────────────
function HeroSearchBar() {
    const router = useRouter();
    const today = new Date().toISOString().split("T")[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    const [location, setLocation] = useState("");
    const [checkIn, setCheckIn] = useState(today);
    const [checkOut, setCheckOut] = useState(tomorrow);
    const [guests, setGuests] = useState("2 adults, 1 room");
    const [suggestions] = useState(["Mumbai", "Delhi", "Goa", "Jaipur", "Bangalore", "Copenhagen", "London", "Barcelona"]);
    const [filtered, setFiltered] = useState<string[]>([]);

    const handleSearch = () => {
        if (!location) return;
        router.push(`/hotels/search?city=${location}&checkIn=${checkIn}&checkOut=${checkOut}&rooms=1&adults=2&children=0`);
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl overflow-visible">
            <div className="flex flex-col md:flex-row">
                {/* Location */}
                <div className="relative flex-1 border-b md:border-b-0 md:border-r border-gray-200">
                    <div className="px-5 py-3">
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Location</label>
                        <input
                            type="text"
                            placeholder="Where are you going?"
                            value={location}
                            onChange={e => { setLocation(e.target.value); setFiltered(e.target.value ? suggestions.filter(s => s.toLowerCase().includes(e.target.value.toLowerCase())) : []); }}
                            className="w-full text-sm text-gray-800 placeholder-gray-400 outline-none bg-transparent font-medium"
                        />
                    </div>
                    {filtered.length > 0 && (
                        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl z-50 mt-1 overflow-hidden">
                            {filtered.map(s => (
                                <button key={s} onClick={() => { setLocation(s); setFiltered([]); }}
                                    className="w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    </svg>
                                    {s}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Check-in */}
                <div className="flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-200">
                    <div className="px-5 py-3">
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Check-in</label>
                        <input type="date" value={checkIn} min={today}
                            onChange={e => setCheckIn(e.target.value)}
                            className="text-sm text-gray-800 outline-none bg-transparent font-medium cursor-pointer" />
                    </div>
                </div>

                {/* Check-out */}
                <div className="flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-200">
                    <div className="px-5 py-3">
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Check-out</label>
                        <input type="date" value={checkOut} min={checkIn}
                            onChange={e => setCheckOut(e.target.value)}
                            className="text-sm text-gray-800 outline-none bg-transparent font-medium cursor-pointer" />
                    </div>
                </div>

                {/* Guests */}
                <div className="flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-200">
                    <div className="px-5 py-3">
                        <label className="block text-xs font-semibold text-gray-500 mb-1">Guests</label>
                        <input type="text" value={guests} onChange={e => setGuests(e.target.value)}
                            className="text-sm text-gray-800 outline-none bg-transparent font-medium w-36" />
                    </div>
                </div>

                {/* Button */}
                <div className="flex items-center px-4 py-3">
                    <button onClick={handleSearch}
                        className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-colors shadow-md hover:shadow-lg flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}

// ── Popular Destinations ─────────────────────────────────────────────────────
const DESTINATIONS = [
    { name: "Spain", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400", size: "large" },
    { name: "London", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400", size: "small" },
    { name: "Lisbon", image: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=400", size: "small" },
    { name: "Croatia", image: "https://images.unsplash.com/photo-1555990793-da11153b2473?w=400", size: "large" },
    { name: "Bratislava", image: "https://images.unsplash.com/photo-1576867757603-05b134ebc379?w=400", size: "small" },
    { name: "Copenhagen", image: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=400", size: "small" },
];

function PopularDestinations() {
    const router = useRouter();
    const today = new Date().toISOString().split("T")[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

    return (
        <section className="mb-10">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Popular destinations</h2>
            <div className="grid grid-cols-4 grid-rows-2 gap-3 h-72">
                {/* Large left */}
                <div className="col-span-1 row-span-2 relative rounded-2xl overflow-hidden cursor-pointer group"
                    onClick={() => router.push(`/hotels/search?city=${DESTINATIONS[0].name}&checkIn=${today}&checkOut=${tomorrow}&rooms=1&adults=2&children=0`)}>
                    <img src={DESTINATIONS[0].image} alt={DESTINATIONS[0].name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 text-white font-bold text-sm">{DESTINATIONS[0].name}</span>
                </div>
                {/* Top 2 small */}
                {DESTINATIONS.slice(1, 3).map(d => (
                    <div key={d.name} className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden cursor-pointer group"
                        onClick={() => router.push(`/hotels/search?city=${d.name}&checkIn=${today}&checkOut=${tomorrow}&rooms=1&adults=2&children=0`)}>
                        <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-2.5 text-white font-bold text-xs">{d.name}</span>
                    </div>
                ))}
                {/* Large middle */}
                <div className="col-span-1 row-span-2 relative rounded-2xl overflow-hidden cursor-pointer group"
                    onClick={() => router.push(`/hotels/search?city=${DESTINATIONS[3].name}&checkIn=${today}&checkOut=${tomorrow}&rooms=1&adults=2&children=0`)}>
                    <img src={DESTINATIONS[3].image} alt={DESTINATIONS[3].name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 text-white font-bold text-sm">{DESTINATIONS[3].name}</span>
                </div>
                {/* Bottom 2 small */}
                {DESTINATIONS.slice(4, 6).map(d => (
                    <div key={d.name} className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden cursor-pointer group"
                        onClick={() => router.push(`/hotels/search?city=${d.name}&checkIn=${today}&checkOut=${tomorrow}&rooms=1&adults=2&children=0`)}>
                        <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-2.5 text-white font-bold text-xs">{d.name}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

// ── Hotels Loved By Guests ───────────────────────────────────────────────────
const FEATURED_HOTELS = [
    { id: "1", name: "Soho Hotel London", city: "London", price: 150, discount: 5, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400", rating: 9.2 },
    { id: "2", name: "Hotel Nørrebro", city: "Copenhagen", price: 180, discount: 8, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400", rating: 9.5 },
    { id: "3", name: "Sunset Plaza Hotel", city: "Barcelona", price: 210, discount: 6, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400", rating: 8.8 },
    { id: "4", name: "Three Quarters Hotel", city: "Stockholm", price: 130, discount: 4, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400", rating: 8.6 },
    { id: "5", name: "Surf'n'Turf Suites", city: "Lisbon", price: 70, discount: 10, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400", rating: 9.0 },
];

function FeaturedHotels() {
    const router = useRouter();
    return (
        <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Hotels loved by guests</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {FEATURED_HOTELS.map(hotel => (
                    <div key={hotel.id} onClick={() => router.push(`/hotels/${hotel.id}`)}
                        className="group cursor-pointer">
                        <div className="relative rounded-2xl overflow-hidden mb-2.5 aspect-[4/3]">
                            <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            {hotel.discount > 0 && (
                                <div className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                    -{hotel.discount}%
                                </div>
                            )}
                            <button className="absolute top-2 right-2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </button>
                        </div>
                        <div>
                            <div className="flex items-start justify-between gap-1">
                                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">{hotel.name}</h3>
                            </div>
                            <p className="text-xs text-gray-400 mt-0.5">{hotel.city}</p>
                            <div className="flex items-center justify-between mt-1.5">
                                <p className="text-xs text-gray-600 font-medium">from <span className="font-bold text-gray-900">${hotel.price}</span>/night</p>
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function HotelsPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="relative h-64 md:h-72 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600"
                    alt="Hotel"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/45" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-1 drop-shadow-lg">
                        Book your stay with Cognexia Safar
                    </h1>
                    <p className="text-white/80 text-sm md:text-base">
                        1,480,086 rooms around the world are waiting for you!
                    </p>
                </div>
            </div>

            {/* Search Bar overlapping hero */}
            <div className="max-w-4xl mx-auto px-4 -mt-6 relative z-10 mb-10">
                <HeroSearchBar />
            </div>

            {/* Content */}
            <div className="max-w-6xl mx-auto px-4 pb-16">
                <PopularDestinations />
                <FeaturedHotels />
            </div>
        </div>
    );
}