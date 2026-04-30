"use client";

import React from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface PromoCard {
  label: string;
  discount: string;
  valid: string;
  terms: string;
  img: string;
}

interface PromoSectionData {
  title: string;
  type: string;
  cards: PromoCard[];
}

interface PromoSectionsProps {
  type?: string; // Filter by type
}

// ─── Data ────────────────────────────────────────────────────────────────────
const sections: PromoSectionData[] = [
  {
    title: "Hotel Offers",
    type: "Hotel",
    cards: [
      {
        label: "Luxury Stay Offer",
        discount: "50%",
        valid: "14 Jan - 20 Jan",
        terms: "*T&C apply",
        img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600",
      },
      {
        label: "Exclusive Deals",
        discount: "75%",
        valid: "16 Jan - 28 Jan",
        terms: "*T&C apply",
        img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      },
    ],
  },
  {
    title: "Flight Offers",
    type: "Flight",
    cards: [
      {
        label: "Fly Smart",
        discount: "40%",
        valid: "14 Jan - 20 Jan",
        terms: "*T&C apply",
        img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600",
      },
      {
        label: "Flight Deals",
        discount: "25%",
        valid: "16 Jan - 28 Jan",
        terms: "*T&C apply",
        img: "https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=600",
      },
    ],
  },
  {
    title: "Cab Offers",
    type: "Cab",
    cards: [
      {
        label: "First Ride Offer",
        discount: "30%",
        valid: "01 Feb - 15 Feb",
        terms: "*T&C apply",
        img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600",
      },
      {
        label: "Weekend Ride",
        discount: "20%",
        valid: "10 Feb - 25 Feb",
        terms: "*T&C apply",
        img: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600",
      },
    ],
  },
  {
    title: "Train Offers",
    type: "Train",
    cards: [
      {
        label: "Train Discount",
        discount: "35%",
        valid: "05 Feb - 20 Feb",
        terms: "*T&C apply",
        img: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600",
      },
      {
        label: "Rail Pass Deal",
        discount: "60%",
        valid: "12 Feb - 28 Feb",
        terms: "*T&C apply",
        img: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=600",
      },
    ],
  },
];

// ─── Card ─────────────────────────────────────────────────────────────────────
const PromoCardItem: React.FC<{ card: PromoCard }> = ({ card }) => {
  return (
    <div className="relative rounded-2xl overflow-hidden h-[200px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${card.img}')` }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

      <div className="relative z-10 h-full flex flex-col justify-between p-4">
        <div className="flex justify-end">
          <span className="text-xs text-white bg-black/40 px-3 py-1 rounded-full">
            {card.valid}
          </span>
        </div>

        <div>
          <p className="text-sm text-white/90 mb-1 max-w-[60%]">
            {card.label}
          </p>
          <p className="text-4xl font-bold text-white">{card.discount}</p>
          <p className="text-[11px] text-white/50">{card.terms}</p>
        </div>
      </div>
    </div>
  );
};

// ─── Section ──────────────────────────────────────────────────────────────────
const PromoSection: React.FC<{ section: PromoSectionData }> = ({ section }) => {
  return (
    <div className="mb-10">
      <div className="flex  items-center mb-3">
        <h2 className="section-heading text-xl text-center font-semibold">{section.title}</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {section.cards.map((card, i) => (
          <PromoCardItem key={i} card={card} />
        ))}
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const PromoSections: React.FC<PromoSectionsProps> = ({ type }) => {
  const filteredSections = type
    ? sections.filter((s) => s.type === type)
    : sections;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {filteredSections.map((section, index) => (
        <PromoSection key={index} section={section} />
      ))}
    </div>
  );
};

export default PromoSections;