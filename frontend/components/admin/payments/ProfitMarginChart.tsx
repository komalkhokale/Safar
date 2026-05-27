"use client";

import React from "react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Line,
} from "recharts";

import { profitMarginData } from "@/data/payments/profitMarginData";

const ProfitMarginChart = () => {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-900">Profit Margin</h2>

        <p className="text-gray-500 mt-1 text-sm">
          Monthly profit margin percentage
        </p>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={profitMarginData}>
            <defs>
              <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" stopOpacity={0.25} />

                <stop offset="100%" stopColor="#22C55E" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="4 4" stroke="#E5E7EB" />

            <XAxis
              dataKey="month"
              stroke="#6B7280"
              tickLine={false}
              axisLine={false}
            />

            <YAxis stroke="#6B7280" tickLine={false} axisLine={false} />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="profit"
              stroke="#22C55E"
              fill="url(#profitGradient)"
              strokeWidth={3}
            />

            <Line
              type="monotone"
              dataKey="profit"
              stroke="#22C55E"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: "#22C55E",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProfitMarginChart;
