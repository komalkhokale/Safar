"use client";

import React from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import { refundRevenueData } from "@/data/payments/refundRevenueData";

const RefundRevenueChart = () => {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-900">Refund vs Revenue</h2>

        <p className="text-gray-500 mt-1 text-sm">
          Compare refunds and revenue
        </p>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={refundRevenueData}>
            <CartesianGrid strokeDasharray="4 4" stroke="#E5E7EB" />

            <XAxis
              dataKey="month"
              stroke="#6B7280"
              tickLine={false}
              axisLine={false}
            />

            <YAxis stroke="#6B7280" tickLine={false} axisLine={false} />

            <Tooltip />

            <Legend />

            <Bar dataKey="revenue" fill="#2563EB" radius={[8, 8, 0, 0]} />

            <Bar dataKey="refund" fill="#EF4444" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RefundRevenueChart;
