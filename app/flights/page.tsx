'use client';

import { useState } from 'react';
import FlightFinal from "@/components/flight/FlightFinal"
import TripsterHero from '@/components/layout/TripsterHero';
import Flightsearch from '@/components/flight/FlightSearch';
import DealsOffers from "@/components/home/DealsOffers ";
import ImportantInformation from "@/components/flight/FlightInformation";
import PartnerLogosSlider from '@/components/common/PartnerLogosSlider'
import PromoSections from '@/components/promoadd/PromoSection';
import BentoGrid, { hotelItems, flightItems, trainItems } from "@/components/layout/Bento";
import FareSummary from '@/components/flight/Faresummary';
import TravellerDetailsForm from '@/components/flight/TravellerDetails';

export default function FlightsPage() {
  const [activeTab, setActiveTab] = useState('one-way');

  const flightTabs = [
    { id: 'one-way',    label: 'One-way'    },
    { id: 'round-trip', label: 'Round-trip' },
    { id: 'multi-city', label: 'Multi-city' },
  ];

  return (
    <>
   
      <div className="relative">
        < TripsterHero
          title="Travel by train, travel smart"
          backgroundImage="./media/flights/flight-banner.jpg"
        />
        <div className="w-full max-w-4xl mx-auto px-4 -mt-16 relative z-10">
          <Flightsearch />
        </div>
      </div>

      <DealsOffers defaultCategory="flight"/>
      <PromoSections type="Flight" />
      <BentoGrid items={flightItems} className="max-w-[1400px] mx-auto px-4 mt-10" />
      <div className="max-w-6xl mx-auto px-4 mt-16">
  <div className="flex gap-6 items-start">
    
    {/* Left side - 3 components */}
    <div className="flex-1 flex flex-col gap-4">
      <FlightFinal
        from="New Delhi"
        to="Bengaluru"
        date="Tuesday, Apr 28"
        onAddBaggage={() => console.log("Add baggage clicked")}
        onViewPolicy={() => console.log("View policy")}
      />
      <ImportantInformation />
      <TravellerDetailsForm />
    </div>

    {/* Right side - FareSummary sticky */}
    <div className="w-80 sticky top-4 self-start">
      <FareSummary />
    </div>

  </div>
</div>
      <PartnerLogosSlider context="flights" />
    </>
  );
}