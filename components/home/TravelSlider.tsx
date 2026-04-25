// 'use client';

// import { useRef } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay, Pagination } from 'swiper/modules';
// import type { Swiper as SwiperType } from 'swiper';

// // ─── INSTALL DEPS ───────────────────────────────────────────────
// // npm install swiper
// // Import CSS in your global CSS or layout:
// //   import 'swiper/css';
// //   import 'swiper/css/navigation';
// //   import 'swiper/css/pagination';
// //   import 'swiper/css/effect-fade';
// // ────────────────────────────────────────────────────────────────

// interface Slide {
//     id: number;
//     tag: string;
//     eyebrow: string;
//     title: string[];
//     subtitle: string;
//     meta: string[];
//     image: string;
//     price: string;
//     badge: string;
// }

// const slides: Slide[] = [
//     {
//         id: 0,
//         tag: '⭐ Best Seller',
//         eyebrow: 'India — Himalayas',
//         title: ['Kashmir', 'Paradise'],
//         subtitle: 'Dal Lake • Gulmarg • Pahalgam • Sonamarg',
//         meta: ['📅 7 Nights / 8 Days', '✈️ Delhi Departure', '⭐ 4.8 Rating', '🏨 4⭐ Hotels'],
//         image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85&fit=crop&auto=format',
//         price: '₹18,999',
//         badge: 'Limited Offer',
//     },
//     {
//         id: 1,
//         tag: '🌍 International',
//         eyebrow: 'Southeast Asia',
//         title: ['Thailand', 'Escape'],
//         subtitle: 'Bangkok • Pattaya • Phuket • Krabi',
//         meta: ['📅 6 Nights / 7 Days', '✈️ Mumbai Departure', '⭐ 4.7 Rating', '🏖️ Beach Resorts'],
//         image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1600&q=85&fit=crop&auto=format',
//         price: '₹24,999',
//         badge: 'Visa Included',
//     },
//     {
//         id: 2,
//         tag: '🏛️ Heritage Tour',
//         eyebrow: 'India — Rajasthan',
//         title: ['Golden', 'Triangle'],
//         subtitle: 'Delhi • Agra • Jaipur • Pushkar',
//         meta: ['📅 5 Nights / 6 Days', '🚌 AC Volvo', '⭐ 4.6 Rating', '🏛️ Cultural Shows'],
//         image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=85&fit=crop&auto=format',
//         price: '₹12,499',
//         badge: 'Group Discount',
//     },
//     {
//         id: 3,
//         tag: '🏖️ Beach Holiday',
//         eyebrow: 'Indonesia — Bali',
//         title: ['Bali', 'Bliss'],
//         subtitle: 'Kuta • Ubud • Seminyak • Nusa Penida',
//         meta: ['📅 5 Nights / 6 Days', '✈️ All Cities', '⭐ 4.9 Rating', '🌊 Water Sports'],
//         image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=85&fit=crop&auto=format',
//         price: '₹29,999',
//         badge: 'Top Rated',
//     },
//     {
//         id: 4,
//         tag: '❤️ Honeymoon Special',
//         eyebrow: 'Europe — France',
//         title: ['Paris', 'Romance'],
//         subtitle: 'Eiffel Tower • Louvre • Seine Cruise • Versailles',
//         meta: ['📅 7 Nights / 8 Days', '✈️ Direct Flight', '⭐ 4.8 Rating', '🍷 Candlelit Dinner'],
//         image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=85&fit=crop&auto=format',
//         price: '₹89,999',
//         badge: 'Luxury Package',
//     },
// ];

// export default function TravelSlider() {
//     const swiperRef = useRef<SwiperType | null>(null);
//     const progressBarRef = useRef<HTMLDivElement>(null);
//     const counterRef = useRef<HTMLSpanElement>(null);

//     const DELAY = 5500;

//     function pad(n: number) {
//         return n < 10 ? '0' + n : '' + n;
//     }

//     function updateCounter(index: number) {
//         if (counterRef.current) {
//             counterRef.current.textContent = pad(index + 1);
//         }
//     }

//     function resetProgress() {
//         if (!progressBarRef.current) return;
//         progressBarRef.current.style.transition = 'none';
//         progressBarRef.current.style.width = '0%';
//         requestAnimationFrame(() => {
//             requestAnimationFrame(() => {
//                 if (!progressBarRef.current) return;
//                 progressBarRef.current.style.transition = `width ${DELAY}ms linear`;
//                 progressBarRef.current.style.width = '100%';
//             });
//         });
//     }

