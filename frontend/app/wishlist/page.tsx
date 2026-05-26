"use client";

import { useMemo, useState } from "react";
import {
  Heart,
  MapPin,
  Star,
  Calendar,
  Search,
  ChevronDown,
  ArrowUpRight,
  Plane,
} from "lucide-react";

const wishlistTrips = [
  {
    id: 1,
    title: "Goa Beach Vacation",
    location: "Goa, India",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    rating: 4.8,
    reviews: "2.1k",
    price: "₹18,499",
    oldPrice: "₹24,999",
    days: "4D / 3N",
    type: "Flight + Hotel",
    category: "flight",
    tag: "Beach",
  },
  {
    id: 2,
    title: "Dubai Luxury Escape",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    rating: 4.9,
    reviews: "4.3k",
    price: "₹74,999",
    oldPrice: "₹89,999",
    days: "6D / 5N",
    type: "Holiday Package",
    category: "package",
    tag: "Luxury",
  },
  {
    id: 3,
    title: "Manali Adventure Trip",
    location: "Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    rating: 4.7,
    reviews: "1.4k",
    price: "₹12,999",
    oldPrice: "₹17,499",
    days: "5D / 4N",
    type: "Train + Hotel",
    category: "hotel",
    tag: "Adventure",
  },
  {
    id: 4,
    title: "Maldives Honeymoon",
    location: "Maldives",
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd",
    rating: 4.9,
    reviews: "6.2k",
    price: "₹1,24,999",
    oldPrice: "₹1,54,999",
    days: "7D / 6N",
    type: "Luxury Package",
    category: "package",
    tag: "Romantic",
  },
  {
    id: 5,
    title: "Singapore Airlines Deal",
    location: "Singapore",
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60",
    rating: 4.6,
    reviews: "2.9k",
    price: "₹42,999",
    oldPrice: "₹56,999",
    days: "5D / 4N",
    type: "Flight Deal",
    category: "flight",
    tag: "City",
  },
  {
    id: 6,
    title: "Shimla Mountain Stay",
    location: "Shimla",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    rating: 4.5,
    reviews: "1.1k",
    price: "₹9,499",
    oldPrice: "₹13,999",
    days: "3D / 2N",
    type: "Hotel Stay",
    category: "hotel",
    tag: "Mountains",
  },
  {
    id: 7,
    title: "Mumbai to Bangkok",
    location: "Bangkok, Thailand",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365",
    rating: 4.7,
    reviews: "3.2k",
    price: "₹22,499",
    oldPrice: "₹31,000",
    days: "Direct Flight",
    type: "Flight",
    category: "flight",
    tag: "International",
  },
  {
    id: 8,
    title: "Delhi to London",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
    rating: 4.8,
    reviews: "5.1k",
    price: "₹58,999",
    oldPrice: "₹74,000",
    days: "1 Stop",
    type: "Flight",
    category: "flight",
    tag: "Europe",
  },
  {
    id: 9,
    title: "Bangalore to Bali",
    location: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
    rating: 4.6,
    reviews: "2.7k",
    price: "₹28,999",
    oldPrice: "₹39,500",
    days: "1 Stop",
    type: "Flight",
    category: "flight",
    tag: "Tropical",
  },
];

type WishlistTrip = (typeof wishlistTrips)[number];

function TripCard({ trip }: { trip: WishlistTrip }) {
  return (
    <div className="trip-card">
      {/* IMAGE */}
      <div className="card-img-wrap">
        <img src={`${trip.image}?w=600&q=80`} alt={trip.title} />
        <div className="card-img-overlay" />

        <span className="card-tag">{trip.tag}</span>

        <button className="card-heart">
          <Heart size={15} fill="#ef4444" color="#ef4444" />
        </button>

        <div className="card-img-bottom">
          <p className="card-title">{trip.title}</p>
          <div className="card-loc">
            <MapPin size={13} />
            {trip.location}
          </div>
          <span className="card-rating">
            <Star size={11} fill="#fbbf24" color="#fbbf24" />
            {trip.rating}
            <span className="card-rating-reviews">({trip.reviews})</span>
          </span>
        </div>
      </div>

      {/* BODY */}
      <div className="card-body">
        <div className="card-meta-row">
          <span className="card-type-pill">{trip.type}</span>
          <span className="card-duration">
            <Calendar size={12} />
            {trip.days}
          </span>
        </div>

        <div className="card-price-section">
          <div className="card-price-label">Starting from</div>
          <div className="card-price-main">
            <span className="card-price">{trip.price}</span>
            <span className="card-old-price">{trip.oldPrice}</span>
          </div>
        </div>

        <button className="card-book-btn">
          Book Now
          <ArrowUpRight size={15} />
        </button>
      </div>
    </div>
  );
}

