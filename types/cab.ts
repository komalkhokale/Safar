export interface StatCard {
  title: string;
  value: number | string;
  change: number;
  icon: string;
  color: "blue" | "green" | "purple" | "orange" | "teal" | "red" | "indigo";
  live?: boolean;
}

export interface CancellationBreakdown {
  byDriver: number;
  byCustomer: number;
}

export interface RideAnalyticsData {
  day: string;
  airport: number;
  outstation: number;
  local: number;
}

export interface TripStatusData {
  label: string;
  value: number;
  color: string;
}