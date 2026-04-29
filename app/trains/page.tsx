

import TrainHero from "@/components/trains/TrainHero";
import TrainSearchForm, { BookingTabsStrip } from "@/components/trains/TrainSearchForm";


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
     <div className="relative">
            <TripsterHero
              title="Travel by train, travel smart"
              backgroundImage="./media/flights/flight-banner.jpg"
            />
            <div className="w-full max-w-4xl mx-auto px-4 -mt-16 relative z-10">
            
            </div>
          </div>
    <main className="bg-slate-50 pt-24 text-slate-950">
      <section className="py-8 sm:py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Outer card */}
          <div className="rounded-[34px] border border-slate-200 bg-white p-4 shadow-[0_24px_70px_rgba(15,23,42,0.1)] sm:p-6 lg:p-7">
            {/* Top tabs */}
            <BookingTabsStrip />
<div className="mt-15">
       <DealsOffers defaultCategory="train" />
      </div>
            {/* Hero with search form floating over it */}
            <TrainHero>
              <TrainSearchForm />
            </TrainHero>

          </div>
        </div>
      </section>
    </main>
    </>
     
  );
}