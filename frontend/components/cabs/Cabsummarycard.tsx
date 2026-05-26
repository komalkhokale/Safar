import React from "react";

interface CabSummaryCardProps {
  from: string;
  fromLocation: string;
  to: string;
  toLocation: string;
  date: string;
  time: string;
  carModel: string;
  rating: number;
  reviews: number;
  carType: string;
  isAC: boolean;
  seats: number;
  isElectric?: boolean;
  rentalType?: string;
}

const CabSummaryCard: React.FC<CabSummaryCardProps> = ({
  from,
  fromLocation,
  to,
  toLocation,
  date,
  time,
  carModel,
  rating,
  reviews,
  carType,
  isAC,
  seats,
  isElectric = false,
  rentalType = "Hourly Rentals",
}) => {
  return (
    <div className="cs-card">
      <span className="cs-rental-badge">{rentalType}</span>

      <div className="cs-route-row">
        <div className="cs-route-point">
          <span className="cs-city">{from}</span>
          <span className="cs-location">{fromLocation}</span>
        </div>

        <div className="cs-route-line">
          <span className="cs-dot" />
          <div className="cs-dashed-line" />
          <span className="cs-dot" />
        </div>

        <div className="cs-route-point">
          <span className="cs-city">{to}</span>
          <span className="cs-location">{toLocation}</span>
        </div>
      </div>

      <div className="cs-date-row">
        <span className="cs-calendar-icon">📅</span>
        <span className="cs-date-text">
          {date}, {time}
        </span>
      </div>

      <div className="cs-divider" />

      <div className="cs-car-row">
        <div className="cs-car-info">
          <div className="cs-car-name-row">
            <span className="cs-car-model">{carModel}</span>
            <span className="cs-rating-badge">{rating}/5</span>
            <span className="cs-reviews">{reviews} reviews</span>
          </div>
          <span className="cs-or-similar">or similar</span>
          <div className="cs-car-features">
            <span className="cs-feature">{carType}</span>
            <span className="cs-separator">•</span>
            {isAC && <span className="cs-feature">AC</span>}
            <span className="cs-separator">•</span>
            <span className="cs-feature">{seats} Seats</span>
          </div>
        </div>

        <div className="cs-car-image-wrapper">
          <svg
            viewBox="0 0 100 60"
            className="cs-car-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="10" y="28" width="80" height="18" rx="4" fill="#b0c4de" />
            <rect x="22" y="14" width="52" height="18" rx="5" fill="#c8d8ea" />
            <circle cx="28" cy="46" r="8" fill="#4a5568" />
            <circle cx="28" cy="46" r="4" fill="#718096" />
            <circle cx="72" cy="46" r="8" fill="#4a5568" />
            <circle cx="72" cy="46" r="4" fill="#718096" />
            <rect x="24" y="16" width="22" height="12" rx="2" fill="#90cdf4" opacity="0.6" />
            <rect x="50" y="16" width="20" height="12" rx="2" fill="#90cdf4" opacity="0.6" />
          </svg>
          {isElectric && <span className="cs-electric-badge">Electric</span>}
        </div>
      </div>

      <div className="cs-alert-row">
        <span className="cs-alert-icon">⏰</span>
        <span className="cs-alert-text">
          Cab and driver details will be shared up to 15 mins prior to departure
        </span>
      </div>
    </div>
  );
};

export default CabSummaryCard;