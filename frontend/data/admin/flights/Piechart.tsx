"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp } from "lucide-react";

const airlineData = [
  { airline: "IndiGo",    value: 38, revenue: 4200 },
  { airline: "Air India", value: 28, revenue: 3800 },
  { airline: "SpiceJet",  value: 20, revenue: 2900 },
  { airline: "Vistara",   value: 14, revenue: 2100 },
];

const COLORS = ["#f97316", "#ef4444", "#eab308", "#10b981"];

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-100 shadow-lg rounded-xl px-3 py-2">
      <p className="text-xs font-semibold text-slate-800">{payload[0].name}</p>
      <p className="text-xs text-slate-500 mt-0.5">
        ₹{payload[0].payload.revenue.toLocaleString()} revenue
      </p>
    </div>
  );
}

export default function AirlineRevenueChart() {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 h-full flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Airline Revenue</h2>
          <p className="text-xs text-slate-400 mt-0.5">Top performing airlines</p>
        </div>
        <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 text-emerald-600 text-[11px] font-semibold">
          <TrendingUp size={10} />
          +9.2%
        </div>
      </div>

      {/* Pie Chart */}
      <div className="relative flex items-center justify-center py-2">
        <div className="w-[160px] h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={airlineData}
                nameKey="airline"
                innerRadius={50}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {airlineData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Center Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xl font-bold text-slate-900 leading-none">₹13K</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Revenue</p>
        </div>
      </div>

      {/* List */}
      <div className="mt-3 space-y-2 flex-1">
        {airlineData.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-100"
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <p className="text-xs font-medium text-slate-700">{item.airline}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${item.value}%`,
                    backgroundColor: COLORS[i % COLORS.length],
                  }}
                />
              </div>
              <p className="text-xs font-bold w-10 text-right" style={{ color: COLORS[i % COLORS.length] }}>
                ₹{(item.revenue / 1000).toFixed(1)}K
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}