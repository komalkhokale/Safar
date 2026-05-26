"use client";

import Link from "next/link";

type Service = {
    id: string;
    title: string;
    href: string;
    image: string;
    tags: string[];
    big?: boolean;
    wide?: boolean;
    badge?: string;
    description?: string;
};

const services: Service[] = [
    {
        id: "hotels",
        title: "Hotels",
       
        href: "/hotels",
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
       
        tags: ["5000+ properties", "Free cancellation", "Best prices"],
        big: true,
       
    },
    {
        id: "flights",
        title: "Flights",
        href: "/flights",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
        tags: ["500+ airlines", "Lowest fares"],
        
    },
    {
        id: "trains",
        title: "Trains",
        href: "/trains",
        image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&q=80",
        tags: ["All India routes", "IRCTC"],
       
    },
    {
        id: "cabs",
        title: "Cabs",
        href: "/cabs",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
        tags: ["24/7 available", "AC cabs", "Outstation"],
        wide: true,
        
    },
];

export default function ServicesSection() {
    return (
        <section className="w-full bg-white py-12 px-4 md:px-10">
            {/* Heading */}
            <div className="mb-6">

               
                <h2 className="text-3xl font-bold text-gray-900 section-heading">

                    Our <span className="text-amber-500">Services</span>
                </h2>
            </div>

            {/* ✅ RESPONSIVE GRID */}
            <div className="
                grid gap-3
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-[1.6fr_1fr_1fr]
                lg:grid-rows-[220px_220px]
            ">
                {services.map((s) => (
                    <Link
                        key={s.id}
                        href={s.href}
                        className="group relative rounded-2xl overflow-hidden block"
                        style={{
                            gridRow: s.big ? "span 2 / span 2" : undefined,
                            gridColumn: s.wide ? "span 2 / span 2" : undefined,
                        }}
                    >
                        {/* Image */}
                        <img
                            src={s.image}
                            alt={s.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-300" />

                     

                        {/* Badge */}
                        {s.badge && (
                            <span className="absolute top-4 right-4 text-xs font-bold bg-amber-400 text-white px-3 py-1 rounded-full">
                                {s.badge}
                            </span>
                        )}

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mb-2">
                                {s.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-[10px] text-white/90 bg-white/15 border border-white/25 px-2 py-0.5 rounded-full backdrop-blur-sm"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Title */}
                            <h3 className={`font-bold text-white mb-2 ${s.big ? "text-3xl" : "text-xl"}`}>
                                {s.title}
                            </h3>

                            {/* Description */}
                            {s.description && (
                                <p className="text-xs text-white/80 mb-3 leading-relaxed max-w-xs">
                                    {s.description}
                                </p>
                            )}

                            {/* Button */}
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/20 border border-white/30 px-3 py-1.5 rounded-full backdrop-blur-sm group-hover:bg-white/30 transition">
                                Plan my Trip
                                <svg className="w-3 h-3 group-hover:translate-x-0.5 transition">
                                    <path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2.5" fill="none" />
                                </svg>
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

