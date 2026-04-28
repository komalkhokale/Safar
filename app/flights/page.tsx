'use client';

import { useState } from 'react';

import TripsterHero from '@/components/layout/TripsterHero';
import Flightsearch from '@/components/flight/FlightSearch';
import FlightCard from '@/components/flight/FlightCard';
import { flightsData } from '@/data/FlightData';
import DealsOffers from "@/components/home/DealsOffers ";
import ImportantInformation from "@/components/flight/FlightInformation";
import PartnerLogosSlider from '@/components/common/PartnerLogosSlider'
import PromoSections from '@/components/promoadd/PromoSection';
import BentoGrid, { hotelItems, flightItems, trainItems } from "@/components/layout/Bento";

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
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-4xl px-4 z-10">
          <Flightsearch />
        </div>
      </div>

        <DealsOffers defaultCategory="flight"/>
         <PromoSections type="Flight" />

      <BentoGrid items={flightItems} className="max-w-[1400px] mx-auto px-4 mt-10" />

         
      <div className="mt-24 flex flex-col gap-4 px-4 max-w-4xl mx-auto">
        {flightsData.map((flight) => (
          <FlightCard
            key={flight.id}              
            {...flight}                   
            onViewPrices={() => console.log('View prices →', flight.id)}
            onLockPrice={() => console.log('Lock price →', flight.id)}
            onAddToCompare={() => console.log('Compare →', flight.id)}
          />
        ))}
      </div>

    
    

      <div className="mt-16" />
      
      <ImportantInformation />

           <PartnerLogosSlider context="flights" />
    </>
  );
}