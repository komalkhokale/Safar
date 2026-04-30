 "use client"
import React from 'react'
import TripsterHero from '@/components/layout/TripsterHero'
import CabSearch from '@/components/cabs/CabSearch';
import DealsOffers from '@/components/home/DealsOffers ';

function page() {
  return (
   <>

   <div className="relative">
               <TripsterHero
                 title="Travel by cabs, travel smart"
                 backgroundImage="./media/flights/flight-banner.jpg"
               />
               <div className="w-full max-w-4xl mx-auto px-4 -mt-16 relative z-10">
               <CabSearch/>
               </div>
                   
             </div>
   
     <DealsOffers defaultCategory="cabs"/>
   </>
  )
}

export default page