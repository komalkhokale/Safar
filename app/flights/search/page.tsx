import React from 'react'
import FlightCard from '@/components/flight/FlightCard';
import { flightsData } from '@/data/FlightData';
function page() {
  return (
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
  )
}

export default page