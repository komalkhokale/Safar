"use client";

import React from "react";

import { Clock3, CheckCircle2, RefreshCcw } from "lucide-react";

const settlements = [
  {
    title: "Pending Settlement",
    amount: "₹4,25,000",
    status: "Pending",
    icon: Clock3,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Completed Settlement",
    amount: "₹12,80,000",
    status: "Completed",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Refund Process",
    amount: "₹58,000",
    status: "Processing",
    icon: RefreshCcw,
    color: "bg-blue-100 text-blue-600",
  },
];

const SettlementStatusCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-5">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-900">Settlement Status</h2>

        <p className="text-sm text-gray-500 mt-1">Current settlement updates</p>
      </div>

      <div className="space-y-4">
        {settlements.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="border border-gray-100 rounded-2xl p-4 flex items-center justify-between hover:shadow-md transition"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}
                >
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">{item.amount}</p>
                </div>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${item.color}`}
              >
                {item.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SettlementStatusCard;
