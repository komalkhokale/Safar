"use client";

import React from "react";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

import { paymentMethodData } from "@/data/payments/paymentMethodData";

const COLORS = ["#2563EB", "#10B981", "#EF4444", "#F59E0B", "#8B5CF6"];

const PaymentMethodsPieChart = () => {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-900">Payment Methods</h2>

        <p className="text-gray-500 mt-1 text-sm">
          Distribution of payment methods
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={paymentMethodData}
                cx="50%"
                cy="50%"
                outerRadius={90}
                innerRadius={45}
                dataKey="value"
              >
                {paymentMethodData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4">
          {paymentMethodData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: COLORS[index % COLORS.length],
                  }}
                />

                <p className="text-gray-700 font-medium">{item.name}</p>
              </div>

              <p className="text-gray-900 font-semibold">{item.value}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodsPieChart;
