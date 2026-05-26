"use client"
import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import CabSummaryCard from "@/components/cabs/Cabsummarycard"
import InclusionsExclusions from "@/components/cabs/Inclusionsexclusions"
import CancellationPolicy from "@/components/cabs/Cancellationpolicy"
import TravellerDetails, { TravellerFormData } from "@/components/cabs/Travellerdetails"

function formatDisplayDate(value: string) {
  if (!value) {
    return "01 May";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
}

const CabBookingContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "Bangalore";
  const to = searchParams.get("to") || "Pune";
  const date = searchParams.get("date") || "2026-05-01";
  const time = searchParams.get("time") || "10:00";
  const cab = searchParams.get("cab") || "SEDAN";
  const model = searchParams.get("model") || "Tigor";
  const tripType =
    searchParams.get("mode") === "hourly" ? "Hourly Rentals" : "Outstation One Way Trip";
  const total = Number(searchParams.get("total") || "1800");
  const baseFare = Number(searchParams.get("baseFare") || total || "1800");
  const perKmRate = Number(searchParams.get("perKmRate") || "25");
  const rating = Number(searchParams.get("rating") || "4.6");
  const seats = Number(searchParams.get("seats") || "4");
  const fuel = searchParams.get("fuel") || "Electric";
  const payableAmount = Number.isFinite(total) && total > 0 ? total : 1800;

  const handleSubmit = async (data: TravellerFormData, bookingId?: string) => {
    const searchParams = new URLSearchParams({
      bookingId: bookingId ?? "",
      cab,
      model,
      total: String(payableAmount),
      paymentType: "full",
      tripType,
      from,
      to,
      date,
      time,
      pickup: data.pickupLocation,
      name: data.fullName,
      gender: data.gender,
      mobile: data.mobileNo,
      email: data.emailId,
    });

    router.push(`/confirm?${searchParams.toString()}`);
  };

  return (
    <div className="cab-page">
      <div className="cab-container">
        <h1 className="cab-page-title">Complete Your Booking</h1>

        <div className="cab-layout">
          {/* Left Column */}
          <div className="cab-left-col">
            <CabSummaryCard
              from={from}
              fromLocation={`${from}, Karnataka`}
              to={to}
              toLocation={`${to}, Karnataka`}
              date={formatDisplayDate(date)}
              time={time}
              carModel={model}
              rating={rating}
              reviews={950}
              carType={cab}
              isAC={true}
              seats={seats}
              isElectric={fuel === "Electric"}
              rentalType={tripType}
            />

            <InclusionsExclusions
              inclusions={[
                { text: "Toll Charges, Night charges, State Tax & Driver Allowance included" },
                { text: "4 Hrs included. â‚¹180.0 per hr will be charged beyond that" },
                { text: "40 Kms included. â‚¹25.0/km will be charged beyond that" },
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
            <TravellerDetails
              defaultPhone="+91 - 1234567890"
              amount={Math.round(payableAmount * 100)}
              bookingId="CAB-BOOKING-PREVIEW"
              cabDetails={{
                cabType: cab,
                baseFare,
                perKmRate,
                originCity: from,
                destinationCity: to,
                isAvailable: true,
              }}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default function CabBookingPage() {
  return (
    <Suspense fallback={null}>
      <CabBookingContent />
    </Suspense>
  );
}
