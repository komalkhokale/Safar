
import DashboardPage from "./dashboard/page";
import ProfilePage from "./dashboard/profile/page";
import BookingPage from "./dashboard/bookings/page";
import Auth from "@/app/auth/page";

import DealsOffers from "@/components/home/DealsOffers ";
import WhyChooseUs from "@/components/home/WhyUs";
import App from "@/components/layout/App";
import TravelSlider from "@/components/home/TravelSlider";
import Flights from "@/app/flights/page";
import Train from "@/app/trains/page"

export default function Home() {
  return (
    <>
      <TravelSlider />
      <DealsOffers />
      <WhyChooseUs />
      <App />
      <Flights></Flights>
      <Train></Train>
    </>
  );
}
