"use client";

import Image from "next/image";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getTravelDeals } from "@/src/api";

type Category = "all" | "flight" | "hotel" | "train" | "cabs";

interface DealsOffersProps {
  defaultCategory?: Category;
}

interface Offer {
  id: number | string;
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
  from?: string;
  to?: string;
  destination?: string;
}

const TABS: { key: Category; label: string }[] = [
  { key: "all", label: "All Offers" },
  { key: "flight", label: "Flights" },
  { key: "hotel", label: "Hotels" },
  { key: "train", label: "Trains" },
  { key: "cabs", label: "Cabs" },
];

function parseRoute(route: string) {
  const [from = "", to = ""] = route.split(/\s+to\s+/i);
  return { from: from.trim(), to: to.trim() };
}

function buildOfferHref(offer: Offer) {
  const parsedRoute = parseRoute(offer.route);
  const from = offer.from ?? parsedRoute.from;
  const to = offer.to ?? parsedRoute.to;

  if (offer.category === "hotel") {
    const destination = offer.destination ?? parsedRoute.from;
    return `/hotels/search?${new URLSearchParams({ destination }).toString()}`;
  }

  if (offer.category === "flight") {
    return `/flights/search?${new URLSearchParams({ from, to }).toString()}`;
  }

  if (offer.category === "train") {
    return `/trains/search?${new URLSearchParams({ from, to }).toString()}`;
  }

  return `/cabs/search?${new URLSearchParams({ from, to }).toString()}`;
}

function OfferCard({ offer }: { offer: Offer }) {
  const router = useRouter();
  const href = buildOfferHref(offer);

  const openOffer = () => {
    router.push(href);
  };

  return (
    <div
      onClick={openOffer}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openOffer();
        }
      }}
      role="link"
      tabIndex={0}
      className="w-[272px] flex-shrink-0 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-200 overflow-hidden"
    >
      <div className="relative w-full h-[150px] bg-gray-100 overflow-hidden">
        <Image
          src={offer.image}
          alt={offer.title}
          fill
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

        <button type="button" className="w-full py-2.5 rounded-xl border-2 border-blue-100 bg-blue-50 text-blue-600 text-[12px] font-semibold hover:bg-blue-100 transition-colors">
          {offer.cta}
        </button>
      </div>
    </div>
  );
}

export default function DealsOffers({
  defaultCategory = "all",
}: DealsOffersProps) {
  const [active, setActive] = useState<Category>(defaultCategory);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let activeRequest = true;

    async function loadOffers() {
      try {
        const data = await getTravelDeals<Offer[]>();
        if (activeRequest) {
          setOffers(Array.isArray(data) ? data : []);
        }
      } catch {
        if (activeRequest) {
          setOffers([]);
        }
      }
    }

    void loadOffers();

    return () => {
      activeRequest = false;
    };
  }, []);

  function checkScrollState() {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
    requestAnimationFrame(checkScrollState);
  }, [active, offers.length]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 300 : -300, behavior: "smooth" });
  };

  const filtered =
    active === "all" ? offers : offers.filter((o) => o.category === active);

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
            {filtered.map((offer, index) => (
              <OfferCard key={`${offer.category}-${offer.id}-${index}`} offer={offer} />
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
