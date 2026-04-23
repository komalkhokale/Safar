"use client";

interface TripsterHeroProps {
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
}

export default function TripsterHero({
  title = "Book your stay with Tripster",
  subtitle = "1,480,086 rooms around the world are waiting for you!",
  backgroundImage = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&q=80",
}: TripsterHeroProps) {
  return (
    <div
      className="tripster-hero"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.38), rgba(0,0,0,0.42)), url(${backgroundImage})` }}
    >
      <h1 className="tripster-hero__title">{title}</h1>
      <p className="tripster-hero__subtitle">{subtitle}</p>
    </div>
  );
}