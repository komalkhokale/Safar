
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
  className="relative w-full min-h-[100vh] flex items-center overflow-hidden bg-gray-100"
  style={{
    backgroundImage: "url('/media/home/background-homes.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  
  {/* LEFT — Image exactly half width */}
  <div
    className="absolute inset-y-0  w-1/2 bg-cover hidden lg:block"
    
  />

  {/* Optional fade edge */}
  <div className="absolute inset-y-0 left-1/2 w-20 -translate-x-full 
                 hidden lg:block z-10" />

  {/* RIGHT — Content */}
  <div className="relative z-20 max-w-7xl mx-auto px-6 w-full flex justify-end">
    <div className="w-full lg:w-1/2 lg:pl-10">

            <h2 className="text-4xl lg:text-5xl font-semibold text-gray-800 section-heading">
        Why <span className="text-blue-600">Choose Us</span>
      </h2>
      <p className="text-gray-500 mt-2 mb-6">
        We offering unbeatable prices and personalized experiences.
      </p>

      <div className="space-y-4">
        {FEATURES.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition">
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600 shrink-0">
                <Icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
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