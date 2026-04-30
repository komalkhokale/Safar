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
        <TripsterHero
          title="Travel by flight, travel smart"
          backgroundImage="./media/flights/flight-banner.jpg"/>
        <div className="w-full max-w-4xl mx-auto px-4 -mt-16 relative z-10">
          <Flightsearch />
        </div>
      </div>

      <DealsOffers defaultCategory="flight"/>
      <PromoSections type="Flight" />
      <BentoGrid items={flightItems} className="max-w-[1400px] mx-auto px-4 mt-10" />
     
      <PartnerLogosSlider context="flights" />
    </>
  );
}