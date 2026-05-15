"use client";

import { useState } from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { TrendingUp, CalendarDays, TrainFront } from "lucide-react";

const travelData: any = {
  today: [
    { name: "6 AM", passengers: 240 },
    { name: "9 AM", passengers: 420 },
    { name: "12 PM", passengers: 580 },
    { name: "3 PM", passengers: 460 },
    { name: "6 PM", passengers: 720 },
    { name: "9 PM", passengers: 510 },
  ],

  week: [
    { name: "Mon", passengers: 1800 },
    { name: "Tue", passengers: 2200 },
    { name: "Wed", passengers: 2600 },
    { name: "Thu", passengers: 2400 },
    { name: "Fri", passengers: 3400 },
    { name: "Sat", passengers: 4200 },
    { name: "Sun", passengers: 3900 },
  ],

  month: [
    { name: "Week 1", passengers: 8200 },
    { name: "Week 2", passengers: 10400 },
    { name: "Week 3", passengers: 12600 },
    { name: "Week 4", passengers: 14800 },
  ],

  year: [
    { name: "Jan", passengers: 42000 },
    { name: "Mar", passengers: 58000 },
    { name: "May", passengers: 74000 },
    { name: "Jul", passengers: 91000 },
    { name: "Sep", passengers: 108000 },
    { name: "Dec", passengers: 132000 },
  ],
};

export default function PeakTravelChart() {
  const [filter, setFilter] = useState("week");

  const data = travelData[filter as keyof typeof travelData];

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
          <h2 className="text-[26px] font-bold text-slate-900">
            Peak Travel Analytics
          </h2>

          <p className="text-[14px] text-slate-500 mt-2">
            Passenger travel trend overview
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
        {/* Passengers */}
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
              Passengers
            </p>

            <TrainFront size={16} className="text-blue-600" />
          </div>

          <h3 className="text-[30px] font-bold text-blue-700 mt-4">1.2L</h3>
        </div>

        {/* Peak Day */}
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
              Peak Day
            </p>

            <CalendarDays size={16} className="text-violet-600" />
          </div>

          <h3 className="text-[30px] font-bold text-violet-700 mt-4">
            Saturday
          </h3>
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

          <h3 className="text-[30px] font-bold text-emerald-700 mt-4">+18%</h3>
        </div>
      </div>

      {/* Chart */}
      <div className="rounded-[24px] bg-slate-50 p-4">
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={data}>
            {/* Grid */}
            <CartesianGrid
              stroke="#dbeafe"
              vertical={false}
              strokeDasharray="4 4"
            />

            {/* X */}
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
                      <span className="text-sm text-slate-500">Passengers</span>

                      <span className="text-sm font-bold text-blue-600">
                        {payload[0]?.value}
                      </span>
                    </div>
                  </div>
                );
              }}
            />

            {/* Line */}
            <Line
              type="monotone"
              dataKey="passengers"
              stroke="#2563eb"
              strokeWidth={4}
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
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