//     return (
//         <>
//             {/* Inline styles for Swiper overrides and custom animations */}
//             <style>{`
//         /* Swiper base override */
//         .travel-swiper {
//           width: 100%;
//           height: 100%;
//         }
//         .travel-swiper .swiper-slide {
//           position: relative;
//           overflow: hidden;
//         }

//         /* Background zoom */
//         .slide-bg {
//           position: absolute;
//           inset: 0;
//           background-size: cover;
//           background-position: center;
//           transform: scale(1.07);
//           transition: transform 7s ease;
//           z-index: 0;
//         }
//         .swiper-slide-active .slide-bg {
//           transform: scale(1);
//         }

//         /* Side blue bar */
//         .slide-bar {
//           position: absolute;
//           left: 0;
//           top: 0;
//           width: 4px;
//           height: 0;
//           background: #1D64EC;
//           z-index: 2;
//           transition: height 1.2s cubic-bezier(0.16,1,0.3,1) 0.15s;
//         }
//         .swiper-slide-active .slide-bar {
//           height: 100%;
//         }

//         /* Content animations — trigger only on active slide */
//         .slide-tag,
//         .slide-eye,
//         .slide-title,
//         .slide-sub,
//         .slide-meta,
//         .slide-btns {
//           opacity: 0;
//           transform: translateY(22px);
//         }
//         .swiper-slide-active .slide-tag  { animation: sUp 0.5s  cubic-bezier(0.16,1,0.3,1) 0.35s both; }
//         .swiper-slide-active .slide-eye  { animation: sUp 0.45s cubic-bezier(0.16,1,0.3,1) 0.44s both; }
//         .swiper-slide-active .slide-title { animation: sUp 0.55s cubic-bezier(0.16,1,0.3,1) 0.52s both; }
//         .swiper-slide-active .slide-sub  { animation: sUp 0.48s cubic-bezier(0.16,1,0.3,1) 0.62s both; }
//         .swiper-slide-active .slide-meta { animation: sUp 0.45s cubic-bezier(0.16,1,0.3,1) 0.70s both; }
//         .swiper-slide-active .slide-btns { animation: sUp 0.45s cubic-bezier(0.16,1,0.3,1) 0.80s both; }

//         /* Price box */
//         .slide-price {
//           opacity: 0;
//           transform: translateX(22px);
//         }
//         .swiper-slide-active .slide-price {
//           animation: sLeft 0.5s cubic-bezier(0.16,1,0.3,1) 0.65s both;
//         }

//         @keyframes sUp  { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0); } }
//         @keyframes sLeft { from { opacity:0; transform:translateX(22px); } to { opacity:1; transform:translateX(0); } }

//         /* Swiper pagination dots */
//         .travel-swiper .swiper-pagination {
//           bottom: 28px !important;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//         }
//         .travel-swiper .swiper-pagination-bullet {
//           width: 8px;
//           height: 8px;
//           border-radius: 4px;
//           background: rgba(255,255,255,0.30);
//           opacity: 1;
//           margin: 0 !important;
//           transition: all 0.38s cubic-bezier(0.16,1,0.3,1);
//         }
//         .travel-swiper .swiper-pagination-bullet-active {
//           width: 32px;
//           background: #fff;
//         }

//         /* Swiper nav arrows */
     
//         .travel-swiper .swiper-button-prev { left: 20px; display: none !important;
// }
//         .travel-swiper .swiper-button-next { right: 20px; display: none !important;
// }
//         .travel-swiper .swiper-button-prev:hover,
//         .travel-swiper .swiper-button-next:hover {
//           background: rgba(230,57,70,0.75);
//           border-color: #1D64EC;
//           transform: translateY(-50%) scale(1.09);
//         }
//         .travel-swiper .swiper-button-prev::after,
//         .travel-swiper .swiper-button-next::after {
//           font-size: 16px;
//           font-weight: 700;
//         }

//         @media (max-width: 768px) {
//           .travel-swiper .swiper-button-prev,
//           .travel-swiper .swiper-button-next { width:40px; height:40px; }
//           .travel-swiper .swiper-button-prev { left: 10px; }
//           .travel-swiper .swiper-button-next { right: 10px; }
//         }
//         @media (max-width: 480px) {
//           .travel-swiper .swiper-button-prev { left: 8px; }
//           .travel-swiper .swiper-button-next { right: 8px; }
//         }
//       `}</style>

//             {/* Root — full-bleed */}
//             <div
//                 style={{
//                     width: '100vw',
//                     position: 'relative',
//                     left: '50%',
//                     right: '50%',
//                     marginLeft: '-50vw',
//                     marginRight: '-50vw',
//                     overflow: 'hidden',
//                     fontFamily: "'DM Sans', sans-serif",
//                 }}
//             >
//                 {/* Google Fonts */}
//                 <link rel="preconnect" href="https://fonts.googleapis.com" />
//                 <link
//                     href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap"
//                     rel="stylesheet"
//                 />

