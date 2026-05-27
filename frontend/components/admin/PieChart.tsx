"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Flights", value: 42, color: "#2563eb" },
  { name: "Hotels", value: 28, color: "#22c55e" },
  { name: "Cabs", value: 18, color: "#f59e0b" },
  { name: "Trains", value: 12, color: "#8b5cf6" },
];

export default function CustomPieChart() {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Bookings by Service
          </h3>

          <p className="text-sm text-gray-400 mt-1">Distribution overview</p>
        </div>

        <div className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">
          +12%
        </div>
      </div>

      {/* Chart */}
      <div className="flex flex-col items-center justify-center flex-1">
        <div className="relative w-[220px] h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={68}
                outerRadius={92}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h2 className="text-3xl font-bold text-gray-900">8,750</h2>

            <p className="text-sm text-gray-400 mt-1">Total Bookings</p>
          </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 mt-6 w-full max-w-[280px]">
          {data.map((d, i) => (
            <div key={i} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    background: d.color,
                  }}
                />

                <span className="text-sm text-gray-600">{d.name}</span>
              </div>

              <span className="text-sm font-semibold text-gray-900">
                {d.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
