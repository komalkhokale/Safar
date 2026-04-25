
// "use client";

// import { Plane, CreditCard, RefreshCcw } from "lucide-react";

// const FEATURES = [
//     {
//         icon: Plane,
//         title: "Wide Range Options",
//         desc: "Offers a diverse selection of accommodations.",
//     },
//     {
//         icon: CreditCard,
//         title: "Best Prices and Special Offers",
//         desc: "Guarantee the best prices for every booking",
//     },
//     {
//         icon: RefreshCcw,
//         title: "Flexible Cancellation",
//         desc: "User flexible to cancel if they want changes their plans.",
//     },
// ];

// export default function WhyChooseUs() {
//     return (
//         <section
//             className="relative h-[80vh] w-full py-20 bg-no-repeat bg-cover bg-left"
//             style={{
//                 backgroundImage: "url('/media/home/bg.png')", // 👉 yaha apni combined image daal
//             }}
//         >
          

//             <div className="relative max-w-7xl mx-auto px-6 flex justify-end">

//                 {/* RIGHT CONTENT */}
//                 <div className="w-full lg:w-1/2">
//                     <h2 className="text-5xl font-semibold text-gray-800">
//                         Why <span className="text-blue-600">Choose Us</span>
//                     </h2>

//                     <p className="text-gray-500 mt-2 mb-6">
//                         We offering unbeatable prices and personalized experiences.
//                     </p>

//                     {/* FEATURES */}
//                     <div className="space-y-4">
//                         {FEATURES.map((item, i) => {
//                             const Icon = item.icon;
//                             return (
//                                 <div
//                                     key={i}
//                                     className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
//                                 >
//                                     {/* Icon */}
//                                     <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600">
//                                         <Icon size={20} />
//                                     </div>

//                                     {/* Text */}
//                                     <div>
//                                         <h3 className="font-semibold text-gray-800">
//                                             {item.title}
//                                         </h3>
//                                         <p className="text-sm text-gray-500">
//                                             {item.desc}
//                                         </p>
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 </div>

//             </div>
//         </section>
//     );
// }

'use client';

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
            className="
        relative w-full py-20 mt-10
        
        /* MOBILE */
        bg-gray-100

        /* DESKTOP */
        lg:h-[80vh]
        lg:bg-[url('/media/home/bg.png')]
        lg:bg-no-repeat
        lg:bg-cover
        lg:bg-left
      "
        >
            {/* DESKTOP OVERLAY (optional light fade like screenshot) */}
            {/* <div className="hidden lg:block absolute inset-0 bg-white/70" /> */}

            <div className="relative max-w-7xl mx-auto px-6 flex justify-end">

                {/* RIGHT CONTENT */}
                <div className="w-full lg:w-1/2">

                    {/* HEADING */}
                    <h2 className="text-4xl lg:text-5xl font-semibold text-gray-800">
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
                                    className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition"
                                >
                                    {/* ICON */}
                                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600 shrink-0">
                                        <Icon size={20} />
                                    </div>

                                    {/* TEXT */}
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