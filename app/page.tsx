import DealsOffers from "@/components/home/DealsOffers ";
import WhyChooseUs from "@/components/home/WhyUs";
import App from "@/components/layout/App";
import TravelSlider from "@/components/home/TravelSlider";
import PartnerLogosSlider from '@/components/common/PartnerLogosSlider'

export default function Home() {
  return (
    <>
      <TravelSlider />
      <DealsOffers />
      <WhyChooseUs />
      <App />
      <PartnerLogosSlider context="flights" />
    </>
  );
}
