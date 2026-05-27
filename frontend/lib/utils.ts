import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (value: number) => {
  return new Intl.NumberFormat("en-IN").format(value);
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case "Success":
      return "bg-green-500/20 text-green-400";

    case "Pending":
      return "bg-yellow-500/20 text-yellow-400";

    case "Failed":
      return "bg-red-500/20 text-red-400";

    default:
      return "bg-gray-500/20 text-gray-400";
  }
};