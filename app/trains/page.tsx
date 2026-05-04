

import TrainHero from "@/components/trains/TrainHero";
import TrainSearchForm, { BookingTabsStrip } from "@/components/trains/TrainSearchForm";

import PromoSections from "@/components/promoadd/PromoSection"
import TripsterHero from '@/components/layout/TripsterHero';

import DealsOffers from "@/components/home/DealsOffers ";


export const metadata = {
  title: "Book Train Tickets | CognexiaSafar",
  description:
    "Search, compare and book Indian train tickets. Real-time availability, fare options and seamless IRCTC integration.",
};
  
export default function TrainsPage() {
  return (
    <>
     <div className="relative mt-5">
            <TripsterHero
              title="Travel by train, travel smart"
              backgroundImage="./media/trains/trains-banner.jpg"
            />
            <div className="w-full max-w-4xl mx-auto px-4 -mt-16 relative z-10">
            <TrainSearchForm/>
            </div>
                
          </div>
          <DealsOffers defaultCategory="train" />
           <PromoSections type="Train" />
    
    </>
     
  );
}