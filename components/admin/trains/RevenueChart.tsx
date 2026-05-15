"use client";

import { useState } from "react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { TrendingUp, IndianRupee, Ticket } from "lucide-react";

import { revenueData } from "@/data/admin/TrainData";

export default function RevenueChart() {
  const [filter, setFilter] = useState("week");

  return (
    <div
      className="
      bg-white
      rounded-[28px]
      border border-slate-200
      shadow-sm
      p-6
    "
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        {/* Left */}
        <div>
          <h2 className="text-[28px] font-bold text-slate-900">
            Revenue Analytics
          </h2>

          <p className="text-[14px] text-slate-500 mt-2">
            Train booking revenue overview
          </p>
        </div>

        {/* Filter */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="
          h-11
          px-4
          rounded-2xl
          border border-slate-200
          bg-slate-50
          text-sm
          outline-none
        "
        >
          <option value="today">Today</option>
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Revenue */}
        <div
          className="
          rounded-2xl
          bg-blue-50
          border border-blue-100
          p-5
        "
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-600 font-semibold">
              Revenue
            </p>

            <IndianRupee size={16} className="text-blue-600" />
          </div>

          <h3 className="text-[24px] font-bold text-blue-700 mt-4">₹18.4L</h3>
        </div>

        {/* Tickets */}
        <div
          className="
          rounded-2xl
          bg-violet-50
          border border-violet-100
          p-5
        "
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.2em] text-violet-600 font-semibold">
              Tickets
            </p>

            <Ticket size={16} className="text-violet-600" />
          </div>

          <h3 className="text-[24px] font-bold text-violet-700 mt-4">24.8K</h3>
        </div>

        {/* Growth */}
        <div
          className="
          rounded-2xl
          bg-emerald-50
          border border-emerald-100
          p-5
        "
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-600 font-semibold">
              Growth
            </p>

            <TrendingUp size={16} className="text-emerald-600" />
          </div>

          <h3 className="text-[24px] font-bold text-emerald-700 mt-4">+14%</h3>
        </div>
      </div>

      {/* Chart */}
      <div className="rounded-[24px] bg-slate-50 p-4">
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={revenueData}>
            {/* Gradient */}
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity={0.3} />

                <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
            </defs>

            {/* Grid */}
            <CartesianGrid
              stroke="#dbeafe"
              vertical={false}
              strokeDasharray="4 4"
            />

            {/* Axis */}
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
            />

            {/* Tooltip */}
            <Tooltip
              cursor={false}
              content={({ active, payload, label }: any) => {
                if (!active || !payload) return null;

                return (
                  <div
                    className="
                    bg-white
                    border border-slate-200
                    shadow-xl
                    rounded-2xl
                    px-4 py-3
                  "
                  >
                    <p className="text-xs text-slate-400 mb-2">{label}</p>

                    <div className="flex items-center justify-between gap-5">
                      <span className="text-sm text-slate-500">Revenue</span>

                      <span className="text-sm font-bold text-blue-600">
                        ₹{payload[0]?.value}
                      </span>
                    </div>
                  </div>
                );
              }}
            />

            {/* Area */}
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              strokeWidth={4}
              fill="url(#revenueGradient)"
              dot={{
                r: 5,
                fill: "#2563eb",
                strokeWidth: 0,
              }}
              activeDot={{
                r: 7,
                fill: "#2563eb",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
