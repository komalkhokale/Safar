// "use client";

// import { useState } from "react";

// import {
//   ResponsiveContainer,
//   AreaChart,
//   Area,
//   XAxis,
//   Tooltip,
//   CartesianGrid,
// } from "recharts";

// import { TrendingUp, Hotel, CalendarDays } from "lucide-react";

// export default function OccupancyChart() {
//   const [filter, setFilter] = useState("today");

//   const chartData: any = {
//     today: {
//       stats: {
//         occupancy: "78%",
//         peak: "4 PM",
//         growth: "+8%",
//       },

//       data: [
//         { name: "10 AM", occupancy: 52 },
//         { name: "12 PM", occupancy: 61 },
//         { name: "2 PM", occupancy: 68 },
//         { name: "4 PM", occupancy: 74 },
//       ],
//     },

//     week: {
//       stats: {
//         occupancy: "82%",
//         peak: "Saturday",
//         growth: "+14%",
//       },

//       data: [
//         { name: "Mon", occupancy: 58 },
//         { name: "Tue", occupancy: 63 },
//         { name: "Wed", occupancy: 67 },
//         { name: "Thu", occupancy: 72 },
//         { name: "Fri", occupancy: 84 },
//         { name: "Sat", occupancy: 88 },
//         { name: "Sun", occupancy: 85 },
//       ],
//     },

//     month: {
//       stats: {
//         occupancy: "86%",
//         peak: "Week 4",
//         growth: "+18%",
//       },

//       data: [
//         { name: "Week 1", occupancy: 62 },
//         { name: "Week 2", occupancy: 71 },
//         { name: "Week 3", occupancy: 78 },
//         { name: "Week 4", occupancy: 84 },
//       ],
//     },

//     year: {
//       stats: {
//         occupancy: "91%",
//         peak: "December",
//         growth: "+24%",
//       },

//       data: [
//         { name: "Jan", occupancy: 55 },
//         { name: "Mar", occupancy: 63 },
//         { name: "May", occupancy: 70 },
//         { name: "Jul", occupancy: 78 },
//         { name: "Sep", occupancy: 86 },
//         { name: "Dec", occupancy: 92 },
//       ],
//     },
//   };

//   const current = chartData[filter as keyof typeof chartData];

//   return (
//     <div
//       className="
//       bg-white
//       rounded-[30px]
//       border border-slate-200
//       shadow-sm
//       p-6
//     "
//     >
//       {/* Header */}
//       <div className="flex items-start justify-between mb-6">
//         {/* Left */}
//         <div>
//           <h2 className="text-[30px] font-bold text-slate-900">
//             Occupancy Trend
//           </h2>

//           <p className="text-[14px] text-slate-500 mt-2">
//             Hotel occupancy performance overview
//           </p>
//         </div>

//         {/* Filter */}
//         <select
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//           className="
//           h-12
//           px-5
//           rounded-2xl
//           border border-slate-200
//           bg-slate-50
//           text-sm
//           font-medium
//           text-slate-700
//           outline-none
//         "
//         >
//           <option value="today">Today</option>
//           <option value="week">Last Week</option>
//           <option value="month">Last Month</option>
//           <option value="year">Last Year</option>
//         </select>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
//         {/* Occupancy */}
//         <div
//           className="
//           relative overflow-hidden
//           rounded-3xl
//           bg-gradient-to-br
//           from-blue-500
//           to-blue-700
//           p-5
//           text-white
//         "
//         >
//           <div className="absolute top-0 right-0 w-28 h-28 bg-white/10 rounded-full translate-x-8 -translate-y-8" />

//           <div className="relative z-10">
//             <div className="flex items-center justify-between">
//               <p className="text-[11px] uppercase tracking-[0.25em] text-blue-100 font-semibold">
//                 Avg Occupancy
//               </p>

//               <Hotel size={18} />
//             </div>

//             <h3 className="text-[36px] font-bold mt-5">
//               {current.stats.occupancy}
//             </h3>
//           </div>
//         </div>

//         {/* Peak */}
//         <div
//           className="
//           relative overflow-hidden
//           rounded-3xl
//           bg-gradient-to-br
//           from-violet-500
//           to-indigo-700
//           p-5
//           text-white
//         "
//         >
//           <div className="absolute top-0 right-0 w-28 h-28 bg-white/10 rounded-full translate-x-8 -translate-y-8" />

//           <div className="relative z-10">
//             <div className="flex items-center justify-between">
//               <p className="text-[11px] uppercase tracking-[0.25em] text-violet-100 font-semibold">
//                 Peak Time
//               </p>

//               <CalendarDays size={18} />
//             </div>

//             <h3 className="text-[32px] font-bold mt-5">{current.stats.peak}</h3>
//           </div>
//         </div>

//         {/* Growth */}
//         <div
//           className="
//           relative overflow-hidden
//           rounded-3xl
//           bg-gradient-to-br
//           from-emerald-400
//           to-emerald-600
//           p-5
//           text-white
//         "
//         >
//           <div className="absolute top-0 right-0 w-28 h-28 bg-white/10 rounded-full translate-x-8 -translate-y-8" />

//           <div className="relative z-10">
//             <div className="flex items-center justify-between">
//               <p className="text-[11px] uppercase tracking-[0.25em] text-emerald-100 font-semibold">
//                 Growth
//               </p>

//               <TrendingUp size={18} />
//             </div>