//                 {/* Slider wrapper */}
//                 <div
//                     className="relative overflow-hidden bg-[#111] select-none"
//                     style={{
//                         height: '100vh',
//                         minHeight: '560px',
//                         maxHeight: '800px',
//                     }}
//                 >
//                     <Swiper
//                         className="travel-swiper"
//                         modules={[Autoplay, Pagination]}
//                         navigation={false}
//                         pagination={{ clickable: true }}
//                         autoplay={{ delay: DELAY, disableOnInteraction: false, pauseOnMouseEnter: false }}
//                         speed={820}
//                         loop
//                         onSwiper={(swiper) => {
//                             swiperRef.current = swiper;
//                             updateCounter(swiper.realIndex);
//                             resetProgress();
//                         }}
//                         onSlideChange={(swiper) => {
//                             updateCounter(swiper.realIndex);
//                             resetProgress();
//                         }}
//                     >
//                         {slides.map((slide) => (
//                             <SwiperSlide key={slide.id}>
//                                 {/* Background image */}
//                                 <div
//                                     className="slide-bg"
//                                     style={{ backgroundImage: `url('${slide.image}')` }}
//                                 />

//                                 {/* Overlay */}
//                                 <div
//                                     className="absolute inset-0 z-[1]"
//                                     style={{
//                                         background:
//                                             'linear-gradient(110deg,rgba(0,0,0,.80) 0%,rgba(0,0,0,.40) 55%,rgba(0,0,0,.08) 100%)',
//                                     }}
//                                 />

//                                 {/* Blue side bar */}
//                                 <div className="slide-bar" />

//                                 {/* Content */}
//                                <div
//   className="absolute z-[3] slide-content"
//   style={{
//     left: '70px',
//     bottom: '100px',
//     maxWidth: '560px',
//   }}
// >
//                                     {/* Tag */}
//                                     <div
//                                         className="slide-tag inline-block text-white text-[10px] font-bold tracking-[3px] uppercase mb-[14px] rounded-[2px] px-[14px] py-[5px]"
//                                         style={{ background: '#1D64EC' }}
//                                     >
//                                         {slide.tag}
//                                     </div>

//                                     {/* Eyebrow */}
//                                     <div
//                                         className="slide-eye text-[10px] font-semibold tracking-[4px] uppercase mb-2"
//                                         style={{ color: '#f4c430' }}
//                                     >
//                                         {slide.eyebrow}
//                                     </div>

//                                     {/* Title */}
//                                     <div
//                                         className="slide-title text-white leading-[1.0] mb-[14px]"
//                                         style={{
//                                             fontFamily: "'DM Sans', sans-serif",
//                                             fontSize: 'clamp(40px, 5.5vw, 70px)',
//                                             fontWeight: 900,
//                                             textShadow: '0 2px 16px rgba(0,0,0,.4)',
//                                         }}
//                                     >
//                                         {slide.title[0]}
//                                         <br />
//                                         {slide.title[1]}
//                                     </div>

//                                     {/* Subtitle */}
//                                     <div
//                                         className="slide-sub text-[15px] mb-[18px]"
//                                         style={{ color: 'rgba(255,255,255,.82)' }}
//                                     >
//                                         {slide.subtitle}
//                                     </div>

//                                     {/* Meta pills */}
//                                     <div className="slide-meta flex flex-wrap gap-x-[14px] gap-y-[7px] mb-[28px]">
//                                         {slide.meta.map((m, i) => (
//                                             <span
//                                                 key={i}
//                                                 className="text-[12px] px-[12px] py-[4px] rounded-[20px]"
//                                                 style={{
//                                                     color: 'rgba(255,255,255,.88)',
//                                                     background: 'rgba(255,255,255,.10)',
//                                                     border: '1px solid rgba(255,255,255,.18)',
//                                                 }}
//                                             >
//                                                 {m}
//                                             </span>
//                                         ))}
//                                     </div>

//                                     {/* Buttons */}
//                                     <div className="slide-btns flex gap-3">
//                                         <button
//                                             className="text-white text-[14px] font-bold rounded-[4px] px-[30px] py-[14px] border-none cursor-pointer"
//                                             style={{ background: '#1D64EC', fontFamily: "'DM Sans', sans-serif" }}
//                                         >
//                                             Book Now
//                                         </button>
//                                         <button
//                                             className="bg-transparent text-white text-[14px] font-semibold rounded-[4px] px-[24px] py-[12px] cursor-pointer"
//                                             style={{
//                                                 border: '2px solid rgba(255,255,255,.55)',
//                                                 fontFamily: "'DM Sans', sans-serif",
//                                             }}
//                                         >
//                                             View Details →
//                                         </button>
//                                     </div>
//                                 </div>

