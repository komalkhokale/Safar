"use client";

import { useSearchParams } from "next/navigation";

export default function OrderSummary() {
  const searchParams = useSearchParams();
  const title = searchParams.get("title") || "Booking Summary";
  const location = searchParams.get("location") || "Travel booking";
  const total = Number(searchParams.get("amount") || 0);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
      <div className="mt-4 space-y-3 text-sm text-gray-600">
        <div>
          <p className="font-semibold text-gray-900">{title}</p>
          <p>{location}</p>
        </div>
        <div className="flex items-center justify-between">
          <span>Booking amount</span>
          <span className="font-medium text-gray-900">₹{total}</span>
        </div>
        <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-base font-semibold text-gray-900">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>
    </div>
  );
}
