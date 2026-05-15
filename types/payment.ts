export interface PaymentStat {
  title: string;
  value: string;
  change: string;
  icon: string;
}

export interface DailyRevenue {
  day: string;
  revenue: number;
}

export interface PaymentMethod {
  name: string;
  value: number;
}

export interface RefundRevenue {
  month: string;
  revenue: number;
  refund: number;
}

export interface ProfitMargin {
  month: string;
  profit: number;
}

export interface RecentTransaction {
  id: string;
  customer: string;
  method: string;
  amount: string;
  status: "Success" | "Pending" | "Failed";
  date: string;
}