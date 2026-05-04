'use client';

import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';

// ─── Types ────────────────────────────────────────────────────────────────────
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

// ─── Data ────────────────────────────────────────────────────────────────────
const slides: Slide[] = [
  {
    id: 0,
    tag: '⭐ Best Seller',
    eyebrow: 'India — Himalayas',
    title: ['Kashmir', 'Paradise'],
    subtitle: 'Dal Lake • Gulmarg • Pahalgam • Sonamarg',
    meta: ['📅 7 Nights / 8 Days', '✈️ Delhi Departure', '⭐ 4.8 Rating', '🏨 4⭐ Hotels'],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1600&q=85&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=85&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=85&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=85&fit=crop',
    price: '₹89,999',
    badge: 'Luxury Package',
  },
];

const DELAY = 5500;
function pad(n: number) { return n < 10 ? '0' + n : '' + n; }

// ─── Component ────────────────────────────────────────────────────────────────
export default function TravelSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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

  function handleSlideChange(swiper: SwiperType) {
    setActiveIndex(swiper.realIndex);
    resetProgress();
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;900&display=swap');

        .ts-root {
          font-family: 'DM Sans', sans-serif;
          width: 100%;
          padding: 0 24px;
          box-sizing: border-box;
          margin-top:1rem;
        }

        /* ── Center wrapper with max-width ── */
        .ts-wrapper {
          max-width: 1400px;
          width: 100%;   
          margin: 0 auto;
        }
  
        /* ── Rounded card wrapper ── */
        .ts-card {
          border-radius: 24px;
          overflow: hidden;
          background: #0d1117;
          box-shadow: 0 20px 60px rgba(0,0,0,.35);
          width: 100%;
        }

        /* ── Swiper ── */
        .ts-swiper { width: 100%; }
        .ts-swiper .swiper-slide { position: relative; }
        .ts-swiper .swiper-pagination,
        .ts-swiper .swiper-button-prev,
        .ts-swiper .swiper-button-next { display: none !important; }

        /* ── Slide layout: image fills entire slide ── */
        .ts-slide {
          position: relative;
          height: 420px;
          overflow: hidden;
        }

        /* Background image with subtle zoom on active */
        .ts-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transform: scale(1.06);
          transition: transform 7s ease;
          z-index: 0;
        }
        .ts-swiper .swiper-slide-active .ts-bg { transform: scale(1); }

        /* Dark overlay — stronger on left */
        .ts-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            100deg,
            rgba(0,0,0,.80) 0%,
            rgba(0,0,0,.50) 45%,
            rgba(0,0,0,.08) 100%
          );
        }

        /* Content over image */
        .ts-content {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          align-items: flex-end;
          padding: 0 48px 40px;
        }

        /* ── Animations ── */
        .ts-tag, .ts-eyebrow, .ts-title, .ts-subtitle, .ts-meta, .ts-btns {
          opacity: 0;
          transform: translateY(18px);
        }
        .ts-price { opacity: 0; transform: translateY(-8px); }

        .ts-swiper .swiper-slide-active .ts-tag      { animation: tsUp .50s cubic-bezier(.16,1,.3,1) .28s both; }
        .ts-swiper .swiper-slide-active .ts-eyebrow  { animation: tsUp .45s cubic-bezier(.16,1,.3,1) .36s both; }
        .ts-swiper .swiper-slide-active .ts-title    { animation: tsUp .55s cubic-bezier(.16,1,.3,1) .44s both; }
        .ts-swiper .swiper-slide-active .ts-subtitle { animation: tsUp .45s cubic-bezier(.16,1,.3,1) .52s both; }
        .ts-swiper .swiper-slide-active .ts-meta     { animation: tsUp .45s cubic-bezier(.16,1,.3,1) .60s both; }
        .ts-swiper .swiper-slide-active .ts-btns     { animation: tsUp .45s cubic-bezier(.16,1,.3,1) .68s both; }
        .ts-swiper .swiper-slide-active .ts-price    { animation: tsFade .48s cubic-bezier(.16,1,.3,1) .50s both; }

        @keyframes tsUp   { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        @keyframes tsFade { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }

        /* ── Tag pill ── */
        .ts-tag {
          display: inline-block;
          padding: 5px 14px;
          border-radius: 100px;
          background: rgba(29,100,236,.22);
          border: 1px solid rgba(29,100,236,.45);
          font-size: 10px; font-weight: 700;
          letter-spacing: 1.8px; text-transform: uppercase;
          color: #6ea8fe; margin-bottom: 12px; width: fit-content;
        }

        .ts-eyebrow {
          font-size: 10px; font-weight: 600;
          letter-spacing: 4px; text-transform: uppercase;
          color: #f4c430; margin-bottom: 6px;
        }

        .ts-title {
          font-size: clamp(38px, 5vw, 68px);
          font-weight: 900; color: #fff;
          line-height: 0.92; letter-spacing: -2px; margin-bottom: 12px;
        }

        .ts-subtitle { font-size: 13px; color: rgba(255,255,255,.52); margin-bottom: 18px; }

        .ts-meta { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 22px; }
        .ts-meta-pill {
          padding: 5px 12px; border-radius: 8px;
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.12);
          font-size: 11px; font-weight: 500; color: rgba(255,255,255,.75);
        }

        .ts-btns { display: flex; gap: 10px; flex-wrap: wrap; }
        .ts-btn-primary {
          padding: 12px 26px; border-radius: 10px; border: none;
          background: #1D64EC; font-size: 13px; font-weight: 700;
          color: #fff; cursor: pointer;
          box-shadow: 0 6px 20px rgba(29,100,236,.4);
          transition: transform .18s, box-shadow .18s;
        }
        .ts-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(29,100,236,.55); }
        .ts-btn-primary:active { transform: scale(.97); }

        .ts-btn-ghost {
          padding: 11px 20px; border-radius: 10px;
          border: 1.5px solid rgba(255,255,255,.25);
          background: transparent; font-size: 13px; font-weight: 600;
          color: rgba(255,255,255,.82); cursor: pointer;
          transition: border-color .18s, color .18s, transform .18s;
        }
        .ts-btn-ghost:hover { border-color: rgba(255,255,255,.55); color: #fff; transform: translateY(-2px); }
        .ts-btn-ghost:active { transform: scale(.97); }

        /* ── Price card — top right ── */
        .ts-price {
          position: absolute;
          top: 20px; right: 20px; z-index: 3;
          background: rgba(8,10,20,.78);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 14px;
          padding: 14px 20px;
          text-align: center; min-width: 140px;
        }
        .ts-price-label  { font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,.4); margin-bottom: 4px; }
        .ts-price-amount { font-size: 28px; font-weight: 900; color: #f4c430; line-height: 1; }
        .ts-price-person { font-size: 9px; color: rgba(255,255,255,.34); margin-top: 3px; }
        .ts-price-badge  {
          display: inline-block; margin-top: 8px;
          padding: 3px 10px; border-radius: 20px;
          background: #1D64EC;
          font-size: 9px; font-weight: 700;
          letter-spacing: 1px; text-transform: uppercase; color: #fff;
        }

        /* ══ BOTTOM BAR — Jio style ══ */
        .ts-bottom {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 14px 24px;
          background: rgba(255,255,255,.03);
          border-top: 1px solid rgba(255,255,255,.07);
          position: relative;
          gap: 14px;
        }

        /* Dots */
        .ts-dots { display: flex; gap: 5px; align-items: center; }
        .ts-dot {
          height: 6px; width: 6px; border-radius: 3px;
          background: rgba(255,255,255,.20);
          cursor: pointer; border: none; padding: 0;
          transition: width .35s cubic-bezier(.16,1,.3,1), background .35s;
        }
        .ts-dot-active { width: 26px !important; background: #1D64EC !important; }

        /* Counter */
        .ts-counter {
          font-size: 12px; color: rgba(255,255,255,.35);
          letter-spacing: 1px; min-width: 48px;
          text-align: center; white-space: nowrap;
        }
        .ts-counter-num { font-size: 18px; font-weight: 900; color: #fff; }

        /* Arrow buttons */
        .ts-arrow {
          width: 38px; height: 38px; border-radius: 100px;
          border: 1.5px solid rgba(255,255,255,.18);
          background: rgba(255,255,255,.05);
          color: rgba(255,255,255,.70);
          font-size: 18px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: background .18s, border-color .18s, transform .18s, color .18s;
          flex-shrink: 0; line-height: 1; user-select: none;
        }
        .ts-arrow:hover  { background: #1D64EC; border-color: #1D64EC; color: #fff; transform: scale(1.06); }
        .ts-arrow:active { transform: scale(.93); }

        /* Progress bar */
        .ts-progress-track {
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 3px; background: rgba(255,255,255,.06);
        }
        .ts-progress-fill { height: 100%; background: #1D64EC; }

        /* ═══ RESPONSIVE ═══ */
        @media (max-width: 1024px) {
          .ts-slide { height: 380px; }
          .ts-content { padding: 0 36px 36px; }
        }

        @media (max-width: 768px) {
          .ts-root { padding: 0 16px; }
          .ts-card { border-radius: 16px; }
          .ts-slide { height: 360px; }
          .ts-content { padding: 0 24px 30px; }
          .ts-title { letter-spacing: -1px; }
          .ts-meta { display: none; }
          .ts-price { top: 14px; right: 14px; padding: 10px 14px; min-width: 116px; }
          .ts-price-amount { font-size: 22px; }
          .ts-bottom { padding: 12px 20px; }
        }

        @media (max-width: 480px) {
          .ts-card { border-radius: 12px; }
          .ts-slide { height: 85vw; min-height: 300px; }
          .ts-content { padding: 0 16px 24px; }
          .ts-tag { font-size: 9px; padding: 4px 10px; margin-bottom: 8px; }
          .ts-eyebrow { font-size: 9px; letter-spacing: 3px; }
          .ts-title { font-size: clamp(28px, 9vw, 42px); margin-bottom: 8px; }
          .ts-subtitle { font-size: 11px; margin-bottom: 12px; }
          .ts-btn-primary { padding: 10px 18px; font-size: 12px; }
          .ts-btn-ghost { padding: 9px 13px; font-size: 12px; }
          .ts-price { display: none; }
          .ts-bottom { padding: 10px 16px; }
          .ts-counter-num { font-size: 15px; }
          .ts-dot-active { width: 20px !important; }
          .ts-arrow { width: 34px; height: 34px; font-size: 16px; }
        }

        @media (max-width: 360px) {
          .ts-btns { flex-direction: column; gap: 6px; }
          .ts-btn-primary, .ts-btn-ghost { width: 100%; text-align: center; }
        }
      `}</style>

      <div className="ts-root">
        <div className="ts-wrapper">
        <div className="ts-card">

          {/* ── Slides ── */}
          <Swiper
            className="ts-swiper"
            modules={[Autoplay]}
            autoplay={{ delay: DELAY, disableOnInteraction: false }}
            speed={820}
            loop
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setActiveIndex(swiper.realIndex);
              resetProgress();
            }}
            onSlideChange={handleSlideChange}
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="ts-slide">
                  {/* Background image */}
                  <div className="ts-bg" style={{ backgroundImage: `url('${slide.image}')` }} />
                  {/* Overlay */}
                  <div className="ts-overlay" />

                  {/* Price — top right */}
                  <div className="ts-price">
                    <div className="ts-price-label">Starting From</div>
                    <div className="ts-price-amount">{slide.price}</div>
                    <div className="ts-price-person">per person</div>
                    <div className="ts-price-badge">{slide.badge}</div>
                  </div>

                  {/* Text — bottom left */}
                  <div className="ts-content">
                    <div style={{ maxWidth: '520px' }}>
                      <div className="ts-tag">{slide.tag}</div>
                      <div className="ts-eyebrow">{slide.eyebrow}</div>
                      <div className="ts-title">
                        {slide.title[0]}<br />{slide.title[1]}
                      </div>
                      <div className="ts-subtitle">{slide.subtitle}</div>
                      <div className="ts-meta">
                        {slide.meta.map((m, i) => (
                          <span key={i} className="ts-meta-pill">{m}</span>
                        ))}
                      </div>
                      <div className="ts-btns">
                        <button className="ts-btn-primary">Book Now</button>
                        <button className="ts-btn-ghost">View Details →</button>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* ══ BOTTOM BAR ══ */}
          <div className="ts-bottom">

            {/* Dots */}
            <div className="ts-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`ts-dot${i === activeIndex ? ' ts-dot-active' : ''}`}
                  onClick={() => swiperRef.current?.slideToLoop(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Counter */}
            <div className="ts-counter">
              <span className="ts-counter-num">{pad(activeIndex + 1)}</span>
              {' / '}{pad(slides.length)}
            </div>

            {/* Arrows */}
            <button
              className="ts-arrow"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous"
            >‹</button>
            <button
              className="ts-arrow"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next"
            >›</button>

            {/* Progress bar */}
            <div className="ts-progress-track">
              <div ref={progressBarRef} className="ts-progress-fill" style={{ width: '0%' }} />
            </div>
          </div>

        </div>
        </div>
      </div>
    </>
  );
}