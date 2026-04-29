"use client"
import React from 'react'
import FareSummary from '@/components/flight/Faresummary';
import TravellerDetailsForm from '@/components/flight/TravellerDetails';
import ImportantInformation from "@/components/flight/FlightInformation";
import FlightFinal from "@/components/flight/FlightFinal";

import { useRouter } from "next/navigation";
function page() {

  const router = useRouter();

  const handleSubmit = () => {
    // Validation इथे add करता येईल
    router.push("/flights/booking/sucess");
  };
  return (
   <>
    <div className="max-w-6xl mx-auto px-4 mt-16">
    <div className="flex gap-6 items-start">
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
      <button
        onClick={handleSubmit}
        className="w-full py-4 bg-blue-700 hover:bg-blue-800 active:scale-95 text-white font-semibold text-sm rounded-xl tracking-wide transition-all duration-150"
      >
        PROCEED TO PAYMENT
      </button>

    </div>

  
    <div className="w-80 sticky top-4 self-start">
      <FareSummary />
    </div>

          </div>
      </div>
   </>
  )
}

export default page