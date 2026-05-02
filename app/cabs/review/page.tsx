"use client"
import React from "react";
import CabSummaryCard from "@/components/cabs/Cabsummarycard"
import InclusionsExclusions from "@/components/cabs/Inclusionsexclusions"
import CancellationPolicy from "@/components/cabs/Cancellationpolicy"
import TravellerDetails from "@/components/cabs/Travellerdetails"

const CabBookingPage: React.FC = () => {
  return (
    <div className="cab-page">
      <div className="cab-container">
        <h1 className="cab-page-title">Complete Your Booking</h1>

        <div className="cab-layout">
          {/* Left Column */}
          <div className="cab-left-col">
            <CabSummaryCard
              from="Bangalore"
              fromLocation="Bangalore, Karnataka"
              to="Bangalore"
              toLocation="Bangalore, Karnataka"
              date="01 May"
              time="10:00 AM"
              carModel="Tigor"
              rating={4.6}
              reviews={950}
              carType="SEDAN"
              isAC={true}
              seats={4}
              isElectric={true}
              rentalType="Hourly Rentals"
            />

            <InclusionsExclusions
              inclusions={[
                { text: "Toll Charges, Night charges, State Tax & Driver Allowance included" },
                { text: "4 Hrs included. ₹180.0 per hr will be charged beyond that" },
                { text: "40 Kms included. ₹25.0/km will be charged beyond that" },
                { text: "Free cancellation till 1 hour before departure" },
              ]}
              onViewPolicy={() => alert("View Policy clicked")}
            />

            <CancellationPolicy
              freeUntilDate="Fri 1 May"
              freeUntilTime="9:00 AM, Fri 1 May"
              note="1 hour before pick up time"
              onViewPolicy={() => alert("View Cancellation Policy clicked")}
            />
          </div>

          {/* Right Column */}
          <div className="cab-right-col">
            <TravellerDetails defaultPhone="+91 - 8424906696" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CabBookingPage;