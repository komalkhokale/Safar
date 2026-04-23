




// app/flights/page.tsx
'use client';

import PlaceholderPage from "@/components/ui/PlaceholderPage";
import { useState } from 'react';
import Tabs from '@/components/flight/Tabs';

export default function FlightsPage() {
  <PlaceholderPage
    title="Flights search"
    description="The route is now a valid page module and ready to be replaced with your actual flights experience."
    primaryHref="/"
    primaryLabel="Back home"
  />
  const [activeTab, setActiveTab] = useState('one-way');

  const flightTabs = [
    { id: 'one-way', label: 'One-way' },
    { id: 'round-trip', label: 'Round-trip' },
    { id: 'multi-city', label: 'Multi-city' },
  ];

  return (
    <div className="p-8">
      <Tabs 
        tabs={flightTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      
      {/* Tab content based on activeTab */}
      {activeTab === 'one-way' && <div>One-way form</div>}
      {activeTab === 'round-trip' && <div>Round-trip form</div>}
      {activeTab === 'multi-city' && <div>Multi-city form</div>}
    </div>
  );
}