export default function WishlistPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredTrips = useMemo(() => {
    let trips = wishlistTrips;
    if (selectedFilter !== "all") {
      trips = trips.filter((trip) => trip.category === selectedFilter);
    }
    if (search.trim()) {
      trips = trips.filter(
        (trip) =>
          trip.title.toLowerCase().includes(search.toLowerCase()) ||
          trip.location.toLowerCase().includes(search.toLowerCase()),
      );
    }
    return trips;
  }, [selectedFilter, search]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        .wl-root {
          min-height: 100vh;
          background: #f0f4f8;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── HEADER ── */
        .wl-header {
          background: #fff;
          border-bottom: 1px solid #e2e8f0;
          padding: 24px 32px;
        }
        .wl-header-inner {
          max-width: 1320px;
          margin: 0 auto;
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          align-items: center;
          justify-content: space-between;
        }
        .wl-heading { font-size: 28px; font-weight: 800; color: #0f172a; margin: 0 0 4px; letter-spacing: -0.5px; }
        .wl-subheading { font-size: 13px; color: #64748b; margin: 0; }

        .wl-controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }

        .wl-search-wrap { position: relative; }
        .wl-search-icon { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: #94a3b8; pointer-events: none; }
        .wl-search {
          height: 42px;
          width: 230px;
          border-radius: 10px;
          border: 1.5px solid #e2e8f0;
          background: #f8fafc;
          padding: 0 14px 0 40px;
          font-size: 13px;
          font-family: inherit;
          color: #0f172a;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .wl-search:focus { border-color: #2563eb; background: #fff; }

        .wl-filter-wrap { position: relative; }
        .wl-filter {
          height: 42px;
          min-width: 128px;
          border-radius: 10px;
          border: 1.5px solid #dbeafe;
          background: #eff6ff;
          padding: 0 36px 0 14px;
          font-size: 13px;
          font-weight: 600;
          color: #1d4ed8;
          font-family: inherit;
          outline: none;
          appearance: none;
          cursor: pointer;
          transition: border-color 0.2s;
        }
        .wl-filter:focus { border-color: #2563eb; }
        .wl-filter-chevron { position: absolute; right: 11px; top: 50%; transform: translateY(-50%); pointer-events: none; color: #1d4ed8; }

        /* ── BODY ── */
        .wl-body {
          max-width: 1320px;
          margin: 0 auto;
          padding: 28px 32px;
        }
        .wl-count {
          font-size: 13px;
          color: #64748b;
          font-weight: 500;
          margin-bottom: 20px;
        }
        .wl-count strong { color: #0f172a; font-weight: 700; }

        /* ── GRID ── */
        .wl-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        /* ── CARD ── */
        .trip-card {
          background: #fff;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06);
          transition: box-shadow 0.25s, transform 0.25s;
          display: flex;
          flex-direction: column;
        }
        .trip-card:hover {
          box-shadow: 0 4px 12px rgba(0,0,0,0.08), 0 12px 32px rgba(0,0,0,0.1);
          transform: translateY(-3px);
        }

        .card-img-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 3/2;
          overflow: hidden;
        }
        .card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
          display: block;
        }
        .trip-card:hover .card-img-wrap img { transform: scale(1.04); }

        .card-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(170deg, rgba(0,0,0,0.04) 30%, rgba(0,0,0,0.62) 100%);
        }

        .card-tag {
          position: absolute;
          top: 13px;
          left: 13px;
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #fff;
          background: #2563eb;
        }

        .card-heart {
          position: absolute;
          top: 13px;
          right: 13px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255,255,255,0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
        }
        .card-heart:hover { background: #fff; transform: scale(1.1); }

        .card-img-bottom {
          position: absolute;
          bottom: 13px;
          left: 13px;
          right: 13px;
        }
        .card-title {
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          margin: 0 0 4px;
          line-height: 1.25;
        }
        .card-loc {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: rgba(255,255,255,0.82);
          margin-bottom: 7px;
        }
        .card-rating {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(255,255,255,0.22);
          border-radius: 999px;
          padding: 3px 10px 3px 7px;
          font-size: 12px;
          font-weight: 600;
          color: #fff;
        }
        .card-rating-reviews { font-weight: 400; opacity: 0.75; margin-left: 1px; }

        /* CARD BODY */
        .card-body {
          padding: 15px 15px 17px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .card-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .card-type-pill {
          font-size: 11px;
          font-weight: 600;
          padding: 4px 11px;
          border-radius: 999px;
          background: #f1f5f9;
          color: #475569;
          white-space: nowrap;
        }
        .card-duration {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          white-space: nowrap;
        }
        .card-duration svg { color: #94a3b8; flex-shrink: 0; }

        .card-price-section { display: flex; flex-direction: column; gap: 3px; }
        .card-price-label { font-size: 10px; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.07em; }
        .card-price-main { display: flex; align-items: baseline; gap: 8px; }
        .card-price { font-size: 22px; font-weight: 800; color: #0f172a; line-height: 1; }
        .card-old-price { font-size: 12px; color: #94a3b8; text-decoration: line-through; }

        .card-book-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          width: 100%;
          padding: 12px 0;
          border-radius: 12px;
          font-size: 13.5px;
          font-weight: 700;
          color: #fff;
          background: #2563eb;
          border: none;
          cursor: pointer;
          letter-spacing: 0.01em;
          transition: background 0.2s, transform 0.15s;
          margin-top: auto;
        }
        .card-book-btn:hover { background: #1d4ed8; transform: scale(0.99); }

        /* ── EMPTY STATE ── */
        .wl-empty {
          margin-top: 32px;
          background: #fff;
          border-radius: 18px;
          padding: 60px 24px;
          text-align: center;
          box-shadow: 0 1px 4px rgba(0,0,0,0.06);
        }
        .wl-empty-icon {
          width: 76px; height: 76px;
          background: #fef2f2;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 18px;
        }
        .wl-empty-title { font-size: 20px; font-weight: 800; color: #0f172a; margin: 0 0 6px; }
        .wl-empty-sub { font-size: 13px; color: #94a3b8; margin: 0; }

        /* ── RESPONSIVE ── */
        @media (max-width: 1100px) {
          .wl-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 820px) {
          .wl-grid { grid-template-columns: repeat(2, 1fr); }
          .wl-body { padding: 24px 20px; }
          .wl-header { padding: 20px; }
        }
        @media (max-width: 500px) {
          .wl-grid { grid-template-columns: 1fr; }
          .wl-header { padding: 16px; }
          .wl-body { padding: 16px; }
          .wl-heading { font-size: 22px; }
          .wl-search { width: 100%; }
          .wl-controls { width: 100%; }
          .wl-search-wrap { flex: 1; }
          .wl-search { width: 100%; }
        }
      `}</style>

      <div className="wl-root">
        {/* HEADER */}
        <div className="wl-header">
          <div className="wl-header-inner">
            <div>
              <h1 className="wl-heading">My Wishlist</h1>
              <p className="wl-subheading">
                Save and manage your favourite destinations &amp; holiday
                packages.
              </p>
            </div>
            <div className="wl-controls">
              <div className="wl-search-wrap">
                <Search size={15} className="wl-search-icon" />
                <input
                  type="text"
                  className="wl-search"
                  placeholder="Search wishlist..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="wl-filter-wrap">
                <select
                  className="wl-filter"
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                >
                  <option value="all">All</option>
                  <option value="flight">Flights</option>
                  <option value="hotel">Hotels</option>
                  <option value="package">Packages</option>
                </select>
                <ChevronDown size={15} className="wl-filter-chevron" />
              </div>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="wl-body">
          {filteredTrips.length > 0 && (
            <p className="wl-count">
              Showing <strong>{filteredTrips.length}</strong> saved{" "}
              {filteredTrips.length === 1 ? "trip" : "trips"}
            </p>
          )}

          {filteredTrips.length > 0 ? (
            <div className="wl-grid">
              {filteredTrips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <div className="wl-empty">
              <div className="wl-empty-icon">
                <Heart size={34} color="#ef4444" fill="#ef4444" />
              </div>
              <h2 className="wl-empty-title">No trips found</h2>
              <p className="wl-empty-sub">
                Try changing filters or search terms.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
