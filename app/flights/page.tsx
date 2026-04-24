'use client';

import { useState } from 'react';

import TripsterHero from '@/components/layout/TripsterHero';
import Flightsearch from '@/components/flight/FlightSearch';

export default function FlightsPage() {
  
  const [activeTab, setActiveTab] = useState('one-way');

  const flightTabs = [
    { id: 'one-way', label: 'One-way' },
    { id: 'round-trip', label: 'Round-trip' },
    { id: 'multi-city', label: 'Multi-city' },
  ];

  return (

    <>

    <div className="relative">
  <TripsterHero
    title="Travel by train, travel smart"
    backgroundImage="./media/flights/flight-banner.jpg"
  />  
  
  {/* Search box - hero च्या bottom वर overlap */}
  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-4xl px-4 z-10">
    <Flightsearch />
  </div>
</div>
 
{/* Search box ची जागा भरण्यासाठी spacer */}
<div className="mt-16" />
    </>
    
  );
}

