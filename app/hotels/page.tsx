"use client";

import Link from "next/link";
import HotelSearchBar from "@/components/hotels/HotelSearchBar";

const POPULAR_CITIES = [
    { name: "Goa", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400", hotels: "1,240 hotels" },
    { name: "Mumbai", image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=400", hotels: "3,850 hotels" },
    { name: "Delhi", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400", hotels: "4,200 hotels" },
    { name: "Jaipur", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400", hotels: "980 hotels" },
    { name: "Udaipur", image: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=400", hotels: "620 hotels" },
    { name: "Manali", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400", hotels: "450 hotels" },
];

const DEALS = [
    { tag: "COUPLE SPECIAL", title: "Romantic Getaways", desc: "Handpicked hotels for couples", color: "from-pink-500 to-rose-600", icon: "❤️" },
    { tag: "WEEKEND DEAL", title: "Last Minute Deals", desc: "Up to 50% off on weekend stays", color: "from-orange-500 to-amber-600", icon: "⚡" },
    { tag: "FAMILY FUN", title: "Family Packages", desc: "Free breakfast & kids stay free", color: "from-green-500 to-teal-600", icon: "👨‍👩‍👧" },
    { tag: "LUXURY STAYS", title: "5 Star at 3 Star Price", desc: "Premium hotels at unbeatable rates", color: "from-purple-500 to-indigo-600", icon: "✨" },
];

export default function HotelsPage() {
    const today = new Date().toISOString().split("T")[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <div
                className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-indigo-800 py-16 px-4"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="absolute inset-0 bg-blue-900/70" />

                <div className="relative max-w-5xl mx-auto text-center mb-8">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
                        Find Perfect Hotels
                    </h1>
                    <p className="text-blue-200 text-base md:text-lg">
                        Over 10 lakh hotels worldwide · Best prices guaranteed
                    </p>
                </div>

                <div className="relative">
                    <HotelSearchBar />
                </div>

                {/* Stats */}
                <div className="relative max-w-3xl mx-auto mt-8 flex items-center justify-center gap-8 md:gap-16">
                    {[
                        { num: "10L+", label: "Hotels" },
                        { num: "500+", label: "Destinations" },
                        { num: "4Cr+", label: "Happy Travellers" },
                    ].map(({ num, label }) => (
                        <div key={label} className="text-center">
                            <div className="text-2xl md:text-3xl font-extrabold text-white">{num}</div>
                            <div className="text-blue-200 text-xs md:text-sm">{label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">

                {/* Deals */}
                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Special Deals For You</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {DEALS.map((deal) => (
                            <div
                                key={deal.tag}
                                className={`bg-gradient-to-br ${deal.color} rounded-2xl p-5 text-white cursor-pointer hover:scale-105 transition-transform shadow-lg`}
                            >
                                <div className="text-3xl mb-2">{deal.icon}</div>
                                <div className="text-xs font-semibold opacity-80 mb-1">{deal.tag}</div>
                                <div className="font-bold text-sm md:text-base">{deal.title}</div>
                                <div className="text-xs opacity-80 mt-1">{deal.desc}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Popular Destinations */}
                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Popular Destinations</h2>
                    <p className="text-gray-500 text-sm mb-4">Trending hotels in top cities</p>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {POPULAR_CITIES.map((city) => (
                            <Link
                                key={city.name}
                                href={`/hotels/search?city=${city.name}&checkIn=${today}&checkOut=${tomorrow}&rooms=1&adults=2&children=0`}
                                className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                            >
                                <div className="relative h-36 overflow-hidden">
                                    <img
                                        src={city.image}
                                        alt={city.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-2 left-3">
                                        <div className="text-white font-bold text-sm">{city.name}</div>
                                        <div className="text-white/70 text-xs">{city.hotels}</div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Why Book */}
                <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
                        Why Book With Us?
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { icon: "🔒", title: "Safe & Secure", desc: "100% secure payments" },
                            { icon: "💰", title: "Best Price", desc: "Lowest price guarantee" },
                            { icon: "📞", title: "24/7 Support", desc: "Always here to help" },
                            { icon: "✅", title: "Free Cancellation", desc: "On most bookings" },
                        ].map(({ icon, title, desc }) => (
                            <div key={title} className="text-center">
                                <div className="text-3xl mb-2">{icon}</div>
                                <div className="font-semibold text-gray-800 text-sm">{title}</div>
                                <div className="text-gray-500 text-xs mt-0.5">{desc}</div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
}