"use client";
// ============================================================
// components/hotel/HotelGallery.tsx
// ============================================================

import { useState } from "react";

interface HotelGalleryProps {
    images: string[];
    hotelName: string;
}

export default function HotelGallery({ images, hotelName }: HotelGalleryProps) {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    function openLightbox(i: number) {
        setActiveIndex(i);
        setLightboxOpen(true);
    }

    const displayed = images.slice(0, 5);

    return (
        <>
            {/* Gallery grid */}
            <div className="grid grid-cols-4 grid-rows-2 gap-2 h-72 rounded-xl overflow-hidden">
                {/* Main large image */}
                <div
                    className="col-span-2 row-span-2 relative cursor-pointer"
                    onClick={() => openLightbox(0)}
                >
                    <img
                        src={displayed[0]}
                        alt={`${hotelName} - main`}
                        className="w-full h-full object-cover hover:brightness-90 transition-all"
                    />
                </div>

                {/* Smaller images */}
                {displayed.slice(1, 5).map((img, i) => (
                    <div
                        key={i}
                        className="relative cursor-pointer"
                        onClick={() => openLightbox(i + 1)}
                    >
                        <img
                            src={img}
                            alt={`${hotelName} - ${i + 2}`}
                            className="w-full h-full object-cover hover:brightness-90 transition-all"
                        />
                        {/* Show photos count on last thumbnail */}
                        {i === 3 && images.length > 5 && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                <span className="text-white font-semibold text-sm">
                                    +{images.length - 5} photos
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Lightbox */}
            {lightboxOpen && (
                <div
                    className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
                    onClick={() => setLightboxOpen(false)}
                >
                    <button
                        className="absolute top-4 right-4 text-white text-2xl font-bold hover:text-gray-300"
                        onClick={() => setLightboxOpen(false)}
                    >
                        ✕
                    </button>

                    <button
                        className="absolute left-4 text-white text-3xl hover:text-gray-300 p-4"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
                        }}
                    >
                        ‹
                    </button>

                    <img
                        src={images[activeIndex]}
                        alt={`${hotelName} - ${activeIndex + 1}`}
                        className="max-h-[80vh] max-w-[85vw] object-contain rounded-lg"
                        onClick={(e) => e.stopPropagation()}
                    />

                    <button
                        className="absolute right-4 text-white text-3xl hover:text-gray-300 p-4"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex((prev) => (prev + 1) % images.length);
                        }}
                    >
                        ›
                    </button>

                    <p className="absolute bottom-4 text-white text-sm">
                        {activeIndex + 1} / {images.length}
                    </p>
                </div>
            )}
        </>
    );
}