"use client";

import Image from "next/image";
import { useState } from "react";

type Category = "all" | "flight" | "hotel" | "train" | "cabs";

type Offer = {
    id: number;
    category: Category;
    image: string;
    title: string;
    description: string;
};

const OFFERS: Offer[] = [
    {
        id: 1,
        category: "flight",
        image: "/media/home/banner.jpg",
        title: "Discover New Horizons",
        description: "Explore new destinations with exciting flight deals.",
    },
    {
        id: 2,
        category: "flight",
        image: "/media/home/banner.jpg",
        title: "Convenient Flights",
        description: "Book flights easily with best airline offers.",
    },
    {
        id: 3,
        category: "hotel",
        image: "/media/home/banner.jpg",
        title: "Luxury Hotel Deals",
        description: "Enjoy premium stays at discounted prices.",
    },
    {
        id: 4,
        category: "cabs",
        image: "/media/home/banner.jpg",
        title: "Perfect Holidays",
        description: "Plan your dream vacation with curated packages.",
    },
    {
        id: 5,
        category: "train",
        image: "/media/home/banner.jpg",
        title: "Train Booking Offers",
        description: "Comfortable journeys across India.",
    },
];

const TABS = [
    { key: "all", label: "All Offers" },
    { key: "flight", label: "Flights" },
    { key: "hotel", label: "Hotels" },
    { key: "train", label: "Trains" },
    { key: "cabs", label: "Cabs" },
];

// ─── CARD ─────────────────────────
// ─── CARD ─────────────────────────
function OfferCard({ offer }: { offer: Offer }) {
    return (
        <div className="w-[280px] flex-shrink-0 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition">
            <div className="relative w-full h-[160px] overflow-hidden rounded-t-xl">
                <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    className="object-cover"
                />
            </div>
            <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-900">
                    {offer.title}
                </h3>
                <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                    {offer.description}
                </p>
                <button className="mt-3 text-xs font-medium text-gray-700 hover:text-black">
                    View More Details &gt;
                </button>
            </div>
        </div>
    );
}

// ─── MAIN ─────────────────────────
export default function DealsOffers() {
    const [active, setActive] = useState<Category>("all");

    const filtered =
        active === "all"
            ? OFFERS
            : OFFERS.filter((o) => o.category === active);

    return (
        <section className="w-full max-w-7xl mx-auto px-6 py-10">

            {/* HEADING */}
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Deals & Offers
            </h2>

            {/* TABS */}
            <div className="flex gap-2 mb-6">
                {TABS.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => setActive(tab.key as Category)}
                        className={`px-6 py-3 rounded-full text-sm font-medium transition
              ${active === tab.key
                                ? "bg-blue-600 text-white"
                                : "bg-gray-100 text-gray-600"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* CARDS (FIXED 4 IN ROW) */}
            <div className="flex gap-5 overflow-x-auto pb-2">
                {filtered.slice(0, 4).map((offer) => (
                    <OfferCard key={offer.id} offer={offer} />
                ))}
            </div>

        </section>
    );
}



