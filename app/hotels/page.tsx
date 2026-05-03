// // ============================================================
// // app/hotels/page.tsx  — Hotels homepage (Image 2)
// // ============================================================

// import HotelSearchBar from "@/components/hotel/HotelSearchBar";
// import PopularDestinations from "@/components/hotel/PopularDestinations";
// import FeaturedHotels from "@/components/hotel/FeaturedHotels";
// import { POPULAR_DESTINATIONS, FEATURED_HOTELS } from "@/data/hotelData";
// import PartnerLogosSlider from "@/components/common/PartnerLogosSlider";
// import DealsOffers from "@/components/home/DealsOffers ";

// export const metadata = {
//   title: "Hotels – Book your stay with Tripster",
//   description: "Find and book hotels worldwide. 1,480,086 rooms around the world are waiting for you!",
// };

// export default function HotelsPage() {
//   return (
  
//   <>
//     <div className="min-h-screen mt-22">
//       {/* ── Hero section ──────────────────────────────────── */}
//       <section className="relative">
//         {/* Background image */}
//         <div className="relative h-64 overflow-hidden flex items-center justify-center  ">
//           <img
//             src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&h=400&fit=crop"
//             alt="Hotel hero"
//             className="w-[90vw] h-full object-cover brightness-50 rounded-3xl"
//           />
//           <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
//             <h1 className="text-3xl font-bold drop-shadow-lg">
//               Book your stay with Cognexia Safar
//             </h1>
//             <p className="text-sm mt-2 text-white/80">
//               1,480,086 rooms around the world are waiting for you!
//             </p>
//           </div>
//         </div>

//         {/* Search bar overlapping the hero */}
//         <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-5xl px-4">
//           <HotelSearchBar variant="hero" />
//         </div>
//       </section>

//       <div className="mt-15">
//        <DealsOffers defaultCategory="hotel" />
//       </div>

//       {/* ── Page content ──────────────────────────────────── */}
//       <div className="max-w-6xl mx-auto pb-12">
//         <PopularDestinations destinations={POPULAR_DESTINATIONS} />
//         <FeaturedHotels hotels={FEATURED_HOTELS} />
//       </div>
//     </div>
// <PartnerLogosSlider context="hotels" />
//     </>
//   );
// }


// ============================================================
// app/hotels/page.tsx  — Responsive FIXED
// ============================================================

import HotelSearchBar from "@/components/hotel/HotelSearchBar";
import PopularDestinations from "@/components/hotel/PopularDestinations";
import FeaturedHotels from "@/components/hotel/FeaturedHotels";
import { POPULAR_DESTINATIONS, FEATURED_HOTELS } from "@/data/hotelData";
import PartnerLogosSlider from "@/components/common/PartnerLogosSlider";
import DealsOffers from "@/components/home/DealsOffers ";

export const metadata = {
  title: "Hotels – Book your stay with Tripster",
  description:
    "Find and book hotels worldwide. 1,480,086 rooms around the world are waiting for you!",
};

export default function HotelsPage() {
  return (
  <>
  

      <div className="min-h-screen mt-[72px]">

        {/* ── Hero section ───────────────── */}
        <section className="relative">

          {/* Background */}
          <div className="relative h-[220px] sm:h-[260px] md:h-[320px] overflow-hidden flex items-center justify-center px-3 sm:px-6">

            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&h=400&fit=crop"
              alt="Hotel hero"
              className="w-full max-w-6xl h-full object-cover brightness-50 rounded-2xl sm:rounded-3xl"
            />

            {/* TEXT */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold drop-shadow-lg">
                Book your stay with Cognexia Safar
              </h1>

              <p className="text-xs sm:text-sm mt-2 text-white/80 max-w-md">
                1,480,086 rooms around the world are waiting for you!
              </p>
            </div>


          </div>

          {/* SEARCH BAR */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-5xl px-3 sm:px-6">
            <HotelSearchBar variant="hero" />
          </div>
        </section>

        {/* DEALS */}
        <div className="mt-20 sm:mt-24 px-3 sm:px-6">
          <DealsOffers defaultCategory="hotel" />
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-6xl mx-auto px-3 sm:px-6 pb-12 space-y-10 sm:space-y-14">
          <PopularDestinations destinations={POPULAR_DESTINATIONS} />
          <FeaturedHotels hotels={FEATURED_HOTELS} />
        </div>

      </div>

      {/* PARTNER LOGOS */}
      <div className="px-3 sm:px-6">
        <PartnerLogosSlider context="hotels" />
      </div>
    </>
  );
}