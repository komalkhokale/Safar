"use client";
import React, { useEffect, useRef } from "react";

const hotels = [
    {
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
        price: "$180/Per day",
        name: "Hotel Nørrebro",
        location: "Hotel in Copenhagen",
    },
    {
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
        price: "$450/Per day",
        name: "Hotel Mitta",
        location: "Hotel in Copenhagen",
    },
    {
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1450&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: "$220/Per day",
        name: "Hotel ZOO Copenhagen",
        location: "Hotel in Copenhagen",
    },
    {
        image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
        price: "$60/Per day",
        name: "Hotel Bonduel",
        location: "Hotel in Copenhagen",
    },
    {
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
        price: "$130/Per day",
        name: "Soho Hotel London",
        location: "Hotel in London",
    },
];

export default function HotelLoves() {
    const sliderRef = useRef<HTMLDivElement>(null);

    // 🔥 auto scroll
    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        let scroll = 0;
        const autoScroll = () => {
            scroll += 0.4;
            if (scroll >= slider.scrollWidth / 2) scroll = 0;
            slider.scrollLeft = scroll;
        };

        const interval = setInterval(autoScroll, 16);
        return () => clearInterval(interval);
    }, []);

    const loop = [...hotels, ...hotels];

    return (
        <section className="w-full py-16 bg-[#f6f6f6] overflow-hidden">

            {/* Heading */}
            <div className="text-center mb-12">
                <p className="text-sm uppercase tracking-widest text-gray-400 ">
                    Loved by Guests
                </p>
                <h2 className="text-4xl font-bold section-heading">
                    Hotels <span className="text-amber-500">Loved by Guests</span>
                </h2>
            </div>

            {/* SLIDER */}
            <div
                ref={sliderRef}
                className="flex gap-6 px-6 overflow-x-hidden"
            >
                {loop.map((hotel, i) => (
                    <div
                        key={i}
                        className={`
              relative min-w-[260px] h-[340px]
              rounded-[28px] overflow-hidden shadow-lg
              ${i % 2 === 0 ? "mt-10" : "mt-0"}
            `}
                    >
                        {/* Image */}
                        <img
                            src={hotel.image}
                            className="w-full h-full object-cover"
                            alt="hotel"
                        />

                        {/* TOP OVERLAY */}
                        <div className="absolute top-3 left-3 right-3 flex justify-between items-center">

                           

                            {/* Price */}
                            <div className="text-xs bg-white/80 text-black px-3 py-1 rounded-full font-semibold">
                                {hotel.price}
                            </div>
                        </div>

                        {/* BOTTOM GLASS CARD */}
                        <div className="absolute bottom-3 left-3 right-3 bg-black/40 backdrop-blur-lg rounded-xl p-3 text-white flex justify-between items-center">

                            <div>
                                <p className="text-xs opacity-80">{hotel.location}</p>
                                <h3 className="text-sm font-semibold">{hotel.name}</h3>
                            </div>

                            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
                                →
                            </div>
                        </div>
                    </div>
                ))}

                {/* CTA CARD */}
                <div className="min-w-[260px] h-[340px] bg-black text-white rounded-[28px] flex flex-col justify-center items-center text-center px-6">
                    <p className="mb-4 text-sm">
                        Join our community of travelers and explore premium stays worldwide
                    </p>
                    <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold">
                        Get Started →
                    </button>
                </div>
            </div>
        </section>
    );
}