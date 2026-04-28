"use client";
import DealsOffers from "@/components/home/DealsOffers ";
import WhyChooseUs from "@/components/home/WhyUs";
import App from "@/components/layout/App";
import TravelSlider from "@/components/home/TravelSlider";
import HotelSlider from "@/components/hotel/HotelSlider";
import Homeadvertise from "@/components/home/Homeadvertise";
import ServicesSection from "@/components/home/ServicesSection";
import HotelLoves from "@/components/home/HotelLoves";
import TravellerDetailsForm from "@/components/flight/TravellerDetails";


export default function Home() {
  return (
    <>
      <TravelSlider />
      <DealsOffers />
      <Homeadvertise />
      <HotelSlider />
      <ServicesSection />
      <WhyChooseUs />
      <HotelLoves />
      <App />
    
      
    </>
  );
}
