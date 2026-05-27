"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

import { CheckCircle2, Clock3, Ticket, Ban } from "lucide-react";

const data = [
  {
    name: "Confirmed",
    value: 68,
    icon: <CheckCircle2 size={15} />,
    color: "#10b981",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },

  {
    name: "RAC",
    value: 14,
    icon: <Ticket size={15} />,
    color: "#3b82f6",
    bg: "bg-blue-50",
    text: "text-blue-600",
  },

  {
    name: "Waitlist",
    value: 11,
    icon: <Clock3 size={15} />,
    color: "#f59e0b",
    bg: "bg-yellow-50",
    text: "text-yellow-600",
  },

  {
    name: "Cancelled",
    value: 7,
    icon: <Ban size={15} />,
    color: "#ef4444",
    bg: "bg-red-50",
    text: "text-red-600",
  },
];

export default function BookingStatusChart() {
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
      <div className="flex items-start justify-between mb-5">
        {/* Left */}
        <div>
          <h2 className="text-[24px] font-bold text-slate-900">
            Booking Status
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Ticket booking distribution
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="relative flex items-center justify-center py-4">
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
                data={data}
                innerRadius={62}
                outerRadius={92}
                paddingAngle={4}
                dataKey="value"
                stroke="white"
                strokeWidth={5}
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-[34px] font-bold text-slate-900 leading-none">
            24K
          </h2>

          <p className="text-sm text-slate-500 mt-1">Tickets</p>
        </div>
      </div>

      {/* Legends */}
      <div className="space-y-3 mt-2">
        {data.map((item, i) => (
          <div
            key={i}
            className="
            flex items-center justify-between
            rounded-2xl
            border border-slate-100
            bg-slate-50
            p-4
          "
          >
            {/* Left */}
            <div className="flex items-center gap-3">
              {/* Icon */}
              <div
                className={`
                w-10 h-10
                rounded-xl
                flex items-center justify-center
                ${item.bg}
                ${item.text}
              `}
              >
                {item.icon}
              </div>

              {/* Info */}
              <div>
                <p className="text-[14px] font-semibold text-slate-900">
                  {item.name}
                </p>

                <p className="text-xs text-slate-500 mt-1">Ticket status</p>
              </div>
            </div>

            {/* Right */}
            <div className="text-right">
              <h3
                className="text-[18px] font-bold"
                style={{
                  color: item.color,
                }}
              >
                {item.value}%
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
