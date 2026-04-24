// "use client";

// import {
//     ShieldCheck,
//     BadgePercent,
//     Headphones,
//     Sparkles,
// } from "lucide-react";

// const FEATURES = [
//     {
//         icon: ShieldCheck,
//         title: "Trusted Platform",
//         desc: "Secure bookings with verified partners and safe payments.",
//     },
//     {
//         icon: BadgePercent,
//         title: "Best Price Guarantee",
//         desc: "Compare prices across airlines & hotels to get the best deal.",
//     },
//     {
//         icon: Headphones,
//         title: "24/7 Support",
//         desc: "We’re here anytime to help you with bookings and queries.",
//     },
//     {
//         icon: Sparkles,
//         title: "Easy Booking",
//         desc: "Simple, fast and smooth booking experience in a few clicks.",
//     },
// ];

// export default function WhyChooseUs() {
//     return (
//         <section className="w-full max-w-7xl mx-auto px-6 py-14">

//             {/* Heading */}
//             <div className="text-center mb-10">
//                 <h2 className="text-2xl font-semibold text-gray-900">
//                     Why Choose Us
//                 </h2>
//                 <p className="text-sm text-gray-500 mt-2">
//                     We make your travel planning simple, secure, and affordable.
//                 </p>
//             </div>

//             {/* Cards */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

//                 {FEATURES.map((item, i) => {
//                     const Icon = item.icon;
//                     return (
//                         <div
//                             key={i}
//                             className="group bg-white border border-gray-200 rounded-2xl p-6 text-center
//                          hover:shadow-xl transition duration-300 hover:-translate-y-1"
//                         >
//                             {/* Icon */}
//                             <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full
//                               bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white
//                               transition">
//                                 <Icon size={25} />
//                             </div>

//                             {/* Title */}
//                             <h3 className="text-xl font-semibold text-gray-900">
//                                 {item.title}
//                             </h3>

//                             {/* Desc */}
//                             <p className="text-xs text-gray-500 mt-2 leading-relaxed">
//                                 {item.desc}
//                             </p>
//                         </div>
//                     );
//                 })}

//             </div>
//         </section>
//     );
// }

"use client";

import { Plane, CreditCard, RefreshCcw } from "lucide-react";

const FEATURES = [
    {
        icon: Plane,
        title: "Wide Range Options",
        desc: "Offers a diverse selection of accommodations.",
    },
    {
        icon: CreditCard,
        title: "Best Prices and Special Offers",
        desc: "Guarantee the best prices for every booking",
    },
    {
        icon: RefreshCcw,
        title: "Flexible Cancellation",
        desc: "User flexible to cancel if they want changes their plans.",
    },
];

export default function WhyChooseUs() {
    return (
        <section
            className="relative h-[80vh] w-full py-20 bg-no-repeat bg-cover bg-left"
            style={{
                backgroundImage: "url('/media/home/bg.png')", // 👉 yaha apni combined image daal
            }}
        >
          

            <div className="relative max-w-7xl mx-auto px-6 flex justify-end">

                {/* RIGHT CONTENT */}
                <div className="w-full lg:w-1/2">
                    <h2 className="text-5xl font-semibold text-gray-800">
                        Why <span className="text-blue-600">Choose Us</span>
                    </h2>

                    <p className="text-gray-500 mt-2 mb-6">
                        We offering unbeatable prices and personalized experiences.
                    </p>

                    {/* FEATURES */}
                    <div className="space-y-4">
                        {FEATURES.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={i}
                                    className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
                                >
                                    {/* Icon */}
                                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                        <Icon size={20} />
                                    </div>

                                    {/* Text */}
                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}