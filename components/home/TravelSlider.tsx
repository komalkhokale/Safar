'use client';

import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectFade } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// ─── INSTALL DEPS ───────────────────────────────────────────────
// npm install swiper
// Import CSS in your global CSS or layout:
//   import 'swiper/css';
//   import 'swiper/css/navigation';
//   import 'swiper/css/pagination';
//   import 'swiper/css/effect-fade';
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

export default function TravelSlider() {
    const swiperRef = useRef<SwiperType | null>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLSpanElement>(null);

    const DELAY = 5500;

    function pad(n: number) {
        return n < 10 ? '0' + n : '' + n;
    }

    function updateCounter(index: number) {
        if (counterRef.current) {
            counterRef.current.textContent = pad(index + 1);
        }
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
            {/* Inline styles for Swiper overrides and custom animations */}
            <style>{`
        /* Swiper base override */
        .travel-swiper {
          width: 100%;
          height: 100%;
        }
        .travel-swiper .swiper-slide {
          position: relative;
          overflow: hidden;
        }

        /* Background zoom */
        .slide-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transform: scale(1.07);
          transition: transform 7s ease;
          z-index: 0;
        }
        .swiper-slide-active .slide-bg {
          transform: scale(1);
        }

        /* Side blue bar */
        .slide-bar {
          position: absolute;
          left: 0;
          top: 0;
          width: 4px;
          height: 0;
          background: #1D64EC;
          z-index: 2;
          transition: height 1.2s cubic-bezier(0.16,1,0.3,1) 0.15s;
        }
        .swiper-slide-active .slide-bar {
          height: 100%;
        }

        /* Content animations — trigger only on active slide */
        .slide-tag,
        .slide-eye,
        .slide-title,
        .slide-sub,
        .slide-meta,
        .slide-btns {
          opacity: 0;
          transform: translateY(22px);
        }
        .swiper-slide-active .slide-tag  { animation: sUp 0.5s  cubic-bezier(0.16,1,0.3,1) 0.35s both; }
        .swiper-slide-active .slide-eye  { animation: sUp 0.45s cubic-bezier(0.16,1,0.3,1) 0.44s both; }
        .swiper-slide-active .slide-title { animation: sUp 0.55s cubic-bezier(0.16,1,0.3,1) 0.52s both; }
        .swiper-slide-active .slide-sub  { animation: sUp 0.48s cubic-bezier(0.16,1,0.3,1) 0.62s both; }
        .swiper-slide-active .slide-meta { animation: sUp 0.45s cubic-bezier(0.16,1,0.3,1) 0.70s both; }
        .swiper-slide-active .slide-btns { animation: sUp 0.45s cubic-bezier(0.16,1,0.3,1) 0.80s both; }

        /* Price box */
        .slide-price {
          opacity: 0;
          transform: translateX(22px);
        }
        .swiper-slide-active .slide-price {
          animation: sLeft 0.5s cubic-bezier(0.16,1,0.3,1) 0.65s both;
        }

        @keyframes sUp  { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0); } }
        @keyframes sLeft { from { opacity:0; transform:translateX(22px); } to { opacity:1; transform:translateX(0); } }

        /* Swiper pagination dots */
        .travel-swiper .swiper-pagination {
          bottom: 28px !important;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .travel-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          border-radius: 4px;
          background: rgba(255,255,255,0.30);
          opacity: 1;
          margin: 0 !important;
          transition: all 0.38s cubic-bezier(0.16,1,0.3,1);
        }
        .travel-swiper .swiper-pagination-bullet-active {
          width: 32px;
          background: #fff;
        }

        /* Swiper nav arrows */
     
        .travel-swiper .swiper-button-prev { left: 20px; display: none !important;
}
        .travel-swiper .swiper-button-next { right: 20px; display: none !important;
}
        .travel-swiper .swiper-button-prev:hover,
        .travel-swiper .swiper-button-next:hover {
          background: rgba(230,57,70,0.75);
          border-color: #1D64EC;
          transform: translateY(-50%) scale(1.09);
        }
        .travel-swiper .swiper-button-prev::after,
        .travel-swiper .swiper-button-next::after {
          font-size: 16px;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .travel-swiper .swiper-button-prev,
          .travel-swiper .swiper-button-next { width:40px; height:40px; }
          .travel-swiper .swiper-button-prev { left: 10px; }
          .travel-swiper .swiper-button-next { right: 10px; }
        }
        @media (max-width: 480px) {
          .travel-swiper .swiper-button-prev { left: 8px; }
          .travel-swiper .swiper-button-next { right: 8px; }
        }
      `}</style>

            {/* Root — full-bleed */}
            <div
                style={{
                    width: '100vw',
                    position: 'relative',
                    left: '50%',
                    right: '50%',
                    marginLeft: '-50vw',
                    marginRight: '-50vw',
                    overflow: 'hidden',
                    fontFamily: "'DM Sans', sans-serif",
                }}
            >
                {/* Google Fonts */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />

                {/* Slider wrapper */}
                <div
                    className="relative overflow-hidden bg-[#111] select-none"
                    style={{
                        height: '100vh',
                        minHeight: '560px',
                        maxHeight: '800px',
                    }}
                >
                    <Swiper
                        className="travel-swiper"
                        modules={[Autoplay, Pagination]}
                        navigation={false}
                        pagination={{ clickable: true }}
                        autoplay={{ delay: DELAY, disableOnInteraction: false, pauseOnMouseEnter: false }}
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
                                {/* Background image */}
                                <div
                                    className="slide-bg"
                                    style={{ backgroundImage: `url('${slide.image}')` }}
                                />

                                {/* Overlay */}
                                <div
                                    className="absolute inset-0 z-[1]"
                                    style={{
                                        background:
                                            'linear-gradient(110deg,rgba(0,0,0,.80) 0%,rgba(0,0,0,.40) 55%,rgba(0,0,0,.08) 100%)',
                                    }}
                                />

                                {/* Blue side bar */}
                                <div className="slide-bar" />

                                {/* Content */}
                                <div
                                    className="absolute z-[3]"
                                    style={{
                                        left: '70px',
                                        bottom: '100px',
                                        maxWidth: '560px',
                                    }}
                                >
                                    {/* Tag */}
                                    <div
                                        className="slide-tag inline-block text-white text-[10px] font-bold tracking-[3px] uppercase mb-[14px] rounded-[2px] px-[14px] py-[5px]"
                                        style={{ background: '#1D64EC' }}
                                    >
                                        {slide.tag}
                                    </div>

                                    {/* Eyebrow */}
                                    <div
                                        className="slide-eye text-[10px] font-semibold tracking-[4px] uppercase mb-2"
                                        style={{ color: '#f4c430' }}
                                    >
                                        {slide.eyebrow}
                                    </div>

                                    {/* Title */}
                                    <div
                                        className="slide-title text-white leading-[1.0] mb-[14px]"
                                        style={{
                                            fontFamily: "'DM Sans', sans-serif",
                                            fontSize: 'clamp(40px, 5.5vw, 70px)',
                                            fontWeight: 900,
                                            textShadow: '0 2px 16px rgba(0,0,0,.4)',
                                        }}
                                    >
                                        {slide.title[0]}
                                        <br />
                                        {slide.title[1]}
                                    </div>

                                    {/* Subtitle */}
                                    <div
                                        className="slide-sub text-[15px] mb-[18px]"
                                        style={{ color: 'rgba(255,255,255,.82)' }}
                                    >
                                        {slide.subtitle}
                                    </div>

                                    {/* Meta pills */}
                                    <div className="slide-meta flex flex-wrap gap-x-[14px] gap-y-[7px] mb-[28px]">
                                        {slide.meta.map((m, i) => (
                                            <span
                                                key={i}
                                                className="text-[12px] px-[12px] py-[4px] rounded-[20px]"
                                                style={{
                                                    color: 'rgba(255,255,255,.88)',
                                                    background: 'rgba(255,255,255,.10)',
                                                    border: '1px solid rgba(255,255,255,.18)',
                                                }}
                                            >
                                                {m}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Buttons */}
                                    <div className="slide-btns flex gap-3">
                                        <button
                                            className="text-white text-[14px] font-bold rounded-[4px] px-[30px] py-[14px] border-none cursor-pointer"
                                            style={{ background: '#1D64EC', fontFamily: "'DM Sans', sans-serif" }}
                                        >
                                            Book Now
                                        </button>
                                        <button
                                            className="bg-transparent text-white text-[14px] font-semibold rounded-[4px] px-[24px] py-[12px] cursor-pointer"
                                            style={{
                                                border: '2px solid rgba(255,255,255,.55)',
                                                fontFamily: "'DM Sans', sans-serif",
                                            }}
                                        >
                                            View Details →
                                        </button>
                                    </div>
                                </div>

                                {/* Price box */}
                                <div
                                    className="slide-price absolute z-[3] rounded-[12px] text-center"
                                    style={{
                                        right: '70px',
                                        bottom: '100px',
                                        background: 'rgba(0,0,0,.52)',
                                        border: '1px solid rgba(255,255,255,.18)',
                                        padding: '20px 26px',
                                        minWidth: '155px',
                                    }}
                                >
                                    <div
                                        className="text-[9px] tracking-[2px] uppercase mb-1"
                                        style={{ color: 'rgba(255,255,255,.55)' }}
                                    >
                                        Starting From
                                    </div>
                                    <div
                                        className="leading-[1.1]"
                                        style={{
                                            fontFamily: "'Playfair Display', serif",
                                            fontSize: '34px',
                                            fontWeight: 900,
                                            color: '#f4c430',
                                        }}
                                    >
                                        {slide.price}
                                    </div>
                                    <div
                                        className="text-[9px] mt-[2px]"
                                        style={{ color: 'rgba(255,255,255,.5)' }}
                                    >
                                        per person
                                    </div>
                                    <div
                                        className="inline-block text-white text-[9px] font-bold tracking-[1.5px] uppercase px-[10px] py-[3px] rounded-[20px] mt-[9px]"
                                        style={{ background: '#1D64EC' }}
                                    >
                                        {slide.badge}
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Slide counter — top right */}
                    <div
                        className="absolute top-9 z-10 flex items-center gap-[5px]"
                        style={{ right: '70px', color: 'rgba(255,255,255,.45)', fontSize: '12px', letterSpacing: '1px' }}
                    >
                        <span
                            ref={counterRef}
                            style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: '28px',
                                fontWeight: 900,
                                color: '#fff',
                            }}
                        >
                            01
                        </span>
                        <span>/</span>
                        <span>05</span>
                    </div>

                    {/* Progress bar */}
                    <div
                        className="absolute bottom-0 left-0 w-full z-20"
                        style={{ height: '4px', background: 'rgba(255,255,255,.08)' }}
                    >
                        <div
                            ref={progressBarRef}
                            style={{
                                height: '100%',
                                width: '0%',
                                background: '#1D64EC',
                            }}
                        />
                    </div>
                </div>

                {/* Responsive overrides via Tailwind media utilities on a wrapper div would need JIT;
            using a style tag is cleaner for the complex breakpoints from the original */}
                <style>{`
          @media (max-width: 1024px) {
            .slide-content-left { left: 44px !important; bottom: 90px !important; }
            .slide-price { right: 44px !important; bottom: 90px !important; }
          }
          @media (max-width: 768px) {
            .travel-swiper { height: 90vw; min-height: 420px; max-height: 600px; }
          }
          @media (max-width: 480px) {
            .slide-price { display: none !important; }
            .slide-meta  { display: none !important; }
          }
        `}</style>
            </div>
        </>
    );
}