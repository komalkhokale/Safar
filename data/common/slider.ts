export type SliderContext = "flights" | "hotels" | "trains" | "cabs";

export interface PartnerLogo {
  id: string;
  name: string;
  image: string;
}

export const partnerLogos: Record<SliderContext, PartnerLogo[]> = {
  flights: [
    { id: "indigo", name: "IndiGo", image: "./media/flights/indigo.png" },
    { id: "airindia", name: "Air India", image: "./media/flights/airindia.png" },
    { id: "spicejet", name: "SpiceJet", image: "./media/flights/spiceget.png" },
    { id: "akasa", name: "Akasa", image: "./media/flights/akasa.png" },
    { id: "emirates", name: "Emirates", image: "./media/flights/emirates.png" },
    { id: "qatar", name: "Qatar Airways", image: "./media/flights/qatar.png" },
    { id: "vistara", name: "Vistara", image: "./media/flights/vistara.png" },
  ],
  hotels: [
    { id: "fab", name: "fab", image: "./media/hotels/fab.png" },
    { id: "hyatt", name: "hyatt", image: "./media/hotels/hyatt.png" },
    { id: "itcshotels", name: "itchotel", image: "./media/hotels/itcshotels.png" },
    { id: "lemontree", name: "lemontree", image: "./media/hotels/lemontree.png" },
    { id: "radisson", name: "radisson", image: "./media/hotels/radisson.png" },
    { id: "taj", name: "taj", image: "./media/hotels/taj.png" },
    { id: "theleela", name: "theleela", image: "./media/hotels/theleela.png" },

  ],
  trains: [
    { id: "irctc", name: "IRCTC", image: "/media/logos/irctc.png" },
    { id: "railyatri", name: "RailYatri", image: "/media/logos/railyatri.png" },
    { id: "cleartrip", name: "Cleartrip", image: "/media/logos/cleartrip.png" },
    { id: "confirmtkt", name: "ConfirmTkt", image: "/media/logos/confirmtkt.png" },
    { id: "ixigo", name: "Ixigo", image: "/media/logos/ixigo.png" },
  ],
  cabs: [
    { id: "ola", name: "Ola", image: "/media/logos/ola.png" },
    { id: "uber", name: "Uber", image: "/media/logos/uber.png" },
    { id: "rapido", name: "Rapido", image: "/media/logos/rapido.png" },
    { id: "meru", name: "Meru", image: "/media/logos/meru.png" },
    { id: "savaari", name: "Savaari", image: "/media/logos/savaari.png" },
  ],
};