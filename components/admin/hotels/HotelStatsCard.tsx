// "use client";

// export default function HotelStatsCard({
//   title,
//   value,
//   icon,
//   growth,
//   color,
// }: any) {
//   const colors: any = {
//     blue: {
//       iconBg: "bg-blue-100",
//       iconText: "text-blue-700",
//     },

//     indigo: {
//       iconBg: "bg-indigo-100",
//       iconText: "text-indigo-700",
//     },

//     red: {
//       iconBg: "bg-red-100",
//       iconText: "text-red-700",
//     },

//     orange: {
//       iconBg: "bg-orange-100",
//       iconText: "text-orange-700",
//     },

//     cyan: {
//       iconBg: "bg-cyan-100",
//       iconText: "text-cyan-700",
//     },

//     violet: {
//       iconBg: "bg-violet-100",
//       iconText: "text-violet-700",
//     },
//   };

//   return (
//     <div
//       className="
//       bg-white
//       border border-slate-200
//       rounded-2xl
//       px-5 py-4
//       shadow-sm
//       hover:shadow-md
//       transition-all
//       min-h-[120px]
//     "
//     >
//       {/* Top */}
//       <div className="flex items-start justify-between">
//         {/* Left */}
//         <div>
//           <p className="text-[13px] text-slate-500 font-medium">{title}</p>

//           <h2 className="text-[20px] font-bold text-slate-900 mt-2 leading-none">
//             {value}
//           </h2>
//         </div>

//         {/* Icon */}
//         <div
//           className={`
//           w-10 h-10
//           rounded-full
//           flex items-center justify-center
//           ${colors[color].iconBg}
//           ${colors[color].iconText}
//         `}
//         >
//           <div className="scale-[0.8]">{icon}</div>
//         </div>
//       </div>

//       {/* Bottom */}
//       <div className="mt-4">
//         <span className="text-green-600 text-[12px] font-semibold">
//           ↑ {growth}
//         </span>
//       </div>
//     </div>
//   );
// }

"use client";

import { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface HotelStatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  growth: string;
  color: "blue" | "indigo" | "red" | "orange" | "cyan" | "violet";
  subtitle?: string;
}

const colorMap = {
  blue: { icon: "bg-blue-50 text-blue-600", bar: "bg-blue-500" },
  indigo: { icon: "bg-indigo-50 text-indigo-600", bar: "bg-indigo-500" },
  red: { icon: "bg-red-50 text-red-600", bar: "bg-red-500" },
  orange: { icon: "bg-orange-50 text-orange-600", bar: "bg-orange-500" },
  cyan: { icon: "bg-cyan-50 text-cyan-600", bar: "bg-cyan-500" },
  violet: { icon: "bg-violet-50 text-violet-600", bar: "bg-violet-500" },
};

export default function HotelStatsCard({
  title,
  value,
  icon,
  growth,
  color,
  subtitle,
}: HotelStatsCardProps) {
  const c = colorMap[color];
  const isPositive = !growth.startsWith("-");

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-4 hover:border-slate-200 hover:shadow-sm transition-all duration-200 group">
      <div className="flex items-start justify-between">
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${c.icon}`}
        >
          <span className="[&>svg]:w-4 [&>svg]:h-4">{icon}</span>
        </div>
        <div
          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-red-50 text-red-500"
          }`}
        >
          {isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {growth}
        </div>
      </div>

      <div className="mt-3">
        <p className="text-xs text-slate-400 font-medium">{title}</p>
        <p className="text-xl font-bold text-slate-900 mt-1 leading-none tracking-tight">
          {value}
        </p>
        {subtitle && (
          <p className="text-[11px] text-slate-400 mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  );
}