//                                 {/* Price box */}
//                                 <div
//                                     className="slide-price absolute z-[3] rounded-[12px] text-center"
//                                     style={{
//                                         right: '70px',
//                                         bottom: '100px',
//                                         background: 'rgba(0,0,0,.52)',
//                                         border: '1px solid rgba(255,255,255,.18)',
//                                         padding: '20px 26px',
//                                         minWidth: '155px',
//                                     }}
//                                 >
//                                     <div
//                                         className="text-[9px] tracking-[2px] uppercase mb-1"
//                                         style={{ color: 'rgba(255,255,255,.55)' }}
//                                     >
//                                         Starting From
//                                     </div>
//                                     <div
//                                         className="leading-[1.1]"
//                                         style={{
//                                             fontFamily: "'Playfair Display', serif",
//                                             fontSize: '34px',
//                                             fontWeight: 900,
//                                             color: '#f4c430',
//                                         }}
//                                     >
//                                         {slide.price}
//                                     </div>
//                                     <div
//                                         className="text-[9px] mt-[2px]"
//                                         style={{ color: 'rgba(255,255,255,.5)' }}
//                                     >
//                                         per person
//                                     </div>
//                                     <div
//                                         className="inline-block text-white text-[9px] font-bold tracking-[1.5px] uppercase px-[10px] py-[3px] rounded-[20px] mt-[9px]"
//                                         style={{ background: '#1D64EC' }}
//                                     >
//                                         {slide.badge}
//                                     </div>
//                                 </div>
//                             </SwiperSlide>
//                         ))}
//                     </Swiper>

//                     {/* Slide counter — top right */}
//                     <div
//                         className="absolute top-9 z-10 flex items-center gap-[5px]"
//                         style={{ right: '70px', color: 'rgba(255,255,255,.45)', fontSize: '12px', letterSpacing: '1px' }}
//                     >
//                         <span
//                             ref={counterRef}
//                             style={{
//                                 fontFamily: "'Playfair Display', serif",
//                                 fontSize: '28px',
//                                 fontWeight: 900,
//                                 color: '#fff',
//                             }}
//                         >
//                             01
//                         </span>
//                         <span>/</span>
//                         <span>05</span>
//                     </div>

//                     {/* Progress bar */}
//                     <div
//                         className="absolute bottom-0 left-0 w-full z-20"
//                         style={{ height: '4px', background: 'rgba(255,255,255,.08)' }}
//                     >
//                         <div
//                             ref={progressBarRef}
//                             style={{
//                                 height: '100%',
//                                 width: '0%',
//                                 background: '#1D64EC',
//                             }}
//                         />
//                     </div>
//                 </div>

//                 {/* Responsive overrides via Tailwind media utilities on a wrapper div would need JIT;
//             using a style tag is cleaner for the complex breakpoints from the original */}
//                 <style>{`
//           @media (max-width: 1024px) {
//             .slide-content-left { left: 44px !important; bottom: 90px !important; }
//             .slide-price { right: 44px !important; bottom: 90px !important; }
//           }
//           @media (max-width: 768px) {
//             .travel-swiper { height: 90vw; min-height: 420px; max-height: 600px; }
//           }
//           @media (max-width: 480px) {
//             .slide-price { display: none !important; }
//             .slide-meta  { display: none !important; }
//           }
//         `}</style>
//             </div>
//         </>
//     );
// }
'use client';

