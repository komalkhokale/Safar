"use client";

import React from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type BentoItem = {
  /** Unique key */
  id: string;
  /** Image URL for the card background */
  imageUrl: string;
  /** Top-left globe/icon button — set to true to show the globe icon */
  showIcon?: boolean;
  /** Icon emoji or character */
  icon?: string;
  /** Main heading (Card 1 & hero card) */
  heading?: string;
  /** Subheading / tagline */
  subheading?: string;
  /** CTA button label — if set, renders a button */
  ctaLabel?: string;
  /** CTA click handler */
  onCtaClick?: () => void;
  /** Bottom-left stat label (e.g. "Hotels Available") */
  statLabel?: string;
  /** Bottom-left stat number (e.g. "1,764,980") */
  statValue?: string;
  /** Large centred quote / tagline on the hero card */
  heroTagline?: string;
};

export interface BentoGridProps {
  /** Array of exactly 3 items — maps to the 3-card bento layout */
  items: [BentoItem, BentoItem, BentoItem];
  /** Optional wrapper className */
  className?: string;
}

// ─── Inline styles ────────────────────────────────────────────────────────────

const S = {
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1.6fr",
    gridTemplateRows: "1fr 1fr",
    gap: "12px",
    fontFamily: "'DM Sans', sans-serif",
    width: "100%",
  } as React.CSSProperties,

  card: (extra?: React.CSSProperties): React.CSSProperties => ({
    borderRadius: "18px",
    overflow: "hidden",
    position: "relative",
    transition: "transform 0.25s ease",
    cursor: "pointer",
    ...extra,
  }),

  heroCard: {
    gridColumn: "2",
    gridRow: "1 / 3",
  } as React.CSSProperties,

  ctaCard: {
    background: "#1a1a1a",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    minHeight: "200px",
  } as React.CSSProperties,

  statCard: {
    minHeight: "200px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    padding: "20px 24px",
  } as React.CSSProperties,

  heroInner: {
    width: "100%",
    height: "100%",
    minHeight: "412px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "32px",
  } as React.CSSProperties,
} as const;

// ─── Sub-components ───────────────────────────────────────────────────────────

const IconBadge: React.FC<{ icon?: string }> = ({ icon = "🌐" }) => (
  <div
    style={{
      width: 36,
      height: 36,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.12)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 18,
      marginBottom: "auto",
      flexShrink: 0,
    }}
  >
    {icon}
  </div>
);

const CtaButton: React.FC<{ label: string; onClick?: () => void }> = ({
  label,
  onClick,
}) => (
  <button
    onClick={onClick}
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: "#fff",
      color: "#111",
      fontSize: 13,
      fontWeight: 500,
      border: "none",
      borderRadius: 100,
      padding: "9px 18px",
      cursor: "pointer",
      width: "fit-content",
      fontFamily: "'DM Sans', sans-serif",
    }}
  >
    {label} →
  </button>
);

// ─── Card 1 — Dark CTA card (top-left) ───────────────────────────────────────

const CtaCard: React.FC<{ item: BentoItem }> = ({ item }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      style={{
        ...S.card({
          ...S.ctaCard,
          backgroundImage: item.imageUrl
            ? `linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 100%), url(${item.imageUrl})`
            : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: hovered ? "scale(1.015)" : "scale(1)",
        }),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {item.showIcon && <IconBadge icon={item.icon} />}
      <div style={{ marginTop: item.showIcon ? 16 : "auto" }}>
        {item.heading && (
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 22,
              fontWeight: 600,
              color: "#fff",
              margin: "0 0 6px",
              lineHeight: 1.25,
            }}
          >
            {item.heading}
          </h2>
        )}
        {item.subheading && (
          <p
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.55)",
              margin: "0 0 18px",
            }}
          >
            {item.subheading}
          </p>
        )}
        {item.ctaLabel && (
          <CtaButton label={item.ctaLabel} onClick={item.onCtaClick} />
        )}
      </div>
    </div>
  );
};

// ─── Card 2 — Hero image card (right, spans 2 rows) ──────────────────────────

const HeroCard: React.FC<{ item: BentoItem }> = ({ item }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      style={{
        ...S.card(S.heroCard),
        transform: hovered ? "scale(1.015)" : "scale(1)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          ...S.heroInner,
          backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 60%), url(${item.imageUrl})`,
        }}
      >
        {item.heroTagline && (
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 26,
              fontWeight: 400,
              color: "#fff",
              lineHeight: 1.35,
              textAlign: "center",
              margin: 0,
              maxWidth: 320,
            }}
          >
            {item.heroTagline}
          </p>
        )}
      </div>
    </div>
  );
};

// ─── Card 3 — Stat card (bottom-left) ────────────────────────────────────────

const StatCard: React.FC<{ item: BentoItem }> = ({ item }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      style={{
        ...S.card({
          ...S.statCard,
          backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%), url(${item.imageUrl})`,
          transform: hovered ? "scale(1.015)" : "scale(1)",
        }),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {item.statLabel && (
        <p
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.65)",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            margin: "0 0 4px",
          }}
        >
          {item.statLabel}
        </p>
      )}
      {item.statValue && (
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 32,
            fontWeight: 600,
            color: "#fff",
            margin: 0,
          }}
        >
          {item.statValue}
        </p>
      )}
    </div>
  );
};

export const BentoGrid: React.FC<BentoGridProps> = ({
  items,
  className = "",
}) => {
  const [cta, hero, stat] = items;

  return (
    <>
      {/* Google Fonts — load once per page in real app via <head> */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@300;400;500&display=swap');
      `}</style>

      <div className={className} style={S.grid}>
        <CtaCard item={cta} />
        <HeroCard item={hero} />
        <StatCard item={stat} />
      </div>
    </>
  );
};

export default BentoGrid;



const hotelItems: [BentoItem, BentoItem, BentoItem] = [
  {
    id: "hotel-cta",
    imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600",
    showIcon: true,
    icon: "🌐",
    heading: "Explore more to get your comfort zone",
    subheading: "Book your perfect stay with us.",
    ctaLabel: "Booking Now",
    
  },
  {
    id: "hotel-hero",
    imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
    heroTagline: "Beyond accommodation, creating memories of a lifetime",
  },
  {
    id: "hotel-stat",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
    statLabel: "Hotels Available",
    statValue: "1,764,980",
  },
];

const flightItems: [BentoItem, BentoItem, BentoItem] = [
  {
    id: "flight-cta",
    imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600",
    showIcon: true,
    icon: "✈️",
    heading: "Fly anywhere, anytime",
    subheading: "Best fares guaranteed.",
    ctaLabel: "Search Flights",
 
  },
  {
    id: "flight-hero",
    imageUrl: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800",
    heroTagline: "The world is closer than you think",
  },
  {
    id: "flight-stat",
    imageUrl: "https://images.unsplash.com/photo-1569154941061-e231b4aa8f0f?w=600",
    statLabel: "Flights Available",
    statValue: "3,20,000",
  },
];

const trainItems: [BentoItem, BentoItem, BentoItem] = [
  {
    id: "train-cta",
    imageUrl: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600",
    showIcon: true,
    icon: "🚆",
    heading: "Travel smart with trains",
    subheading: "50,000+ routes across the country.",
    ctaLabel: "Book Train",
    
  },
  {
    id: "train-hero",
    imageUrl: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800",
    heroTagline: "Every journey is a story waiting to be told",
  },
  {
    id: "train-stat",
    imageUrl: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=600",
    statLabel: "Train Routes",
    statValue: "50,000+",
  },
];

export { hotelItems, flightItems, trainItems };