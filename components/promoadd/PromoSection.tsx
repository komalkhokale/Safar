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

// ─── Data ────────────────────────────────────────────────────────────────────
const sections: PromoSectionData[] = [
  {
    title: "Get promo for a cheaper price",
    type: "Hotel",
    cards: [
      {
        label: "Get Extra Discount at Azure Oasis Hotel",
        discount: "50%",
        valid: "14 Jan - 20 Jan 2024",
        terms: "*with Terms and Condition",
    
        img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80",
      },
      {
        label: "Exclusive Deals Just For You",
        discount: "75%",
        valid: "16 Jan - 28 Jan 2024",
        terms: "*with Terms and Condition",
      
        img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
      },
    ],
  },
  {
    title: "Get promo for a cheaper price",
    type: "Flight",
    cards: [
      {
        label: "Fly Smart, Save More on Every Trip",
        discount: "40%",
        valid: "14 Jan - 20 Jan 2024",
        terms: "*with Terms and Condition",
        
        img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
      },
      {
        label: "Exclusive Flight Deals Just For You",
        discount: "25%",
        valid: "16 Jan - 28 Jan 2024",
        terms: "*with Terms and Condition",
      
        img: "https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=600&q=80",
      },
    ],
  },
  {
    title: "Get promo for a cheaper price",
    type: "Cab",
    cards: [
      {
        label: "First Ride Extra Savings Awaits You",
        discount: "30%",
        valid: "01 Feb - 15 Feb 2024",
        terms: "*with Terms and Condition",
        img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80",
      },
      {
        label: "Weekend Ride Special Offer",
        discount: "20%",
        valid: "10 Feb - 25 Feb 2024",
        terms: "*with Terms and Condition",
        img: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600&q=80",
      },
    ],
  },
  {
    title: "Get promo for a cheaper price",
    type: "Train",
    cards: [
      {
        label: "Premium Train Class Discount for You",
        discount: "35%",
        valid: "05 Feb - 20 Feb 2024",
        terms: "*with Terms and Condition",
        
        img: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&q=80",
      },
      {
        label: "Exclusive Rail Pass Deal",
        discount: "60%",
        valid: "12 Feb - 28 Feb 2024",
        terms: "*with Terms and Condition",
        
        img: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=600&q=80",
      },
    ],
  },
];

// ─── PromoCard Component ──────────────────────────────────────────────────────
const PromoCardItem: React.FC<{ card: PromoCard }> = ({ card }) => {
  return (
    <div className="relative rounded-2xl overflow-hidden h-[200px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${card.img}')` }}
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-4">
        {/* Top Row */}
        <div className="flex items-center justify-between">
          
          <span className="text-xs text-white bg-black/40 px-3 py-1 rounded-full whitespace-nowrap">
            Valid only on {card.valid}
          </span>
        </div>

        {/* Bottom Info */}
        <div>
          <p className="text-sm text-white/90 mb-1 max-w-[55%] leading-snug">
            {card.label}
          </p>
          <p className="text-5xl font-bold text-white leading-none mb-2">
            {card.discount}
          </p>
          <p className="text-[11px] text-white/50">{card.terms}</p>
        </div>
      </div>
    </div>
  );
};

// ─── PromoSection Component ───────────────────────────────────────────────────
const PromoSection: React.FC<{ section: PromoSectionData }> = ({ section }) => {
  return (
    <div className="mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-medium text-gray-900">{section.title}</h2>
        <button className="text-sm text-gray-700 border border-gray-300 rounded-lg px-4 py-1.5 hover:bg-gray-50 transition-colors">
          See All →
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {section.cards.map((card, index) => (
          <PromoCardItem key={index} card={card} />
        ))}
      </div>
    </div>
  );
};

// ─── Main Export ──────────────────────────────────────────────────────────────
const PromoSections: React.FC = () => {
  return (
    <div className="w-full px-4 py-4">
      {sections.map((section, index) => (
        <PromoSection key={index} section={section} />
      ))}
    </div>
  );
};

export default PromoSections;
