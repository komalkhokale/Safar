import DealsOffers from "@/components/home/DealsOffers ";
import WhyChooseUs from "@/components/home/WhyUs";
import App from "@/components/layout/App";
import TravelSlider from "@/components/home/TravelSlider";

import HotelSlider from "@/components/hotel/HotelSlider";
import PromoSections from "@/components/promoadd/PromoSection";
import PromoSection from "@/components/promoadd/PromoSection";
import Homeadvertise from "@/components/home/Homeadvertise";
import BentoGrid, { hotelItems, flightItems, trainItems } from "@/components/layout/Bento";
import ServicesSection from "@/components/home/ServicesSection";
import HotelLoves from "@/components/home/HotelLoves";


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
