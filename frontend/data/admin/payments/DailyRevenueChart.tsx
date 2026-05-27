"use client";

import React from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  AreaChart,
} from "recharts";

import { dailyRevenueData } from "@/data/payments/dailyRevenueData";

const DailyRevenueChart = () => {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-900">Daily Revenue</h2>

        <p className="text-gray-500 mt-1 text-sm">
          Revenue generated this week
        </p>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dailyRevenueData}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.25} />

                <stop offset="100%" stopColor="#2563EB" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="4 4" stroke="#E5E7EB" />

            <XAxis
              dataKey="day"
              stroke="#6B7280"
              tickLine={false}
              axisLine={false}
              fontSize={13}
            />

            <YAxis
              stroke="#6B7280"
              tickLine={false}
              axisLine={false}
              fontSize={13}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2563EB"
              fill="url(#colorRevenue)"
              strokeWidth={3}
            />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#2563EB"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: "#2563EB",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DailyRevenueChart;
