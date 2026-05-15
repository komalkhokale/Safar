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

const analyticsData: any = {
  today: [
    { name: "10 AM", bookings: 120, revenue: 80 },
    { name: "12 PM", bookings: 200, revenue: 150 },
    { name: "2 PM", bookings: 180, revenue: 120 },
    { name: "4 PM", bookings: 260, revenue: 190 },
  ],

  week: [
    { name: "23 May", bookings: 500, revenue: 300 },
    { name: "24 May", bookings: 1000, revenue: 750 },
    { name: "25 May", bookings: 800, revenue: 600 },
    { name: "26 May", bookings: 650, revenue: 450 },
    { name: "27 May", bookings: 900, revenue: 700 },
    { name: "28 May", bookings: 750, revenue: 500 },
    { name: "29 May", bookings: 1200, revenue: 800 },
  ],

  month: [
    { name: "Week 1", bookings: 4200, revenue: 3100 },
    { name: "Week 2", bookings: 5200, revenue: 4200 },
    { name: "Week 3", bookings: 4800, revenue: 3900 },
    { name: "Week 4", bookings: 6100, revenue: 5000 },
  ],

  year: [
    { name: "Jan", bookings: 12000, revenue: 8000 },
    { name: "Feb", bookings: 18000, revenue: 12000 },
    { name: "Mar", bookings: 15000, revenue: 10000 },
    { name: "Apr", bookings: 22000, revenue: 16000 },
  ],

  overall: [
    { name: "2022", bookings: 80000, revenue: 50000 },
    { name: "2023", bookings: 120000, revenue: 85000 },
    { name: "2024", bookings: 160000, revenue: 110000 },
  ],
};

export default function CustomBarChart() {
  const [filter, setFilter] = useState("week");

  const data = analyticsData[filter];

  return (
    <div className="p-1">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            Platform Analytics Overview
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Combined analytics for flights, hotels, trains and cab bookings
          </p>
        </div>

        {/* Dropdown */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-gray-100 border-0 outline-none text-sm rounded-xl px-4 py-2 text-gray-700"
        >
          <option value="today">Today</option>
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
          <option value="overall">Overall</option>
        </select>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-10 mb-8">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            Total Service Bookings
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-1">8,750</h2>
        </div>

        <div className="w-px h-12 bg-gray-100" />

        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            Platform Revenue
          </p>

          <h2 className="text-3xl font-bold text-[#2553eb] mt-1">₹58.4L</h2>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={340}>
        <AreaChart data={data}>
          {/* Gradient */}
          <defs>
            <linearGradient id="bookingGradient">
              <stop offset="0%" stopColor="#2553eb" stopOpacity={0.3} />

              <stop offset="100%" stopColor="#2553eb" stopOpacity={0} />
            </linearGradient>

            <linearGradient id="revenueGradient">
              <stop offset="0%" stopColor="#ed9600" stopOpacity={0.25} />

              <stop offset="100%" stopColor="#ed9600" stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Grid */}
          <CartesianGrid
            stroke="#eef2f7"
            vertical={false}
            strokeDasharray="4 4"
          />

          {/* X Axis */}
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "#94a3b8",
              fontSize: 12,
            }}
          />

          {/* Tooltip */}
          <Tooltip
            cursor={false}
            content={({ active, payload, label }: any) => {
              if (!active || !payload) return null;

              return (
                <div className="bg-white border border-gray-100 shadow-xl rounded-2xl px-4 py-3">
                  <p className="text-xs text-gray-400 mb-3">{label}</p>

                  <div className="space-y-2">
                    <div className="flex justify-between gap-6">
                      <span className="text-xs text-gray-500">Bookings</span>

                      <span className="text-sm font-semibold text-[#2553eb]">
                        {payload[0]?.value}
                      </span>
                    </div>

                    <div className="flex justify-between gap-6">
                      <span className="text-xs text-gray-500">Revenue</span>

                      <span className="text-sm font-semibold text-[#ed9600]">
                        ₹{payload[1]?.value}
                      </span>
                    </div>
                  </div>
                </div>
              );
            }}
          />

          {/* Bookings */}
          <Area
            type="monotone"
            dataKey="bookings"
            stroke="#2553eb"
            strokeWidth={3}
            fill="url(#bookingGradient)"
            dot={{
              r: 4,
              fill: "#2553eb",
            }}
          />

          {/* Revenue */}
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#ed9600"
            strokeWidth={3}
            fill="url(#revenueGradient)"
            dot={{
              r: 4,
              fill: "#ed9600",
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
