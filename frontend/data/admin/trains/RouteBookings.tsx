"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

import { Train, TrendingUp } from "lucide-react";

import { routeBookings } from "@/data/admin/TrainData";

const COLORS = ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd"];

export default function RouteBookings() {
  return (
    <div
      className="
      bg-white
      rounded-[28px]
      border border-slate-200
      shadow-sm
      p-5
      h-full
    "
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        {/* Left */}
        <div>
          <h2 className="text-[24px] font-bold text-slate-900">
            Route Bookings
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Most booked train routes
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
          +11%
        </div>
      </div>

      {/* Chart */}
      <div className="relative flex items-center justify-center py-5">
        <div className="w-[220px] h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                contentStyle={{
                  borderRadius: "16px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  fontSize: "12px",
                }}
              />

              <Pie
                data={routeBookings}
                innerRadius={62}
                outerRadius={90}
                paddingAngle={4}
                dataKey="bookings"
                stroke="white"
                strokeWidth={5}
              >
                {routeBookings.map((_: any, i: number) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-[34px] font-bold text-slate-900 leading-none">
            12K
          </h2>

          <p className="text-sm text-slate-500 mt-1">Routes</p>
        </div>
      </div>

      {/* Routes */}
      <div className="space-y-3">
        {routeBookings.map((route: any, i: number) => (
          <div
            key={i}
            className="
            flex items-center justify-between
            rounded-2xl
            bg-slate-50
            border border-slate-100
            p-4
          "
          >
            {/* Left */}
            <div className="flex items-center gap-3">
              {/* Icon */}
              <div
                className="
                w-10 h-10
                rounded-xl
                bg-white
                flex items-center justify-center
                shadow-sm
              "
                style={{
                  color: COLORS[i],
                }}
              >
                <Train size={16} />
              </div>

              {/* Info */}
              <div>
                <p className="text-[14px] font-semibold text-slate-900">
                  {route.route}
                </p>

                <p className="text-xs text-slate-500 mt-1">Train bookings</p>
              </div>
            </div>

            {/* Right */}
            <div className="text-right">
              <h3
                className="text-[18px] font-bold"
                style={{
                  color: COLORS[i],
                }}
              >
                {route.bookings}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
