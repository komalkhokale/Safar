"use client";

import React from "react";

import { recentTransactions } from "@/data/payments/recentTransactions";

const RecentTransactionsTable = () => {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Recent Transactions
          </h2>

          <p className="text-sm text-gray-500 mt-1">Latest payment activity</p>
        </div>

        <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Transaction ID
              </th>

              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Customer
              </th>

              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Method
              </th>

              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Amount
              </th>

              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Status
              </th>

              <th className="text-left py-3 text-sm text-gray-500 font-semibold">
                Date
              </th>
            </tr>
          </thead>

          <tbody>
            {recentTransactions.map((transaction, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-4 text-sm font-semibold text-gray-900">
                  {transaction.id}
                </td>

                <td className="py-4 text-sm text-gray-700">
                  {transaction.customer}
                </td>

                <td className="py-4 text-sm text-gray-700">
                  {transaction.method}
                </td>

                <td className="py-4 text-sm font-bold text-gray-900">
                  {transaction.amount}
                </td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      transaction.status === "Success"
                        ? "bg-green-100 text-green-700"
                        : transaction.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {transaction.status}
                  </span>
                </td>

                <td className="py-4 text-sm text-gray-500">
                  {transaction.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactionsTable;
