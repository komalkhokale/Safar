// "use client";

// import Link from "next/link";

// const services = [
//     {
//         id: "hotels",
//         title: "Hotels",
//         description: "Resorts, homestays & luxury stays handpicked for you at unbeatable prices.",
//         href: "/hotels",
//         image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
//         badge: "Most Popular",
//         tags: ["5000+ properties", "Free cancellation", "Best prices"],
//         big: true,
//         icon: (
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
//                 <polyline points="9 22 9 12 15 12 15 22" />
//             </svg>
//         ),
//     },
//     {
//         id: "flights",
//         title: "Flights",
//         href: "/flights",
//         image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
//         tags: ["500+ airlines", "Lowest fares"],
//         icon: (
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M21 16v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
//                 <path d="M3 8l4-4 4 4" /><path d="M7 4v8" />
//             </svg>
//         ),
//     },
//     {
//         id: "trains",
//         title: "Trains",
//         href: "/trains",
//         image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&q=80",
//         tags: ["All India routes", "IRCTC"],
//         icon: (
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <rect x="4" y="3" width="16" height="14" rx="2" />
//                 <path d="M4 11h16" /><path d="M8 17l-2 4" /><path d="M16 17l2 4" />
//                 <circle cx="9" cy="7" r="1" /><circle cx="15" cy="7" r="1" />
//             </svg>
//         ),
//     },
//     {
//         id: "cabs",
//         title: "Cabs",
//         href: "/cabs",
//         image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
//         tags: ["24/7 available", "AC cabs", "Outstation"],
//         wide: true,
//         icon: (
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v9a2 2 0 0 1-2 2h-3" />
//                 <circle cx="7.5" cy="17.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" />
//             </svg>
//         ),
//     },
// ];

// export default function ServicesSection() {
//     return (
//         <section className="w-full bg-white py-12 px-4 md:px-10">
//             <div className="mb-6">
//                 <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Everything you need</p>
//                 <h2 className="text-3xl font-bold text-gray-900">
//                     Our <span className="text-amber-500">Services</span>
//                 </h2>
//             </div>

//             {/* Bento Grid */}
//             <div
//                 className="grid gap-3"
//                 style={{
//                     gridTemplateColumns: "1.6fr 1fr 1fr",
//                     gridTemplateRows: "220px 220px",
//                 }}
//             >
//                 {services.map((s) => (
//                     <Link
//                         key={s.id}
//                         href={s.href}
//                         className="group relative rounded-2xl overflow-hidden cursor-pointer block"
//                         style={{
//                             gridRow: s.big ? "1 / 3" : undefined,
//                             gridColumn: s.wide ? "2 / 4" : undefined,
//                             textDecoration: "none",
//                         }}
//                     >
//                         {/* Image */}
//                         <img
//                             src={s.image}
//                             alt={s.title}
//                             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                         />

//                         {/* Overlay */}
//                         <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-300" />

//                         {/* Icon */}
//                         <div className="absolute top-4 left-4 w-9 h-9 rounded-xl backdrop-blur-sm bg-white/20 border border-white/30 flex items-center justify-center">
//                             {s.icon}
//                         </div>

//                         {/* Badge */}
//                         {s.badge && (
//                             <span className="absolute top-4 right-4 text-xs font-bold bg-amber-400 text-white px-3 py-1 rounded-full">
//                                 {s.badge}
//                             </span>
//                         )}

//                         {/* Content */}
//                         <div className="absolute bottom-0 left-0 right-0 p-5">
//                             {/* Tags */}
//                             <div className="flex flex-wrap gap-1.5 mb-2">
//                                 {s.tags.map((tag) => (
//                                     <span key={tag} className="text-[10px] text-white/90 bg-white/15 border border-white/25 px-2 py-0.5 rounded-full backdrop-blur-sm">
//                                         {tag}
//                                     </span>
//                                 ))}
//                             </div>

//                             <h3 className={`font-bold text-white mb-2 ${s.big ? "text-3xl" : "text-xl"}`}>
//                                 {s.title}
//                             </h3>

//                             {s.description && (
//                                 <p className="text-xs text-white/80 mb-3 leading-relaxed max-w-xs">
//                                     {s.description}
//                                 </p>
//                             )}

//                             <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/20 border border-white/30 px-3 py-1.5 rounded-full backdrop-blur-sm group-hover:bg-white/30 transition-colors">
//                                 Plan my Trip
//                                 <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                                     <path d="M9 18l6-6-6-6" />
//                                 </svg>
//                             </span>
//                         </div>
//                     </Link>
//                 ))}
//             </div>
//         </section>
//     );
// }



"use client";

import Link from "next/link";

const services = [
    {
        id: "hotels",
        title: "Hotels",
        description: "Resorts, homestays & luxury stays handpicked for you at unbeatable prices.",
        href: "/hotels",
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
        badge: "Most Popular",
        tags: ["5000+ properties", "Free cancellation", "Best prices"],
        big: true,
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
        ),
    },
    {
        id: "flights",
        title: "Flights",
        href: "/flights",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
        tags: ["500+ airlines", "Lowest fares"],
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                <path d="M21 16v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <path d="M3 8l4-4 4 4" />
                <path d="M7 4v8" />
            </svg>
        ),
    },
    {
        id: "trains",
        title: "Trains",
        href: "/trains",
        image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&q=80",
        tags: ["All India routes", "IRCTC"],
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                <rect x="4" y="3" width="16" height="14" rx="2" />
                <path d="M4 11h16" />
                <path d="M8 17l-2 4" />
                <path d="M16 17l2 4" />
            </svg>
        ),
    },
    {
        id: "cabs",
        title: "Cabs",
        href: "/cabs",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
        tags: ["24/7 available", "AC cabs", "Outstation"],
        wide: true,
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v9a2 2 0 0 1-2 2h-3" />
                <circle cx="7.5" cy="17.5" r="2.5" />
                <circle cx="17.5" cy="17.5" r="2.5" />
            </svg>
        ),
    },
];

export default function ServicesSection() {
    return (
        <section className="w-full bg-white py-12 px-4 md:px-10">
            {/* Heading */}
            <div className="mb-6">

                <p className="text-xs uppercase tracking-widest text-gray-400 mb-1 flex items-center justify-center">
                    Everything you need
                </p>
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

                        {/* Icon */}
                        <div className="absolute top-4 left-4 w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                            {s.icon}
                        </div>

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

