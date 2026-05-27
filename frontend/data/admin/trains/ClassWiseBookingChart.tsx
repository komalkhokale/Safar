"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { TrainFront, TrendingUp } from "lucide-react";

const data = [
  {
    class: "Sleeper",
    bookings: 8400,
  },

  {
    class: "3AC",
    bookings: 6200,
  },

  {
    class: "2AC",
    bookings: 4200,
  },

  {
    class: "1AC",
    bookings: 1800,
  },

  {
    class: "Chair Car",
    bookings: 3200,
  },
];

export default function ClassWiseBookingChart() {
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
            Class Wise Booking
          </h2>

          <p className="text-[14px] text-slate-500 mt-2">
            Booking distribution by train class
          </p>
        </div>

        {/* Badge */}
        <div
          className="
          flex items-center gap-1
          px-3 py-1.5
          rounded-xl
          bg-blue-50
          text-blue-600
          text-xs font-semibold
        "
        >
          <TrendingUp size={13} />
          +12%
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {data.map((item, i) => (
          <div
            key={i}
            className="
            rounded-2xl
            bg-slate-50
            border border-slate-100
            p-4
          "
          >
            <div className="flex items-center gap-2 text-blue-600">
              <TrainFront size={14} />

              <p className="text-[11px] font-medium">{item.class}</p>
            </div>

            <h3 className="text-[22px] font-bold text-slate-900 mt-3">
              {item.bookings}
            </h3>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-[24px] bg-slate-50 p-4">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={data}>
            {/* Grid */}
            <CartesianGrid
              stroke="#dbeafe"
              vertical={false}
              strokeDasharray="4 4"
            />

            {/* X */}
            <XAxis
              dataKey="class"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
            />

            {/* Tooltip */}
            <Tooltip
              cursor={{
                fill: "rgba(37,99,235,0.06)",
              }}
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
                      <span className="text-sm text-slate-500">Bookings</span>

                      <span className="text-sm font-bold text-blue-600">
                        {payload[0]?.value}
                      </span>
                    </div>
                  </div>
                );
              }}
            />

            {/* Bar */}
            <Bar
              dataKey="bookings"
              radius={[12, 12, 0, 0]}
              fill="#2563eb"
              barSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
