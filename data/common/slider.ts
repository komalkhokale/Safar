export type SliderContext = "flights" | "hotels" | "trains" | "cabs";

export interface PartnerLogo {
  id: string;
  name: string;
  image: string;
}

export const partnerLogos: Record<SliderContext, PartnerLogo[]> = {
  flights: [
    { id: "indigo",         name: "IndiGo",          image: "/media/logos/indigo.png" },
    { id: "airindia",       name: "Air India",        image: "/media/logos/airindia.png" },
    { id: "spicejet",       name: "SpiceJet",         image: "/media/logos/spicejet.png" },
    { id: "flydubai",       name: "FlyDubai",         image: "/media/logos/flydubai.png" },
    { id: "flightnetwork",  name: "Flight Network",   image: "/media/logos/flightnetwork.png" },
    { id: "booking",        name: "Booking.com",      image: "/media/logos/booking.png" },
    { id: "travomint",      name: "Travomint",        image: "/media/logos/travomint.png" },
  ],
  hotels: [
    { id: "booking",        name: "Booking.com",      image: "/media/logos/booking.png" },
    { id: "makemytrip",     name: "MakeMyTrip",       image: "/media/logos/makemytrip.png" },
    { id: "oyo",            name: "OYO",              image: "/media/logos/oyo.png" },
    { id: "airbnb",         name: "Airbnb",           image: "/media/logos/airbnb.png" },
    { id: "agoda",          name: "Agoda",            image: "/media/logos/agoda.png" },
    { id: "tripadvisor",    name: "TripAdvisor",      image: "/media/logos/tripadvisor.png" },
    { id: "expedia",        name: "Expedia",          image: "/media/logos/expedia.png" },
  ],
  trains: [
    { id: "irctc",          name: "IRCTC",            image: "/media/logos/irctc.png" },
    { id: "railyatri",      name: "RailYatri",        image: "/media/logos/railyatri.png" },
    { id: "cleartrip",      name: "Cleartrip",        image: "/media/logos/cleartrip.png" },
    { id: "confirmtkt",     name: "ConfirmTkt",       image: "/media/logos/confirmtkt.png" },
    { id: "ixigo",          name: "Ixigo",            image: "/media/logos/ixigo.png" },
  ],
  cabs: [
    { id: "ola",            name: "Ola",              image: "/media/logos/ola.png" },
    { id: "uber",           name: "Uber",             image: "/media/logos/uber.png" },
    { id: "rapido",         name: "Rapido",           image: "/media/logos/rapido.png" },
    { id: "meru",           name: "Meru",             image: "/media/logos/meru.png" },
    { id: "savaari",        name: "Savaari",          image: "/media/logos/savaari.png" },
  ],
};