import { useRef, useState, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// ─── INSTALL DEPS ───────────────────────────────────────────────
// npm install swiper
// Import CSS in your global CSS or layout:
//   import 'swiper/css';
// ────────────────────────────────────────────────────────────────

interface Slide {
  id: number;
  tag: string;
  eyebrow: string;
  title: string[];
  subtitle: string;
  meta: string[];
  image: string;
  price: string;
  badge: string;
}

const slides: Slide[] = [
  {
    id: 0,
    tag: '⭐ Best Seller',
    eyebrow: 'India — Himalayas',
    title: ['Kashmir', 'Paradise'],
    subtitle: 'Dal Lake • Gulmarg • Pahalgam • Sonamarg',
    meta: ['📅 7 Nights / 8 Days', '✈️ Delhi Departure', '⭐ 4.8 Rating', '🏨 4⭐ Hotels'],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85&fit=crop&auto=format',
    price: '₹18,999',
    badge: 'Limited Offer',
  },
  {
    id: 1,
    tag: '🌍 International',
    eyebrow: 'Southeast Asia',
    title: ['Thailand', 'Escape'],
    subtitle: 'Bangkok • Pattaya • Phuket • Krabi',
    meta: ['📅 6 Nights / 7 Days', '✈️ Mumbai Departure', '⭐ 4.7 Rating', '🏖️ Beach Resorts'],
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1600&q=85&fit=crop&auto=format',
    price: '₹24,999',
    badge: 'Visa Included',
  },
  {
    id: 2,
    tag: '🏛️ Heritage Tour',
    eyebrow: 'India — Rajasthan',
    title: ['Golden', 'Triangle'],
    subtitle: 'Delhi • Agra • Jaipur • Pushkar',
    meta: ['📅 5 Nights / 6 Days', '🚌 AC Volvo', '⭐ 4.6 Rating', '🏛️ Cultural Shows'],
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=85&fit=crop&auto=format',
    price: '₹12,499',
    badge: 'Group Discount',
  },
  {
    id: 3,
    tag: '🏖️ Beach Holiday',
    eyebrow: 'Indonesia — Bali',
    title: ['Bali', 'Bliss'],
    subtitle: 'Kuta • Ubud • Seminyak • Nusa Penida',
    meta: ['📅 5 Nights / 6 Days', '✈️ All Cities', '⭐ 4.9 Rating', '🌊 Water Sports'],
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=85&fit=crop&auto=format',
    price: '₹29,999',
    badge: 'Top Rated',
  },
  {
    id: 4,
    tag: '❤️ Honeymoon Special',
    eyebrow: 'Europe — France',
    title: ['Paris', 'Romance'],
    subtitle: 'Eiffel Tower • Louvre • Seine Cruise • Versailles',
    meta: ['📅 7 Nights / 8 Days', '✈️ Direct Flight', '⭐ 4.8 Rating', '🍷 Candlelit Dinner'],
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=85&fit=crop&auto=format',
    price: '₹89,999',
    badge: 'Luxury Package',
  },
];

const DELAY = 5500;
function pad(n: number) { return n < 10 ? '0' + n : '' + n; }

export default function TravelSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function updateCounter(index: number) {
    setActiveIndex(index);
    if (counterRef.current) counterRef.current.textContent = pad(index + 1);
  }

  function resetProgress() {
    if (!progressBarRef.current) return;
    progressBarRef.current.style.transition = 'none';
    progressBarRef.current.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!progressBarRef.current) return;
        progressBarRef.current.style.transition = `width ${DELAY}ms linear`;
        progressBarRef.current.style.width = '100%';
      });
    });
  }

  return (
    <>
      <style>{`
        /* ── Google Fonts ── */
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;900&family=Playfair+Display:wght@700;900&display=swap');

        /* ══════════════════════════════════════════════════
           ALL RULES SCOPED UNDER .cgsv2-root
           Nothing leaks to the rest of the page.
           ══════════════════════════════════════════════════ */

        /* ── Root: full-width bleed like original ── */
        .cgsv2-root {
          width: 100vw;
          position: relative;
          left: 50%;
          right: 50%;
          margin-left: -50vw;
          margin-right: -50vw;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
          margin-top: -35px;
        }

        /* ── Card: full width, rounded only on corners, like Jio ── */
        .cgsv2-card {
          width: 100%;
          background: #0d1117;
          overflow: hidden;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,.5);
        }

        /* ── Swiper ── */
        .cgsv2-swiper { width: 100%; }
        .cgsv2-swiper .swiper-slide { position: relative; overflow: hidden; }
        .cgsv2-swiper .swiper-pagination { display: none !important; }
        .cgsv2-swiper .swiper-button-prev,
        .cgsv2-swiper .swiper-button-next { display: none !important; }

        /* ── Each slide: full bleed image as background ── */
        .cgsv2-slide {
          position: relative;
          height: 500px;
          overflow: hidden;
        }

        /* Full-bleed background image — same as original code */
        .cgsv2-slide-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transform: scale(1.07);
          transition: transform 7s ease;
          z-index: 0;
        }
        .cgsv2-swiper .swiper-slide-active .cgsv2-slide-bg {
          transform: scale(1);
        }

        /* Dark gradient overlay — stronger on left for text readability */
        .cgsv2-slide-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            105deg,
            rgba(0,0,0,.82) 0%,
            rgba(0,0,0,.55) 45%,
            rgba(0,0,0,.10) 100%
          );
        }

        /* ── Content sits above image ── */
        .cgsv2-slide-content {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          align-items: flex-end;
          padding: 0 60px 48px;
        }

        /* ── Content enter animations ── */
        .cgsv2-tag, .cgsv2-eyebrow, .cgsv2-title,
        .cgsv2-subtitle, .cgsv2-meta, .cgsv2-btns {
          opacity: 0;
          transform: translateY(20px);
        }
        .cgsv2-swiper .swiper-slide-active .cgsv2-tag      { animation: cgsv2Up .50s cubic-bezier(.16,1,.3,1) .28s both; }
        .cgsv2-swiper .swiper-slide-active .cgsv2-eyebrow  { animation: cgsv2Up .45s cubic-bezier(.16,1,.3,1) .38s both; }
        .cgsv2-swiper .swiper-slide-active .cgsv2-title    { animation: cgsv2Up .55s cubic-bezier(.16,1,.3,1) .46s both; }
        .cgsv2-swiper .swiper-slide-active .cgsv2-subtitle { animation: cgsv2Up .45s cubic-bezier(.16,1,.3,1) .56s both; }
        .cgsv2-swiper .swiper-slide-active .cgsv2-meta     { animation: cgsv2Up .45s cubic-bezier(.16,1,.3,1) .64s both; }
        .cgsv2-swiper .swiper-slide-active .cgsv2-btns     { animation: cgsv2Up .45s cubic-bezier(.16,1,.3,1) .72s both; }

        .cgsv2-price {
          opacity: 0;
          transform: translateY(-10px);
        }
        .cgsv2-swiper .swiper-slide-active .cgsv2-price    { animation: cgsv2FadeIn .48s cubic-bezier(.16,1,.3,1) .50s both; }

        @keyframes cgsv2Up     { from { opacity:0; transform:translateY(20px);  } to { opacity:1; transform:translateY(0); } }
        @keyframes cgsv2FadeIn { from { opacity:0; transform:translateY(-10px); } to { opacity:1; transform:translateY(0); } }

        /* ── Tag ── */
        .cgsv2-tag {
          display: inline-block;
          padding: 6px 14px;
          border-radius: 100px;
          background: rgba(29,100,236,.25);
          border: 1px solid rgba(29,100,236,.5);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #6ea8fe;
          margin-bottom: 14px;
          width: fit-content;
        }

        /* ── Eyebrow ── */
        .cgsv2-eyebrow {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: #f4c430;
          margin-bottom: 8px;
        }

        /* ── Title ── */
        .cgsv2-title {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(42px, 5vw, 76px);
          font-weight: 900;
          color: #fff;
          line-height: 0.92;
          letter-spacing: -2px;
          margin-bottom: 14px;
        }

        /* ── Subtitle ── */
        .cgsv2-subtitle {
          font-size: 14px;
          color: rgba(255,255,255,.55);
          margin-bottom: 20px;
        }

        /* ── Meta pills ── */
        .cgsv2-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 26px;
        }
        .cgsv2-meta-pill {
          padding: 6px 13px;
          border-radius: 8px;
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.12);
          font-size: 12px;
          font-weight: 500;
          color: rgba(255,255,255,.78);
        }

        /* ── Buttons ── */
        .cgsv2-btns { display: flex; gap: 10px; flex-wrap: wrap; }
        .cgsv2-btn-book {
          padding: 13px 28px;
          border-radius: 10px;
          border: none;
          background: #1D64EC;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #fff;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(29,100,236,.45);
          transition: transform .18s, box-shadow .18s;
        }
        .cgsv2-btn-book:hover  { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(29,100,236,.55); }
        .cgsv2-btn-book:active { transform: scale(.97); }
        .cgsv2-btn-details {
          padding: 12px 22px;
          border-radius: 10px;
          border: 1.5px solid rgba(255,255,255,.28);
          background: transparent;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: rgba(255,255,255,.85);
          cursor: pointer;
          transition: border-color .18s, color .18s, transform .18s;
        }
        .cgsv2-btn-details:hover  { border-color: rgba(255,255,255,.55); color: #fff; transform: translateY(-2px); }
        .cgsv2-btn-details:active { transform: scale(.97); }

        /* ── Price card — top-right corner ── */
        .cgsv2-price {
          position: absolute;
          top: 24px;
          right: 24px;
          z-index: 3;
          background: rgba(8,10,20,.80);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 16px;
          padding: 16px 22px;
          text-align: center;
          min-width: 148px;
        }
        .cgsv2-price-label  { font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,.42); margin-bottom: 4px; }
        .cgsv2-price-amount { font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 900; color: #f4c430; line-height: 1; }
        .cgsv2-price-person { font-size: 9px; color: rgba(255,255,255,.36); margin-top: 3px; }
        .cgsv2-price-badge  {
          display: inline-block; margin-top: 10px;
          padding: 4px 12px; border-radius: 20px;
          background: #1D64EC;
          font-size: 9px; font-weight: 700;
          letter-spacing: 1px; text-transform: uppercase; color: #fff;
        }

        /* ══ BOTTOM BAR — full width, Jio-style ══ */
        .cgsv2-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 60px;
          background: rgba(255,255,255,.03);
          border-top: 1px solid rgba(255,255,255,.07);
          position: relative;
          overflow: hidden;
          gap: 20px;
        }

        /* ── Stats ── */
        .cgsv2-stats { display: flex; align-items: center; gap: 32px; }
        .cgsv2-stat  { display: flex; align-items: center; gap: 10px; }
        .cgsv2-stat-icon {
          width: 38px; height: 38px; border-radius: 10px;
          background: rgba(255,255,255,.07);
          border: 1px solid rgba(255,255,255,.09);
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; flex-shrink: 0;
        }
        .cgsv2-stat-label { font-size: 9px; color: rgba(255,255,255,.35); text-transform: uppercase; letter-spacing: .5px; margin-bottom: 1px; }
        .cgsv2-stat-value { font-size: 14px; font-weight: 700; color: rgba(255,255,255,.88); }

        /* ── Nav ── */
        .cgsv2-nav { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }

        .cgsv2-dots { display: flex; gap: 5px; align-items: center; }
        .cgsv2-dot {
          height: 6px; width: 6px; border-radius: 3px;
          background: rgba(255,255,255,.22);
          cursor: pointer; border: none; padding: 0;
          transition: width .35s cubic-bezier(.16,1,.3,1), background .35s;
        }
        .cgsv2-dot-active { width: 26px !important; background: #1D64EC !important; }

        .cgsv2-counter {
          font-family: 'Playfair Display', serif;
          font-size: 13px; color: rgba(255,255,255,.38);
          letter-spacing: 1px; min-width: 50px; text-align: center; white-space: nowrap;
        }
        .cgsv2-counter-num { font-size: 20px; font-weight: 900; color: #fff; }

        .cgsv2-arrow {
          width: 42px; height: 42px; border-radius: 100px;
          border: 1.5px solid rgba(255,255,255,.18);
          background: rgba(255,255,255,.05);
          color: rgba(255,255,255,.7);
          font-size: 20px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: background .18s, border-color .18s, transform .18s, color .18s;
          flex-shrink: 0; line-height: 1;
        }
        .cgsv2-arrow:hover  { background: #1D64EC; border-color: #1D64EC; color: #fff; transform: scale(1.06); }
        .cgsv2-arrow:active { transform: scale(.93); }

        /* ── Progress bar ── */
        .cgsv2-progress-track {
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 3px; background: rgba(255,255,255,.07);
        }
        .cgsv2-progress-fill { height: 100%; background: #1D64EC; }

        /* ═══════════════════════════════
           RESPONSIVE
           ═══════════════════════════════ */

        /* Slide height */
        .cgsv2-slide { height: 500px; }

        @media (max-width: 1024px) {
          .cgsv2-slide { height: 440px; }
          .cgsv2-slide-content { padding: 0 44px 42px; }
          .cgsv2-bottom { padding: 16px 44px; }
          .cgsv2-stats { gap: 24px; }
        }

        @media (max-width: 768px) {
          .cgsv2-card { border-radius: 14px; }
          .cgsv2-slide { height: 420px; }
          .cgsv2-slide-content { padding: 0 28px 36px; }
          .cgsv2-title { font-size: clamp(36px, 9vw, 56px); letter-spacing: -1px; }
          .cgsv2-meta { display: none; }
          .cgsv2-bottom { padding: 14px 28px; flex-wrap: wrap; gap: 12px; }
          .cgsv2-stats { gap: 18px; }
          .cgsv2-stat-label { display: none; }
          .cgsv2-stat-value { font-size: 12px; }
          .cgsv2-stat-icon { width: 32px; height: 32px; font-size: 13px; border-radius: 8px; }
          .cgsv2-price { top: 14px; right: 14px; padding: 12px 16px; min-width: 120px; }
          .cgsv2-price-amount { font-size: 24px; }
          .cgsv2-arrow { width: 38px; height: 38px; font-size: 17px; }
        }

        @media (max-width: 480px) {
          .cgsv2-root { margin-left: 0; margin-right: 0; left: 0; right: 0; width: 100%; }
          .cgsv2-card { border-radius: 10px; }
          .cgsv2-slide { height: 88vw; min-height: 340px; }
          .cgsv2-slide-content { padding: 0 18px 28px; }
          .cgsv2-tag { font-size: 9px; padding: 5px 11px; margin-bottom: 10px; }
          .cgsv2-eyebrow { font-size: 9px; letter-spacing: 3px; }
          .cgsv2-title { font-size: clamp(28px, 10vw, 44px); margin-bottom: 8px; }
          .cgsv2-subtitle { font-size: 12px; margin-bottom: 14px; }
          .cgsv2-btn-book { padding: 11px 20px; font-size: 13px; }
          .cgsv2-btn-details { padding: 10px 14px; font-size: 13px; }
          .cgsv2-bottom { padding: 12px 18px; }
          .cgsv2-price { display: none; }
          .cgsv2-counter-num { font-size: 16px; }
          .cgsv2-dot-active { width: 20px !important; }
          .cgsv2-stats { gap: 10px; }
        }

        @media (max-width: 360px) {
          .cgsv2-btns { flex-direction: column; gap: 8px; }
          .cgsv2-btn-book, .cgsv2-btn-details { width: 100%; text-align: center; }
          .cgsv2-stats { display: none; }
          .cgsv2-slide { height: 95vw; }
        }
      `}</style>

      <div className="cgsv2-root">
        <div className="cgsv2-card">

          {/* ── Slides ── */}
          <Swiper
            className="cgsv2-swiper"
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: DELAY, disableOnInteraction: false }}
            speed={820}
            loop
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateCounter(swiper.realIndex);
              resetProgress();
            }}
            onSlideChange={(swiper) => {
              updateCounter(swiper.realIndex);
              resetProgress();
            }}
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="cgsv2-slide">
                  {/* Full-bleed background image */}
                  <div
                    className="cgsv2-slide-bg"
                    style={{ backgroundImage: `url('${slide.image}')` }}
                  />
                  {/* Dark overlay */}
                  <div className="cgsv2-slide-overlay" />

                  {/* Price card — top right */}
                  <div className="cgsv2-price">
                    <div className="cgsv2-price-label">Starting From</div>
                    <div className="cgsv2-price-amount">{slide.price}</div>
                    <div className="cgsv2-price-person">per person</div>
                    <div className="cgsv2-price-badge">{slide.badge}</div>
                  </div>

                  {/* Text content — bottom left */}
                  <div className="cgsv2-slide-content">
                    <div style={{ maxWidth: '560px' }}>
                      <div className="cgsv2-tag">{slide.tag}</div>
                      <div className="cgsv2-eyebrow">{slide.eyebrow}</div>
                      <div className="cgsv2-title">
                        {slide.title[0]}<br />{slide.title[1]}
                      </div>
                      <div className="cgsv2-subtitle">{slide.subtitle}</div>
                      <div className="cgsv2-meta">
                        {slide.meta.map((m, i) => (
                          <span key={i} className="cgsv2-meta-pill">{m}</span>
                        ))}
                      </div>
                      <div className="cgsv2-btns">
                        <button className="cgsv2-btn-book">Book Now</button>
                        <button className="cgsv2-btn-details">View Details →</button>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* ══ BOTTOM BAR — Jio-style ══ */}
          <div className="cgsv2-bottom">

            {/* Left: stats */}
            <div className="cgsv2-stats">
              <div className="cgsv2-stat">
                <div className="cgsv2-stat-icon">🗺️</div>
                <div>
                  <div className="cgsv2-stat-label">Destinations</div>
                  <div className="cgsv2-stat-value">500+ Tours</div>
                </div>
              </div>
              <div className="cgsv2-stat">
                <div className="cgsv2-stat-icon">👥</div>
                <div>
                  <div className="cgsv2-stat-label">Happy Travelers</div>
                  <div className="cgsv2-stat-value">2L+ Guests</div>
                </div>
              </div>
              <div className="cgsv2-stat">
                <div className="cgsv2-stat-icon">🛡️</div>
                <div>
                  <div className="cgsv2-stat-label">Guarantee</div>
                  <div className="cgsv2-stat-value">Safe Travel</div>
                </div>
              </div>
            </div>

            {/* Right: dots + counter + arrows */}
            <div className="cgsv2-nav">
              <div className="cgsv2-dots">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    className={`cgsv2-dot${i === activeIndex ? ' cgsv2-dot-active' : ''}`}
                    onClick={() => swiperRef.current?.slideToLoop(i)}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
              <div className="cgsv2-counter">
                <span ref={counterRef} className="cgsv2-counter-num">01</span>
                {' / '}{pad(slides.length)}
              </div>
              <button className="cgsv2-arrow" onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous">‹</button>
              <button className="cgsv2-arrow" onClick={() => swiperRef.current?.slideNext()} aria-label="Next">›</button>
            </div>

            {/* Progress bar */}
            <div className="cgsv2-progress-track">
              <div ref={progressBarRef} className="cgsv2-progress-fill" style={{ width: '0%' }} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}