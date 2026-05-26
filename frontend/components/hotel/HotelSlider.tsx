"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const data = [
    {
        title: "Beaches",
        price: "Starting ₹1,000",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
        title: "Pilgrimage",
        price: "Starting ₹1,500",
        image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5",
    },
    {
        title: "Hill Stations",
        price: "Starting ₹1,000",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
    },
    {
        title: "Wildlife",
        price: "Starting ₹1,400",
        image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5",
    },
    {
        title: "History",
        price: "Starting ₹1,600",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada",
    },
    {
        title: "Adventure",
        price: "Starting ₹1,200",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5",
    },
];

export default function HomeSlider() {
    return (
        <div className="max-w-[1300px] mx-auto px-4 py-10">

            <h2 className="section-heading text-2xl font-semibold mb-5">
                Explore Unique Experiences
            </h2>

            <Swiper
                modules={[Autoplay]}
                spaceBetween={20}   // ✅ proper gap
                loop={true}
                speed={5000}
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    0: { slidesPerView: 1.3 },   // 👈 mobile (half card visible)
                    480: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                    1280: { slidesPerView: 5 },
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={index} className="px-1">

                        <div className="relative w-full h-[220px] sm:h-[260px] md:h-[300px] lg:h-[320px] rounded-2xl overflow-hidden cursor-pointer transition duration-300 hover:-translate-y-2 hover:scale-[1.03]">

                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                            {/* Text */}
                            <div className="absolute bottom-4 left-4 text-white">
                                <h3 className="text-sm sm:text-base md:text-lg font-semibold">
                                    {item.title}
                                </h3>
                                <p className="text-xs sm:text-sm opacity-90 mt-1">
                                    {item.price}
                                </p>
                            </div>

                        </div>

                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
}