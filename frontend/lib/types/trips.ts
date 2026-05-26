export type TripStatus = "upcoming" | "completed" | "cancelled";
export type TripType = "flight" | "hotel" | "cab";

export interface FlightDetails {
  airline: string;
  flightNumber: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  departTime: string;
  arrivalTime: string;
  duration: string;
  class: string;
  terminal?: string;
  gate?: string;
  stops: number;
  baggage?: string;
}

export interface HotelDetails {
  name: string;
  location: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  roomType: string;
  guests: number;
  rating: number;
  amenities?: string[];
}

export interface CabDetails {
  cabType: string;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  distance: string;
  driverName?: string;
}

export interface Trip {
  id: string;
  bookingId: string;
  type: TripType;
  status: TripStatus;
  title: string;
  date: string;
  amount: number;
  currency: string;
  passengers?: number;
  flightDetails?: FlightDetails;
  hotelDetails?: HotelDetails;
  cabDetails?: CabDetails;
  paymentMethod: string;
  bookedOn: string;
  pnr?: string;
  refundAmount?: number;
  isRoundTrip?: boolean;
}