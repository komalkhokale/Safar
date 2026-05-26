 "use client"
import React, { Suspense } from 'react'
import TripsterHero from '@/components/layout/TripsterHero'
import CabSearch from '@/components/cabs/CabSearch';
import DealsOffers from '@/components/home/DealsOffers ';

function page() {
  return (
   <>
  
   <div className="relative mt-5">
               <TripsterHero
                 title="Travel by cabs, travel smart"
                 backgroundImage="./media/cabs/cabs-banner.jpg"
               />
               <div className="w-full max-w-4xl mx-auto px-4 -mt-16 relative z-10">
               <Suspense fallback={null}>
               <CabSearch/>
               </Suspense>
               </div>
                   
             </div>
   
     <DealsOffers defaultCategory="cabs"/>
   </>
  )
}

export default page
