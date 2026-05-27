"use client";

import React from "react";

const gatewayData = [
  {
    gateway: "Razorpay",
    transactions: "45,820",
    revenue: "₹8,20,000",
    successRate: "96%",
  },
  {
    gateway: "PhonePe",
    transactions: "32,120",
    revenue: "₹5,40,000",
    successRate: "94%",
  },
  {
    gateway: "UPI",
    transactions: "68,550",
    revenue: "₹12,80,000",
    successRate: "98%",
  },
  {
    gateway: "Cards",
    transactions: "22,180",
    revenue: "₹6,30,000",
    successRate: "92%",
  },
];

const PaymentGatewayTable = () => {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Payment Gateway Analytics
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Gateway performance overview
          </p>
        </div>

        <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
          View Report
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px]">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Gateway
              </th>

              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Transactions
              </th>

              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Revenue
              </th>

              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Success Rate
              </th>
            </tr>
          </thead>

          <tbody>
            {gatewayData.map((gateway, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-4 text-sm font-semibold text-gray-900">
                  {gateway.gateway}
                </td>

                <td className="py-4 text-sm text-gray-700">
                  {gateway.transactions}
                </td>

                <td className="py-4 text-sm font-bold text-gray-900">
                  {gateway.revenue}
                </td>

                <td className="py-4">
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                    {gateway.successRate}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentGatewayTable;
