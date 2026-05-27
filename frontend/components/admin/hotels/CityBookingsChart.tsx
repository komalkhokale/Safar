// "use client";

// import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// import { Building2, TrendingUp } from "lucide-react";

// const COLORS = ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd"];

// export default function CityBookingsChart({ data }: any) {
//   return (
//     <div
//       className="
//       bg-white
//       rounded-[26px]
//       border border-slate-200
//       shadow-sm
//       p-5
//       h-full
//       overflow-hidden
//     "
//     >
//       {/* Header */}
//       <div className="flex items-start justify-between">
//         {/* Left */}
//         <div>
//           <h2 className="text-[20px] font-bold text-slate-900">
//             City Bookings
//           </h2>

//           <p className="text-xs text-slate-500 mt-1">Top performing cities</p>
//         </div>

//         {/* Badge */}
//         <div
//           className="
//           flex items-center gap-1
//           px-2.5 py-1.5
//           rounded-xl
//           bg-blue-50
//           text-blue-600
//           text-[11px]
//           font-semibold
//         "
//         >
//           <TrendingUp size={12} />
//           +9.2%
//         </div>
//       </div>

//       {/* Chart */}
//       <div className="relative flex items-center justify-center py-4">
//         <div className="w-[200px] h-[200px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={data}
//                 innerRadius={58}
//                 outerRadius={82}
//                 paddingAngle={4}
//                 dataKey="value"
//                 stroke="white"
//                 strokeWidth={4}
//               >
//                 {data.map((entry: any, i: number) => (
//                   <Cell key={i} fill={COLORS[i]} />
//                 ))}
//               </Pie>
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Center */}
//         <div className="absolute inset-0 flex flex-col items-center justify-center">
//           <h2 className="text-[32px] font-bold text-slate-900 leading-none">
//             18K
//           </h2>

//           <p className="text-xs text-slate-500 mt-1">Bookings</p>
//         </div>
//       </div>

//       {/* Bottom */}
//       <div className="space-y-3">
//         {data.map((item: any, i: number) => (
//           <div
//             key={i}
//             className="
//             flex items-center justify-between
//             rounded-2xl
//             border border-slate-200
//             bg-slate-50
//             px-4 py-3
//           "
//           >
//             {/* Left */}
//             <div className="flex items-center gap-3">
//               <div
//                 className="
//                 w-10 h-10
//                 rounded-xl
//                 bg-white
//                 flex items-center justify-center
//                 shadow-sm
//               "
//                 style={{
//                   color: COLORS[i],
//                 }}
//               >
//                 <Building2 size={16} />
//               </div>

//               <div>
//                 <p className="text-sm font-semibold text-slate-900">
//                   {item.city}
//                 </p>

//                 <p className="text-[11px] text-slate-500 mt-1">
//                   Hotel bookings
//                 </p>
//               </div>
//             </div>

//             {/* Right */}
//             <h3
//               className="text-[18px] font-bold"
//               style={{
//                 color: COLORS[i],
//               }}
//             >
//               {item.value}%
//             </h3>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp } from "lucide-react";
import { cityBookings } from "@/data/admin/HotelData";

const COLORS = ["#2563eb", "#6366f1", "#0ea5e9", "#8b5cf6"];
const BG = ["bg-blue-50", "bg-indigo-50", "bg-sky-50", "bg-violet-50"];
const TEXT = [
  "text-blue-600",
  "text-indigo-600",
  "text-sky-600",
  "text-violet-600",
];

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-100 shadow-lg rounded-xl px-3 py-2">
      <p className="text-xs font-semibold text-slate-800">{payload[0].name}</p>
      <p className="text-xs text-slate-500 mt-0.5">{payload[0].value}% share</p>
    </div>
  );
}

export default function CityBookingsChart() {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            City Bookings
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Top performing cities</p>
        </div>
        <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 text-emerald-600 text-[11px] font-semibold">
          <TrendingUp size={10} />
          +9.2%
        </div>
      </div>

      {/* Donut */}
      <div className="relative flex items-center justify-center py-2">
        <div className="w-[160px] h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={cityBookings}
                nameKey="city"
                innerRadius={50}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {cityBookings.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xl font-bold text-slate-900 leading-none">18K</p>
          <p className="text-[10px] text-slate-400 mt-0.5">bookings</p>
        </div>
      </div>

      {/* Legend list */}
      <div className="mt-3 space-y-2 flex-1">
        {cityBookings.map((item, i) => (
          <div
            key={item.city}
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-100"
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <p className="text-xs font-medium text-slate-700">{item.city}</p>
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
              <p
                className={`text-xs font-bold w-8 text-right ${TEXT[i % TEXT.length]}`}
              >
                {item.value}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}