//             <h3 className="text-[36px] font-bold mt-5">
//               {current.stats.growth}
//             </h3>
//           </div>
//         </div>
//       </div>

//       {/* Chart */}
//       <div className="rounded-[28px] bg-slate-50 p-4">
//         <ResponsiveContainer width="100%" height={320}>
//           <AreaChart data={current.data}>
//             {/* Gradient */}
//             <defs>
//               <linearGradient
//                 id="occupancyGradient"
//                 x1="0"
//                 y1="0"
//                 x2="0"
//                 y2="1"
//               >
//                 <stop offset="0%" stopColor="#2563eb" stopOpacity={0.3} />

//                 <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
//               </linearGradient>
//             </defs>

//             {/* Grid */}
//             <CartesianGrid
//               stroke="#dbeafe"
//               vertical={false}
//               strokeDasharray="4 4"
//             />

//             {/* X */}
//             <XAxis
//               dataKey="name"
//               axisLine={false}
//               tickLine={false}
//               tick={{
//                 fill: "#64748b",
//                 fontSize: 13,
//               }}
//             />

//             {/* Tooltip */}
//             <Tooltip
//               cursor={false}
//               content={({ active, payload, label }: any) => {
//                 if (!active || !payload) return null;

//                 return (
//                   <div
//                     className="
//                     bg-white
//                     border border-slate-200
//                     shadow-xl
//                     rounded-2xl
//                     px-4 py-3
//                   "
//                   >
//                     <p className="text-xs text-slate-400 mb-2">{label}</p>

//                     <div className="flex items-center justify-between gap-6">
//                       <span className="text-sm text-slate-500">Occupancy</span>

//                       <span className="text-sm font-bold text-blue-600">
//                         {payload[0]?.value}%
//                       </span>
//                     </div>
//                   </div>
//                 );
//               }}
//             />

//             {/* Area */}
//             <Area
//               type="monotone"
//               dataKey="occupancy"
//               stroke="#2563eb"
//               strokeWidth={4}
//               fill="url(#occupancyGradient)"
//               dot={{
//                 r: 5,
//                 fill: "#2563eb",
//                 strokeWidth: 0,
//               }}
//               activeDot={{
//                 r: 7,
//                 fill: "#2563eb",
//               }}
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Hotel, CalendarDays, TrendingUp } from "lucide-react";
import { occupancyTrend } from "@/data/admin/HotelData";

const filters = [
  { key: "today", label: "Today" },
  { key: "week", label: "Week" },
  { key: "month", label: "Month" },
  { key: "year", label: "Year" },
];

const filterStats: Record<
  string,
  { occupancy: string; peak: string; growth: string }
> = {
  today: { occupancy: "78%", peak: "6 PM", growth: "+8%" },
  week: { occupancy: "82%", peak: "Saturday", growth: "+14%" },
  month: { occupancy: "86%", peak: "Week 4", growth: "+18%" },
  year: { occupancy: "91%", peak: "May", growth: "+24%" },
};

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-100 shadow-lg rounded-xl px-3 py-2.5">
      <p className="text-[11px] text-slate-400 mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-blue-500" />
        <span className="text-sm font-semibold text-slate-800">
          {payload[0]?.value}%
        </span>
      </div>
    </div>
  );
}

export default function OccupancyChart() {
  const [filter, setFilter] = useState<keyof typeof filterStats>("week");
  const current = filterStats[filter];
  const data = occupancyTrend[filter as keyof typeof occupancyTrend];

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Occupancy Trend
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Hotel occupancy performance
          </p>
        </div>
        <div className="flex items-center gap-1 bg-slate-50 border border-slate-100 rounded-xl p-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as keyof typeof filterStats)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                filter === f.key
                  ? "bg-white text-slate-900 shadow-sm border border-slate-100"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          {
            label: "Avg Occupancy",
            value: current.occupancy,
            icon: <Hotel size={13} />,
            color: "blue",
          },
          {
            label: "Peak Time",
            value: current.peak,
            icon: <CalendarDays size={13} />,
            color: "violet",
          },
          {
            label: "Growth",
            value: current.growth,
            icon: <TrendingUp size={13} />,
            color: "emerald",
          },
        ].map((s) => (
          <div
            key={s.label}
            className={`rounded-xl p-3 ${
              s.color === "blue"
                ? "bg-blue-50"
                : s.color === "violet"
                  ? "bg-violet-50"
                  : "bg-emerald-50"
            }`}
          >
            <div
              className={`flex items-center gap-1.5 text-xs font-medium ${
                s.color === "blue"
                  ? "text-blue-500"
                  : s.color === "violet"
                    ? "text-violet-500"
                    : "text-emerald-500"
              }`}
            >
              {s.icon}
              <span>{s.label}</span>
            </div>
            <p
              className={`text-base font-bold mt-1.5 leading-none ${
                s.color === "blue"
                  ? "text-blue-700"
                  : s.color === "violet"
                    ? "text-violet-700"
                    : "text-emerald-700"
              }`}
            >
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-slate-50/60 rounded-xl p-3">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart
            data={data}
            margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="occGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              stroke="#e2e8f0"
              vertical={false}
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              tickFormatter={(v) => `${v}%`}
              domain={[40, 100]}
            />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Area
              type="monotone"
              dataKey="occupancy"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#occGrad)"
              dot={{ r: 3, fill: "#3b82f6", strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#3b82f6" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}