import DealsOffers from "@/components/home/DealsOffers ";
import WhyChooseUs from "@/components/home/WhyUs";
import App from "@/components/layout/App";
import TravelSlider from "@/components/home/TravelSlider";
import PartnerLogosSlider from '@/components/common/PartnerLogosSlider'
import HotelSlider from "@/components/hotel/HotelSlider";
import PromoSections from "@/components/promoadd/PromoSection";
import PromoSection from "@/components/promoadd/PromoSection";

export default function Home() {
  return (
    <>
      <TravelSlider />
      <DealsOffers />
      <HotelSlider />
      <WhyChooseUs />
      <App />
      <PartnerLogosSlider context="flights" />
      <PromoSections />
    </>
  );
}
