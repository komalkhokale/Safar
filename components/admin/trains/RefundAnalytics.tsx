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

import { RefreshCcw, CheckCircle2, Clock3 } from "lucide-react";

const refundData: any = {
  today: [
    { name: "10 AM", refund: 18 },
    { name: "12 PM", refund: 26 },
    { name: "2 PM", refund: 32 },
    { name: "4 PM", refund: 28 },
  ],

  week: [
    { name: "Mon", refund: 42 },
    { name: "Tue", refund: 58 },
    { name: "Wed", refund: 64 },
    { name: "Thu", refund: 48 },
    { name: "Fri", refund: 72 },
    { name: "Sat", refund: 82 },
    { name: "Sun", refund: 66 },
  ],

  month: [
    { name: "Week 1", refund: 140 },
    { name: "Week 2", refund: 180 },
    { name: "Week 3", refund: 220 },
    { name: "Week 4", refund: 260 },
  ],

  year: [
    { name: "Jan", refund: 480 },
    { name: "Mar", refund: 620 },
    { name: "May", refund: 720 },
    { name: "Jul", refund: 860 },
    { name: "Sep", refund: 920 },
    { name: "Dec", refund: 1100 },
  ],
};

export default function RefundAnalytics() {
  const [filter, setFilter] = useState("week");

  const data = refundData[filter as keyof typeof refundData];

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
            Refund Analytics
          </h2>

          <p className="text-[14px] text-slate-500 mt-2">
            Refund processing performance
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
        {/* Total */}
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
              Total Refund
            </p>

            <RefreshCcw size={16} className="text-blue-600" />
          </div>

          <h3 className="text-[30px] font-bold text-blue-700 mt-4">4,820</h3>
        </div>

        {/* Success */}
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
              Successful
            </p>

            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>

          <h3 className="text-[30px] font-bold text-emerald-700 mt-4">92%</h3>
        </div>

        {/* Pending */}
        <div
          className="
          rounded-2xl
          bg-yellow-50
          border border-yellow-100
          p-5
        "
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.2em] text-yellow-600 font-semibold">
              Pending
            </p>

            <Clock3 size={16} className="text-yellow-600" />
          </div>

          <h3 className="text-[30px] font-bold text-yellow-700 mt-4">8%</h3>
        </div>
      </div>

      {/* Chart */}
      <div className="rounded-[24px] bg-slate-50 p-4">
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={data}>
            {/* Gradient */}
            <defs>
              <linearGradient id="refundGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity={0.28} />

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
                      <span className="text-sm text-slate-500">Refunds</span>

                      <span className="text-sm font-bold text-blue-600">
                        {payload[0]?.value}
                      </span>
                    </div>
                  </div>
                );
              }}
            />

            {/* Area */}
            <Area
              type="monotone"
              dataKey="refund"
              stroke="#2563eb"
              strokeWidth={4}
              fill="url(#refundGradient)"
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
