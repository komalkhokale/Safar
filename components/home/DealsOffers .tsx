"use client";

import Image from "next/image";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Category = "all" | "flight" | "hotel" | "train" | "cabs";

interface DealsOffersProps {
  defaultCategory?: Category;
}

interface Offer {
  id: number;
  category: Exclude<Category, "all">;
  tag: string;
  image: string;
  title: string;
  description: string;
  route: string;
  location: string;
  cta: string;
  bank: string;
  bankColor: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const OFFERS: Offer[] = [
  {
    id: 1,
    category: "flight",
    tag: "WEEKEND",
    title: "Discover New Horizons",
    description:
      "Explore top destinations with exclusive flight deals and discounts.",
    route: "Mumbai to Delhi",
    location: "New Delhi",
    cta: "View Flight Deal",
    image: "/media/home/offer/flight1.jpg",
    bank: "HDFC Bank",
    bankColor: "#004C8F",
  },
  {
    id: 2,
    category: "flight",
    tag: "SALE",
    title: "Convenient Flights",
    description:
      "Book flights easily with the best airline offers across India.",
    route: "Bangalore to Mumbai",
    location: "Maharashtra",
    cta: "Book Now",
    image: "/media/home/offer/flight2.jpg",
    bank: "SBI Card",
    bankColor: "#1B3E8C",
  },
  {
    id: 3,
    category: "flight",
    tag: "LIMITED",
    title: "International Getaway",
    description: "Grab limited-time fares on popular international routes.",
    route: "Delhi to Dubai",
    location: "UAE",
    cta: "Grab Deal",
    image: "/media/home/offer/flight3.jpg",
    bank: "Axis Bank",
    bankColor: "#CC0000",
  },
  {
    id: 15,
    category: "flight",
    tag: "WEEKEND",
    title: "Discover New Horizons",
    description:
      "Explore top destinations with exclusive flight deals and discounts.",
    route: "Mumbai to Delhi",
    location: "New Delhi",
    cta: "View Flight Deal",
    image: "/media/home/offer/flight1.jpg",
    bank: "HDFC Bank",
    bankColor: "#004C8F",
  },

  {
    id: 4,
    category: "hotel",
    tag: "LUXURY",
    title: "Luxury Hotel Deals",
    description: "Enjoy premium stays at discounted prices across top hotels.",
    route: "Mumbai Hotels",
    location: "Maharashtra",
    cta: "View Hotel",
    image: "/media/home/offer/hotel1.jpg",
    bank: "HDFC Bank",
    bankColor: "#004C8F",
  },
  {
    id: 5,
    category: "hotel",
    tag: "WEEKEND",
    title: "Hill Station Retreat",
    description:
      "Relax at scenic hill station properties with special weekend rates.",
    route: "Manali Stays",
    location: "Himachal Pradesh",
    cta: "Book Stay",
    image: "/media/home/offer/hotel2.jpg",
    bank: "SBI Card",
    bankColor: "#1B3E8C",
  },
  {
    id: 6,
    category: "hotel",
    tag: "DEAL",
    title: "Beach Resort Offer",
    description: "Unwind at Goa's finest beach resorts at unbeatable prices.",
    route: "Goa Resorts",
    location: "Goa",
    cta: "Grab Deal",
    image: "/media/home/offer/hotel3.jpg",
    bank: "Axis Bank",
    bankColor: "#CC0000",
  },
  {
    id: 14,
    category: "hotel",
    tag: "DEAL",
    title: "Beach Resort Offer",
    description: "Unwind at Goa's finest beach resorts at unbeatable prices.",
    route: "Goa Resorts",
    location: "Goa",
    cta: "Grab Deal",
    image: "/media/home/offer/hotel3.jpg",
    bank: "Axis Bank",
    bankColor: "#CC0000",
  },

  {
    id: 7,
    category: "train",
    tag: "WEEKEND",
    title: "Weekend Beach Train Deal",
    description:
      "Short-break fares and seat offers for coastal weekend routes.",
    route: "Mumbai to Goa",
    location: "Goa",
    cta: "View Weekend Deal",
    image: "/media/home/offer/train1.jpg",
    bank: "HDFC Bank",
    bankColor: "#004C8F",
  },
  {
    id: 8,
    category: "train",
    tag: "WEEKEND",
    title: "Hill Weekend Rail Saver",
    description:
      "Get special fares for quick mountain breaks and weekend departures.",
    route: "Mettupalayam to Ooty",
    location: "Tamil Nadu",
    cta: "Check Seats",
    image: "/media/home/offer/train2.jpg",
    bank: "SBI Card",
    bankColor: "#1B3E8C",
  },
  {
    id: 9,
    category: "train",
    tag: "WEEKEND",
    title: "Konkan Weekend Escape",
    description: "Special weekend seats with coastal views and lower fares.",
    route: "Ratnagiri to Madgaon",
    location: "Konkan Coast",
    cta: "Grab Weekend Deal",
    image: "/media/home/offer/train3.jpg",
    bank: "Axis Bank",
    bankColor: "#CC0000",
  },
  {
    id: 13,
    category: "train",
    tag: "WEEKEND",
    title: "Konkan Weekend Escape",
    description: "Special weekend seats with coastal views and lower fares.",
    route: "Ratnagiri to Madgaon",
    location: "Konkan Coast",
    cta: "Grab Weekend Deal",
    image: "/media/home/offer/train3.jpg",
    bank: "Axis Bank",
    bankColor: "#CC0000",
  },

  {
    id: 10,
    category: "cabs",
    tag: "FIRST RIDE",
    title: "First Ride Savings",
    description:
      "Get extra savings on your first cab booking with partner banks.",
    route: "Airport Pickup",
    location: "All Cities",
    cta: "Book Cab",
    image: "/media/home/offer/cab1.jpg",
    bank: "HDFC Bank",
    bankColor: "#004C8F",
  },
  {
    id: 11,
    category: "cabs",
    tag: "WEEKEND",
    title: "Weekend Ride Special",
    description: "Flat discount on weekend rides across top metro cities.",
    route: "City Rides",
    location: "Mumbai",
    cta: "Grab Offer",
    image: "/media/home/offer/cab2.jpg",
    bank: "SBI Card",
    bankColor: "#1B3E8C",
  },
  {
    id: 12,
    category: "cabs",
    tag: "DEAL",
    title: "Outstation Cab Offer",
    description: "Comfortable outstation rides at exclusive discounted fares.",
    route: "Mumbai to Pune",
    location: "Maharashtra",
    cta: "Book Now",
    image: "/media/home/offer/cab3.jpg",
    bank: "Axis Bank",
    bankColor: "#CC0000",
  },

  {
    id: 13,
    category: "cabs",
    tag: "DEAL",
    title: "Outstation Cab Offer",
    description: "Comfortable outstation rides at exclusive discounted fares.",
    route: "Mumbai to Pune",
    location: "Maharashtra",
    cta: "Book Now",
    image: "/media/home/offer/cab3.jpg",
    bank: "Axis Bank",
    bankColor: "#CC0000",
  },
];

const TABS: { key: Category; label: string }[] = [
  { key: "all", label: "All Offers" },
  { key: "flight", label: "Flights" },
  { key: "hotel", label: "Hotels" },
  { key: "train", label: "Trains" },
  { key: "cabs", label: "Cabs" },
];

// ─── Offer Card ───────────────────────────────────────────────────────────────
function OfferCard({ offer }: { offer: Offer }) {
  return (
    <div className="w-[272px] flex-shrink-0 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-200 overflow-hidden">
      <div className="relative w-full h-[150px] bg-gray-100 overflow-hidden">
        <Image
          src={offer.image}
          alt={offer.title}
          fill
           sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold tracking-widest text-blue-600">
            {offer.tag}
          </span>

          <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-md px-2 py-0.5">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: offer.bankColor }}
            />
            <span className="text-[10px] font-semibold text-gray-700">
              {offer.bank}
            </span>
          </div>
        </div>

        <h3 className="text-[15px] font-semibold text-gray-900 leading-snug mb-1.5">
          {offer.title}
        </h3>

        <p className="text-[12px] text-gray-500 leading-relaxed mb-3 line-clamp-2">
          {offer.description}
        </p>

        <div className="flex items-center gap-2 flex-wrap mb-3">
          <span className="text-[11px] text-blue-600 border border-blue-100 bg-blue-50 rounded-full px-3 py-1 font-medium">
            {offer.route}
          </span>

          <span className="flex items-center gap-1 text-[11px] text-gray-400">
            <MapPin size={11} />
            {offer.location}
          </span>
        </div>

        <button className="w-full py-2.5 rounded-xl border-2 border-blue-100 bg-blue-50 text-blue-600 text-[12px] font-semibold hover:bg-blue-100 transition-colors">
          {offer.cta}
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function DealsOffers({
  defaultCategory = "all",
}: DealsOffersProps) {
  const [active, setActive] = useState<Category>(defaultCategory);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActive(defaultCategory);
  }, [defaultCategory]);

  // Reset scroll position when tab changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
    checkScrollState();
  }, [active]);

  const checkScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 300 : -300, behavior: "smooth" });
  };

  const filtered =
    active === "all" ? OFFERS : OFFERS.filter((o) => o.category === active);

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-10">
      <h2 className="section-heading text-xl font-semibold text-gray-900 mb-5">
        Deals & Offers
      </h2>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 no-scrollbar">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              active === tab.key
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Slider with arrows */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center transition-all
            ${canScrollLeft
              ? "hover:bg-blue-600 hover:text-white hover:border-blue-600 text-gray-700 cursor-pointer"
              : "opacity-30 cursor-default"
            }`}
          aria-label="Scroll left"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Scrollable track */}
        <div
          ref={scrollRef}
          onScroll={checkScrollState}
          className="overflow-x-auto pb-3 no-scrollbar"
        >
          <div className="flex gap-4" style={{ width: "max-content" }}>
            {filtered.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center transition-all
            ${canScrollRight
              ? "hover:bg-blue-600 hover:text-white hover:border-blue-600 text-gray-700 cursor-pointer"
              : "opacity-30 cursor-default"
            }`}
          aria-label="Scroll right"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
